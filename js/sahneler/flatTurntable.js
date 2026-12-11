// `flatTurntable` sahnesi (12. sınıf, Düzgün Çembersel Hareket): yatay dönen tabla üzerinde cisim (madeni para / blok).
// Yalnızca web (Swift yok). Evreler: üstten görünüş (cisim tablayla döner), yandan serbest cisim diyagramı (sürtünme = merkezcil
// kuvvet), ω artınca sürtünme ∝ ω² ve sınır μₛ·m·g, sınır aşılınca cisim kayar, merkezden uzaktaki önce kayar, kütle sadeleşir.
// Yön kuralları (elle doğrulandı; üstten görünüşte çember SYT, x sağ, y aşağı):
//  * konum = (cx + r cosψ, cy − r sinψ); hız yönü (−sinψ, −cosψ) teğet; merkeze yön (−cosψ, +sinψ).
//  * Cisim tablaya göre kayma eğiliminde DIŞA (merkezden uzağa) hareket etmek ister → statik sürtünme tabladan cisme, MERKEZE doğru.
//    Merkezcil kuvvetin tek kaynağı statik sürtünmedir: f = Fₘ = m·ω²·r ≤ μₛ·m·g.
//  * Yandan görünüş: izleyici güneyde; doğudaki cisim kuzeye gider = sayfanın İÇİNE (⊗); merkez (eksen) solda → f SOLA.
//  * Sınır: m·ω²·r = μₛ·m·g  ⇒  ωₘₐₓ = √(μₛ·g / r); m sadeleşir, r büyüdükçe ωₘₐₓ küçülür (r ×2 → ωₘₐₓ ÷ √2).
//  * Sınır aşılınca f artık yetmez: cisim teğet doğrultuda (dünyaya göre düz gider), tablaya göre dışa kayar.
import { RENK, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, sayfaSimgesi, konum as daireKonum, hizYonu, merkezYonu } from "./horizontalCircle.js";

export const fazlar = [
  { name: "spin", duration: 4.5 },
  { name: "fbd", duration: 5 },
  { name: "faster", duration: 5 },
  { name: "slip", duration: 5 },
  { name: "radius", duration: 5.5 },
  { name: "mass", duration: 5 },
];
const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Model (saf işlevler) ----------
/** Gereken statik sürtünme (= merkezcil kuvvet): m·ω²·r. */
export const gerekenSurtunme = (m, omega, r) => m * omega * omega * r;
/** Sürtünme sınırı: μₛ·m·g. */
export const surtunmeSiniri = (mu, m, g) => mu * m * g;
/** Sınır açısal hız: ωₘₐₓ = √(μₛ·g / r). */
export const omegaSinir = (mu, g, r) => Math.sqrt((mu * g) / r);
/** Cisim tablayla birlikte döner mi: m·ω²·r ≤ μₛ·m·g. */
export const kalirMi = (m, omega, r, mu, g = 10) => gerekenSurtunme(m, omega, r) <= surtunmeSiniri(mu, m, g) + 1e-12;
/**
 * Cismin dünyaya göre konumu (merkeze göre dx, dy). faz(t): tabla açısı (rad), omega(t): açısal hız (rad/s).
 * ts: kayma anı (null → hiç kaymaz); kayınca teğet doğrultuda ω(ts)·r hızıyla en çok duz saniye gider.
 */
export function cisim(t, { r, a0, faz, omega, ts = null, duz = 1.4 }) {
  if (ts == null || t < ts) { const psi = a0 + faz(t); return { kopuk: false, psi, dx: r * Math.cos(psi), dy: -r * Math.sin(psi), yon: hizYonu(psi) }; }
  const psi = a0 + faz(ts), y = hizYonu(psi), v = omega(ts) * r, tau = Math.min(t - ts, duz);
  const px = r * Math.cos(psi), py = -r * Math.sin(psi);
  return { kopuk: true, psi, dx: px + y.x * v * tau, dy: py + y.y * v * tau, yon: y, kx: px, ky: py };
}
/** Doğrusal artan ω: ω(t) = w0 + k·t; açı = w0·t + k·t²/2. */
export const artan = (w0, k) => ({ omega: (t) => w0 + k * t, faz: (t) => w0 * t + (k * t * t) / 2 });
/** Kayma anı: ω(t) = w0 + k·t = wSinir. */
export const kaymaAni = (w0, k, wSinir) => (wSinir - w0) / k;

// ---------- Çizim ----------
const C = { x: 292, y: 225 }, RD = 112;                 // tabla merkezi ve yarıçapı (üstten görünüş)
const ALTIN = "#D9B44A", ALTIN_KENAR = "#8A6D1C";

