// `flatCurve` sahnesi (12. sınıf, Düzgün Çembersel Hareket): düz, yatay yolda sürtünmeli viraj. Yalnızca web (Swift yok).
// Evreler: üstten görünüş (hız teğet, ivme merkeze), arkadan görünüş + serbest cisim diyagramı (statik sürtünme = merkezcil
// kuvvet), hız artınca gereken kuvvet ∝ v² ve sınır μₛ·m·g, kuru/ıslak yol karşılaştırması, vₘₐₓ ve kütleden bağımsızlık.
// Yön kuralları (elle doğrulandı; üstten görünüşte çember SYT, x sağ, y aşağı):
//  * konum = (cx + R cosθ, cy − R sinθ); hız yönü (−sinθ, −cosθ) teğet; merkeze yön (−cosθ, +sinθ).
//  * Arkadan görünüş: araç en altta (θ = −90°) doğuya gider, merkez (kuzey) aracın SOLUNDA; izleyici aracın batısında
//    (arkasında) doğuya bakar → merkez ekranda SOLDA; hız izleyiciden uzaklaşır = sayfanın İÇİNE (⊗). Sürtünme SOLA.
//  * Düşey: N = m·g. Yatay: statik sürtünme f = Fₘ = m·v²/r ≤ μₛ·m·g  ⇒  v ≤ √(μₛ·g·r) (kütle sadeleşir).
//  * Gereken kuvvet v² ile artar: sınıra göre s = v/vₘₐₓ ise gereken/sınır = s². Sınır aşılınca f artık yetmez, araç
//    teğet doğrultuda (virajın dışına) savrulur. μₛ yarıya inerse vₘₐₓ ÷ √2 (≈ 0,71 kat).
//  * Örnek değerler (konudaki): r = 125 m, μₛ = 0,5, g = 10 m/s² → vₘₐₓ = 25 m/s.
import { RENK, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, okYanEtiketi, sayfaSimgesi, konum as daireKonum, hizYonu, merkezYonu } from "./horizontalCircle.js";

export const fazlar = [
  { name: "topview", duration: 5 },
  { name: "rear", duration: 5 },
  { name: "speed", duration: 6 },
  { name: "wet", duration: 5.5 },
  { name: "vmax", duration: 4.5 },
];
const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Model (saf işlevler) ----------
/** Sınır sürat: vₘₐₓ = √(μₛ·g·r). */
export const vSinir = (mu, g, r) => Math.sqrt(mu * g * r);
/** Gerekli sürtünme katsayısı: μ = v² / (g·r). */
export const gerekenMu = (v, g, r) => (v * v) / (g * r);
/** Gereken merkezcil kuvvetin sınıra oranı; s = v / vₘₐₓ. */
export const gerekenOran = (s) => s * s;
/** μₛ'nin oranı muOran olunca sınır sürat oranı: √muOran. */
export const sinirOrani = (muOran) => Math.sqrt(muOran);
/**
 * Sürat artarken (s: s0 → s1, doğrusal; u 0…1) çemberde giden aracın durumu. K = ω₀·T (rad); th0 başlangıç açısı.
 * sLim: bu sürat oranında sürtünme yetmez (s ≥ sLim ise kayar). Kayınca araç teğet doğrultuda sabit hızla gider
 * (en çok DUZ_SURE saniye gösterilir). Dönen: merkeze göre konum (dx, dy), yön, kopuk, s.
 */
export const DUZ_SURE = 1.6;
export function surus(u, { s0, s1, sLim = Infinity, th0, K, R, T, duz = DUZ_SURE }) {
  u = Math.min(Math.max(u, 0), 1);
  const aci = (x) => th0 + K * (s0 * x + ((s1 - s0) * x * x) / 2);
  const us = sLim < s1 ? Math.max(0, (sLim - s0) / (s1 - s0)) : Infinity;
  const pos = (th) => ({ dx: R * Math.cos(th), dy: -R * Math.sin(th) });
  if (u < us) { const th = aci(u); return { kopuk: false, theta: th, yon: hizYonu(th), s: s0 + (s1 - s0) * u, ...pos(th) }; }
  const th = aci(us), p = pos(th), y = hizYonu(th), sS = s0 + (s1 - s0) * us;
  const vpx = (R * K * sS) / T, tau = Math.min((u - us) * T, duz);
  return { kopuk: true, theta: th, yon: y, s: s0 + (s1 - s0) * u, dx: p.dx + y.x * vpx * tau, dy: p.dy + y.y * vpx * tau, kx: p.dx, ky: p.dy, vpx };
}

