// "Kuvvet ve hareket" sahnelerinin (circularPuck, horizontalThrow, obliqueThrow, parachuteFall, inertia, coinCard,
// netForceCart, skatersPush) ortak Swift karşılıkları: SceneStyle paleti, Theme renkleri, yazı yerleşimi (UnitPoint
// çıpalı SwiftUI Text), bulanık gölge, laboratuvar arabası, ray, yüzsüz paten silüeti.
import { RENK, yumusat, alfaRenk, yuvarlakDikdortgen, sinirla } from "../anim/cizim.js";

export const R = {
  // SceneStyle.Palette (açık)
  labUst: "#F5F6F7", labAlt: "#E7E9EC", ink: "#2A313B", ikincilYazi: "#5B6470", hale: "#FFFFFF",
  silUst: "#3B4450", silAlt: "#20262D", arabaUst: "#4C545E", arabaAlt: "#262B31", arabaKapak: "#B23A30",
  tekerlek: "#15181C", arabaKenar: "#15181C", hub: "#8D959E", celikUst: "#E3E6E9", celikAlt: "#9AA2AB",
  rayYuz: "#EEF0F2", rayUst: "#D3D8DD", rayAlt: "#A3ABB4", rayKenar: "#7D858F", durak: "#30363D",
  uzakUst: "#5D6B7A", uzakAlt: "#8D9AA8", tahtalar: "#F4F6F8", tahtaCizgi: "#2F5F9E",
  buzUst: "#E4EDF3", buzOrta: "#F6F9FB", buzAlt: "#EAF1F6",
  kagit: "#FBFAF4", kagitIzgara: "#9CCBD6", kagitIzgaraKoyu: "#6FB3C4",
  // Theme.Palette (açık)
  hiz: RENK.vurgu, ivme: RENK.uyari, kuvvet: RENK.kuvvet, dogru: RENK.dogru, uyari: RENK.uyari, vurgu: RENK.vurgu,
};

export const hex = alfaRenk;
/** SwiftUI 20 pt Text satır yüksekliği (Text.measure) ve taban çizgisinin satır üstünden uzaklığı. */
export const SATIR = 24;
const TABAN = 19;
const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export const pencere = (ilerleme, bas, son) => (son > bas ? sinirla((ilerleme - bas) / (son - bas)) : ilerleme >= son ? 1 : 0);
export { yumusat };

/** Swift `stagger`: sırayla beliren `adet` öğeden `indeks`. olanın ilerlemesi. */
export function sirali(ilerleme, indeks, adet, uzunluk, bas, son) {
  if (!(adet > 1)) return pencere(ilerleme, bas, son);
  const genislik = uzunluk * (son - bas);
  const ilk = bas + indeks * (son - bas - genislik) / (adet - 1);
  return pencere(ilerleme, ilk, ilk + genislik);
}

export const karis = (a, b, t) => a + (b - a) * t;
export const karisNokta = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ---------- Yazı: işaretli metin (*eğik*, **kalın**, "ₘ" küçük düz m) ----------
const KUCUK = { "ₘ": "m", "ₓ": "x", "ᵧ": "y" };
/** Parçalara ayırır: {t, i (eğik), k (kalın), kucuk (ₘ)}. */
function parcala(metin, kalin, alt = true) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/;
  for (const p of String(metin).split(re).filter(Boolean)) {
    let t = p, i = false, k = kalin;
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) { t = p.slice(2, -2); k = true; }
    else if (p.startsWith("*") && p.endsWith("*") && p.length > 2) { t = p.slice(1, -1); i = true; }
    // "ₘ": küçük ve aşağı kaydırılmış düz "m" (circularPuckSymbol)
    for (const q of (alt ? t.split(/([ₘₓᵧ])/) : [t]).filter(Boolean)) out.push(KUCUK[q] ? { t: KUCUK[q], i: false, k: kalin, kucuk: true } : { t: q, i, k });
  }
  return out;
}

function yaziTipi(boyut, kalin, italik, agirlik) {
  return `${italik ? "italic " : ""}${kalin ? "bold" : agirlik ?? "normal"} ${boyut}px ${AILE}`;
}

