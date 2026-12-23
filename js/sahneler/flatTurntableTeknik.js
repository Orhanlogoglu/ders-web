// `flatTurntableTeknik` sahnesi: `flatTurntable`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Yatay dönen tabla: üstten ve yandan görünüş. Model, evreler ve metinler flatTurntable.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, bilye, yorunge } from "../anim/teknikCizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, sayfaSimgesi, konum as daireKonum, hizYonu, merkezYonu, arkaZemin, dolgu, cizgi, levha, yay, saydam } from "./horizontalCircleTeknik.js";
import { fazlar, cisim, artan, kaymaAni } from "./flatTurntable.js";
export { fazlar };

const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Çizim ----------
const C = { x: 292, y: 225 }, RD = 112;                 // tabla merkezi ve yarıçapı (üstten görünüş)
const ALTIN = "#D9B44A", ALTIN_KENAR = "#8A6D1C";

function tablaUst(ctx, phi, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.arc(C.x, C.y, RD, 0, 7); dolgu(ctx, alfaRenk(TC.cizgi, 0.08)); tebesirCiz(ctx, TC.cizgi, 2.2);
  for (let k = 0; k < 3; k++) {                         // dönen paylar: tablanın döndüğü görülsün
    const a = phi + (k * 2 * Math.PI) / 3; cizgi(ctx, C.x, C.y, C.x + RD * Math.cos(a), C.y - RD * Math.sin(a), alfaRenk(TC.cizgi, 0.3), 1.4);
  }
  const m = { x: C.x + (RD - 10) * Math.cos(phi), y: C.y - (RD - 10) * Math.sin(phi) };
  ctx.beginPath(); ctx.arc(m.x, m.y, 6, 0, 7); dolgu(ctx, TC.konum);
  ctx.beginPath(); ctx.arc(C.x, C.y, 5, 0, 7); dolgu(ctx, TC.cizgi);
  ctx.restore();
}
function para(ctx, x, y, r = 13, alfa = 1) { bilye(ctx, x, y, r, TC.konum, { a: alfa }); }
const nokta = (p, d, u) => ({ x: p.x + d.x * u, y: p.y + d.y * u });

// ---------- Yandan görünüş ----------
const BX = 392, BY = 237;                              // yandan görünüşte blok merkezi
function yanSahne(ctx, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  levha(ctx, 132, 250, 320, 16);
  levha(ctx, 284, 266, 16, 84);
  levha(ctx, 236, 350, 112, 12);
  levha(ctx, BX - 20, BY - 13, 40, 26, { r: 4, renk: TC.konum, ic: 0.45 });
  ctx.restore();
  etk(ctx, "↻ ω", 282, 205, { renk: RENKLER.ink, italik: true, alfa: a, hiza: "right" });
  cizgi(ctx, 292, 160, 292, 250, TC.cizgi, 1.6, { alfa: 0.55 * a, kesik: [6, 6] });
  sayfaSimgesi(ctx, 520, 130, 14, true, RENKLER.hiz); etk(ctx, "v", 548, 130, { renk: RENKLER.hiz, italik: true, alfa: a });
}
function yanBolum(ctx, kare) {
  const p = kare.ilerleme("fbd");
  yanSahne(ctx);
  const A = yumusat(pencere(p, 0.1, 0.3)), Nn = yumusat(pencere(p, 0.25, 0.45)), F = yumusat(pencere(p, 0.5, 0.7));
  const ag = okE(ctx, BX, BY, { x: 0, y: 1 }, 56, RENKLER.agirlik, 5, A); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: A, ek: -2 });
  const nn = okE(ctx, BX, BY, { x: 0, y: -1 }, 56, RENKLER.normal, 5, Nn); okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: Nn });
  const f = okE(ctx, BX - 20, BY, { x: -1, y: 0 }, 70, RENKLER.surtunme, 6, F);
  etk(ctx, "f", BX - 55, BY - 22, { renk: RENKLER.surtunme, italik: true, alfa: F });
  const E = yumusat(pencere(p, 0.35, 0.55));            // kayma eğilimi: dışa
  ctx.save(); ctx.globalAlpha = 0.85 * E; kesikli(ctx, [6, 5], () => okE(ctx, BX + 22, BY, { x: 1, y: 0 }, 50, RENKLER.ink, 4, 1)); ctx.restore();
  etk(ctx, "kayma eğilimi", BX + 84, BY - 32, { renk: RENKLER.ink, kalin: false, alfa: E });
  satir(ctx, "düşeyde: *N* = *m*·*g*", 20, 30, { alfa: Nn, renk: RENKLER.normal });
  satir(ctx, "yatayda: statik sürtünme *f* = *F*ₘ", 20, 62, { alfa: yumusat(pencere(p, 0.7, 0.9)), renk: RENKLER.surtunme });
}
const W_F = { w0: 1, w1: 1.7 };
function hizliBolum(ctx, kare) {
  const p = kare.ilerleme("faster"), w = W_F.w0 + (W_F.w1 - W_F.w0) * p, f0 = 30, fu = f0 * w * w, flim = f0 * W_F.w1 * W_F.w1;
  yanSahne(ctx);
  const ag = okE(ctx, BX, BY, { x: 0, y: 1 }, 56, RENKLER.agirlik, 5); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { ek: -2 });
  const nn = okE(ctx, BX, BY, { x: 0, y: -1 }, 56, RENKLER.normal, 5); okEtiketi(ctx, "N", nn, RENKLER.normal);
  const f = okE(ctx, BX - 20, BY, { x: -1, y: 0 }, fu - 20 + 20, RENKLER.surtunme, 6);
  etk(ctx, "f", BX - 20 - (fu - 20) / 2 - 20, BY - 22, { renk: RENKLER.surtunme, italik: true });
  const lx = BX - flim;                                   // sınır işareti: *k*ₛ·m·g
  kesikli(ctx, [6, 5], () => { ctx.beginPath(); ctx.moveTo(lx, BY - 50); ctx.lineTo(lx, BY + 12); tebesirCiz(ctx, RENKLER.surtunme, 3.5); });
  etk(ctx, "*k*ₛ·m·g", lx + 6, BY - 62, { hiza: "left", renk: RENKLER.surtunme });
  satir(ctx, "*ω* artar: *f* = *m*·*ω*²·*r* büyür", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.surtunme });
  satir(ctx, "en çok *k*ₛ·*m*·*g* olabilir", 20, 62, { alfa: yumusat(pencere(p, 0.6, 0.85)), renk: RENKLER.surtunme });
}