// ---------- Çizim yardımcıları (bankedCurve de kullanır) ----------
const YOL = "#C9CED5", YOL_KENAR = "#9AA2AB";

/** Üstten görünüşte virajlı yol: R yarıçaplı orta çizgi, genis kalınlıkta şerit. */
function yolSeridi(ctx, c, R, genis, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); ctx.strokeStyle = YOL; ctx.lineWidth = genis; ctx.stroke();
  for (const q of [R - genis / 2, R + genis / 2]) { ctx.beginPath(); ctx.arc(c.x, c.y, q, 0, 7); ctx.strokeStyle = YOL_KENAR; ctx.lineWidth = 2; ctx.stroke(); }
  kesikli(ctx, [9, 9], () => { ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.5; ctx.stroke(); });
  ctx.restore();
}
function zemin(ctx, x, y, w, h) { yuvarlakDikdortgen(ctx, x, y, w, h, 10); ctx.fillStyle = RENKLER.masa; ctx.fill(); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 2; ctx.stroke(); }
/** Üstten otomobil: (x, y) merkez, yon hız yönü. */
function otoUst(ctx, x, y, yon, { boy = 46, en = 26, renk = "#4F6D8F", alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.rotate(Math.atan2(yon.y, yon.x));
  yuvarlakDikdortgen(ctx, -boy / 2, -en / 2, boy, en, 6); ctx.fillStyle = renk; ctx.fill(); ctx.strokeStyle = "#20262D"; ctx.lineWidth = 1.5; ctx.stroke();
  yuvarlakDikdortgen(ctx, boy * 0.1, -en / 2 + 3, boy * 0.22, en - 6, 3); ctx.fillStyle = "#CFE3F2"; ctx.fill();
  yuvarlakDikdortgen(ctx, -boy * 0.32, -en / 2 + 3, boy * 0.16, en - 6, 3); ctx.fillStyle = "#CFE3F2"; ctx.fill();
  ctx.restore();
}
/**
 * Arkadan otomobil / kamyon: (x, y) tabanın orta noktası (yol yüzü), y yukarı = −y. Dönen: kütle merkezinin y'si.
 * Bu işlev dönmüş (eğimli) çerçevede de çağrılabilir.
 */
export function aracArka(ctx, x, y, { tur = "oto", genis = 86, alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.lineWidth = 1.5; ctx.strokeStyle = "#20262D";
  const tekerler = tur === "kamyon" ? [-0.36, -0.22, 0.22, 0.36] : [-0.36, 0.36];
  let ycg;
  if (tur === "kamyon") {
    yuvarlakDikdortgen(ctx, x - genis / 2, y - 124, genis, 98, 5); ctx.fillStyle = "#E3E6EA"; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - genis / 2, y - 76); ctx.lineTo(x + genis / 2, y - 76); ctx.strokeStyle = "#B8BEC6"; ctx.stroke(); ctx.strokeStyle = "#20262D";
    ctx.fillStyle = "#4A5360"; ctx.fillRect(x - genis / 2 + 4, y - 30, genis - 8, 8);
    ycg = y - 68;
  } else {
    yuvarlakDikdortgen(ctx, x - genis / 2, y - 50, genis, 32, 7); ctx.fillStyle = "#4F6D8F"; ctx.fill(); ctx.stroke();
    yuvarlakDikdortgen(ctx, x - genis / 2 + 12, y - 78, genis - 24, 32, 8); ctx.fillStyle = "#4F6D8F"; ctx.fill(); ctx.stroke();
    yuvarlakDikdortgen(ctx, x - genis / 2 + 20, y - 72, genis - 40, 20, 4); ctx.fillStyle = "#CFE3F2"; ctx.fill();
    ctx.fillStyle = "#CC1F3A"; ctx.fillRect(x - genis / 2 + 3, y - 44, 11, 7); ctx.fillRect(x + genis / 2 - 14, y - 44, 11, 7);
    ycg = y - 40;
  }
  for (const k of tekerler) { yuvarlakDikdortgen(ctx, x + k * genis - 6, y - 22, 12, 22, 3); ctx.fillStyle = RENK.tekerlek; ctx.fill(); }
  ctx.restore();
  return ycg;
}

// ---------- Evreler ----------
const MERKEZ = { x: 292, y: 225 };

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("topview"), T = SURE.topview, W = 1.15, th = -2.2 + W * T * p;
  const R = 105, c = MERKEZ, b = daireKonum(th, R, c), hy = hizYonu(th), my = merkezYonu(th);
  zemin(ctx, 12, 66, 561, 317); yolSeridi(ctx, c, R, 58);
  etk(ctx, "merkez", c.x, c.y + 20, { renk: RENKLER.ikincil, kalin: false });
  ctx.beginPath(); ctx.arc(c.x, c.y, 5, 0, 7); ctx.fillStyle = RENKLER.ink; ctx.fill();
  kesikli(ctx, [4, 6], () => { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = alfaRenk(RENKLER.merkezci, 0.5 * yumusat(pencere(p, 0.2, 0.4))); ctx.lineWidth = 2; ctx.stroke(); });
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
  ctx.fillStyle = "#DCE0E5"; ctx.fillRect(14, ygs, 557, 24); ctx.fillStyle = "#B8BEC6"; ctx.fillRect(14, ygs + 24, 557, 4); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1; ctx.strokeRect(14, ygs, 557, 24);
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
  yuvarlakDikdortgen(ctx, 340, 86, 227, 190, 10); ctx.fillStyle = "rgba(251,250,244,0.9)"; ctx.fill(); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(dx, dy, 8, 0, 7); ctx.fillStyle = RENKLER.ink; ctx.fill();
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
  zemin(ctx, 12, 66, 561, 317); yolSeridi(ctx, c, TUR.R, 44);
  const b = { x: c.x + d.dx, y: c.y + d.dy };
  if (d.kopuk) {
    ctx.save(); ctx.globalAlpha = 0.6; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(c.x + d.kx, c.y + d.ky); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore();
  }
  otoUst(ctx, b.x, b.y, d.yon, { renk: d.kopuk ? "#A04A4A" : "#4F6D8F" });
  const vv = okE(ctx, b.x, b.y, d.yon, 30 + 38 * s, RENKLER.hiz, 5); okEtiketi(ctx, "v", vv, RENKLER.hiz);
  if (!d.kopuk) { const my = merkezYonu(d.theta); okE(ctx, b.x, b.y, my, 22 + 40 * s * s, RENKLER.merkezci, 5); }
  // sağda çubuk: gereken Fₘ (∝ v²) ve sınır μₛ·m·g
  const x0 = 350, x1 = 565, yb = 330, U = 118, yl = yb - U, gerek = s * s * U;
  ctx.fillStyle = "#DDE1E6"; ctx.fillRect(x0, yb, x1 - x0, 3);
  const bx = 420, bw = 56;
  ctx.fillStyle = RENKLER.merkezci; ctx.fillRect(bx, yb - Math.min(gerek, U), bw, Math.min(gerek, U));
  if (gerek > U) { ctx.fillStyle = RENKLER.gerilme; ctx.fillRect(bx, yb - gerek, bw, gerek - U); }
  kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(x0, yl); ctx.lineTo(x1, yl); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 3.5; ctx.stroke(); });
  etk(ctx, "μₛ·m·g", x0 + 4, yl - 17, { hiza: "left", renk: RENKLER.surtunme });
  etk(ctx, "gereken Fₘ", bx + bw / 2, yb + 24, { renk: RENKLER.merkezci });
  satir(ctx, "gereken *F*ₘ ∝ *v*² (×4 olur)", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.2)), renk: RENKLER.merkezci });
  satir(ctx, "sınır aşıldı: kayar, dışa savrulur", 20, 62, { alfa: d.kopuk ? yumusat(pencere(p, 0.5, 0.62)) : 0, renk: RENKLER.gerilme });
}

