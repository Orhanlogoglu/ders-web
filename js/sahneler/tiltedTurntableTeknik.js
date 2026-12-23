// `tiltedTurntableTeknik` sahnesi: `tiltedTurntable`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Eğimli (çanak) tabla, yan kesit. Model, evreler ve metinler tiltedTurntable.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, yorunge } from "../anim/teknikCizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, sayfaSimgesi, arkaZemin, dolgu, cizgi, levha, yay, saydam } from "./horizontalCircleTeknik.js";
import { fazlar, yuzeyYonu, dikYon } from "./tiltedTurntable.js";
export { fazlar };

export const TETA = (30 * Math.PI) / 180;
const T = yuzeyYonu(TETA), N = dikYon(TETA);
const AX = 250, V = { x: AX, y: 345 }, UZ = 230, SB = 150;      // eksen, çanak dibi, duvar uzunluğu, cismin konumu (yüzey boyunca)
const S = { x: V.x + SB * T.x, y: V.y + SB * T.y };
const CG = { x: S.x + N.x * 14, y: S.y + N.y * 14 };
const MG = 70;
const nokta = (a, d, u) => ({ x: a.x + d.x * u, y: a.y + d.y * u });
const yatay = { x: -1, y: 0 }, asagi = { x: 0, y: 1 }, yukari = { x: 0, y: -1 };

