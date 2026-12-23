// `cylinderCircularTeknik` sahnesi: `cylinderCircular`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Dönen silindirin duvarında cisim (kazan, ölüm kuyusu). Model, evreler ve metinler cylinderCircular.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, yorunge, taraliBlok } from "../anim/teknikCizim.js";
import { RENKLER, konum as konumDaire, hizYonu, merkezYonu, etk, satir, okE, okEtiketi, sayfaSimgesi, arkaZemin, dolgu, cizgi, levha, yay, cemberYolu } from "./horizontalCircleTeknik.js";
const OMEGA = 1.2; // üstten görünüşte gösterim açısal hızı (cylinderCircular.js ile aynı)
import { fazlar, normal } from "./cylinderCircular.js";
export { fazlar };

// ---------- Çizim ----------
const AX = 292, DUV_IC = 110;                           // yandan görünüş: eksen ve iç duvarın eksenden uzaklığı
const DUV_SAG = AX + DUV_IC, DUV_SOL = AX - DUV_IC, UST = 88, ALT = 345;
const MG = 60, KAPPA = 0.85;                            // m·g oku (px); *k*·N çubuk çarpanı (*k*·N = KAPPA·N_uzunluk)

function elipsYay(cy, a0, a1) { return Array.from({ length: 33 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 32; return [AX + 62 * Math.cos(a), cy + 13 * Math.sin(a)]; }); }
function silindirYan(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  cizgi(ctx, 0, ALT, 585, ALT, TC.cizgi, 1.8);
  for (const x of [DUV_SOL - 16, DUV_SAG]) taraliBlok(ctx, x, UST, 16, ALT - UST);
  cizgi(ctx, AX, UST + 30, AX, ALT, alfaRenk(TC.cizgi, 0.55), 1.4, { kesik: [8, 8] });
  // dönme yönü: eğik çemberin ön (alt) yayı sağa
  kalem(ctx, elipsYay(UST + 8, 0.12 * Math.PI, 0.88 * Math.PI), TC.cizgi, 2);
  const ex = AX + 62 * Math.cos(0.12 * Math.PI), ey = UST + 8 + 13 * Math.sin(0.12 * Math.PI);
  ctx.beginPath(); ctx.moveTo(ex + 3, ey + 9); ctx.lineTo(ex - 4, ey - 6); ctx.lineTo(ex + 12, ey - 3); ctx.closePath(); dolgu(ctx, TC.cizgi);
  etk(ctx, "ω", AX, UST + 42, { italik: true });
  ctx.restore();
}
function kutu(ctx, x, y, s) { levha(ctx, x - s / 2, y - s / 2, s, s, { r: 5, ic: 0.14 }); }

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("topview"), th = OMEGA * 4.5 * p, c = { x: 292, y: 225 }, Rn = 92;
  const f = (a, b) => yumusat(pencere(p, a, b));
  // dönen duvar: halka ve radyal çizgiler
  ctx.save(); ctx.beginPath(); ctx.moveTo(c.x + 122, c.y); ctx.arc(c.x, c.y, 122, 0, Math.PI * 2); ctx.moveTo(c.x + 106, c.y); ctx.arc(c.x, c.y, 106, 0, Math.PI * 2, true); ctx.fillStyle = alfaRenk(TC.cizgi, 0.1); ctx.fill("evenodd"); ctx.restore();
  for (const rr of [106, 122]) kalem(ctx, yay(c, rr, 0, 2 * Math.PI), TC.cizgi, 1.8);
  for (let k = 0; k < 24; k++) { const a = th + k * Math.PI / 12; cizgi(ctx, c.x + 108 * Math.cos(a), c.y - 108 * Math.sin(a), c.x + 120 * Math.cos(a), c.y - 120 * Math.sin(a), alfaRenk(TC.cizgi, 0.6), 1.5); }
  cemberYolu(ctx, c, Rn, 0, th);
  const b = konumDaire(th, Rn, c), hy = hizYonu(th), my = merkezYonu(th);
  ctx.beginPath(); ctx.arc(c.x, c.y, 4, 0, 7); dolgu(ctx, TC.cizgi);
  kutu(ctx, b.x, b.y, 24);
  okE(ctx, b.x, b.y, hy, 50, RENKLER.hiz, 5, f(0, 0.2));
  okEtiketi(ctx, "v", { x: b.x + hy.x * 50, y: b.y + hy.y * 50, d: hy }, RENKLER.hiz, { alfa: f(0.1, 0.3), ek: 6 });
  const n = okE(ctx, b.x, b.y, my, 56, RENKLER.normal, 5, f(0.2, 0.4));
  etk(ctx, "N", b.x + my.x * 30 - hy.x * 22, b.y + my.y * 30 - hy.y * 22, { renk: RENKLER.normal, italik: true, alfa: f(0.3, 0.5) });
  satir(ctx, "duvar cismi merkeze iter", 20, 30, { alfa: f(0.3, 0.5), renk: RENKLER.normal });
  satir(ctx, "*N* = *F*ₘ = *m*·*v*² / *r*", 20, 62, { alfa: f(0.55, 0.8), renk: RENKLER.merkezci });
}

