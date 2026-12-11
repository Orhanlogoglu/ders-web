// `bankedCurve` sahnesi (12. sınıf, Düzgün Çembersel Hareket): dışa doğru yükseltilmiş (eğimli) virajlı yol, arkadan görünüş.
// Yalnızca web (Swift yok). Evreler: kuvvetler (ağırlık + yola dik normal), N'nin bileşenleri (tanθ = v²/(g·r)), ideal hız
// (sürtünme gerekmez), v > ideal (sürtünme yol boyunca AŞAĞI), v < ideal (sürtünme yol boyunca YUKARI), özet.
// Yön kuralları (elle doğrulandı; ekranda x sağ, y aşağı; merkez SOLDA, yol sağa doğru yükselir, açı θ):
//  * Yol yüzü yönü (yukarı eğim, dışa) t = (cosθ, −sinθ); yola dik, aracın üstüne doğru n = (−sinθ, −cosθ).  t·n = −cosθ sinθ + sinθ cosθ = 0.
//  * n'nin yatay bileşeni −sinθ < 0: SOLA, yani merkeze; düşey bileşeni −cosθ: yukarı.
//  * Sürtünmesiz: N·cosθ = m·g; N·sinθ = m·v²/r  ⇒  tanθ = v²/(g·r)  ⇒  v_ideal = √(g·r·tanθ). Kütle sadeleşir.
//  * v > v_ideal: araç dışa (yol boyunca yukarı, +t) kayma eğiliminde → statik sürtünme −t = (−cosθ, +sinθ): eğim boyunca AŞAĞI;
//    yatay bileşeni −cosθ·f: SOLA, merkeze doğru (merkezcil kuvvete eklenir); düşey bileşeni +sinθ·f: aşağı (ağırlık gibi).
//  * v < v_ideal: araç içe (yol boyunca aşağı, −t) kayma eğiliminde → sürtünme +t = (cosθ, −sinθ): eğim boyunca YUKARI;
//    yatay bileşeni SAĞA (merkezden uzağa): gereken merkezcil kuvvet N·sinθ'dan küçük olduğu için fazlasını sürtünme götürür.
import { RENK, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, sayfaSimgesi } from "./horizontalCircle.js";
import { aracArka } from "./flatCurve.js";

export const fazlar = [
  { name: "rear", duration: 5 },
  { name: "components", duration: 5.5 },
  { name: "ideal", duration: 4.5 },
  { name: "fast", duration: 5 },
  { name: "slow", duration: 5 },
  { name: "summary", duration: 4 },
];

// ---------- Model (saf işlevler) ----------
/** tanθ = v² / (g·r). */
export const tanTeta = (v, g, r) => (v * v) / (g * r);
/** İdeal sürat: v = √(g·r·tanθ). */
export const idealHiz = (g, r, teta) => Math.sqrt(g * r * Math.tan(teta));
/** Sürtünmesiz yolda normal kuvvet: N = m·g / cosθ. */
export const normalKuvvet = (m, g, teta) => (m * g) / Math.cos(teta);
/** N'nin yatay bileşeni (merkezcil kuvvet): N·sinθ = m·g·tanθ. */
export const yatayBilesen = (m, g, teta) => normalKuvvet(m, g, teta) * Math.sin(teta);
/** Yol boyunca sürtünme yönü: v > ideal → −1 (aşağı), v < ideal → +1 (yukarı), eşit → 0. */
export const surtunmeYonu = (v, vIdeal) => (v > vIdeal ? -1 : v < vIdeal ? 1 : 0);
/** Birim yönler (ekran: x sağ, y aşağı). */
export const yolYonu = (teta) => ({ x: Math.cos(teta), y: -Math.sin(teta) });
export const dikYon = (teta) => ({ x: -Math.sin(teta), y: -Math.cos(teta) });

