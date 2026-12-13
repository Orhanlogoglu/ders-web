// `straightWireField` sahnesi (11. sınıf Elektrik, Manyetik Alan): akım geçen düz telin çevresindeki alan.
// Yalnızca web (Swift karşılığı yok). Üstten görünüş: tel sayfaya dik; ⊗ akım içeri, ⊙ akım dışarı.
// Konum açıları matematik yönünde (saat yönünün tersi, y yukarı); ekrana çizerken y çevrilir.
// Görünüş (Enerji ünitesi stili): karton, bakır tel ve pusulalar (yandan görünüşte düşey tel) 3B laboratuvarda
//   (elektrik3d.js); alan çizgileri, oklar, ⊙/⊗ işareti, ölçü okları ve yazılar 2B üst katmanda. WebGL yoksa 2B çizilir.
import { yazi as yaziHam, zenginYazi as zenginHam, yumusat, alfaRenk, ok as okCiz, sinirla, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, pusula as pusula3, tel as tel3, dikTel } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const MOR = etema.alan, KIRMIZI = etema.kuzey, TURUNCU = etema.akim, TURUNCU_YAZI = etema.akimYazi, INK = etema.yazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const WX = 205, WY = 215, HALKALAR = [62, 95, 128], PUSULA_R = 26;
const ekr = (r, th) => [WX + r * Math.cos(th), WY - r * Math.sin(th)];

function uc(ctx, x, y, aciMat, boy = 12, renk = MOR) {
  const dx = Math.cos(aciMat), dy = -Math.sin(aciMat);
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}

function igne(ctx, x, y, aciMat, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(x, y); ctx.rotate(-aciMat);
  const L = 24, g = 7.5;
  ctx.lineJoin = "round"; ctx.lineWidth = 2; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(L, 0); ctx.lineTo(0, -g); ctx.lineTo(0, g); ctx.closePath(); ctx.fillStyle = KIRMIZI; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(0, -g); ctx.lineTo(0, g); ctx.closePath(); ctx.fillStyle = "#F4F5F7"; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}