/** Metnin ölçüsü {g, y}. `kalin`: true = bold, false = `agirlik` (örn. 500). */
export function olc(ctx, metin, { boyut = 20, kalin = true, agirlik, alt = true } = {}) {
  let g = 0;
  for (const p of parcala(metin, kalin, alt)) {
    const b = p.kucuk ? Math.round(boyut * 0.68) : boyut;
    ctx.font = yaziTipi(b, p.k, p.i, agirlik);
    g += ctx.measureText(p.t).width;
  }
  return { g, y: Math.round(boyut * 1.2) };
}

/** SwiftUI `context.draw(Text, at:, anchor:)`: (x, y) noktası, `bag` = UnitPoint [0..1, 0..1] (varsayılan merkez). */
export function yaz(ctx, metin, x, y, { boyut = 20, kalin = true, agirlik, renk = R.ink, bag = [0.5, 0.5], opaklik = 1, alt = true } = {}) {
  if (!(opaklik > 0.001)) return { g: 0, y: 0 };
  const { g, y: yy } = olc(ctx, metin, { boyut, kalin, agirlik, alt });
  let cx = x - bag[0] * g;
  const taban = y - bag[1] * yy + Math.round(boyut * 0.95);
  ctx.save();
  ctx.globalAlpha = opaklik;
  ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = renk;
  for (const p of parcala(metin, kalin, alt)) {
    const b = p.kucuk ? Math.round(boyut * 0.68) : boyut;
    ctx.font = yaziTipi(b, p.k, p.i, agirlik);
    ctx.fillText(p.t, cx, taban + (p.kucuk ? Math.round(boyut * 0.16) : 0));
    cx += ctx.measureText(p.t).width;
  }
  ctx.restore();
  return { g, y: yy };
}

// ---------- Küçük çizim yardımcıları ----------
export function daire(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }

/** Bulanık gölge: `ciz` bir şekil yolu kurup doldurur; gölge yalnızca bulanık kısım olarak çizilir (SwiftUI `.blur(radius)`). */
export function bulanik(ctx, sigma, renk, ciz) {
  const s = ctx.getTransform().a, uzak = 4000;
  ctx.save();
  ctx.shadowColor = renk; ctx.shadowBlur = 2 * sigma * s; ctx.shadowOffsetX = uzak * s; ctx.shadowOffsetY = 0;
  ctx.translate(-uzak, 0);
  ctx.fillStyle = "#000";
  ciz();
  ctx.restore();
}

/** `drawSoftShadow`: cismin altındaki yumuşak gölge (bulanık elips). */
export function yumusakGolge(ctx, cx, cy, w, h, opaklik = 0.22) {
  bulanik(ctx, Math.max(h * 0.7, 1.5), `rgba(0,0,0,${opaklik})`, () => {
    ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
  });
}

export function dikGrad(ctx, y0, y1, a, b, x = 0) {
  const g = ctx.createLinearGradient(x, y0, x, y1);
  g.addColorStop(0, a); g.addColorStop(1, b);
  return g;
}

/** Fiziksel yönün (y yukarı) tuvaldeki birim vektörü (y aşağı). */
export function yon(x, y) {
  const u = Math.hypot(x, y);
  return u > 1e-12 ? [x / u, -y / u] : [0, 0];
}
export const oteleme = (p, d, uz) => [p[0] + d[0] * uz, p[1] + d[1] * uz];

/** Vektör oku geometrisi (ArrowGeometry): kuyruk, uç, gövde sonu, baş üçgeni. */
export function okSekli(bas, uc, kalinlik = 4) {
  const dx = uc[0] - bas[0], dy = uc[1] - bas[1], uz = Math.hypot(dx, dy), g = Math.max(uz, 0.0001);
  const ux = dx / g, uy = dy / g;
  const b = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * b / (4.5 * kalinlik);
  const taban = [uc[0] - ux * b, uc[1] - uy * b];
  return {
    bas, uc, uzunluk: uz, yon: [ux, uy], taban,
    bas3: [uc, [taban[0] - uy * yari, taban[1] + ux * yari], [taban[0] + uy * yari, taban[1] - ux * yari]],
    basUzunluk: b, basYari: yari,
  };
}

// ---------- Laboratuvar malzemesi (SceneStyle) ----------
/** Laboratuvar duvarı: açık gri dikey geçiş. */
export function labZemin(ctx, x, y, w, h) {
  ctx.fillStyle = dikGrad(ctx, y, y + h, R.labUst, R.labAlt);
  ctx.fillRect(x, y, w, h);
}