function yanBolum(ctx, kare) {
  const p = kare.ilerleme("sideview"), f = (a, b) => yumusat(pencere(p, a, b));
  silindirYan(ctx); const x = DUV_SAG - 14, y = 215;
  kutu(ctx, x, y, 28);
  const ag = okE(ctx, x - 10, y, { x: 0, y: 1 }, MG, RENKLER.agirlik, 5, f(0.1, 0.3));
  etk(ctx, "m·g", x - 44, y + MG - 8, { renk: RENKLER.agirlik, italik: true, alfa: f(0.15, 0.35) });
  okE(ctx, x + 10, y, { x: 0, y: -1 }, MG, RENKLER.surtunme, 5, f(0.3, 0.5));
  etk(ctx, "f", x + 24, y - MG + 6, { renk: RENKLER.surtunme, italik: true, alfa: f(0.35, 0.55) });
  okE(ctx, x - 14, y, { x: -1, y: 0 }, 90, RENKLER.normal, 5, f(0.55, 0.75));
  etk(ctx, "N", x - 100, y - 20, { renk: RENKLER.normal, italik: true, alfa: f(0.6, 0.8) });
  const vv = f(0.75, 0.9); if (vv > 0) { ctx.save(); ctx.globalAlpha = vv; sayfaSimgesi(ctx, 335, 150, 14, true, RENKLER.hiz); ctx.restore(); etk(ctx, "v", 362, 150, { renk: RENKLER.hiz, italik: true, alfa: vv }); }
  satir(ctx, "düşeyde: *f* = *m*·*g*  (statik sürtünme)", 20, 30, { alfa: f(0.3, 0.55), renk: RENKLER.surtunme });
  satir(ctx, "yatayda: *N* = *F*ₘ = *m*·*ω*²·*r*", 20, 62, { alfa: f(0.6, 0.85), renk: RENKLER.normal });
}

function bars(ctx, mu, alfa) {
  const taban = 330;
  ctx.save(); ctx.globalAlpha = alfa;
  levha(ctx, 28, taban - MG, 40, MG, { renk: RENKLER.agirlik, ic: 0.55 });
  const h = Math.max(1, mu); levha(ctx, 86, taban - h, 40, h, { renk: RENKLER.surtunme, ic: 0.55 });
  cizgi(ctx, 20, taban - MG, 136, taban - MG, RENKLER.agirlik, 1.8, { kesik: [6, 5] });
  cizgi(ctx, 20, taban, 136, taban, TC.cizgi, 2);
  ctx.restore();
  etk(ctx, "m·g", 48, taban + 22, { renk: RENKLER.agirlik, italik: true, alfa });
  etk(ctx, "*k*·N", 106, taban + 22, { renk: RENKLER.surtunme, italik: true, alfa });
}