// ---------- Çizim ----------
export const TETA = (25 * Math.PI) / 180;
const P = { x: 300, y: 285 };                      // araç tekerleklerinin yola değdiği nokta
const MG = 100;                                     // m·g oku (px)
const T = yolYonu(TETA), N = dikYon(TETA);
const OLCEK = 1.4, CG = { x: P.x + N.x * 40 * OLCEK, y: P.y + N.y * 40 * OLCEK };

function yolVeArac(ctx, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(P.x, P.y); ctx.rotate(-TETA);
  ctx.fillStyle = "#DCE0E5"; ctx.fillRect(-170, 0, 360, 24); ctx.fillStyle = "#B8BEC6"; ctx.fillRect(-170, 24, 360, 4);
  ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1; ctx.strokeRect(-170, 0, 360, 24);
  ctx.scale(OLCEK, OLCEK); aracArka(ctx, 0, 0, { tur: "oto" });
  ctx.restore();
}
function aciIsareti(ctx, alfa) {
  if (!(alfa > 0)) return;
  const L = { x: P.x - 170 * T.x, y: P.y - 170 * T.y };
  ctx.save(); ctx.globalAlpha = alfa;
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(L.x, L.y); ctx.lineTo(L.x + 120, L.y); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(L.x, L.y, 85, -TETA, 0); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  etk(ctx, "θ", L.x + 100, L.y - 10, { renk: RENKLER.ink, italik: true, alfa });
}
function merkezCizgisi(ctx, alfa) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = 0.6 * alfa;
  kesikli(ctx, [8, 7], () => { ctx.beginPath(); ctx.moveTo(CG.x, CG.y); ctx.lineTo(24, CG.y); ctx.strokeStyle = RENKLER.merkezci; ctx.lineWidth = 2.5; ctx.stroke(); });
  ctx.restore();
  etk(ctx, "← merkez", 20, CG.y - 22, { hiza: "left", renk: RENKLER.merkezci, kalin: false, alfa });
}
function hizGostergesi(ctx, oran, alfa) {            // v / v_ideal  (0,5 … 1,5)
  if (!(alfa > 0)) return;
  const x0 = 430, w = 140, y = 350;
  ctx.save(); ctx.globalAlpha = alfa;
  yuvarlakDikdortgen(ctx, x0, y - 9, w, 18, 6); ctx.fillStyle = "#DDE1E6"; ctx.fill();
  const g = Math.max(6, (oran / 1.5) * w);
  yuvarlakDikdortgen(ctx, x0, y - 9, g, 18, 6); ctx.fillStyle = RENKLER.hiz; ctx.fill();
  const tx = x0 + w / 1.5; ctx.beginPath(); ctx.moveTo(tx, y - 18); ctx.lineTo(tx, y + 18); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  etk(ctx, "v", x0 - 16, y, { renk: RENKLER.hiz, italik: true, alfa });
  etk(ctx, "vᵢ", tx, y + 30, { renk: RENKLER.surtunme, italik: true, alfa });
}
const nokta = (a, d, u) => ({ x: a.x + d.x * u, y: a.y + d.y * u });
const yatay = { x: -1, y: 0 }, asagi = { x: 0, y: 1 }, yukari = { x: 0, y: -1 };

/** Ağırlık + normal kuvvet (+ bileşenler). a = {ag, n, bil}. */
function temelKuvvetler(ctx, a) {
  const ag = okE(ctx, CG.x, CG.y, asagi, MG, RENKLER.agirlik, 5, a.ag);
  okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: a.ag, ek: -2 });
  const nu = MG / Math.cos(TETA);
  const nn = okE(ctx, CG.x, CG.y, N, nu, RENKLER.normal, 5, a.n);
  okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: a.n, ek: -2 });
  if (a.bil > 0) {
    const tip = nokta(CG, N, nu), b = a.bil;
    ctx.save(); ctx.globalAlpha = 0.7 * b; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(CG.x, tip.y); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, CG.y); ctx.strokeStyle = RENKLER.normal; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
    okE(ctx, CG.x + 7, CG.y, yukari, MG, RENKLER.normal, 4, 0.8 * b);
    okE(ctx, CG.x, CG.y, yatay, MG * Math.tan(TETA), RENKLER.merkezci, 6, b);
    etk(ctx, "N·cosθ", CG.x + 16, CG.y - 70, { hiza: "left", renk: RENKLER.normal, alfa: b });
    etk(ctx, "N·sinθ = Fₘ", tip.x - 8, CG.y + 22, { hiza: "right", renk: RENKLER.merkezci, alfa: yumusat(pencere(b, 0.4, 1)) });
  }
}
function hizIsareti(ctx, alfa) { sayfaSimgesi(ctx, CG.x + 150, CG.y + 80, 14, true, RENKLER.hiz); etk(ctx, "v", CG.x + 178, CG.y + 80, { renk: RENKLER.hiz, italik: true, alfa }); }

