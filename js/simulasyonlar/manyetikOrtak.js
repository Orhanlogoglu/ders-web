// Manyetik alan simülasyonları için ortak 2B çizim parçaları (11. sınıf Elektrik ve Manyetizma). Yalnızca web.
// Kullanan: wireFieldLab, wireLoopLab, arcFieldLab, coilBatteryLab. Mevcut simülasyonlara dokunmaz.
import { zenginYazi, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema } from "../anim/elektrik3d.js";

export const YAZI = 20;
export const K = 1e-7;                          // N/A² (= μ₀/4π)
export const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

/** Okun ucu (üçgen) (x, y) noktasında, aci yönünde (ekran açısı). */
export function oklu(ctx, x, y, aci, renk, b = 9) {
  ctx.fillStyle = renk;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(aci) * b, y + Math.sin(aci) * b);
  ctx.lineTo(x - Math.cos(aci) * b * 0.55 - Math.sin(aci) * b * 0.7, y - Math.sin(aci) * b * 0.55 + Math.cos(aci) * b * 0.7);
  ctx.lineTo(x - Math.cos(aci) * b * 0.55 + Math.sin(aci) * b * 0.7, y - Math.sin(aci) * b * 0.55 - Math.cos(aci) * b * 0.7);
  ctx.closePath(); ctx.fill();
}
/** Çizgi + uç: (x0,y0) → (x1,y1). */
export function vektor(ctx, x0, y0, x1, y1, renk, kalinlik = 3.5, b = 10) {
  const uz = Math.hypot(x1 - x0, y1 - y0);
  if (uz < 2) return;
  const aci = Math.atan2(y1 - y0, x1 - x0), kisa = Math.min(b * 0.6, uz);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(aci) * kisa, y1 - Math.sin(aci) * kisa); ctx.stroke();
  oklu(ctx, x1, y1, aci, renk, Math.min(b, uz * 1.2));
}
/** Alan/akım sembolü: ⊙ (okuyucuya) ya da ⊗ (sayfaya). */
export function sembol(ctx, x, y, yarim, okuyucuya, renk, kalinlik = 2.5) {
  ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = kalinlik;
  ctx.beginPath(); ctx.arc(x, y, yarim, 0, Math.PI * 2); ctx.stroke();
  if (okuyucuya) { ctx.beginPath(); ctx.arc(x, y, yarim * 0.3, 0, Math.PI * 2); ctx.fill(); }
  else {
    const a = yarim * 0.62;
    ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x + a, y - a); ctx.lineTo(x - a, y + a); ctx.stroke();
  }
}
/** Zemin degradesi (tema.ust → tema.alt). */
export function zemin(ctx, w, h) {
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
}
/** Sağ üst ölçer kutusu: ana (büyük) ve alt (küçük) yazı. */
export function olcer(ctx, w, g) {
  const gx = w - 262, gy = 4, gw = 250, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 24, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 6, { boyut: YAZI, renk: etema.ikincil, hiza: "center", taban: "bottom" });
}
/** Okunaklı etiket: beyaza yakın zeminli yazı (çizgilerin üstünde). */
export function etiket(ctx, metin, x, y, { renk = etema.yazi, hiza = "left", boyut = YAZI } = {}) {
  ctx.save(); ctx.font = `bold ${boyut}px system-ui, sans-serif`;
  const sade = metin.replace(/\*/g, "");
  const gen = ctx.measureText(sade).width + 8, x0 = hiza === "center" ? x - gen / 2 : hiza === "right" ? x - gen : x - 2;
  ctx.fillStyle = "rgba(255,255,255,0.82)"; ctx.fillRect(x0, y - boyut * 0.62, gen, boyut * 1.24);
  ctx.restore();
  zenginYazi(ctx, metin, hiza === "center" ? x : hiza === "right" ? x - 4 : x + 2, y, { boyut, kalin: true, renk, hiza, taban: "middle" });
}
export { alfaRenk };