function hizliBolum(ctx, kare) {
  const p = kare.ilerleme("faster"), f = (a, b) => yumusat(pencere(p, a, b));
  silindirYan(ctx); const x = DUV_SAG - 14, y = 215;
  const Nu = 90 + 40 * f(0.15, 0.7);
  kutu(ctx, x, y, 28);
  okE(ctx, x - 10, y, { x: 0, y: 1 }, MG, RENKLER.agirlik, 5, 1); etk(ctx, "m·g", x - 44, y + MG - 8, { renk: RENKLER.agirlik, italik: true });
  okE(ctx, x + 10, y, { x: 0, y: -1 }, MG, RENKLER.surtunme, 5, 1); etk(ctx, "f", x + 24, y - MG + 6, { renk: RENKLER.surtunme, italik: true });
  okE(ctx, x - 14, y, { x: -1, y: 0 }, Nu, RENKLER.normal, 5, 1); etk(ctx, "N", x - 14 - Nu - 22, y - 4, { renk: RENKLER.normal, italik: true });
  bars(ctx, KAPPA * Nu, f(0, 0.1));
  satir(ctx, "*ω* artar: *N* = *m*·*ω*²·*r* artar", 20, 30, { alfa: f(0.1, 0.3) });
  satir(ctx, "*k*·*N* ≥ *m*·*g* ⇒ düşmez", 20, 62, { alfa: f(0.55, 0.8), renk: RENKLER.surtunme });
  satir(ctx, "*ω* ≥ √(*g* / (*k*·*r*))", 20, 94, { alfa: f(0.8, 1), renk: RENKLER.merkezci });
}

function kaymaBolum(ctx, kare) {
  const p = kare.ilerleme("slip"), f = (a, b) => yumusat(pencere(p, a, b));
  silindirYan(ctx); const x = DUV_SAG - 14, y = 215 + 95 * f(0.3, 1) ** 2;
  const Nu = 50;
  yorunge(ctx, [[x, 215], [x, 310]], y > 216 ? [[x, 215], [x, y]] : null, TC.hiz);
  kutu(ctx, x, y, 28);
  okE(ctx, x - 10, y, { x: 0, y: 1 }, MG, RENKLER.agirlik, 5, 1); etk(ctx, "m·g", x - 44, y + MG - 8, { renk: RENKLER.agirlik, italik: true });
  okE(ctx, x + 10, y, { x: 0, y: -1 }, KAPPA * Nu, RENKLER.surtunme, 5, 1); etk(ctx, "f", x + 24, y - KAPPA * Nu + 6, { renk: RENKLER.surtunme, italik: true });
  okE(ctx, x - 14, y, { x: -1, y: 0 }, Nu, RENKLER.normal, 5, 1); etk(ctx, "N", x - 14 - Nu - 22, y - 4, { renk: RENKLER.normal, italik: true });
  const ok2 = f(0.2, 0.4);
  if (ok2 > 0) { ctx.save(); ctx.globalAlpha = ok2; okE(ctx, x + 40, 160, { x: 0, y: 1 }, 40 * f(0.3, 1), RENKLER.hiz, 4, 1); ctx.restore(); etk(ctx, "kayma", x + 90, 180, { renk: RENKLER.hiz, alfa: ok2 }); }
  bars(ctx, KAPPA * Nu, 1);
  satir(ctx, "*ω* küçük: *N* küçük", 20, 30, { alfa: f(0, 0.2) });
  satir(ctx, "*k*·*N* < *m*·*g*: duvarda kayar", 20, 62, { alfa: f(0.25, 0.5), renk: RENKLER.surtunme });
}

