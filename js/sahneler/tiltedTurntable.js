// `tiltedTurntable` sahnesi (12. sınıf, Düzgün Çembersel Hareket; program dışı): düşey ekseni etrafında dönen eğimli yüzey
// (çanak / koni biçimli), cisim yüzeyde sabit yükseklikte döner. Yalnızca web (Swift yok). Yan kesit.
// bankedCurve ile AYNI fizik, farklı geometri: eğimli virajdaki yol = dönen çanağın duvarı; viraj merkezi = dönme ekseni.
// Yön kuralları (elle doğrulandı; ekranda x sağ, y aşağı; eksen solda, yüzey sağa doğru YUKARI çıkar, eksenle yüzey arası θ):
//  * Yüzey yönü (yukarı, dışa) t = (cosθ, −sinθ); yüzeye dik, çanağın içine (eksene doğru ve yukarı) n = (−sinθ, −cosθ).
//  * N'nin yatay bileşeni N·sinθ: SOLA, eksene (merkeze) doğru; düşey bileşeni N·cosθ yukarı.
//  * Sürtünmesiz: N·cosθ = m·g, N·sinθ = m·ω²·r  ⇒  tanθ = ω²·r / g  ⇒  ωᵢ = √(g·tanθ / r).
//  * ω > ωᵢ: cisim dışa/YUKARI (yüzey boyunca +t) kaymak ister → sürtünme −t = (−cosθ, +sinθ): yüzey boyunca AŞAĞI;
//    yatay bileşeni SOLA (merkeze), merkezcil kuvvete eklenir.
//  * ω < ωᵢ: cisim AŞAĞI (−t) kaymak ister → sürtünme +t: yüzey boyunca YUKARI; yatay bileşeni SAĞA (merkezden uzağa).
//  * Yandan görünüş: izleyici güneyde; doğudaki cisim kuzeye gider = sayfanın İÇİNE (⊗).
import { RENK, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, sayfaSimgesi } from "./horizontalCircle.js";

export const fazlar = [
  { name: "section", duration: 5 },
  { name: "components", duration: 5.5 },
  { name: "ideal", duration: 4.5 },
  { name: "fast", duration: 5 },
  { name: "slow", duration: 5 },
  { name: "summary", duration: 4.5 },
];

// ---------- Model (saf işlevler) ----------
/** tanθ = ω²·r / g. */
export const tanTeta = (omega, r, g) => (omega * omega * r) / g;
/** İdeal açısal hız: ωᵢ = √(g·tanθ / r). */
export const idealOmega = (g, r, teta) => Math.sqrt((g * Math.tan(teta)) / r);
/** Normal kuvvet: N = m·g / cosθ; yatay bileşeni N·sinθ = m·g·tanθ. */
export const normalKuvvet = (m, g, teta) => (m * g) / Math.cos(teta);
export const yatayBilesen = (m, g, teta) => normalKuvvet(m, g, teta) * Math.sin(teta);
/** Yüzey boyunca sürtünme yönü: ω > ideal → −1 (aşağı), ω < ideal → +1 (yukarı). */
export const surtunmeYonu = (omega, omegaI) => (omega > omegaI ? -1 : omega < omegaI ? 1 : 0);
export const yuzeyYonu = (teta) => ({ x: Math.cos(teta), y: -Math.sin(teta) });
export const dikYon = (teta) => ({ x: -Math.sin(teta), y: -Math.cos(teta) });

// ---------- Çizim ----------
export const TETA = (30 * Math.PI) / 180;
const T = yuzeyYonu(TETA), N = dikYon(TETA);
const AX = 250, V = { x: AX, y: 345 }, UZ = 230, SB = 150;      // eksen, çanak dibi, duvar uzunluğu, cismin konumu (yüzey boyunca)
const S = { x: V.x + SB * T.x, y: V.y + SB * T.y };
const CG = { x: S.x + N.x * 14, y: S.y + N.y * 14 };
const MG = 70;
const nokta = (a, d, u) => ({ x: a.x + d.x * u, y: a.y + d.y * u });
const yatay = { x: -1, y: 0 }, asagi = { x: 0, y: 1 }, yukari = { x: 0, y: -1 };