/** Alüminyum ray (SceneStyle.drawRail). */
export function ray(ctx, x0, x1, ustY, { tikX = [], buyukTikX = [] } = {}) {
  yumusakGolge(ctx, (x0 + x1) / 2, ustY + 16, x1 - x0, 6, 0.10);
  ctx.fillStyle = R.rayYuz; ctx.fillRect(x0, ustY, x1 - x0, 4);
  ctx.fillStyle = dikGrad(ctx, ustY + 4, ustY + 15, R.rayUst, R.rayAlt, x0); ctx.fillRect(x0, ustY + 4, x1 - x0, 11);
  ctx.beginPath(); ctx.moveTo(x0, ustY + 15); ctx.lineTo(x1, ustY + 15);
  ctx.strokeStyle = R.rayKenar; ctx.lineWidth = 1; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath();
  for (const x of tikX) if (x > x0 && x < x1) { ctx.moveTo(x, ustY + 5); ctx.lineTo(x, ustY + 9); }
  for (const x of buyukTikX) if (x > x0 && x < x1) { ctx.moveTo(x, ustY + 5); ctx.lineTo(x, ustY + 13); }
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.2; ctx.stroke();
  for (const [x, ic] of [[x0, 1], [x1, -1]]) {
    yuvarlakDikdortgen(ctx, ic > 0 ? x : x - 7, ustY - 10, 7, 25, 1.5); ctx.fillStyle = R.durak; ctx.fill();
    yuvarlakDikdortgen(ctx, ic > 0 ? x + 7 : x - 11, ustY - 7, 4, 9, 2); ctx.fillStyle = R.tekerlek; ctx.fill();
  }
}

/** Laboratuvar arabası (SceneStyle.drawLabCart): gövde 74×15, iki tekerlek; `ekKutle`: üstte çelik çubuk. */
export function araba(ctx, cx, ty, { olcek = 1, ekKutle = false, opaklik = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha = opaklik;
  if (opaklik >= 1) yumusakGolge(ctx, cx, ty + 1, 76 * olcek, 5 * olcek, 0.25);
  ctx.translate(cx, ty); ctx.scale(olcek, olcek);
  const w = 74, h = 15, x0 = -w / 2, y0 = -6 - h;
  if (ekKutle) {
    const by = y0 - 9;
    yuvarlakDikdortgen(ctx, -27, by, 54, 9, 1.5); ctx.fillStyle = dikGrad(ctx, by, by + 9, R.celikUst, R.celikAlt); ctx.fill();
    yuvarlakDikdortgen(ctx, -27, by, 54, 9, 1.5); ctx.strokeStyle = hex(R.celikAlt, 0.9); ctx.lineWidth = 0.8; ctx.stroke();
    daire(ctx, 0, by, 2.6); ctx.fillStyle = R.hub; ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(x0 + 4, y0); ctx.lineTo(x0 + w - 4, y0); ctx.lineTo(x0 + w, y0 + 4); ctx.lineTo(x0 + w, y0 + h);
  ctx.lineTo(x0, y0 + h); ctx.lineTo(x0, y0 + 4); ctx.closePath();
  ctx.fillStyle = dikGrad(ctx, y0, y0 + h, R.arabaUst, R.arabaAlt); ctx.fill();
  ctx.strokeStyle = R.arabaKenar; ctx.lineWidth = 0.8; ctx.lineJoin = "miter"; ctx.stroke();
  ctx.fillStyle = R.arabaKapak;
  ctx.fillRect(x0 + 1, y0 + 4, 5, h - 5); ctx.fillRect(x0 + w - 6, y0 + 4, 5, h - 5);
  ctx.beginPath(); ctx.moveTo(x0 + 8, y0 + 2.5); ctx.lineTo(x0 + w - 8, y0 + 2.5);
  ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1; ctx.stroke();
  const r = 5.5;
  for (const wx of [-24, 24]) {
    daire(ctx, wx, -3.5, r); ctx.fillStyle = R.tekerlek; ctx.fill();
    daire(ctx, wx, -3.5, 2.2); ctx.fillStyle = R.hub; ctx.fill();
  }
  ctx.restore();
}

/** Araba gövdesinin en üst noktası (SceneStyle.Cart.top). */
export const arabaUstu = (rayUstY, olcek = 1, ekKutle = false) => rayUstY - (6 + 15 + (ekKutle ? 9 : 0)) * olcek;

/** Gölgeli top (drawShadedBall). */
export function golgeliTop(ctx, cx, cy, r, renk, opaklik = 1) {
  ctx.save(); ctx.globalAlpha = opaklik;
  daire(ctx, cx, cy, r); ctx.fillStyle = renk; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  daire(ctx, cx, cy, r); ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  daire(ctx, cx, cy, r); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}

/** Haleli ok (drawVector(halo:)): hale rengi verilir (koyu fotoğraf zemininde hale zemin rengi). */
export function haleliOk(ctx, [x0, y0], [x1, y1], renk, hale, kalinlik = 4) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001);
  if (uz <= kalinlik * 2) return;
  const ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  const uc = () => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari); ctx.closePath(); };
  const govde = (c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by); ctx.stroke(); };
  govde(hale, kalinlik + 5); ctx.fillStyle = hale; uc(); ctx.fill();
  uc(); ctx.strokeStyle = hale; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
  govde(renk, kalinlik); ctx.fillStyle = renk; uc(); ctx.fill();
}