function islakBolum(ctx, kare) {
  const p = kare.ilerleme("wet"), T = SURE.wet;
  zemin(ctx, 12, 66, 561, 317);
  const ortak = { s0: 0.4, s1: 0.95, th0: -2.2, K: 6, R: 52, T, duz: 1.0 };
  const paneller = [
    { cx: 146, ad: "kuru yol: μₛ büyük", lim: 1, sinir: 1, gx: 31, kopar: false },
    { cx: 439, ad: "ıslak yol: μₛ küçük", lim: Math.SQRT1_2, sinir: Math.SQRT1_2, gx: 324, kopar: true },
  ];
  const GW = 230;
  for (const q of paneller) {
    const c = { x: q.cx, y: 190 }, d = surus(p, { ...ortak, sLim: q.kopar ? q.lim : Infinity });
    etk(ctx, q.ad, q.cx, 92, { renk: q.kopar ? RENKLER.gerilme : RENKLER.normal });
    yolSeridi(ctx, c, ortak.R, 30);
    const b = { x: c.x + d.dx, y: c.y + d.dy };
    if (d.kopuk) { ctx.save(); ctx.globalAlpha = 0.6; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(c.x + d.kx, c.y + d.ky); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
    otoUst(ctx, b.x, b.y, d.yon, { boy: 34, en: 20, renk: d.kopuk ? "#A04A4A" : "#4F6D8F" });
    okE(ctx, b.x, b.y, d.yon, 22 + 24 * d.s, RENKLER.hiz, 4);
    // sürat göstergesi: işaretçi (v) ve sınır (vₘₐₓ)
    const gy = 290;
    yuvarlakDikdortgen(ctx, q.gx, gy - 9, GW, 18, 6); ctx.fillStyle = "#DDE1E6"; ctx.fill();
    yuvarlakDikdortgen(ctx, q.gx, gy - 9, Math.max(6, d.s * GW), 18, 6); ctx.fillStyle = q.kopar && d.s >= q.lim ? RENKLER.gerilme : RENKLER.hiz; ctx.fill();
    const tx = q.gx + q.sinir * GW;
    ctx.beginPath(); ctx.moveTo(tx, gy - 18); ctx.lineTo(tx, gy + 18); ctx.strokeStyle = RENKLER.surtunme; ctx.lineWidth = 4; ctx.stroke();
    etk(ctx, "vₘₐₓ", Math.min(tx, q.gx + GW - 16), gy + 34, { renk: RENKLER.surtunme });
    etk(ctx, "v", q.gx + 8, gy + 34, { renk: RENKLER.hiz, italik: true, hiza: "left" });
  }
  satir(ctx, "aynı sürat: kuruda döner, ıslakta kayar", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.3)), renk: RENKLER.ink });
  satir(ctx, "*μ*ₛ yarıya inerse *v*ₘₐₓ ≈ 0,7 kat", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.65, 0.9)), renk: RENKLER.surtunme });
}

function vmaxBolum(ctx, kare) {
  const p = kare.ilerleme("vmax"), ygs = 262;
  ctx.fillStyle = "#DCE0E5"; ctx.fillRect(14, ygs, 557, 22); ctx.fillStyle = "#B8BEC6"; ctx.fillRect(14, ygs + 22, 557, 4); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1; ctx.strokeRect(14, ygs, 557, 22);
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
  satir(ctx, "*v*ₘₐₓ = √(*μ*ₛ·*g*·*r*)   (*m* yok)", 292, 322, { hiza: "center", alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.ink });
  satir(ctx, "*r* = 125 m, *μ*ₛ = 0,5: 25 m/s (kamyon da)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.75, 1)), renk: RENKLER.ikincil });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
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

export const model = { vSinir, gerekenMu, gerekenOran, sinirOrani, surus };
