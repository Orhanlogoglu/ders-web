// `flatCurveTeknik` sahnesi: `flatCurve`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Düz virajda sürtünme: üstten, arkadan, sürat, ıslak yol, en büyük sürat. Model, evreler ve metinler flatCurve.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, yorunge, pano } from "../anim/teknikCizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, okYanEtiketi, sayfaSimgesi, konum as daireKonum, hizYonu, merkezYonu, arkaZemin, dolgu, cizgi, levha, masaYan, yay, saydam } from "./horizontalCircleTeknik.js";
import { fazlar, surus } from "./flatCurve.js";
export { fazlar };

const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Çizim yardımcıları (bankedCurve de kullanır) ----------

/** Üstten görünüşte virajlı yol: R yarıçaplı orta çizgi, genis kalınlıkta şerit. */
/** Üstten görünüşte virajlı yol: R yarıçaplı orta çizgi (kesikli), genis kalınlıkta şerit. */
function yolSeridi(ctx, c, R, genis, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.09), genis);
  for (const q of [R - genis / 2, R + genis / 2]) kalem(ctx, yay(c, q, 0, 2 * Math.PI), alfaRenk(TC.cizgi, 0.6), 1.6);
  yorunge(ctx, yay(c, R, 0, 2 * Math.PI), null);
  ctx.restore();
}
/** Aracın silik izi: geçilen yay ve kaydıysa teğet yol. */
function iz(ctx, c, R, th0, d) {
  if (Math.abs(d.theta - th0) > 0.02) kalem(ctx, yay(c, R, th0, th0 + Math.min(d.theta - th0, 2 * Math.PI)), alfaRenk(TC.cizgi, 0.6), 2);
  if (d.kopuk) kalem(ctx, [[c.x + d.kx, c.y + d.ky], [c.x + d.dx, c.y + d.dy]], alfaRenk(TC.hiz, 0.65), 2);
}
/** Üstten otomobil: (x, y) merkez, yon hız yönü. */
function otoUst(ctx, x, y, yon, { boy = 46, en = 26, renk = TC.cizgi, alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.rotate(Math.atan2(yon.y, yon.x));
  levha(ctx, -boy / 2, -en / 2, boy, en, { r: 6, renk, ic: 0.3 });
  levha(ctx, boy * 0.1, -en / 2 + 3, boy * 0.22, en - 6, { r: 3, renk, ic: 0.1, kal: 1.3 });
  levha(ctx, -boy * 0.32, -en / 2 + 3, boy * 0.16, en - 6, { r: 3, renk, ic: 0.1, kal: 1.3 });
  ctx.restore();
}
/**
 * Arkadan otomobil / kamyon: (x, y) tabanın orta noktası (yol yüzü), y yukarı = −y. Dönen: kütle merkezinin y'si.
 * Bu işlev dönmüş (eğimli) çerçevede de çağrılabilir.
 */
export function aracArka(ctx, x, y, { tur = "oto", genis = 86, alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alfa;
  const tekerler = tur === "kamyon" ? [-0.36, -0.22, 0.22, 0.36] : [-0.36, 0.36];
  for (const k of tekerler) levha(ctx, x + k * genis - 6, y - 22, 12, 22, { r: 3, ic: 0.4, kal: 1.6 });
  let ycg;
  if (tur === "kamyon") {
    levha(ctx, x - genis / 2, y - 124, genis, 98, { r: 5 });
    cizgi(ctx, x - genis / 2, y - 76, x + genis / 2, y - 76, alfaRenk(TC.cizgi, 0.6), 1.3);
    levha(ctx, x - genis / 2 + 4, y - 30, genis - 8, 8, { ic: 0.35, kal: 1.3 });
    ycg = y - 68;
  } else {
    levha(ctx, x - genis / 2 + 12, y - 78, genis - 24, 32, { r: 8 });
    levha(ctx, x - genis / 2 + 20, y - 72, genis - 40, 20, { r: 4, renk: RENKLER.hiz, ic: 0.22, kal: 1.3 });
    levha(ctx, x - genis / 2, y - 50, genis, 32, { r: 7 });
    for (const lx of [x - genis / 2 + 3, x + genis / 2 - 14]) levha(ctx, lx, y - 44, 11, 7, { renk: TC.kuvvet, ic: 0.7, kal: 1.2 });
    ycg = y - 40;
  }
  ctx.restore();
  return ycg;
}

// ---------- Evreler ----------
const MERKEZ = { x: 292, y: 225 };

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("topview"), T = SURE.topview, W = 1.15, th = -2.2 + W * T * p;
  const R = 105, c = MERKEZ, b = daireKonum(th, R, c), hy = hizYonu(th), my = merkezYonu(th);
  yolSeridi(ctx, c, R, 58);
  if (W * T * p > 0.02) kalem(ctx, yay(c, R, -2.2, -2.2 + Math.min(W * T * p, 2 * Math.PI)), alfaRenk(TC.cizgi, 0.6), 2);
  etk(ctx, "merkez", c.x, c.y + 20, { renk: RENKLER.ikincil, kalin: false });
  ctx.beginPath(); ctx.arc(c.x, c.y, 5, 0, 7); dolgu(ctx, TC.cizgi);
  kesikli(ctx, [4, 6], () => { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(b.x, b.y); tebesirCiz(ctx, alfaRenk(RENKLER.merkezci, 0.5 * yumusat(pencere(p, 0.2, 0.4))), 2); });
  otoUst(ctx, b.x, b.y, hy);
  const v = okE(ctx, b.x, b.y, hy, 58, RENKLER.hiz, 5, yumusat(pencere(p, 0, 0.2)));
  okEtiketi(ctx, "v", v, RENKLER.hiz, { alfa: yumusat(pencere(p, 0.1, 0.3)) });
  const a = okE(ctx, b.x, b.y, my, 58, RENKLER.merkezci, 5, yumusat(pencere(p, 0.2, 0.4)));
  okYanEtiketi(ctx, "aₘ", b.x, b.y, my, 58, { x: -hy.x, y: -hy.y }, 24, RENKLER.merkezci, { alfa: yumusat(pencere(p, 0.25, 0.45)), konum: 0.55 });
  satir(ctx, "hız teğet: yönü sürekli değişir", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.3)), renk: RENKLER.hiz });
  satir(ctx, "ivme merkeze: *a*ₘ = *v*² / *r*", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.6)), renk: RENKLER.merkezci });
}