function canak(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  const o = { x: -N.x, y: -N.y }, th = 16, bb = { x: V.x + UZ * T.x, y: V.y + UZ * T.y };   // o: duvarın dış (alt) yüzüne yön
  for (const ayna of [false, true]) {                            // sağ duvar ve eksene göre aynası
    ctx.save(); if (ayna) { ctx.translate(AX, 0); ctx.scale(-1, 1); ctx.translate(-AX, 0); }
    ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(bb.x, bb.y); ctx.lineTo(bb.x + o.x * th, bb.y + o.y * th); ctx.lineTo(V.x + o.x * th, V.y + o.y * th); ctx.closePath();
    ctx.fillStyle = "#DCE0E5"; ctx.fill(); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = RENK.celikAlt; ctx.fillRect(AX - 8, V.y + 12, 16, 26); ctx.fillStyle = "#B8BEC6"; ctx.fillRect(AX - 50, V.y + 38, 100, 10);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.55 * alfa;
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(AX, 120); ctx.lineTo(AX, V.y); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); });
  ctx.restore();
}
function donusOku(ctx, alfa) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.beginPath(); ctx.ellipse(AX, 150, 52, 14, 0, 0.2 * Math.PI, 1.05 * Math.PI, true);
  ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 3; ctx.stroke();
  const x = AX + 52 * Math.cos(1.05 * Math.PI), y = 150 + 14 * Math.sin(1.05 * Math.PI);
  ctx.beginPath(); ctx.moveTo(x - 10, y + 2); ctx.lineTo(x + 2, y - 10); ctx.lineTo(x + 8, y + 7); ctx.closePath(); ctx.fillStyle = RENKLER.ink; ctx.fill(); ctx.restore();
  etk(ctx, "ω", AX, 112, { renk: RENKLER.ink, italik: true, alfa });
}
function blok(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(S.x, S.y); ctx.rotate(-TETA);
  yuvarlakDikdortgen(ctx, -20, -28, 40, 28, 4); ctx.fillStyle = "#D9B44A"; ctx.fill(); ctx.strokeStyle = "#8A6D1C"; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function rCizgisi(ctx, alfa, mor) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa * (mor ? 0.6 : 0.8);
  kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(CG.x, CG.y); ctx.lineTo(AX, CG.y); ctx.strokeStyle = mor ? RENKLER.merkezci : RENKLER.ink; ctx.lineWidth = 2.5; ctx.stroke(); });
  ctx.restore();
  etk(ctx, "r", (CG.x + AX) / 2 + 6, CG.y + 24, { renk: RENKLER.ink, italik: true, alfa });
}
function aciIsareti(ctx, alfa) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa;
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(V.x + 110, V.y); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(V.x, V.y, 80, -TETA, 0); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  etk(ctx, "θ", V.x + 98, V.y - 14, { renk: RENKLER.ink, italik: true, alfa });
}
function hizIsareti(ctx, alfa) { sayfaSimgesi(ctx, CG.x + 105, CG.y + 20, 14, true, RENKLER.hiz); etk(ctx, "v", CG.x + 133, CG.y + 20, { renk: RENKLER.hiz, italik: true, alfa }); }
function gosterge(ctx, oran, alfa) {                            // ω / ωᵢ (0,5 … 1,5)
  if (!(alfa > 0)) return;
  const x0 = 430, w = 140, y = 360;
  ctx.save(); ctx.globalAlpha = alfa;
  yuvarlakDikdortgen(ctx, x0, y - 9, w, 18, 6); ctx.fillStyle = "#DDE1E6"; ctx.fill();
  yuvarlakDikdortgen(ctx, x0, y - 9, Math.max(6, (oran / 1.5) * w), 18, 6); ctx.fillStyle = RENKLER.hiz; ctx.fill();
  const tx = x0 + w / 1.5; ctx.beginPath(); ctx.moveTo(tx, y - 18); ctx.lineTo(tx, y + 18); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  etk(ctx, "ω", x0 - 18, y, { renk: RENKLER.hiz, italik: true, alfa });
  etk(ctx, "ωᵢ", tx, y - 28, { renk: RENKLER.surtunme, italik: true, alfa });
}
function temel(ctx, a) {
  canak(ctx); blok(ctx); donusOku(ctx, a.don ?? 1);
  const ag = okE(ctx, CG.x, CG.y, asagi, MG, RENKLER.agirlik, 5, a.ag); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: a.ag, ek: -2 });
  const nu = MG / Math.cos(TETA);
  const nn = okE(ctx, CG.x, CG.y, N, nu, RENKLER.normal, 5, a.n); okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: a.n, ek: -2 });
  if (a.bil > 0) {
    const b = a.bil, tip = nokta(CG, N, nu);
    ctx.save(); ctx.globalAlpha = 0.7 * b; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(CG.x, tip.y); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, CG.y); ctx.strokeStyle = RENKLER.normal; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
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
  etk(ctx, "kayma eğilimi", yon < 0 ? eu.x + 4 : es.x + 55, yon < 0 ? eu.y - 24 : es.y + 38, { hiza: "left", renk: RENKLER.ink, kalin: false, alfa: ea });
  const f = okE(ctx, CG.x, CG.y, d, L, RENKLER.surtunme, 6, fa);
  etk(ctx, "f", f.x + d.x * 16, f.y + d.y * 16 + (yon < 0 ? 10 : -10), { renk: RENKLER.surtunme, italik: true, alfa: fa });
  const ba = yumusat(pencere(p, 0.55, 0.8)), hx = d.x * L, tip = { x: CG.x + hx, y: CG.y + d.y * L };
  ctx.save(); ctx.globalAlpha = 0.7 * ba; kesikli(ctx, [5, 5], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, CG.y); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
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
export const model = { tanTeta, idealOmega, normalKuvvet, yatayBilesen, surtunmeYonu, yuzeyYonu, dikYon };