// ---------- Üstten görünüş evreleri ----------
function ustSahne(ctx, phi) { tablaUst(ctx, phi); }
/** Cismin silik izi: çember üzerinde geçilen yay, kaydıysa teğet yol. */
function iz(ctx, r, a0, d) {
  yorunge(ctx, yay(C, r, 0, 2 * Math.PI), Math.abs(d.psi - a0) > 0.02 ? yay(C, r, a0, a0 + Math.min(d.psi - a0, 2 * Math.PI)) : null);
}
function kopmaIzi(ctx, d, b) { kalem(ctx, [[C.x + d.kx, C.y + d.ky], [b.x, b.y]], alfaRenk(TC.hiz, 0.6), 2); }
const W_S = 1.2;
function donusBolum(ctx, kare) {
  const p = kare.ilerleme("spin"), t = p * SURE.spin, phi = 0.4 + W_S * t, r = 75;
  ustSahne(ctx, phi);
  const psi = -0.6 + W_S * t, b = daireKonum(psi, r, C), hy = hizYonu(psi), my = merkezYonu(psi);
  iz(ctx, r, -0.6, { psi });
  para(ctx, b.x, b.y);
  const v = okE(ctx, b.x, b.y, hy, 58, RENKLER.hiz, 5, yumusat(pencere(p, 0.05, 0.25))); okEtiketi(ctx, "v", v, RENKLER.hiz, { alfa: yumusat(pencere(p, 0.1, 0.3)) });
  okE(ctx, b.x, b.y, my, 58, RENKLER.merkezci, 5, yumusat(pencere(p, 0.3, 0.5)));
  etk(ctx, "aₘ", b.x + my.x * 36 - hy.x * 24, b.y + my.y * 36 - hy.y * 24, { renk: RENKLER.merkezci, italik: true, alfa: yumusat(pencere(p, 0.35, 0.55)) });
  satir(ctx, "cisim tablayla birlikte döner", 20, 30, { alfa: yumusat(pencere(p, 0, 0.2)), renk: RENKLER.ink });
  satir(ctx, "hız teğet, ivme merkeze: *a*ₘ = *ω*²·*r*", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.merkezci });
}
const KAYMA = { r: 75, a0: -1.86, ts: 1.2, w: 1.3, duz: 1.4 };
function kaymaBolum(ctx, kare) {
  const p = kare.ilerleme("slip"), t = p * SURE.slip, phi = 0.4 + KAYMA.w * t;
  ustSahne(ctx, phi);
  const d = cisim(t, { r: KAYMA.r, a0: KAYMA.a0, faz: (x) => KAYMA.w * x, omega: () => KAYMA.w, ts: KAYMA.ts, duz: KAYMA.duz });
  const b = { x: C.x + d.dx, y: C.y + d.dy };
  iz(ctx, KAYMA.r, KAYMA.a0, d);
  if (d.kopuk) kopmaIzi(ctx, d, b);
  para(ctx, b.x, b.y);
  const v = okE(ctx, b.x, b.y, d.yon, 52, RENKLER.hiz, 5); okEtiketi(ctx, "v", v, RENKLER.hiz);
  if (!d.kopuk) okE(ctx, b.x, b.y, merkezYonu(d.psi), 36, RENKLER.surtunme, 5);
  const k = d.kopuk ? yumusat(pencere(t, KAYMA.ts, KAYMA.ts + 0.5)) : 0;
  satir(ctx, "*f* sınırı aştı: sürtünme yetmez", 20, 30, { alfa: k, renk: RENKLER.gerilme });
  satir(ctx, "cisim tablaya göre dışa kayar", 20, 62, { alfa: yumusat(pencere(t, KAYMA.ts + 0.8, KAYMA.ts + 1.4)), renk: RENKLER.hiz });
  satir(ctx, "*f* ≤ *k*ₛ·*m*·*g*: kayma yok", 20, 30, { alfa: 1 - Math.min(1, k * 3), renk: RENKLER.surtunme });
}
const RAD = { r: [45, 90], a0: -3.05, ...artan(0.5, 0.75 / SURE.radius), wSinir: [Math.SQRT2, 1] };
function yaricapBolum(ctx, kare) {
  const p = kare.ilerleme("radius"), t = p * SURE.radius, art = artan(0.5, 0.75 / SURE.radius);
  ustSahne(ctx, 0.4 + art.faz(t));
  const tsB = kaymaAni(0.5, 0.75 / SURE.radius, 1);
  const coins = [
    { r: 45, a0: RAD.a0 + Math.PI, ts: null, ad: "r" },
    { r: 90, a0: RAD.a0, ts: tsB, ad: "2r" },
  ];
  for (const q of coins) {
    const d = cisim(t, { r: q.r, a0: q.a0, faz: art.faz, omega: art.omega, ts: q.ts, duz: 1.3 });
    const b = { x: C.x + d.dx, y: C.y + d.dy };
    iz(ctx, q.r, q.a0, d); if (d.kopuk) kopmaIzi(ctx, d, b);
    para(ctx, b.x, b.y);
    const w = art.omega(t);
    if (!d.kopuk) {
      const len = 0.6 * w * w * q.r, my = merkezYonu(d.psi);
      okE(ctx, b.x, b.y, my, len, RENKLER.surtunme, 5);
      etk(ctx, q.ad, b.x - my.x * 28, b.y - my.y * 28, { renk: RENKLER.ink, italik: true });
    } else okE(ctx, b.x, b.y, d.yon, 46, RENKLER.hiz, 5);
  }
  satir(ctx, "aynı *ω*: *f* = *m*·*ω*²·*r*, *r* büyük → *f* büyük", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.surtunme });
  satir(ctx, "uzaktaki cisim önce kayar", 20, 62, { alfa: yumusat(pencere(p, 0.72, 0.9)), renk: RENKLER.gerilme });
  satir(ctx, "*ω*ₘₐₓ = √(*k*ₛ·*g* / *r*)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.85, 1)), renk: RENKLER.ink });
}
function kutleBolum(ctx, kare) {
  const p = kare.ilerleme("mass"), t = p * SURE.mass, art = artan(0.6, 0.7 / SURE.mass), ts = kaymaAni(0.6, 0.7 / SURE.mass, 1.0);
  ustSahne(ctx, 0.4 + art.faz(t));
  const coins = [{ m: 1, a0: -2.585, ad: "m", rr: 11 }, { m: 2, a0: -2.585 + Math.PI, ad: "2m", rr: 16 }];
  for (const q of coins) {
    const d = cisim(t, { r: 80, a0: q.a0, faz: art.faz, omega: art.omega, ts, duz: 1.1 });
    const b = { x: C.x + d.dx, y: C.y + d.dy }, w = art.omega(t);
    iz(ctx, 80, q.a0, d); if (d.kopuk) kopmaIzi(ctx, d, b);
    para(ctx, b.x, b.y, q.rr);
    if (!d.kopuk) {
      const my = merkezYonu(d.psi);
      okE(ctx, b.x, b.y, my, 0.5 * q.m * w * w * 80, RENKLER.surtunme, 5);
      etk(ctx, q.ad, b.x - my.x * 30, b.y - my.y * 30, { renk: RENKLER.ink, italik: true });
    } else okE(ctx, b.x, b.y, d.yon, 46, RENKLER.hiz, 5);
  }
  satir(ctx, "*f* ve sınır *m* ile artar; *m* sadeleşir", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.surtunme });
  satir(ctx, "ikisi aynı *ω*'da kayar", 20, 62, { alfa: yumusat(pencere(p, 0.65, 0.85)), renk: RENKLER.gerilme });
  satir(ctx, "*ω*ₘₐₓ kütleye bağlı değil", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.85, 1)), renk: RENKLER.ink });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "spin": donusBolum(ctx, kare); break;
    case "fbd": yanBolum(ctx, kare); break;
    case "faster": hizliBolum(ctx, kare); break;
    case "slip": kaymaBolum(ctx, kare); break;
    case "radius": yaricapBolum(ctx, kare); break;
    case "mass": kutleBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