function arkaBolum(ctx, kare) {
  const p = kare.ilerleme("rear"), ygs = 292;                 // yol yüzü
  masaYan(ctx, 14, 571, ygs, 22);
  const ax = 160, cg = aracArka(ctx, ax, ygs, { tur: "oto" });
  etk(ctx, "← virajın merkezi", 22, 352, { hiza: "left", renk: RENKLER.merkezci, kalin: false });
  etk(ctx, "arkadan görünüş", 563, 352, { hiza: "right", renk: RENKLER.ikincil, kalin: false });
  sayfaSimgesi(ctx, ax + 70, cg - 50, 14, true, RENKLER.hiz); etk(ctx, "v", ax + 98, cg - 50, { renk: RENKLER.hiz, italik: true });
  // lastiklere etkiyen statik sürtünme (merkeze, sola)
  const fa = yumusat(pencere(p, 0.45, 0.7));
  const f = okE(ctx, ax + 2, ygs - 4, { x: -1, y: 0 }, 100, RENKLER.surtunme, 6, fa);
  if (f.d) etk(ctx, "f", ax - 105, ygs - 24, { renk: RENKLER.surtunme, italik: true, alfa: fa });
  // serbest cisim diyagramı
  const dx = 440, dy = 205, A = yumusat(pencere(p, 0.05, 0.25)), Nn = yumusat(pencere(p, 0.2, 0.4));
  pano(ctx, 340, 86, 227, 190);
  ctx.beginPath(); ctx.arc(dx, dy, 8, 0, 7); dolgu(ctx, TC.cizgi);
  const ag = okE(ctx, dx, dy, { x: 0, y: 1 }, 56, RENKLER.agirlik, 5, A); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: A, ek: -2 });
  const nn = okE(ctx, dx, dy, { x: 0, y: -1 }, 56, RENKLER.normal, 5, Nn); okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: Nn });
  const fd = okE(ctx, dx, dy, { x: -1, y: 0 }, 78, RENKLER.surtunme, 5, fa);
  okEtiketi(ctx, "f", { ...fd, d: { x: 0, y: -1 } }, RENKLER.surtunme, { alfa: fa, ek: -4 });
  satir(ctx, "düşeyde: *N* = *m*·*g*", 20, 30, { alfa: Nn, renk: RENKLER.normal });
  satir(ctx, "yatayda: statik sürtünme *f* = *F*ₘ", 20, 62, { alfa: yumusat(pencere(p, 0.7, 0.9)), renk: RENKLER.surtunme });
  etk(ctx, "merkezcil kuvvet", 452, 104, { renk: RENKLER.merkezci, alfa: yumusat(pencere(p, 0.78, 0.95)), kalin: true });
}