function canak(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa;
  const o = { x: -N.x, y: -N.y }, th = 16, bb = { x: V.x + UZ * T.x, y: V.y + UZ * T.y };   // o: duvarın dış (alt) yüzüne yön
  for (const ayna of [false, true]) {                            // sağ duvar ve eksene göre aynası
    ctx.save(); if (ayna) { ctx.translate(AX, 0); ctx.scale(-1, 1); ctx.translate(-AX, 0); }
    ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(bb.x, bb.y); ctx.lineTo(bb.x + o.x * th, bb.y + o.y * th); ctx.lineTo(V.x + o.x * th, V.y + o.y * th); ctx.closePath();
    dolgu(ctx, alfaRenk(TC.cizgi, 0.14)); tebesirCiz(ctx, TC.cizgi, 1.8); ctx.restore();
  }
  levha(ctx, AX - 8, V.y + 12, 16, 26); levha(ctx, AX - 50, V.y + 38, 100, 10);
  ctx.restore();
  cizgi(ctx, AX, 120, AX, V.y, TC.cizgi, 1.4, { kesik: [6, 6], alfa: 0.55 * alfa });
  // cismin silik yörüngesi: sabit yükseklikte yatay çember (yandan basık elips)
  const rr = CG.x - AX;
  saydam(ctx, alfa, () => yorunge(ctx, Array.from({ length: 73 }, (_, i) => [AX + rr * Math.cos(i * Math.PI / 36), CG.y - 0.14 * rr * Math.sin(i * Math.PI / 36)]), null, TC.hiz));
}
function donusOku(ctx, alfa) {
  const nk = Array.from({ length: 33 }, (_, i) => { const a = 0.2 * Math.PI - (1.15 * Math.PI * i) / 32; return [AX + 52 * Math.cos(a), 150 + 14 * Math.sin(a)]; });
  saydam(ctx, alfa, () => {
    kalem(ctx, nk, TC.cizgi, 2);
    const x = AX + 52 * Math.cos(1.05 * Math.PI), y = 150 + 14 * Math.sin(1.05 * Math.PI);
    ctx.beginPath(); ctx.moveTo(x - 10, y + 2); ctx.lineTo(x + 2, y - 10); ctx.lineTo(x + 8, y + 7); ctx.closePath(); dolgu(ctx, TC.cizgi);
  });
  etk(ctx, "ω", AX, 112, { renk: RENKLER.ink, italik: true, alfa });
}
function blok(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(S.x, S.y); ctx.rotate(-TETA);
  levha(ctx, -20, -28, 40, 28, { r: 4, renk: TC.konum, ic: 0.3 });
  ctx.restore();
}
function rCizgisi(ctx, alfa, mor) {
  if (!(alfa > 0)) return;
  cizgi(ctx, CG.x, CG.y, AX, CG.y, mor ? RENKLER.merkezci : TC.konum, 1.8, { kesik: [8, 6], alfa: alfa * (mor ? 0.6 : 0.8) });
  etk(ctx, "r", AX + 26, CG.y - 14, { renk: TC.konum, italik: true, alfa });
}
function aciIsareti(ctx, alfa) {
  if (!(alfa > 0)) return;
  cizgi(ctx, V.x, V.y, V.x + 110, V.y, TC.cizgi, 1.6, { kesik: [6, 6], alfa });
  saydam(ctx, alfa, () => kalem(ctx, yay(V, 80, 0, TETA), TC.konum, 2.2));
  etk(ctx, "θ", V.x + 98, V.y - 14, { renk: TC.konum, italik: true, alfa });
}
function hizIsareti(ctx, alfa) { sayfaSimgesi(ctx, CG.x + 105, CG.y + 20, 14, true, RENKLER.hiz); etk(ctx, "v", CG.x + 133, CG.y + 20, { renk: RENKLER.hiz, italik: true, alfa }); }
function gosterge(ctx, oran, alfa) {                            // ω / ωᵢ (0,5 … 1,5)
  if (!(alfa > 0)) return;
  const x0 = 430, w = 140, y = 360;
  ctx.save(); ctx.globalAlpha *= alfa;
  levha(ctx, x0, y - 9, w, 18, { r: 6, ic: 0.08, kal: 1.3 });
  levha(ctx, x0, y - 9, Math.max(8, (oran / 1.5) * w), 18, { r: 6, renk: RENKLER.hiz, ic: 0.7, kal: 1.4 });
  const tx = x0 + w / 1.5; cizgi(ctx, tx, y - 18, tx, y + 18, RENKLER.surtunme, 3);
  ctx.restore();
  etk(ctx, "ω", x0 - 18, y, { renk: RENKLER.hiz, italik: true, alfa });
  etk(ctx, "ωᵢ", x0 + w / 1.5, y - 28, { renk: RENKLER.surtunme, italik: true, alfa });
}
function temel(ctx, a) {
  canak(ctx); blok(ctx); donusOku(ctx, a.don ?? 1);
  const ag = okE(ctx, CG.x, CG.y, asagi, MG, RENKLER.agirlik, 5, a.ag); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: a.ag, ek: -2 });
  const nu = MG / Math.cos(TETA);
  const nn = okE(ctx, CG.x, CG.y, N, nu, RENKLER.normal, 5, a.n); okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: a.n, ek: -2 });
  if (a.bil > 0) {
    const b = a.bil, tip = nokta(CG, N, nu);
    ctx.save(); ctx.globalAlpha = 0.7 * b; cizgi(ctx, tip.x, tip.y, CG.x, tip.y, RENKLER.normal, 1.8, { kesik: [6, 6] }); cizgi(ctx, tip.x, tip.y, tip.x, CG.y, RENKLER.normal, 1.8, { kesik: [6, 6] }); ctx.restore();
    okE(ctx, CG.x + 7, CG.y, yukari, MG, RENKLER.normal, 4, 0.8 * b);
    okE(ctx, CG.x, CG.y, yatay, MG * Math.tan(TETA), RENKLER.merkezci, 6, b);
    etk(ctx, "N·cosθ", CG.x + 16, CG.y - 56, { hiza: "left", renk: RENKLER.normal, alfa: b });
    etk(ctx, "N·sinθ = Fₘ", tip.x - 6, CG.y + 22, { hiza: "right", renk: RENKLER.merkezci, alfa: yumusat(pencere(b, 0.4, 1)) });
  }
}
function surtunmeCiz(ctx, yon, p) {
  const fa = yumusat(pencere(p, 0.3, 0.55)), ea = yumusat(pencere(p, 0.1, 0.3)), L = 80;
  const d = { x: T.x * yon, y: T.y * yon }, tek = { x: -d.x, y: -d.y };
  const es = nokta(nokta(S, N, 12), T, 40 * -yon);
  ctx.save(); ctx.globalAlpha = 0.85 * ea; kesikli(ctx, [6, 5], () => okE(ctx, es.x, es.y, tek, 52, RENKLER.ink, 4, 1)); ctx.restore();
  const eu = nokta(es, tek, 52);
  etk(ctx, "kayma eğilimi", yon < 0 ? 575 : es.x + 50, yon < 0 ? eu.y - 26 : es.y + 28, { hiza: yon < 0 ? "right" : "left", renk: RENKLER.ink, kalin: false, alfa: ea });
  const f = okE(ctx, CG.x, CG.y, d, L, RENKLER.surtunme, 6, fa);
  etk(ctx, "f", f.x + d.x * 16, f.y + d.y * 16 + (yon < 0 ? 10 : -10), { renk: RENKLER.surtunme, italik: true, alfa: fa });
  const ba = yumusat(pencere(p, 0.55, 0.8)), hx = d.x * L, tip = { x: CG.x + hx, y: CG.y + d.y * L };
  ctx.save(); ctx.globalAlpha = 0.7 * ba; cizgi(ctx, tip.x, tip.y, tip.x, CG.y, RENKLER.surtunme, 1.8, { kesik: [5, 5] }); ctx.restore();
  okE(ctx, CG.x, CG.y, { x: Math.sign(hx), y: 0 }, Math.abs(hx), RENKLER.merkezci, 5, ba);
  etk(ctx, "f·cosθ", CG.x + hx / 2, CG.y + (yon < 0 ? -24 : 26), { hiza: "center", renk: RENKLER.merkezci, alfa: ba });
}

