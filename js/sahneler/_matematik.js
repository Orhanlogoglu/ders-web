// Matematik animasyon sahneleri için ortak yerel yardımcılar (yalnızca bu sahnelerde kullanılır).
// Swift karşılıkları: SceneStyle.drawLabBackdrop / drawPaperCard, PlotMapping, GraphicsContext.drawVector / fillCircle.
// Swift'ten ayrım: eksenlerde tik etiketi ve seyrek ızgara (matematik-mac-bulgulari.md, madde 1) eklenmiştir.
import { RENK, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, yumusat } from "../anim/cizim.js";

export const R = {
  mürekkep: "#2A313B", ikincil: "#5B6470", kagit: "#FBFAF4", labUst: "#F5F6F7", labAlt: "#E7E9EC",
  izgara: "#9CCBD6", izgaraKoyu: "#6FB3C4", rayKenar: "#7D858F",
  hiz: "#0066E6",     // Theme.Palette.velocity / accent
  yanlis: "#CC1F3A",  // Theme.Palette.wrong / force
  dogru: "#1B7A3A",   // Theme.Palette.correct
  uyari: "#A65A00",   // Theme.Palette.warning
};
export const PAD = 18;

/** Tam sayıyı Türkçe eksi işaretiyle yazar (−2). */
export const tam = (v) => (v < 0 ? "−" + (-v) : String(v));

/** Laboratuvar duvarı (drawLabBackdrop). */
export function zemin(ctx, w, h) {
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt);
  ctx.fillRect(0, 0, w, h);
}

/** Sol üst başlık (Swift: kalın 20 pt, (18, 10) üstten). */
export function baslik(ctx, metin, renk = R.mürekkep) {
  yazi(ctx, metin, PAD, 10, { boyut: 20, kalin: true, renk, taban: "top" });
}

/** Kâğıt kartı (drawPaperCard): gölgeli, yuvarlak köşeli. */
export function kart(ctx, x, y, w, h, r = 14) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

/** Standart kart: (18, 44), genişlik w − 36, yükseklik h − alt. */
export function standartKart(ctx, w, h, alt = 58) {
  const c = { x: PAD, y: 44, w: w - 2 * PAD, h: h - alt };
  kart(ctx, c.x, c.y, c.w, c.h);
  return c;
}

/** PlotMapping: dünya → ekran. rect = {x, y, w, h}. */
export function harita(rect, xa, xb, ya, yb) {
  const m = {
    rect, xa, xb, ya, yb,
    x: (v) => rect.x + rect.w * (v - xa) / (xb - xa),
    y: (v) => rect.y + rect.h - rect.h * (v - ya) / (yb - ya),
    p: (x, y) => [m.x(x), m.y(y)],
  };
  return m;
}

/** Eksen oku (drawVector, halesiz). */
export function eksenOku(ctx, [x0, y0], [x1, y1], kalinlik = 2) {
  ok(ctx, x0, y0, x1, y1, { renk: R.mürekkep, kalinlik, hale: false });
}

export function daire(ctx, x, y, r, renk) {
  ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

/** Düz çizgi parçası. */
export function cizgi(ctx, noktalar, renk, kalinlik, { kesik = null, uc = "round" } = {}) {
  if (noktalar.length < 2) return;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(...noktalar[0]);
  for (let i = 1; i < noktalar.length; i++) ctx.lineTo(...noktalar[i]);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = "round";
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke();
  ctx.restore();
}

/** Seyrek ızgara + çerçeve dışı tik etiketleri: x etiketleri grafiğin altında, y etiketleri solunda.
 *  xs, ys: [{v, e}] (değer, etiket). Kenarlarda etiketler ızgaranın dışında kaldığı için eğrilere binmez. */
export function izgaraEtiket(ctx, m, xs, ys, { boyut = 20 } = {}) {
  const r = m.rect;
  ctx.save();
  ctx.strokeStyle = alfaRenk(R.izgara, 0.6); ctx.lineWidth = 1;
  ctx.beginPath();
  for (const t of xs) { const px = m.x(t.v); ctx.moveTo(px, r.y); ctx.lineTo(px, r.y + r.h); }
  for (const t of ys) { const py = m.y(t.v); ctx.moveTo(r.x, py); ctx.lineTo(r.x + r.w, py); }
  ctx.stroke();
  ctx.restore();
  for (const t of xs) yazi(ctx, t.e, m.x(t.v), r.y + r.h + 3, { boyut, renk: R.ikincil, hiza: "center", taban: "top" });
  for (const t of ys) yazi(ctx, t.e, r.x - 6, m.y(t.v), { boyut, renk: R.ikincil, hiza: "right", taban: "middle" });
}

/** [v, v, …] → [{v, e}] tam sayı etiketleriyle. */
export const tikler = (liste, bicim = tam) => liste.map((v) => ({ v, e: bicim(v) }));

/** Grup saydamlığıyla çalış (Swift: `g.opacity *= easeInOut(p)`). */
export function saydam(ctx, p, cizici) {
  ctx.save(); ctx.globalAlpha *= yumusat(p);
  try { cizici(); } finally { ctx.restore(); }
}

export { RENK };