/** Tel kesiti. boyutlu: 3B bakır telin üst yüzüne yalnızca işaret (ve ince çerçeve) çizilir. */
function tel(ctx, akim, boyutlu = false) {
  ctx.beginPath(); ctx.arc(WX, WY, boyutlu ? 11 : 15, 0, 7);
  if (boyutlu) { if (akim === 0) return; ctx.fillStyle = "rgba(255,255,255,0.88)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
  else { ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
  const k = boyutlu ? 5.5 : 7;
  ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = boyutlu ? 3 : 3.5; ctx.lineCap = "round";
  if (akim > 0) { ctx.beginPath(); ctx.arc(WX, WY, 4.6, 0, 7); ctx.fill(); }
  else if (akim < 0) { ctx.beginPath(); ctx.moveTo(WX - k, WY - k); ctx.lineTo(WX + k, WY + k); ctx.moveTo(WX - k, WY + k); ctx.lineTo(WX + k, WY - k); ctx.stroke(); }
}

function cizgiOku(ctx, x0, y0, x1, y1, renk, kal = 5) { okCiz(ctx, x0, y0, x1, y1, { renk, kalinlik: kal }); }

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  const mesafe = kare.ilerleme("distance"), guc = kare.ilerleme("strength"), el = kare.ilerleme("rightHand");
  const olcuModu = kare.basladi("distance");
  const igneAlfa = olcuModu ? 0.18 : 1, elA = el > 0 ? yumusat(el) : 0, cx = 490, cy = 238, rx = 54, ry = 17;
  const igneler = [];
  for (let k = 0; k < 6; k++) {
    const th = (30 + 60 * k) * PI / 180, [x, y] = ekr(95, th);
    igneler.push({ x, y, aci: d.igneAci(th) });
  }
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // Yandan görünüş paneli: zemin ve arka (kesikli) yay 3B telin arkasında kalsın diye önce çizilir.
  const panelZemin = () => {
    ctx.save(); ctx.globalAlpha = elA;
    yuvarlakDikdortgen(ctx, 395, 84, 180, 262, 10); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.stroke();
    ctx.restore();
  };
  const arkaYay = () => {
    ctx.save(); ctx.globalAlpha = elA;
    ctx.strokeStyle = alfaRenk(MOR, 0.4); ctx.lineWidth = 4; ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, PI, 2 * PI); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  };
  const panelOnce = !!lab && elA > 0;
  if (panelOnce) { panelZemin(); arkaYay(); }

  // 3B: karton (telin geçtiği yatay levha), bakır tel (sayfaya dik), pusulalar; yandan görünüşte düşey tel
  const boyutlu = lab?.ciz(ctx, g => {
    g.kutu(WX, WY, -16, 300, 300, 6, 0xfffdf6, 1, 0.1);
    dikTel(g, WX, WY, { r: 14, z0: -106, z1: 6 });
    for (const p of igneler) pusula3(g, p.x, p.y, -p.aci, { a: igneAlfa, r: PUSULA_R, z: -13 });
    if (elA > 0) tel3(g, cx, 322, cx, 176, { r: 4.5, a: elA });
  });
  if (!panelOnce && elA > 0) { panelZemin(); arkaYay(); }

  yazi(ctx, "Üstten görünüş", 16, 26, { kalin: true, taban: "middle" });
  if (d.akim !== 0) yazi(ctx, d.akim > 0 ? "• akım dışarı" : "× akım içeri", 16, 54, { taban: "middle", renk: INK });

  // Alan çizgileri (eş merkezli oklu daireler). 3B'de pusula gövdelerinin üstünden geçmesin diye pusula diskleri kırpılır.
  const solgun = olcuModu ? 0.5 : 1;
  if (d.alanAlfa > 0.01) {
    ctx.save(); ctx.globalAlpha = d.alanAlfa * solgun;
    if (boyutlu && !olcuModu) {
      ctx.beginPath(); ctx.rect(0, 0, w, h);
      for (const p of igneler) { ctx.moveTo(p.x + PUSULA_R + 3, p.y - 1); ctx.arc(p.x, p.y - 1, PUSULA_R + 3, 0, 2 * PI); }
      ctx.clip("evenodd");
    }
    ctx.strokeStyle = MOR; ctx.lineWidth = 3;
    HALKALAR.forEach((r, k) => {
      ctx.beginPath(); ctx.arc(WX, WY, r, 0, 2 * PI); ctx.stroke();
      const acilar = k === 1 ? [0, 120, 240] : [60, 180, 300];
      const ak = d.rev >= 0.5 ? 1 : -1;
      for (const a of acilar) { const th = a * PI / 180, [x, y] = ekr(r, th); uc(ctx, x, y, alanYonuAcisi(th, ak), 14); }
    });
    ctx.restore();
  }
  // İğneler (r = 95; 2B yedek)
  if (!boyutlu) for (const p of igneler) igne(ctx, p.x, p.y, p.aci, igneAlfa);
  tel(ctx, d.akim, boyutlu);

  // Sağ el kuralı: yandan görünüş
  if (elA > 0) {
    const a = elA;
    ctx.save(); ctx.globalAlpha = a;
    yazi(ctx, "Yandan", cx, 102, { kalin: true, hiza: "center", taban: "middle" });
    // tel (düşey çubuk; 2B yedek) ve başparmak (akım yukarı)
    if (!boyutlu) {
      ctx.lineCap = "round"; ctx.strokeStyle = "#9AA2AB"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(cx, 322); ctx.lineTo(cx, 176); ctx.stroke();
    }
    // ön yay (arka yay telin arkasında, yukarıda çizildi)
    ctx.strokeStyle = MOR; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, PI, false); ctx.stroke();
    // ön yay solda sağa doğru (akım yukarı → alan yukarıdan bakınca saat yönünün tersi)
    uc(ctx, cx + 20, cy + ry * 0.94, 0.1, 17);
    uc(ctx, cx - 20, cy - ry * 0.94, PI - 0.1, 14, alfaRenk(MOR, 0.5));
    cizgiOku(ctx, cx, 205, cx, 160, TURUNCU, 7);
    yazi(ctx, "akım", cx, 138, { kalin: true, hiza: "center", taban: "middle", renk: TURUNCU_YAZI });
    yazi(ctx, "alan", cx, 284, { kalin: true, hiza: "center", taban: "middle", renk: MOR });
    ctx.restore();
  }

  // Uzaklık ve akım karşılaştırması (doğu yönünde iki nokta)
  if (olcuModu) {
    const A = 62, B = 124, kaldir = (mesafe >= 1 ? 1 : yumusat(mesafe));
    const baz = 24, katsayi = 1 + yumusat(guc); // akım ×1 → ×2
    const uA = 2 * baz * kaldir * katsayi * (alanBuyuklugu(1, A) / alanBuyuklugu(1, A));
    const uB = 2 * baz * kaldir * katsayi * (alanBuyuklugu(1, B) / alanBuyuklugu(1, A));
    ctx.save();
    ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(WX + 15, WY); ctx.lineTo(WX + B, WY); ctx.stroke(); ctx.setLineDash([]);
    for (const [r, u, ad] of [[A, uA, "A"], [B, uB, "B"]]) {
      ctx.beginPath(); ctx.arc(WX + r, WY, 5.5, 0, 7); ctx.fillStyle = INK; ctx.fill();
      cizgiOku(ctx, WX + r, WY, WX + r, WY - u, MOR, 5);
    }
    yazi(ctx, "d", WX + A, WY + 26, { kalin: true, hiza: "center", taban: "middle" });
    yazi(ctx, "2d", WX + B, WY + 26, { kalin: true, hiza: "center", taban: "middle" });
    const yA = WY - uA - 26, yB = WY - uB - 24;
    const iki = guc > 0.5;
    ctx.globalAlpha = yumusat(mesafe);
    zenginYazi(ctx, iki ? "2*B*" : "*B*", WX + A, yA, { kalin: true, hiza: "center", taban: "middle", renk: MOR });
    zenginYazi(ctx, iki ? "*B*" : "*B*/2", WX + B, yB, { kalin: true, hiza: "center", taban: "middle", renk: MOR });
    ctx.globalAlpha = 1;
    const ust = guc > 0 ? "*I* → 2*I*" : "*d* → 2*d*";
    zenginYazi(ctx, ust, 300, 26, { kalin: true, hiza: "center", taban: "middle", renk: INK });
    ctx.restore();
  }
  ctx.restore();
}

export const model = { durum, alanYonuAcisi, alanBuyuklugu, sar };