function kesitBolum(ctx, kare) {
  const p = kare.ilerleme("section");
  temel(ctx, { ag: yumusat(pencere(p, 0.35, 0.6)), n: yumusat(pencere(p, 0.6, 0.85)), bil: 0, don: yumusat(pencere(p, 0, 0.2)) });
  aciIsareti(ctx, yumusat(pencere(p, 0.1, 0.3))); rCizgisi(ctx, yumusat(pencere(p, 0.1, 0.3)), false); hizIsareti(ctx, yumusat(pencere(p, 0.1, 0.3)));
  satir(ctx, "dönen çanakta cisim sabit yükseklikte", 20, 30, { alfa: yumusat(pencere(p, 0, 0.2)), renk: RENKLER.ink });
  satir(ctx, "kuvvetler: *m*·*g* ve yüzeye dik *N*", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.normal });
}
function bilesenBolum(ctx, kare) {
  const p = kare.ilerleme("components");
  temel(ctx, { ag: 1, n: 1, bil: yumusat(pencere(p, 0.1, 0.6)) });
  aciIsareti(ctx, 1); rCizgisi(ctx, 1, true); hizIsareti(ctx, 1);
  satir(ctx, "düşey: *N*·cos *θ* = *m*·*g*", 20, 30, { alfa: yumusat(pencere(p, 0.2, 0.45)), renk: RENKLER.normal });
  satir(ctx, "yatay: *N*·sin *θ* = *m*·*ω*²·*r*", 20, 62, { alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.merkezci });
  satir(ctx, "tan *θ* = *ω*²·*r* / *g*", 20, 96, { alfa: yumusat(pencere(p, 0.78, 0.95)), renk: RENKLER.ink });
}
function idealBolum(ctx, kare) {
  const p = kare.ilerleme("ideal");
  temel(ctx, { ag: 1, n: 1, bil: 1 }); aciIsareti(ctx, 1); rCizgisi(ctx, 1, true); hizIsareti(ctx, 1);
  gosterge(ctx, 1, yumusat(pencere(p, 0, 0.25)));
  satir(ctx, "ideal *ω*ᵢ: cisim yüzeyde sabit kalır", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.35)), renk: RENKLER.ink });
  satir(ctx, "sürtünme gerekmez", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.normal });
}
function hizliBolum(ctx, kare) {
  const p = kare.ilerleme("fast");
  temel(ctx, { ag: 1, n: 1, bil: 0 }); rCizgisi(ctx, 1, true); hizIsareti(ctx, 1); gosterge(ctx, 1.35, 1);
  surtunmeCiz(ctx, -1, p);
  satir(ctx, "*ω* > *ω*ᵢ: yukarı kayma eğilimi", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "sürtünme yüzey boyunca AŞAĞI", 20, 62, { alfa: yumusat(pencere(p, 0.3, 0.55)), renk: RENKLER.surtunme });
}
function yavasBolum(ctx, kare) {
  const p = kare.ilerleme("slow");
  temel(ctx, { ag: 1, n: 1, bil: 0 }); rCizgisi(ctx, 1, true); hizIsareti(ctx, 1); gosterge(ctx, 0.6, 1);
  surtunmeCiz(ctx, +1, p);
  satir(ctx, "*ω* < *ω*ᵢ: aşağı kayma eğilimi", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "sürtünme yüzey boyunca YUKARI", 20, 62, { alfa: yumusat(pencere(p, 0.3, 0.55)), renk: RENKLER.surtunme });
}
function ozetBolum(ctx, kare) {
  const p = kare.ilerleme("summary");
  ctx.save(); ctx.globalAlpha = 0.18; temel(ctx, { ag: 0, n: 0, bil: 0, don: 0 }); ctx.restore();
  const L = [
    ["ideal: tan *θ* = *ω*²·*r* / *g*", RENKLER.ink],
    ["*N*'nin yatay bileşeni: merkezcil kuvvet", RENKLER.merkezci],
    ["*ω* > *ω*ᵢ: sürtünme aşağı", RENKLER.surtunme],
    ["*ω* < *ω*ᵢ: sürtünme yukarı", RENKLER.surtunme],
    ["viraj ile aynı mantık", RENKLER.normal],
  ];
  L.forEach(([m, r], i) => satir(ctx, m, 292, 100 + i * 52, { hiza: "center", alfa: yumusat(pencere(p, i * 0.17, i * 0.17 + 0.22)), renk: r }));
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "section": kesitBolum(ctx, kare); break;
    case "components": bilesenBolum(ctx, kare); break;
    case "ideal": idealBolum(ctx, kare); break;
    case "fast": hizliBolum(ctx, kare); break;
    case "slow": yavasBolum(ctx, kare); break;
    case "summary": ozetBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