function kutleBolum(ctx, kare) {
  const p = kare.ilerleme("mass"), f = (a, b) => yumusat(pencere(p, a, b));
  silindirYan(ctx);
  const x = DUV_SAG - 14;
  const durum = [{ y: 150, s: 22, k: 0.5, ad: "hafif" }, { y: 262, s: 38, k: 1, ad: "ağır" }];
  for (const [i, d] of durum.entries()) {
    const a = f(0.05 + i * 0.15, 0.3 + i * 0.15);
    kutu(ctx, x, d.y, d.s);
    okE(ctx, x - 8, d.y, { x: 0, y: 1 }, MG * d.k, RENKLER.agirlik, 4, a);
    okE(ctx, x + 8, d.y, { x: 0, y: -1 }, MG * d.k, RENKLER.surtunme, 4, a);
    okE(ctx, x - 14, d.y, { x: -1, y: 0 }, 90 * d.k, RENKLER.normal, 4, a);
    etk(ctx, d.ad, x - 14 - 90 * d.k - 34, d.y + (i ? 24 : -22), { alfa: a, kalin: false, renk: RENKLER.ikincil });
  }
  satir(ctx, "*k*·*m*·*ω*²·*r* ≥ *m*·*g*: *m* sadeleşir", 20, 30, { alfa: f(0.5, 0.75) });
  satir(ctx, "*ω* ≥ √(*g* / (*k*·*r*)): kütleden bağımsız", 20, 62, { alfa: f(0.75, 1), renk: RENKLER.merkezci });
}

function olumBolum(ctx, kare) {
  const p = kare.ilerleme("wallOfDeath"), f = (a, b) => yumusat(pencere(p, a, b));
  silindirYan(ctx);
  // motosiklet ve sürücü (arkadan): lastik duvara değer, gövde eksene doğru uzanır
  const xw = DUV_SAG, y = 230;
  levha(ctx, xw - 58, y - 6, 58, 13, { r: 5, ic: 0.35 });        // lastik (kenar görünüşü)
  levha(ctx, xw - 84, y - 9, 30, 19, { r: 5 });                   // gövde
  levha(ctx, xw - 130, y - 12, 52, 22, { r: 10 });                // sürücü
  ctx.beginPath(); ctx.arc(xw - 142, y - 1, 11, 0, 7); dolgu(ctx, TC.alt); dolgu(ctx, alfaRenk(TC.cizgi, 0.14)); tebesirCiz(ctx, TC.cizgi, 1.8); // kask
  const cx = xw - 70;
  okE(ctx, cx - 18, y, { x: 0, y: 1 }, MG, RENKLER.agirlik, 5, f(0.1, 0.3));
  etk(ctx, "m·g", cx - 54, y + MG - 4, { renk: RENKLER.agirlik, italik: true, alfa: f(0.15, 0.35) });
  okE(ctx, cx + 18, y, { x: 0, y: -1 }, MG, RENKLER.surtunme, 5, f(0.3, 0.5));
  etk(ctx, "f", cx + 36, y - MG + 6, { renk: RENKLER.surtunme, italik: true, alfa: f(0.35, 0.55) });
  okE(ctx, xw - 8, y - 20, { x: -1, y: 0 }, 70, RENKLER.normal, 5, f(0.5, 0.7));
  etk(ctx, "N", xw - 104, y - 42, { renk: RENKLER.normal, italik: true, alfa: f(0.55, 0.75) });
  const vv = f(0.7, 0.85); if (vv > 0) { sayfaSimgesi(ctx, 232, 150, 14, true, RENKLER.hiz); etk(ctx, "v", 258, 150, { renk: RENKLER.hiz, italik: true, alfa: vv }); }
  satir(ctx, "ölüm kuyusu: duvar–lastik sürtünmesi", 20, 30, { alfa: f(0.3, 0.55), renk: RENKLER.surtunme });
  satir(ctx, "*f* = *m*·*g*,  *N* = *F*ₘ", 20, 62, { alfa: f(0.6, 0.85), renk: RENKLER.normal });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "topview": ustBolum(ctx, kare); break;
    case "sideview": yanBolum(ctx, kare); break;
    case "faster": hizliBolum(ctx, kare); break;
    case "slip": kaymaBolum(ctx, kare); break;
    case "mass": kutleBolum(ctx, kare); break;
    case "wallOfDeath": olumBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
