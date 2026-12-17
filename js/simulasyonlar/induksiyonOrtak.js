// İndüksiyon simülasyonları için ortak çizim/biçim parçaları (11. sınıf, İndüksiyon akımı). Yalnızca web.
// Kullanan: railRodLab, rotatingRodLab, fluxInterpretLab, mutualInductionLab, selfInductionLab. Mevcut dosyalara dokunmaz.
import { zenginYazi, alfaRenk, yuvarlakDikdortgen, sayiTR } from "../anim/cizim.js";
import { etema } from "../anim/elektrik3d.js";
export { YAZI, sinir, oklu, vektor, sembol, zemin, olcer, etiket } from "./manyetikOrtak.js";

const NS = " ";
/** Gerilimi uygun birimle yazar: 0 < |ε| < 0,1 V ise mV. */
export function gerilimYazi(v, ondalik = 2) {
  if (!Number.isFinite(v)) return { deger: "—", birim: "V" };
  return Math.abs(v) < 0.1 && Math.abs(v) > 0 ? { deger: sayiTR(v * 1000, ondalik), birim: "mV" } : { deger: sayiTR(v, ondalik), birim: "V" };
}
export const gerilimMetni = (v, ondalik = 2) => { const g = gerilimYazi(v, ondalik); return `${g.deger}${NS}${g.birim}`; };

/** 3B çizimi dener; WebGL yoksa (ya da lab yoksa) 2B yedeği çizer. Döner: 3B çizildi mi. */
export function govde(ctx, lab, f3, f2) {
  const b = !!lab?.ciz(ctx, f3);
  if (!b) f2?.();
  return b;
}

/** Alan işaretleri ızgarası: yön +1 → ⊗ (sayfaya), −1 → ⊙ (okuyucuya). */
export function alanIzgarasi(ctx, x0, y0, x1, y1, sut, sat, yon, { r = 6.5, alfa = 0.6, atla = null } = {}) {
  ctx.save(); ctx.strokeStyle = alfaRenk(etema.alan, alfa); ctx.fillStyle = alfaRenk(etema.alan, alfa); ctx.lineWidth = 1.8;
  for (let i = 0; i < sut; i++) for (let j = 0; j < sat; j++) {
    const x = x0 + ((i + 0.5) * (x1 - x0)) / sut, y = y0 + ((j + 0.5) * (y1 - y0)) / sat;
    if (atla && atla(x, y)) continue;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    if (yon > 0) { const a = r * 0.55; ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x - a, y + a); ctx.lineTo(x + a, y - a); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(x, y, r * 0.28, 0, 7); ctx.fill(); }
  }
  ctx.restore();
}

/** Küçük zaman grafiği: kart, sıfır çizgisi, eğri(ler) ve imleç. seriler: [{ nokta: [[t, v]…], renk }]; tMax, vMax (simetrik ±). */
export function miniGrafik(ctx, { x, y, w, h, baslik, birim = "", seriler, tMax, vMax, imlec = null, deger = null }) {
  ctx.save();
  yuvarlakDikdortgen(ctx, x, y, w, h, 10); ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1.5; ctx.stroke();
  zenginYazi(ctx, baslik, x + 10, y + 16, { boyut: 20, kalin: true, renk: etema.yazi, taban: "middle" });
  if (birim) zenginYazi(ctx, birim, x + w - 10, y + 16, { boyut: 20, renk: etema.ikincil, hiza: "right", taban: "middle" });
  const gx0 = x + 12, gx1 = x + w - 12, gy0 = y + 32, gy1 = y + h - 8, gm = (gy0 + gy1) / 2;
  const px = (t) => gx0 + (gx1 - gx0) * Math.min(Math.max(t / tMax, 0), 1), py = (v) => gm - ((gy1 - gy0) / 2) * Math.max(-1.05, Math.min(1.05, v / (vMax || 1)));
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.8); ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(gx0, gm); ctx.lineTo(gx1, gm); ctx.stroke(); ctx.setLineDash([]);
  for (const s of seriler) {
    if (s.nokta.length < 2) continue;
    ctx.strokeStyle = s.renk; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath();
    s.nokta.forEach(([t, v], i) => (i ? ctx.lineTo(px(t), py(v)) : ctx.moveTo(px(t), py(v)))); ctx.stroke();
  }
  if (imlec != null && deger != null) {
    ctx.fillStyle = seriler[0].renk; ctx.beginPath(); ctx.arc(px(imlec), py(deger), 5.5, 0, 7); ctx.fill();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}

/** Galvanometre kadranı (2B): (px, py) ibre ekseni; ib −1…1 (sağ +). */
export function kadran(ctx, px, py, ib, { r = 52, renk = etema.yazi } = {}) {
  ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = alfaRenk(renk, 0.6);
  ctx.beginPath(); ctx.arc(px, py, r, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); ctx.stroke();
  for (let k = -2; k <= 2; k++) {
    const t = -Math.PI / 2 + k * 0.5, L = k === 0 ? 12 : 7;
    ctx.beginPath(); ctx.moveTo(px + r * Math.cos(t), py + r * Math.sin(t)); ctx.lineTo(px + (r - L) * Math.cos(t), py + (r - L) * Math.sin(t)); ctx.stroke();
  }
  const t = -Math.PI / 2 + ib * 1.0;
  ctx.strokeStyle = etema.kuzey; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (r - 4) * Math.cos(t), py + (r - 4) * Math.sin(t)); ctx.stroke();
  ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill();
  ctx.restore();
}
