// `loopField` sahnesi (11. sınıf Elektrik, Manyetik Alan; program dışı): akım geçen çembersel telin merkezindeki alan.
// Yalnızca web (Swift karşılığı yok). Solda halkanın önden görünüşü (akım saat yönünün tersi → merkezde alan okuyucuya, ⊙),
// sağda halkayı yandan kesen düzlem: üstte ⊙, altta ⊗ tel kesiti; alan çizgileri halkanın içinden sağa geçer.
// Kesit görünüşü −x tarafından bakılır: sağ = +z (önden bakanın okuyucu yönü), yukarı = +y.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, sahneler/_manyetik.js; 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, sinirla } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, saydam, alfaRenk, tebesirCiz, akici, pano } from "../anim/teknikCizim.js";
import { B_RENK, I_RENK, okUcu, kesitIsareti, satir, baslik } from "./_manyetik.js";

export const fazlar = [
  { name: "loop", duration: 1.4 },
  { name: "section", duration: 1.6 },
  { name: "rightHand", duration: 1.8 },
  { name: "radius", duration: 1.6 },
  { name: "turns", duration: 1.8 },
];

// ---------- Model (saf işlevler) ----------
/** Akım yönü halkada saat yönünün tersi (önden bakışta). Halkanın θ konumundaki akım yönü açısı (matematik) = θ + 90°. */
export function akimYonuAcisi(theta) { return theta + Math.PI / 2; }
/** Kesitte iki tel: üstteki (0, +R) saat yönünün tersi akımda −x yönünde (okuyucuya doğru, −x tarafından bakan için ⊙),
 *  alttaki (0, −R) +x yönünde (içe, ⊗). İşaret: +1 = ⊙, −1 = ⊗. */
export function telIsareti(ust) { return ust ? 1 : -1; }
/** İki telin (±R) bir noktadaki alanı (2B, birimsiz): her tel B = s·(−dy, dx)/r². s=+1 ⊙ → saat yönünün tersi. */
export function kesitAlani(px, py, R) {
  let bx = 0, by = 0;
  for (const [ty, s] of [[R, 1], [-R, -1]]) {
    const dx = px, dy = py - ty, r2 = dx * dx + dy * dy;
    bx += s * -dy / r2; by += s * dx / r2;
  }
  return [bx, by];
}
/** Merkezdeki alan oranı (taban = 1 sarım, taban yarıçap): B ∝ N / r. */
export function merkezAlan(N, yaricap, tabanYaricap = 1) { return N * tabanYaricap / yaricap; }

/** Sahne durumu: halka yarıçapı (kesit R, önden r), sarım sayısı, alan oranı. */
export function durum(kare) {
  const yar = yumusat(kare.ilerleme("radius"));
  const donus = kare.ilerleme("turns");
  const geri = yumusat(pencere(donus, 0, 0.3)), sar = yumusat(pencere(donus, 0.3, 0.8));
  // yarıçap oranı: 1 → 1/2 (radius evresi) → 1 (turns evresinin başında) ; sarım 1 → 3
  const yaricapOrani = kare.basladi("turns") ? 0.5 + 0.5 * geri : 1 - 0.5 * yar;
  const N = 1 + 2 * sar;
  return { yaricapOrani, N, alan: merkezAlan(N, yaricapOrani), sarGeri: geri };
}

// ---------- Çizim ----------
const LCX = 148, LCY = 210, LR = 86;   // sol panel: halka merkezi, taban yarıçap
const SCX = 440, SCY = 210, SR = 62;   // sağ panel: eksen ortası, taban R
const PANEL = { x: 296, y: 62, w: 281, h: 262 };
const TAM = Math.PI * 2;
const uc = (ctx, x, y, aciMat, boy = 12, renk = B_RENK) => okUcu(ctx, x, y, -aciMat, boy, renk);
const daireNoktalari = (x, y, r, a0 = 0, a1 = TAM, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });

/** Apollonius dairesi: λ = r_üst/r_alt; üst tel etrafında merkez y = R(1+λ²)/(1−λ²), yarıçap 2λR/(1−λ²) (y yukarı, eksenden). */
export function alanDairesi(lambda, R) {
  const p = 1 - lambda * lambda;
  return { cy: R * (1 + lambda * lambda) / p, rad: 2 * lambda * R / p };
}