const TUR = { s0: 0.55, s1: 1.45, th0: -2.9, K: 7, R: 85 };
function hizBolum(ctx, kare) {
  const p = kare.ilerleme("speed"), T = SURE.speed, c = { x: 165, y: 240 };
  const d = surus(p, { ...TUR, sLim: 1, T, duz: 0.9 }), s = d.s;
  yolSeridi(ctx, c, TUR.R, 44); iz(ctx, c, TUR.R, TUR.th0, d);
  const b = { x: c.x + d.dx, y: c.y + d.dy };
  otoUst(ctx, b.x, b.y, d.yon, { renk: d.kopuk ? TC.kuvvet : TC.cizgi });
  const vv = okE(ctx, b.x, b.y, d.yon, 30 + 38 * s, RENKLER.hiz, 5); if (vv.y < 105) etk(ctx, "v", vv.x + 18, vv.y + 12, { renk: RENKLER.hiz, italik: true }); else okEtiketi(ctx, "v", vv, RENKLER.hiz);
  if (!d.kopuk) { const my = merkezYonu(d.theta); okE(ctx, b.x, b.y, my, 22 + 40 * s * s, RENKLER.merkezci, 5); }
  // sağda çubuk: gereken Fₘ (∝ v²) ve sınır *k*ₛ·m·g
  const x0 = 350, x1 = 565, yb = 330, U = 118, yl = yb - U, gerek = s * s * U;
  cizgi(ctx, x0, yb, x1, yb, TC.cizgi, 2);
  const bx = 420, bw = 56;
  levha(ctx, bx, yb - Math.min(gerek, U), bw, Math.min(gerek, U), { renk: RENKLER.merkezci, ic: 0.65 });
  if (gerek > U) levha(ctx, bx, yb - gerek, bw, gerek - U, { renk: RENKLER.gerilme, ic: 0.65 });
  kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(x0, yl); ctx.lineTo(x1, yl); tebesirCiz(ctx, RENKLER.surtunme, 3.5); });
  etk(ctx, "*k*ₛ·m·g", x0 + 4, yl - 17, { hiza: "left", renk: RENKLER.surtunme });
  etk(ctx, "gereken Fₘ", bx + bw / 2, yb + 24, { renk: RENKLER.merkezci });
  satir(ctx, "gereken *F*ₘ ∝ *v*² (×4 olur)", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.2)), renk: RENKLER.merkezci });
  satir(ctx, "sınır aşıldı: kayar, dışa savrulur", 20, 62, { alfa: d.kopuk ? yumusat(pencere(p, 0.5, 0.62)) : 0, renk: RENKLER.gerilme });
}

