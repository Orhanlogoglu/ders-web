// `straightWireField` sahnesi (11. sınıf Elektrik, Manyetik Alan): akım geçen düz telin çevresindeki alan.
// Yalnızca web (Swift karşılığı yok). Üstten görünüş: tel sayfaya dik; ⊗ akım içeri, ⊙ akım dışarı.
// Konum açıları matematik yönünde (saat yönünün tersi, y yukarı); ekrana çizerken y çevrilir.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, sahneler/_manyetik.js; 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, saydam, alfaRenk, tebesirCiz, akici, kart, pano } from "../anim/teknikCizim.js";
import { B_RENK, I_RENK, okUcu, pusula, kesitIsareti, satir, baslik } from "./_manyetik.js";

export const fazlar = [
  { name: "noCurrent", duration: 1.5 },
  { name: "currentOn", duration: 1.8 },
  { name: "reverse", duration: 1.8 },
  { name: "rightHand", duration: 1.8 },
  { name: "distance", duration: 1.4 },
  { name: "strength", duration: 1.4 },
];

// ---------- Model (saf işlevler) ----------
const PI = Math.PI;
/** Açıyı (-π, π] aralığına getirir. */
export function sar(a) { let x = ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; return x === -PI ? PI : x; }
/** Tel merkezli konum açısı θ'daki alanın yönü (matematik açısı). akım=+1 okuyucuya (⊙) → saat yönünün tersi (θ+90°);
 *  akım=−1 içe (⊗) → saat yönü (θ−90°). */
export function alanYonuAcisi(theta, akim) { return theta + akim * PI / 2; }
/** Düz telin alanı: B ∝ I / d (kare yok). */
export function alanBuyuklugu(akim, uzaklik) { return Math.abs(akim) / uzaklik; }

/** Sahnenin durumu: gösterilen akım işareti (0 yok, −1 içe ×, +1 dışa •), iğne açısı (θ konumu için) ve geçiş değerleri. */
export function durum(kare) {
  const on = kare.ilerleme("currentOn"), rev = kare.ilerleme("reverse");
  const akim = rev >= 0.5 ? 1 : on > 0.05 ? -1 : 0;
  const igneAci = (theta) => {
    const d1 = sar(alanYonuAcisi(theta, -1) - PI / 2);
    return PI / 2 + d1 * yumusat(on) + PI * yumusat(rev);
  };
  return { akim, on, rev, igneAci, alanAlfa: yumusat(on) * (1 - 0.8 * Math.max(0, 1 - Math.abs(rev - 0.5) / 0.25) * (rev > 0 && rev < 1 ? 1 : 0)) };
}