/** Halka sarımları (önden): N sarım, aralarında 9 px; [{ rr, a }]. */
function sarimlar(r, olcek, N) {
  const liste = [];
  for (let k = 0; k < 3; k++) { const a = k === 0 ? 1 : sinirla(N - k, 0, 1); if (a > 0.01) liste.push({ rr: r - k * 9 * Math.min(1, olcek * 1.2), a }); }
  return liste;
}
/** Kesitteki teller: [{ y, isr, a }] (isr +1 üst ⊙, −1 alt ⊗). */
function kesitTelleri(R, N) {
  const liste = [];
  for (let k = 0; k < 3; k++) {
    const a = k === 0 ? 1 : sinirla(N - k, 0, 1); if (a < 0.01) continue;
    const dy = k === 0 ? 0 : k === 1 ? -20 : 20;
    for (const isr of [1, -1]) liste.push({ y: SCY - isr * (R + dy), isr, a });
  }
  return liste;
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  const kes = akici(kare.ilerleme("section")), el = akici(kare.ilerleme("rightHand"));
  const olcek = d.yaricapOrani;
  const N = d.N;
  const r = LR * olcek, R = SR * olcek;
  const halkalar = sarimlar(r, olcek, N), teller = kesitTelleri(R, N);
  const ciziliyor = kare.indeks === 0 ? akici(sinirla(kare.oynayanIlerleme / 0.8)) : 1;
  ctx.save();
  zemin(ctx, w, h, acilisOrani(kare));

  // ---- Sol panel: önden görünüş ----
  baslik(ctx, "Önden görünüş");
  // dış ⊗ (geri dönen alan) ve iç ⊙ (alan okuyucuya)
  if (kes > 0.01) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) kesitIsareti(ctx, LCX + sx * 112, LCY + sy * 112, 9, -1, { renk: B_RENK, a: kes * 0.8 });
  // halka(lar)
  for (const s of halkalar) saydam(ctx, s.a, () => kalem(ctx, daireNoktalari(LCX, LCY, s.rr, -Math.PI / 2, -Math.PI / 2 - TAM), TC.cizgi, 3.6, { oran: ciziliyor }));
  // akım okları (saat yönünün tersi), dış sarım üstünde
  saydam(ctx, sinirla(ciziliyor * 3 - 2), () => { for (const a of [20, 140, 260]) { const th = a * Math.PI / 180; uc(ctx, LCX + r * Math.cos(th), LCY - r * Math.sin(th), akimYonuAcisi(th), 20, I_RENK); } });
  // merkezdeki alan: küçük ⊙ halkası + büyük ⊙ (boyu alanla büyür)
  const kucukYar = r * 0.68, gelis = sinirla(ciziliyor * 2 - 1);
  for (let k = 0; k < 6; k++) { const th = k * Math.PI / 3 + 0.3; kesitIsareti(ctx, LCX + kucukYar * Math.cos(th), LCY - kucukYar * Math.sin(th), 5.5, 1, { renk: B_RENK, a: 0.9 * gelis }); }
  const buyuk = 12 * d.alan; // alan oranı 1 : 2 : 3
  kesitIsareti(ctx, LCX, LCY, Math.min(buyuk, 40), 1, { renk: B_RENK, a: gelis });

  // ---- Sağ panel: kesit ----
  if (kes > 0.01) saydam(ctx, kes, () => {
    pano(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 10);
    satir(ctx, "Kesit (yandan)", 308, 28, { ag: 800, capa: "leading" });
    ctx.save();
    ctx.beginPath(); ctx.rect(PANEL.x + 3, PANEL.y + 3, PANEL.w - 6, PANEL.h - 6); ctx.clip();
    // halka düzlemi (yandan bakınca düşey çizgi)
    kalem(ctx, [[SCX, SCY - R], [SCX, SCY + R]], alfaRenk(TC.cizgi, 0.5), 1.6, { kesik: [6, 5] });
    for (const [lam, kayma] of [[0.3, -24], [0.5, 34], [0.7, -62]]) {
      const { cy, rad } = alanDairesi(lam, Math.max(R, 30));
      for (const isr of [1, -1]) {
        const yy = SCY - isr * cy;
        kalem(ctx, daireNoktalari(SCX, yy, rad), B_RENK, 2, { oran: kes });
        // yön okları: üst telde saat yönünün tersi (eksene en yakın nokta → sağa); alt telde saat yönü (→ yine sağa)
        // oklar üst üste yığılmasın diye eksene yakın yayda yana kaydırılır; yön teğet yönündedir
        const dx = sinirla(kayma, -0.7 * rad, 0.7 * rad), aci = Math.asin(dx / rad);
        uc(ctx, SCX + dx, yy + isr * Math.sqrt(rad * rad - dx * dx), isr * aci, 14);
        uc(ctx, SCX, SCY - isr * (cy + rad), Math.PI, 14); // en uzak nokta: sola (dönüş)
      }
    }
    // eksen: alan ortada sağa (büyük ok, boyu alanla)
    const bo = Math.min(40 * d.alan, 150);
    ok(ctx, SCX - bo / 2, SCY, SCX + bo / 2, SCY, B_RENK, 5);
    ctx.restore();
    // teller (tel kesiti)
    for (const t of teller) kesitIsareti(ctx, SCX, t.y, N > 1.2 ? 9 : 11.5, t.isr, { a: t.a });
    satir(ctx, "*B*", SCX + 64, SCY - 18, { ag: 800, renk: B_RENK });
  });

  // ---- Sağ el kuralı ----
  if (el > 0.01 && !kare.basladi("radius") || el > 0.01 && kare.ilerleme("radius") < 1 && kare.basladi("radius")) {
    saydam(ctx, el * (1 - akici(kare.ilerleme("radius"))), () => {
      // dört parmak: halkanın dışında, akım yönünde kıvrılan turuncu yaylar
      const rr = LR + 22;
      for (const a0 of [20, 140, 260]) {
        const bas = (a0 + 20) * Math.PI / 180, son = (a0 + 90) * Math.PI / 180;
        kalem(ctx, daireNoktalari(LCX, LCY, rr, -bas, -son, 24), I_RENK, 5, { oran: el });
        uc(ctx, LCX + rr * Math.cos(son), LCY - rr * Math.sin(son), son + Math.PI / 2, 20, I_RENK);
      }
      satir(ctx, "dört parmak: akım", LCX, 344, { ag: 700, renk: I_RENK });
      satir(ctx, "başparmak: alan", LCX, 370, { ag: 700, renk: B_RENK });
    });
  }
  ctx.restore();
}

export const model = { durum, akimYonuAcisi, kesitAlani, merkezAlan, alanDairesi };