function sahne(ctx, a) {
  yolVeArac(ctx);
  merkezCizgisi(ctx, a.merkez ?? 1);
  aciIsareti(ctx, a.aci ?? 1);
  temelKuvvetler(ctx, a);
}

function rearBolum(ctx, kare) {
  const p = kare.ilerleme("rear");
  sahne(ctx, { ag: yumusat(pencere(p, 0.25, 0.5)), n: yumusat(pencere(p, 0.5, 0.75)), bil: 0, merkez: yumusat(pencere(p, 0, 0.2)), aci: yumusat(pencere(p, 0, 0.2)) });
  hizIsareti(ctx, yumusat(pencere(p, 0, 0.2)));
  satir(ctx, "yol dışa yükseltilmiş: açı *θ*", 20, 30, { alfa: yumusat(pencere(p, 0, 0.2)), renk: RENKLER.ink });
  satir(ctx, "*N* yola dik: merkeze doğru eğik", 20, 62, { alfa: yumusat(pencere(p, 0.55, 0.8)), renk: RENKLER.normal });
}
function bilesenBolum(ctx, kare) {
  const p = kare.ilerleme("components"), b = yumusat(pencere(p, 0.1, 0.6));
  sahne(ctx, { ag: 1, n: 1, bil: b });
  hizIsareti(ctx, 1);
  satir(ctx, "düşey: *N*·cos *θ* = *m*·*g*", 20, 30, { alfa: yumusat(pencere(p, 0.2, 0.45)), renk: RENKLER.normal });
  satir(ctx, "yatay: *N*·sin *θ* = *m*·*v*² / *r*", 20, 62, { alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.merkezci });
  satir(ctx, "tan *θ* = *v*² / (*g*·*r*)", 20, 96, { alfa: yumusat(pencere(p, 0.78, 0.95)), renk: RENKLER.ink });
}
function idealBolum(ctx, kare) {
  const p = kare.ilerleme("ideal");
  sahne(ctx, { ag: 1, n: 1, bil: 1 });
  hizIsareti(ctx, 1); hizGostergesi(ctx, 1, yumusat(pencere(p, 0, 0.25)));
  satir(ctx, "ideal hız *v*ᵢ: sürtünme gerekmez", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.35)), renk: RENKLER.ink });
  satir(ctx, "buzlu yolda bile bu hızla dönülür", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.normal });
}
/** Eğim boyunca sürtünme (yön: −1 aşağı, +1 yukarı) ve kayma eğilimi (kesikli, tersi yönde). */
function surtunmeCiz(ctx, yon, p, oran) {
  const fa = yumusat(pencere(p, 0.3, 0.55)), ea = yumusat(pencere(p, 0.1, 0.3)), L = 84;
  const d = { x: T.x * yon, y: T.y * yon }, tek = { x: -d.x, y: -d.y };
  const s0 = { x: CG.x, y: CG.y };
  // kayma eğilimi (araç yanında, sürtünmeye zıt yönde, kesikli)
  const es = nokta(nokta(P, N, 12), T, 62 * -yon);
  ctx.save(); ctx.globalAlpha = 0.85 * ea; kesikli(ctx, [6, 5], () => okE(ctx, es.x, es.y, tek, 56, RENKLER.ink, 4, 1)); ctx.restore();
  const eu = nokta(es, tek, 56);
  etk(ctx, "kayma eğilimi", eu.x + (yon < 0 ? 4 : -4), eu.y - 24, { hiza: yon < 0 ? "left" : "right", renk: RENKLER.ink, kalin: false, alfa: ea });
  const f = okE(ctx, s0.x, s0.y, d, L, RENKLER.surtunme, 6, fa);
  etk(ctx, "f", f.x + d.x * 16, f.y + d.y * 16 + (yon < 0 ? 8 : -8), { renk: RENKLER.surtunme, italik: true, alfa: fa });
  // yatay bileşen: yon<0 sola (merkeze, Fₘ'ye katkı), yon>0 sağa (merkezden uzağa)
  const ba = yumusat(pencere(p, 0.55, 0.8)), hx = d.x * L;
  const tip = { x: s0.x + d.x * L, y: s0.y + d.y * L };
  ctx.save(); ctx.globalAlpha = 0.7 * ba; kesikli(ctx, [5, 5], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, s0.y); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
  okE(ctx, s0.x, s0.y, { x: Math.sign(hx), y: 0 }, Math.abs(hx), RENKLER.merkezci, 5, ba);
  etk(ctx, "f·cosθ", s0.x + hx / 2, s0.y + (yon < 0 ? -24 : 26), { hiza: "center", renk: RENKLER.merkezci, alfa: ba });
}
function hizliBolum(ctx, kare) {
  const p = kare.ilerleme("fast");
  sahne(ctx, { ag: 1, n: 1, bil: 0, aci: 0 }); hizIsareti(ctx, 1);
  hizGostergesi(ctx, 1.35, 1);
  surtunmeCiz(ctx, -1, p, 1.35);
  satir(ctx, "*v* > *v*ᵢ: dışa kayma eğilimi", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "sürtünme eğim boyunca AŞAĞI", 20, 62, { alfa: yumusat(pencere(p, 0.3, 0.55)), renk: RENKLER.surtunme });
}
function yavasBolum(ctx, kare) {
  const p = kare.ilerleme("slow");
  sahne(ctx, { ag: 1, n: 1, bil: 0, aci: 0 }); hizIsareti(ctx, 1);
  hizGostergesi(ctx, 0.6, 1);
  surtunmeCiz(ctx, +1, p, 0.6);
  satir(ctx, "*v* < *v*ᵢ: içe kayma eğilimi", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "sürtünme eğim boyunca YUKARI", 20, 62, { alfa: yumusat(pencere(p, 0.3, 0.55)), renk: RENKLER.surtunme });
}
function ozetBolum(ctx, kare) {
  const p = kare.ilerleme("summary");
  ctx.save(); ctx.globalAlpha = 0.18; sahne(ctx, { ag: 0, n: 0, bil: 0, aci: 0, merkez: 0 }); ctx.restore();
  const satirlar = [
    ["ideal hız: tan *θ* = *v*² / (*g*·*r*)", RENKLER.ink],
    ["*N*'nin yatay bileşeni: merkezcil kuvvet", RENKLER.merkezci],
    ["*v* > *v*ᵢ: sürtünme aşağı, *F*ₘ'ye yardım", RENKLER.surtunme],
    ["*v* < *v*ᵢ: sürtünme yukarı", RENKLER.surtunme],
  ];
  satirlar.forEach(([m, r], i) => satir(ctx, m, 292, 120 + i * 54, { hiza: "center", alfa: yumusat(pencere(p, i * 0.2, i * 0.2 + 0.25)), renk: r }));
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  switch (kare.faz) {
    case "rear": rearBolum(ctx, kare); break;
    case "components": bilesenBolum(ctx, kare); break;
    case "ideal": idealBolum(ctx, kare); break;
    case "fast": hizliBolum(ctx, kare); break;
    case "slow": yavasBolum(ctx, kare); break;
    case "summary": ozetBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
export const model = { tanTeta, idealHiz, normalKuvvet, yatayBilesen, surtunmeYonu, yolYonu, dikYon };