// ---------- Çizim ----------
const WX = 205, WY = 215, HALKALAR = [62, 95, 128], PUSULA_R = 26;
const ekr = (r, th) => [WX + r * Math.cos(th), WY - r * Math.sin(th)];
const uc = (ctx, x, y, aciMat, boy = 12, renk = B_RENK) => okUcu(ctx, x, y, -aciMat, boy, renk);

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  const mesafe = kare.ilerleme("distance"), guc = kare.ilerleme("strength"), el = kare.ilerleme("rightHand");
  const olcuModu = kare.basladi("distance");
  const igneAlfa = olcuModu ? 0.2 : 1, elA = el > 0 ? akici(el) : 0, cx = 490, cy = 238, rx = 54, ry = 17;
  const acilis = acilisOrani(kare);
  const solgun = olcuModu ? 0.5 : 1;
  ctx.save();
  zemin(ctx, w, h, acilis);

  // karton (telin geçtiği yatay levha; üstten bakınca kare) ve eksen çizgileri
  kalem(ctx, [[55, 68], [355, 68], [355, 364], [55, 364], [55, 68]], alfaRenk(TC.cizgi, 0.3), 1.2, { oran: acilis });
  kalem(ctx, [[WX - 142, WY], [WX + 142, WY]], alfaRenk(TC.cizgi, 0.18), 1, { kesik: [10, 4, 2, 4] });
  kalem(ctx, [[WX, WY - 142], [WX, WY + 142]], alfaRenk(TC.cizgi, 0.18), 1, { kesik: [10, 4, 2, 4] });

  baslik(ctx, "Üstten görünüş");
  if (d.akim !== 0) {
    kesitIsareti(ctx, 26, 55, 10, d.akim);
    satir(ctx, d.akim > 0 ? "akım dışarı" : "akım içeri", 44, 55, { renk: I_RENK, ag: 700, capa: "leading" });
  }

  // Alan çizgileri (eş merkezli oklu daireler); akım açılırken çember boyunca çizilir.
  if (d.alanAlfa > 0.01) saydam(ctx, d.alanAlfa * solgun, () => {
    const oran = akici(d.on), ak = d.rev >= 0.5 ? 1 : -1;
    HALKALAR.forEach((r, k) => {
      const nk = Array.from({ length: 73 }, (_, i) => ekr(r, i * PI / 36));
      kalem(ctx, nk, B_RENK, 2.2, { oran });
      const acilar = k === 1 ? [0, 120, 240] : [60, 180, 300];
      for (const a of acilar) { if (a / 360 > oran) continue; const th = a * PI / 180, [x, y] = ekr(r, th); uc(ctx, x, y, alanYonuAcisi(th, ak), 14); }
    });
  });
  // pusulalar (r = 95)
  for (let k = 0; k < 6; k++) {
    const th = (30 + 60 * k) * PI / 180, [x, y] = ekr(95, th);
    pusula(ctx, x, y, -d.igneAci(th), { r: PUSULA_R, a: igneAlfa });
  }
  // tel kesiti: akım yokken boş halka
  kesitIsareti(ctx, WX, WY, 15, d.akim, { renk: d.akim ? I_RENK : TC.cizgi });

  // Sağ el kuralı: yandan görünüş
  if (elA > 0) saydam(ctx, elA, () => {
    pano(ctx, 395, 84, 180, 262, 10);
    ctx.fillStyle = TC.kart; ctx.fillRect(397, 86, 176, 258);
    satir(ctx, "Yandan", cx, 104, { ag: 800 });
    const yay = (a0, a1) => Array.from({ length: 33 }, (_, i) => { const a = a0 + (a1 - a0) * i / 32; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    kalem(ctx, yay(PI, 2 * PI), alfaRenk(B_RENK, 0.55), 2.6, { kesik: [7, 6] });
    // tel (düşey çubuk)
    ctx.beginPath(); ctx.rect(cx - 5, 176, 10, 146); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(TC.cizgi, 0.2); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.6);
    // ön yay solda sağa doğru (akım yukarı → alan yukarıdan bakınca saat yönünün tersi)
    kalem(ctx, yay(PI, 0), B_RENK, 3.2);
    uc(ctx, cx + 24, cy + ry * 0.9, 0.12, 17);
    uc(ctx, cx - 24, cy - ry * 0.9, PI - 0.12, 14, alfaRenk(B_RENK, 0.65));
    ok(ctx, cx, 205, cx, 160, I_RENK, 4.5);
    satir(ctx, "akım", cx, 138, { ag: 700, renk: I_RENK });
    satir(ctx, "alan", cx, 288, { ag: 700, renk: B_RENK });
  });

  // Uzaklık ve akım karşılaştırması (doğu yönünde iki nokta)
  if (olcuModu) {
    const A = 62, B = 124, kaldir = (mesafe >= 1 ? 1 : yumusat(mesafe));
    const baz = 24, katsayi = 1 + yumusat(guc); // akım ×1 → ×2
    const uA = 2 * baz * kaldir * katsayi * (alanBuyuklugu(1, A) / alanBuyuklugu(1, A));
    const uB = 2 * baz * kaldir * katsayi * (alanBuyuklugu(1, B) / alanBuyuklugu(1, A));
    kalem(ctx, [[WX + 15, WY], [WX + B, WY]], alfaRenk(TC.cizgi, 0.7), 1.8, { kesik: [6, 6] });
    for (const [r, u] of [[A, uA], [B, uB]]) {
      ctx.beginPath(); ctx.arc(WX + r, WY, 5.5, 0, 7); ctx.fillStyle = TC.cisim; ctx.fill();
      ok(ctx, WX + r, WY, WX + r, WY - u, B_RENK, 3.6);
    }
    kart(ctx, "*d*", WX + A, WY + 26);
    kart(ctx, "2*d*", WX + B, WY + 26);
    const yA = WY - uA - 22, yB = WY - uB - 22, iki = guc > 0.5, a = yumusat(mesafe);
    kart(ctx, iki ? "2*B*" : "*B*", WX + A, yA, { renk: B_RENK, a });
    kart(ctx, iki ? "*B*" : "*B*/2", WX + B, yB, { renk: B_RENK, a });
    kart(ctx, guc > 0 ? "*I* → 2*I*" : "*d* → 2*d*", 300, 28, { renk: guc > 0 ? I_RENK : TC.cizgi });
  }
  ctx.restore();
}

export const model = { durum, alanYonuAcisi, alanBuyuklugu, sar };
