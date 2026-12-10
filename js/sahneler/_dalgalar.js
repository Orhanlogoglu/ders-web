// 10. sınıf Dalgalar animasyon sahneleri için ortak yardımcılar (SceneStyle.drawLabBackdrop/drawPaperCard/drawShadedBall,
// PlotMapping ve SwiftUI `context.draw(Text, at:, anchor:)` karşılığı). Yalnızca açık tema.
import { RENK, dikeyGrad, yuvarlakDikdortgen, alfaRenk, ok } from "../anim/cizim.js";

/** SceneStyle.Palette (açık) + Theme.Palette renkleri. */
export const R = {
  labUst: "#F5F6F7", labAlt: "#E7E9EC", mürekkep: "#2A313B", ikincilMurekkep: "#5B6470", hale: "#FFFFFF",
  cartTop: "#4C545E", railEdge: "#7D858F", railBottom: "#A3ABB4", kagit: "#FBFAF4",
  hiz: RENK.hiz,            // Theme.Palette.velocity = accent 0x0066E6
  yanlis: RENK.kuvvet,      // Theme.Palette.wrong = force 0xCC1F3A
  dogru: RENK.dogru,        // 0x1B7A3A
  ivme: RENK.uyari,         // Theme.Palette.acceleration = warning 0xA65A00
  hareketKuvvet: RENK.hareketKuvvet, // 0x3A2BB0
};
const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const SATIR = 24; // SwiftUI 20 pt satır yüksekliği ≈ 24

/** Swift `context.draw(Text, at:, anchor:)`: konum metin kutusuna göre; yatay hiza "Leading|Trailing|" ve dikey "top|bottom|center". */
export function metin(ctx, s, x, y, bağ, { renk = R.mürekkep, agirlik = 700, boyut = 20 } = {}) {
  const dikey = /^top/.test(bağ) ? "top" : /^bottom/.test(bağ) ? "bottom" : "center";
  const yatay = /Leading$|^leading$/.test(bağ) ? "left" : /Trailing$|^trailing$/.test(bağ) ? "right" : "center";
  ctx.save();
  ctx.font = `${agirlik} ${boyut}px ${AILE}`;
  ctx.fillStyle = renk; ctx.textAlign = yatay; ctx.textBaseline = "middle";
  const oy = dikey === "top" ? SATIR / 2 : dikey === "bottom" ? -SATIR / 2 : 0;
  ctx.fillText(s, x, y + oy);
  ctx.restore();
}
export const kalin = (ctx, s, x, y, bag, renk) => metin(ctx, s, x, y, bag, { renk, agirlik: 700 });
export const duz = (ctx, s, x, y, bag, renk) => metin(ctx, s, x, y, bag, { renk, agirlik: 500 });

export function labArka(ctx, w, h) { ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h); }

/** drawPaperCard: gölgeli kâğıt kart. */
export function kagitKart(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

export function daire(ctx, x, y, r, renk) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill(); }

/** drawShadedBall: taban renk, kenarda koyulaşma, sol üstte ışık. */
export function golgeliTop(ctx, cx, cy, r, renk) {
  daire(ctx, cx, cy, r, renk);
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.fill();
}

/** Çizgi dizisi (isteğe bağlı kesik). */
export function cizgi(ctx, noktalar, renk, kalinlik, { uc = "butt", kesik = [] } = {}) {
  ctx.save();
  ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = "round"; ctx.setLineDash(kesik); ctx.stroke();
  ctx.restore();
}

/** drawVector (haleli ok, halesi beyaz). */
export const vektor = (ctx, [x0, y0], [x1, y1], renk, kalinlik) => ok(ctx, x0, y0, x1, y1, { renk, kalinlik, hale: true });

/** PlotMapping. */
export function harita(rect, xAraligi, yAraligi) {
  const sx = xAraligi[1] - xAraligi[0], sy = yAraligi[1] - yAraligi[0];
  const ekranX = (x) => rect.x + rect.w * (sx > 0 ? (x - xAraligi[0]) / sx : 0);
  const ekranY = (y) => rect.y + rect.h - rect.h * (sy > 0 ? (y - yAraligi[0]) / sy : 0);
  return { ekranX, ekranY, nokta: (x, y) => [ekranX(x), ekranY(y)] };
}

export const solusuk = (renk, a) => alfaRenk(renk, a);