/** drawPhotoBackdrop: stroboskop fotoğrafı karanlığı (dikey geçiş + kenar kararması), yuvarlak köşeli. */
export function fotoZemin(ctx, x, y, w, h, r = 14) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = dikGrad(ctx, y, y + h, "#262B34", "#0C0E12", x + w / 2); ctx.fill();
  const cx = x + w * 0.45, cy = y + h * 0.45, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.8);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = g; ctx.fill();
}

/** drawGlow: ışık halesi. */
export function parlama(ctx, cx, cy, r, renk, opaklik) {
  const a = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  a.addColorStop(0, hex(renk, opaklik)); a.addColorStop(1, hex(renk, 0));
  daire(ctx, cx, cy, r); ctx.fillStyle = a; ctx.fill();
}

/** Hafif bulanıklık (SwiftUI addFilter(.blur)); `filter` desteklenmiyorsa bulanıklaştırmadan çizer. */
export function bulanikCiz(ctx, px, ciz) {
  ctx.save();
  if ("filter" in ctx) ctx.filter = `blur(${px * ctx.getTransform().a}px)`;
  ciz();
  ctx.restore();
}

/** SceneStyle.drawPaperCard: gölgeli, köşesi yuvarlak kâğıt kartı. */
export function kagitKarti(ctx, x, y, w, h, yaricap = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5 * ctx.getTransform().a; ctx.shadowOffsetY = 3 * ctx.getTransform().a;
  yuvarlakDikdortgen(ctx, x, y, w, h, yaricap); ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

/** SceneStyle.drawRuler: dikey pirinç cetvel; `tikler` = [{y, buyuk}]. */
export function cetvel(ctx, x, y, w, h, tikler) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "#B98A2C"); g.addColorStop(0.45, "#F3D27E"); g.addColorStop(1, "#A87A22");
  yuvarlakDikdortgen(ctx, x, y, w, h, 3); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath();
  for (const t of tikler) { ctx.moveTo(x, t.y); ctx.lineTo(x + (t.buyuk ? w * 0.55 : w * 0.32), t.y); }
  ctx.strokeStyle = "#4A3208"; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
}

let _grupTuval = null;
/** SwiftUI `layer.opacity` + `addFilter(.blur)` + `drawLayer`: grup olarak bulanıklaştırılıp saydam çizilir.
 *  (x, y, w, h) mantıksal piksel dikdörtgeni; `cizici(ctx2)` aynı koordinatlarda çizer. */
export function grupCiz(ctx, x, y, w, h, alfa, bulaniklik, cizici) {
  const s = ctx.getTransform().a || 1;
  if (!_grupTuval) _grupTuval = document.createElement("canvas");
  const t = _grupTuval;
  t.width = Math.max(1, Math.ceil(w * s)); t.height = Math.max(1, Math.ceil(h * s));
  const c2 = t.getContext("2d");
  c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, t.width, t.height);
  c2.setTransform(s, 0, 0, s, -x * s, -y * s);
  c2.save(); cizici(c2); c2.restore();
  ctx.save();
  ctx.globalAlpha = alfa;
  if (bulaniklik > 0 && "filter" in ctx) ctx.filter = `blur(${bulaniklik * s}px)`;
  ctx.drawImage(t, x, y, w, h);
  ctx.restore();
}

