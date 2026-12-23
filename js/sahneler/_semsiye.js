// Şemsiyeyle limit hız: iki cismin yan yana düşüşü. F_h = k·A·v², k = 0,5 kg/m³, g = 10 m/s².
// Çözüm: v = v_L·tanh(g·t/v_L), y = v_L²/g·ln cosh(g·t/v_L), v_L = √(m·g/(k·A)).
import { TC, ok, kalem, saydam, evre, alfaRenk, kutu, tebesirCiz, pano } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const K = 0.5, G = 10;
export const limitHiz = (P, A) => Math.sqrt(P / (K * A));
export const hiz = (vl, t) => vl * Math.tanh(G * t / vl);
export const yol = (vl, t) => vl * vl / G * Math.log(Math.cosh(G * t / vl));
export const fazlar = [{ name: "tanit", duration: 5 }, { name: "dusus", duration: 7 }, { name: "denge", duration: 6 }, { name: "grafik", duration: 6 }];
/** x: orta, y: kumaşın tepesi. */
export function semsiye(ctx, x, y, acik, yuk, o = 1) {
  if (acik) { const r = 46 * o; ctx.beginPath(); ctx.arc(x, y + r * 0.92, r, Math.PI, 0); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(x + r - (i + 0.5) * r / 2, y + r * 0.74, x + r - (i + 1) * r / 2, y + r * 0.92); ctx.closePath(); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(TC.hiz, 0.35); ctx.fill(); tebesirCiz(ctx, TC.hiz, 2.6); for (const q of [-0.5, 0.5]) kalem(ctx, [[x, y], [x + q * r * 0.7, y + r * 0.4], [x + q * r, y + r * 0.9]], alfaRenk(TC.hiz, 0.8), 1.4); }
  else { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 9 * o, y + 52 * o); ctx.lineTo(x - 9 * o, y + 52 * o); ctx.closePath(); ctx.fillStyle = alfaRenk(TC.hiz, 0.4); ctx.fill(); tebesirCiz(ctx, TC.hiz, 2.6); }
  kalem(ctx, [[x, y - 5 * o], [x, y + 84 * o]], TC.cizgi, 2.4); kalem(ctx, Array.from({ length: 9 }, (_, i) => [x + 6 * o - 6 * o * Math.cos(Math.PI * i / 8), y + 84 * o + 6 * o * Math.sin(Math.PI * i / 8)]), TC.cizgi, 2.4);
  if (yuk) { kutu(ctx, x - 15 * o, y + 92 * o, 30 * o, 24 * o, { renk: TC.ivme, dolgu: alfaRenk(TC.ivme, 0.35), r: 3 }); }
}
const sn = (v, b = 1) => v.toFixed(b).replace(".", ",").replace(/,0$/, "");
/** tanim: { baslik:{…}, cisimler:[{ad,P,A,acik,yuk}×2], PX, YM, tanit:[satır…], denge, grafik } */
export function sahne(tn) {
  const C = tn.cisimler.map((c) => ({ ...c, vl: limitHiz(c.P, c.A) })), XS = [110, 265], RENK = [TC.konum, TC.ivme];
  return function ciz(ctx, w, h, kare, b, ortam) {
    const f = kare.faz, p = kare.oynayanIlerleme, a = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); yazi(ctx, tn.baslik[f], 16, 30, { ag: 800 });
    const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 366, y, { renk, ag: 700 }));
    if (f === "tanit" || f === "denge") {
      const s = kare.gecen ?? p * 6; C.forEach((c, i) => {
        const x = XS[i], y = 124, alt = y + (c.yuk ? 116 : 92), d = f === "denge";
        if (d) for (let k = 0; k < 7; k++) { const X = x - 54 + 18 * k, u = ((k * 47 + s * 9 * c.vl) % 250); kalem(ctx, [[X, 330 - u], [X, 330 - u - 6 - 1.4 * c.vl]], alfaRenk(TC.cizgi, 0.28), 1.4); }
        semsiye(ctx, x, y, c.acik, c.yuk); const Lp = c.P === C[0].P && i === 1 || i === 0 ? 40 * (tn.agirlik ? 0.6 : 1) : 96, g = d ? 1 : a(0.15, 0.35);
        if (g > 0.03) ok(ctx, x, alt, x, alt + Lp * g, TC.kuvvet, 4.6); saydam(ctx, g, () => etik(ctx, `${c.P} N`, x + 16, alt + Lp * 0.55, { renk: TC.kuvvet, hiza: "left" }));
        if (d) { const q = a(0.08, 0.25); if (q > 0.03) ok(ctx, x, y - 6, x, y - 6 - Math.min(Lp, 62) * q, TC.surtunme, 4.6); saydam(ctx, q, () => etik(ctx, `*F*ₕ = ${c.P} N`, x + 14, y - 40, { renk: TC.surtunme, hiza: "left" })); }
        yazi(ctx, c.ad, x, 372, { hiza: "center", ag: 700, renk: RENK[i] });
      });
      (d => tn[d].forEach(([m, renk], i) => sag(a(0.25 + 0.11 * i, 0.35 + 0.11 * i), m, 110 + 36 * i, renk)))(f);
    } else if (f === "dusus") {
      const t = 3 * Math.min(Math.max((p - 0.06) / 0.84, 0), 1), y0 = 48; for (let m = 0; m <= tn.YM; m += tn.CET) { const y = y0 + 40 + tn.PX * m; kalem(ctx, [[36, y], [320, y]], alfaRenk(TC.cizgi, 0.22), 1); yazi(ctx, String(m), 30, y + 6, { hiza: "right", boyut: 18, renk: TC.soluk }); } yazi(ctx, "m", 30, y0 + 22, { hiza: "right", boyut: 18, renk: TC.soluk });
      C.forEach((c, i) => { const d = yol(c.vl, t), v = hiz(c.vl, t), y = y0 + 40 + tn.PX * d; kalem(ctx, [[XS[i], y0 + 40], [XS[i], y]], alfaRenk(RENK[i], 0.4), 1.6, { kesik: [4, 6] }); semsiye(ctx, XS[i], y - 24, c.acik, c.yuk, 0.5); if (v > 0.5) ok(ctx, XS[i] + 34, y, XS[i] + 34, y + tn.OK * v, RENK[i], 3.6); sag(1, `${c.ad}`, 150 + 88 * i, RENK[i]); sag(1, `*v* = ${sn(v)} m/s`, 178 + 88 * i, RENK[i]); });
      sag(1, `*t* = ${sn(t)} s`, 96); 
    } else {
      const x0 = 64, x1 = 350, Y0 = 330, y1 = 76, T = 6, V = tn.VM, X = (t) => x0 + (x1 - x0) * t / T, Y = (v) => Y0 - (Y0 - y1) * v / V, k = a(0.05, 0.75); ok(ctx, x0, Y0, x1 + 18, Y0, TC.cizgi, 2); ok(ctx, x0, Y0, x0, y1 - 20, TC.cizgi, 2); yazi(ctx, "*t* (s)", x1 + 12, Y0 + 28, { hiza: "right" }); yazi(ctx, "*v* (m/s)", x0 + 10, y1 - 10);
      for (const t of [2, 4]) yazi(ctx, String(t), X(t), Y0 + 26, { hiza: "center", boyut: 18, renk: TC.soluk }); kalem(ctx, Array.from({ length: 21 }, (_, i) => [X(V / 10 * i / 20), Y(V * i / 20)]), alfaRenk(TC.cizgi, 0.45), 1.5, { kesik: [5, 6] }); yazi(ctx, "hava olmasaydı", X(V / 10) + 8, y1 + 14, { boyut: 18, renk: TC.soluk });
      C.forEach((c, i) => { kalem(ctx, [[x0, Y(c.vl)], [x1, Y(c.vl)]], alfaRenk(RENK[i], 0.4), 1.3, { kesik: [5, 5] }); yazi(ctx, String(c.vl), x0 - 8, Y(c.vl) + 6, { hiza: "right", boyut: 18, renk: RENK[i] }); kalem(ctx, Array.from({ length: 81 }, (_, q) => { const t = T * k * q / 80; return [X(t), Y(hiz(c.vl, t))]; }), RENK[i], 3.4); sag(1, c.ad, 170 + 34 * i, RENK[i]); });
      tn.grafik.forEach((m, i) => sag(a(0.7 + 0.08 * i, 0.82 + 0.08 * i), m, 256 + 30 * i));
    }
  };
}
