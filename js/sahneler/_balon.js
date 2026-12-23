// Gezi balonu çizimi (sepetin altı x, y) ve balondan atış modeli. Yukarı +, g = 10 m/s².
import { TC, kalem, kutu, alfaRenk, tebesirCiz } from "../anim/teknikCizim.js";
export const G = 10;
export const yukseklik = (h, v, t) => h + v * t - G * t * t / 2;
export const ucus = (h, v) => (v + Math.sqrt(v * v + 2 * G * h)) / G;
export function balon(ctx, x, y, o = 1) {
  const r = 27 * o, cy = y - 62 * o; ctx.beginPath(); ctx.arc(x, cy, r, Math.PI * 0.85, Math.PI * 2.15); ctx.quadraticCurveTo(x + r * 0.75, cy + r * 0.95, x + 7 * o, cy + r * 1.35); ctx.lineTo(x - 7 * o, cy + r * 1.35); ctx.quadraticCurveTo(x - r * 0.75, cy + r * 0.95, x + r * Math.cos(Math.PI * 0.85), cy + r * Math.sin(Math.PI * 0.85)); ctx.closePath();
  ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(TC.kuvvet, 0.28); ctx.fill(); tebesirCiz(ctx, TC.kuvvet, 2.2);
  for (const k of [-0.42, 0.42]) kalem(ctx, Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [x + k * r * Math.sin(Math.PI * (0.12 + 0.8 * t)) , cy - r + 2.2 * r * t]; }), alfaRenk(TC.kuvvet, 0.7), 1.3);
  kalem(ctx, [[x - 7 * o, cy + r * 1.35], [x - 8 * o, y - 14 * o]], TC.cizgi, 1.2); kalem(ctx, [[x + 7 * o, cy + r * 1.35], [x + 8 * o, y - 14 * o]], TC.cizgi, 1.2); kutu(ctx, x - 9 * o, y - 14 * o, 18 * o, 14 * o, { r: 2, dolgu: alfaRenk(TC.ivme, 0.35), renk: TC.ivme, kal: 1.8 });
}