function tablaUst(ctx, phi, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.arc(C.x, C.y, RD, 0, 7); ctx.fillStyle = "#DDE1E6"; ctx.fill(); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 3; ctx.stroke();
  for (let k = 0; k < 3; k++) {                         // dönen paylar: tablanın döndüğü görülsün
    const a = phi + (k * 2 * Math.PI) / 3; ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(C.x + RD * Math.cos(a), C.y - RD * Math.sin(a)); ctx.strokeStyle = "rgba(125,133,143,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  }
  const m = { x: C.x + (RD - 10) * Math.cos(phi), y: C.y - (RD - 10) * Math.sin(phi) };
  ctx.beginPath(); ctx.arc(m.x, m.y, 7, 0, 7); ctx.fillStyle = RENKLER.agirlik; ctx.fill();
  ctx.beginPath(); ctx.arc(C.x, C.y, 5, 0, 7); ctx.fillStyle = RENKLER.ink; ctx.fill();
  ctx.restore();
}
function para(ctx, x, y, r = 13, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = ALTIN; ctx.fill(); ctx.strokeStyle = ALTIN_KENAR; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
const zeminUst = (ctx) => { yuvarlakDikdortgen(ctx, 12, 66, 561, 317, 10); ctx.fillStyle = RENKLER.masa; ctx.fill(); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 2; ctx.stroke(); };
const nokta = (p, d, u) => ({ x: p.x + d.x * u, y: p.y + d.y * u });

// ---------- Yandan görünüş ----------
const BX = 392, BY = 237;                              // yandan görünüşte blok merkezi
function yanSahne(ctx, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = "#DDE1E6"; ctx.fillRect(132, 250, 320, 16); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1.5; ctx.strokeRect(132, 250, 320, 16);
  ctx.fillStyle = RENK.celikAlt; ctx.fillRect(284, 266, 16, 84); ctx.strokeStyle = "#5C646E"; ctx.strokeRect(284, 266, 16, 84);
  ctx.fillStyle = "#B8BEC6"; ctx.fillRect(236, 350, 112, 12);
  yuvarlakDikdortgen(ctx, BX - 20, BY - 13, 40, 26, 4); ctx.fillStyle = ALTIN; ctx.fill(); ctx.strokeStyle = ALTIN_KENAR; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  etk(ctx, "↻ ω", 282, 205, { renk: RENKLER.ink, italik: true, alfa: a, hiza: "right" });
  kesikli(ctx, [6, 6], () => { ctx.save(); ctx.globalAlpha = 0.55 * a; ctx.beginPath(); ctx.moveTo(292, 160); ctx.lineTo(292, 250); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); });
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
  const lx = BX - flim;                                   // sınır işareti: μₛ·m·g
  kesikli(ctx, [6, 5], () => { ctx.beginPath(); ctx.moveTo(lx, BY - 50); ctx.lineTo(lx, BY + 12); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 3.5; ctx.stroke(); });
  etk(ctx, "μₛ·m·g", lx + 6, BY - 62, { hiza: "left", renk: RENKLER.surtunme });
  satir(ctx, "*ω* artar: *f* = *m*·*ω*²·*r* büyür", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.surtunme });
  satir(ctx, "en çok *μ*ₛ·*m*·*g* olabilir", 20, 62, { alfa: yumusat(pencere(p, 0.6, 0.85)), renk: RENKLER.surtunme });
}

// ---------- Üstten görünüş evreleri ----------
function ustSahne(ctx, phi) { zeminUst(ctx); tablaUst(ctx, phi); }
const W_S = 1.2;
function donusBolum(ctx, kare) {
  const p = kare.ilerleme("spin"), t = p * SURE.spin, phi = 0.4 + W_S * t, r = 75;
  ustSahne(ctx, phi);
  const psi = -0.6 + W_S * t, b = daireKonum(psi, r, C), hy = hizYonu(psi), my = merkezYonu(psi);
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
  if (d.kopuk) {
    const ey = { x: C.x + d.kx, y: C.y + d.ky };
    ctx.save(); ctx.globalAlpha = 0.6; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(ey.x, ey.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore();
  }
  para(ctx, b.x, b.y);
  const v = okE(ctx, b.x, b.y, d.yon, 52, RENKLER.hiz, 5); okEtiketi(ctx, "v", v, RENKLER.hiz);
  if (!d.kopuk) okE(ctx, b.x, b.y, merkezYonu(d.psi), 36, RENKLER.surtunme, 5);
  const k = d.kopuk ? yumusat(pencere(t, KAYMA.ts, KAYMA.ts + 0.5)) : 0;
  satir(ctx, "*f* sınırı aştı: sürtünme yetmez", 20, 30, { alfa: k, renk: RENKLER.gerilme });
  satir(ctx, "cisim tablaya göre dışa kayar", 20, 62, { alfa: yumusat(pencere(t, KAYMA.ts + 0.8, KAYMA.ts + 1.4)), renk: RENKLER.hiz });
  satir(ctx, "*f* ≤ *μ*ₛ·*m*·*g*: kayma yok", 20, 30, { alfa: 1 - Math.min(1, k * 3), renk: RENKLER.surtunme });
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
    if (d.kopuk) { ctx.save(); ctx.globalAlpha = 0.6; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(C.x + d.kx, C.y + d.ky); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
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
  satir(ctx, "*ω*ₘₐₓ = √(*μ*ₛ·*g* / *r*)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.85, 1)), renk: RENKLER.ink });
}
function kutleBolum(ctx, kare) {
  const p = kare.ilerleme("mass"), t = p * SURE.mass, art = artan(0.6, 0.7 / SURE.mass), ts = kaymaAni(0.6, 0.7 / SURE.mass, 1.0);
  ustSahne(ctx, 0.4 + art.faz(t));
  const coins = [{ m: 1, a0: -2.585, ad: "m", rr: 11 }, { m: 2, a0: -2.585 + Math.PI, ad: "2m", rr: 16 }];
  for (const q of coins) {
    const d = cisim(t, { r: 80, a0: q.a0, faz: art.faz, omega: art.omega, ts, duz: 1.1 });
    const b = { x: C.x + d.dx, y: C.y + d.dy }, w = art.omega(t);
    if (d.kopuk) { ctx.save(); ctx.globalAlpha = 0.6; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(C.x + d.kx, C.y + d.ky); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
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
export const model = { gerekenSurtunme, surtunmeSiniri, omegaSinir, kalirMi, cisim, artan, kaymaAni };