/** Swift `.rounded()` (sıfırdan uzağa yuvarlama). */
export const yuvarla = (v) => Math.sign(v) * Math.round(Math.abs(v));

// ---------- Buz pisti ve paten silüeti (SceneStyle.drawRinkBackdrop, drawSkaterSilhouette) ----------
/** Buz pisti: üstte bulanık uzak arka plan, kenar bandı, altta buz. `buzUstY`: buzun başladığı y. */
export function buzPisti(ctx, w, h, buzUstY) {
  ctx.fillStyle = dikGrad(ctx, 0, buzUstY, R.uzakUst, R.uzakAlt, w / 2); ctx.fillRect(0, 0, w, buzUstY);
  bulanik(ctx, 3, R.tahtalar, () => { ctx.fillRect(0, buzUstY - 34, w, 34); });
  bulanik(ctx, 3, hex(R.tahtaCizgi, 0.55), () => { ctx.fillRect(0, buzUstY - 3, w, 3); });
  const g = ctx.createLinearGradient(w / 2, buzUstY, w / 2, h);
  g.addColorStop(0, R.buzUst); g.addColorStop(0.6, R.buzOrta); g.addColorStop(1, R.buzAlt);
  ctx.fillStyle = g; ctx.fillRect(0, buzUstY, w, h - buzUstY);
}

const karisN = (a, b, t) => ({ x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t });
const sinir01 = (v) => Math.min(Math.max(v, 0), 1);
/** Silüetin kol noktaları (yerel birim, boy 152). */
function kolNoktalari(erisim) {
  return {
    arkaDirsek: karisN([14, -100], [24, -110], erisim), arkaEl: karisN([26, -110], [44, -107], erisim),
    onDirsek: karisN([18, -98], [30, -106], erisim), onEl: karisN([31, -109], [51, -102], erisim),
  };
}
function elips(c, x, y, g, yk) { c.beginPath(); c.ellipse(x + g / 2, y + yk / 2, g / 2, yk / 2, 0, 0, Math.PI * 2); }
/** Silüeti yerel birimlerde (ayaklar başlangıçta, ileri +x, yukarı -y) çizer; `kollar` false ise kolları çizmez. */
function silueti(c, pose, kollar = true) {
  const sh = c.createLinearGradient(0, -152, 0, 0);
  sh.addColorStop(0, R.silUst); sh.addColorStop(1, R.silAlt);
  const uzuv = (pts, gen) => {
    c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = sh; c.lineWidth = gen; c.lineCap = "round"; c.lineJoin = "round"; c.stroke();
  };
  const dolgu = () => { c.fillStyle = sh; c.fill(); };
  const k = kolNoktalari(sinir01(pose.armReach)), diz = sinir01(pose.kneeBend);
  const arkaDiz = [-7 + (-13 + 7) * diz, -40 + 2 * diz], onDiz = [8 + (15 - 8) * diz, -40 + 2 * diz];
  if (kollar) {
    uzuv([[4, -117], [k.arkaDirsek.x, k.arkaDirsek.y], [k.arkaEl.x, k.arkaEl.y]], 9);
    elips(c, k.arkaEl.x - 1, k.arkaEl.y - 3.6, 9.2, 7.2); dolgu();
  }
  uzuv([[-5, -72], arkaDiz], 14); uzuv([arkaDiz, [-20, -10]], 11);
  c.beginPath(); c.moveTo(-13, -120); c.quadraticCurveTo(-17, -100, -12, -84); c.lineTo(-13, -70);
  c.quadraticCurveTo(0, -64, 13, -70); c.lineTo(12, -84); c.quadraticCurveTo(18, -101, 15, -121);
  c.quadraticCurveTo(1, -127, -13, -120); c.closePath(); dolgu();
  uzuv([[6, -72], onDiz], 14); uzuv([onDiz, [9, -9]], 11);
  if (kollar) {
    uzuv([[9, -115], [k.onDirsek.x, k.onDirsek.y], [k.onEl.x, k.onEl.y]], 10);
    elips(c, k.onEl.x - 1, k.onEl.y - 4, 10, 8); dolgu();
  }
  uzuv([[3, -124], [4, -130]], 9);
  elips(c, 5 - 9.5, -140 - 11.5, 19, 23); dolgu();
  const bicak = "#AEB6BF";
  for (const fx of [9, -20]) {
    c.beginPath(); c.moveTo(fx - 6, -14); c.lineTo(fx + 6, -14); c.quadraticCurveTo(fx + 12, -14, fx + 13, -8); c.lineTo(fx + 13, -4); c.lineTo(fx - 6, -4); c.closePath();
    c.fillStyle = R.tekerlek; c.fill();
    c.beginPath(); c.moveTo(fx - 9, 0); c.lineTo(fx + 16, 0); c.moveTo(fx - 3, -4); c.lineTo(fx - 3, 0); c.moveTo(fx + 9, -4); c.lineTo(fx + 9, 0);
    c.strokeStyle = bicak; c.lineWidth = 2; c.lineCap = "round"; c.stroke();
  }
}