function islakBolum(ctx, kare) {
  const p = kare.ilerleme("wet"), T = SURE.wet;
  const ortak = { s0: 0.4, s1: 0.95, th0: -2.2, K: 6, R: 52, T, duz: 1.0 };
  const paneller = [
    { cx: 146, ad: "kuru yol: *k*ₛ büyük", lim: 1, sinir: 1, gx: 31, kopar: false },
    { cx: 439, ad: "ıslak yol: *k*ₛ küçük", lim: Math.SQRT1_2, sinir: Math.SQRT1_2, gx: 324, kopar: true },
  ];
  const GW = 230;
  for (const q of paneller) {
    const c = { x: q.cx, y: 190 }, d = surus(p, { ...ortak, sLim: q.kopar ? q.lim : Infinity });
    etk(ctx, q.ad, q.cx, 92, { renk: q.kopar ? RENKLER.gerilme : RENKLER.normal });
    yolSeridi(ctx, c, ortak.R, 30); iz(ctx, c, ortak.R, ortak.th0, d);
    const b = { x: c.x + d.dx, y: c.y + d.dy };
    otoUst(ctx, b.x, b.y, d.yon, { boy: 34, en: 20, renk: d.kopuk ? TC.kuvvet : TC.cizgi });
    okE(ctx, b.x, b.y, d.yon, 22 + 24 * d.s, RENKLER.hiz, 4);
    // sürat göstergesi: işaretçi (v) ve sınır (vₘₐₓ)
    const gy = 290;
    levha(ctx, q.gx, gy - 9, GW, 18, { r: 6, ic: 0.08, kal: 1.3 });
    levha(ctx, q.gx, gy - 9, Math.max(8, d.s * GW), 18, { r: 6, renk: q.kopar && d.s >= q.lim ? RENKLER.gerilme : RENKLER.hiz, ic: 0.7, kal: 1.4 });
    const tx = q.gx + q.sinir * GW;
    ctx.beginPath(); ctx.moveTo(tx, gy - 18); ctx.lineTo(tx, gy + 18); tebesirCiz(ctx, RENKLER.surtunme, 4);
    etk(ctx, "vₘₐₓ", Math.min(tx, q.gx + GW - 16), gy + 34, { renk: RENKLER.surtunme });
    etk(ctx, "v", q.gx + 8, gy + 34, { renk: RENKLER.hiz, italik: true, hiza: "left" });
  }
  satir(ctx, "aynı sürat: kuruda döner, ıslakta kayar", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.3)), renk: RENKLER.ink });
  satir(ctx, "*k*ₛ yarıya inerse *v*ₘₐₓ ≈ 0,7 kat", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.65, 0.9)), renk: RENKLER.surtunme });
}

function vmaxBolum(ctx, kare) {
  const p = kare.ilerleme("vmax"), ygs = 262;
  masaYan(ctx, 14, 571, ygs, 20);
  const araclar = [
    { x: 175, tur: "oto", genis: 84, ad: "otomobil: m", f: 52 },
    { x: 430, tur: "kamyon", genis: 124, ad: "kamyon: 2m", f: 104 },
  ];
  for (const a of araclar) {
    const cg = aracArka(ctx, a.x, ygs, { tur: a.tur, genis: a.genis });
    etk(ctx, a.ad, a.x, a.tur === "kamyon" ? ygs - 146 : ygs - 100, { renk: RENKLER.ink });
    const fa = yumusat(pencere(p, 0.1, 0.4));
    okE(ctx, a.x, ygs - 4, { x: -1, y: 0 }, a.f * fa, RENKLER.surtunme, 6);
    etk(ctx, "f", a.x - a.f - 10, ygs - 24, { renk: RENKLER.surtunme, italik: true, alfa: fa });
    void cg;
  }
  satir(ctx, "*f* ve *F*ₘ kütleyle artar; sınır aynı kalır", 20, 30, { alfa: yumusat(pencere(p, 0.2, 0.45)), renk: RENKLER.surtunme });
  satir(ctx, "*v*ₘₐₓ = √(*k*ₛ·*g*·*r*)   (*m* yok)", 292, 322, { hiza: "center", alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.ink });
  satir(ctx, "*r* = 125\u202fm, *k*ₛ = 0,5: 25\u202fm/s (kamyon da)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.75, 1)), renk: RENKLER.ikincil });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "topview": ustBolum(ctx, kare); break;
    case "rear": arkaBolum(ctx, kare); break;
    case "speed": hizBolum(ctx, kare); break;
    case "wet": islakBolum(ctx, kare); break;
    case "vmax": vmaxBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