/** Paten silüeti (drawSkaterSilhouette): `ayak` = bıçakların ortası, `boy` pt, `bakis` +1 sağa / -1 sola. */
export function paten(c, ayakX, ayakY, boy, bakis, pose = {}) {
  const p = { armReach: 1, kneeBend: 0.4, lean: 0, ...pose }, s = boy / 152;
  c.save(); c.translate(ayakX, ayakY); c.scale((bakis < 0 ? -1 : 1) * s, s); c.rotate(p.lean * Math.PI / 180);
  silueti(c, p); c.restore();
}

/** Kolları omuz çevresinde `kolEgim` derece döndürülmüş paten (SkatersPushView.drawPushingSkater). */
export function patenKolEgik(c, ayakX, ayakY, boy, bakis, pose, kolEgim) {
  if (!(Math.abs(kolEgim) > 0.01)) { paten(c, ayakX, ayakY, boy, bakis, pose); return; }
  const p = { armReach: 1, kneeBend: 0.4, lean: 0, ...pose };
  c.save(); c.translate(ayakX, ayakY); c.scale((bakis < 0 ? -1 : 1) * boy / 152, boy / 152); c.rotate(p.lean * Math.PI / 180);
  // Gövdenin önü (takımın kolları) kesilir.
  c.save();
  c.beginPath(); c.rect(-10000, -10000, 20000, 20000);
  c.moveTo(12, -84); c.quadraticCurveTo(18, -101, 15, -121); c.lineTo(15, -132); c.lineTo(200, -132); c.lineTo(200, -84); c.closePath();
  c.clip("evenodd");
  silueti(c, { ...p, lean: 0 }); c.restore();
  const sh = c.createLinearGradient(0, -152, 0, 0);
  sh.addColorStop(0, R.silUst); sh.addColorStop(1, R.silAlt);
  const k = kolNoktalari(sinir01(p.armReach)), a = kolEgim * Math.PI / 180;
  const kollar = [
    [[4, -117], k.arkaDirsek, k.arkaEl, 9, [k.arkaEl.x - 1, k.arkaEl.y - 3.6, 9.2, 7.2]],
    [[9, -115], k.onDirsek, k.onEl, 10, [k.onEl.x - 1, k.onEl.y - 4, 10, 8]],
  ];
  for (const [om, di, el, gen, palm] of kollar) {
    c.save(); c.translate(om[0], om[1]); c.rotate(a); c.translate(-om[0], -om[1]);
    c.beginPath(); c.moveTo(om[0], om[1]); c.lineTo(di.x, di.y); c.lineTo(el.x, el.y);
    c.strokeStyle = sh; c.lineWidth = gen; c.lineCap = "round"; c.lineJoin = "round"; c.stroke();
    elips(c, palm[0], palm[1], palm[2], palm[3]); c.fillStyle = sh; c.fill();
    c.restore();
  }
  c.restore();
}

/** Buzdaki yansıma: `cizici` çizdiğini `aynaY` çizgisine göre ters çevirip soluk ve kısa bir şeritte çizer. */
export function yansima(c, aynaY, derinlik, opaklik, cizici) {
  c.save();
  c.beginPath(); c.rect(-10000, aynaY, 20000, derinlik); c.clip();
  c.globalAlpha *= opaklik;
  c.translate(0, 2 * aynaY); c.scale(1, -1);
  cizici(); c.restore();
}
