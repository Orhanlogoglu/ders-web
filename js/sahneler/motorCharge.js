// `motorCharge` (10. sınıf Elektrik Akımı; web'e özel, 2026-12-24): motorun akımı 0–4 s'de 0→4 A, 4–8 s 4 A: 8 C + 16 C = 24 C, ortalama 3 A.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "artar", duration: 7 }, { name: "sabit", duration: 7 }, { name: "ort", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), k = sinirla(p / 0.7), t = f === "artar" ? 4 * k : f === "sabit" ? 4 + 4 * k : 8, I = Math.min(t, 4), q = t <= 4 ? t * t / 2 : 8 + 4 * (t - 4); arka(ctx, w, h, kare, ortam);
  const A = grafik(ctx, { x: 66, y: 66, w: 280, h: 250 }, { x: [0, 8], y: [0, 5], xs: [2, 4, 6, 8], ys: [1, 2, 3, 4], yAd: "*I* (A)", renk: DR.akim }), u = Math.min(t, 4); A.alan([[0, 0], [u, 0], [u, u]], DR.volt, 0.45); if (t > 4) A.alan([[4, 0], [t, 0], [t, 4], [4, 4]], TC.hiz, 0.4); A.cizgi(t > 4 ? [[0, 0], [4, 4], [t, 4]] : [[0, 0], [u || 0.01, u]], DR.akim, 3.4); A.nokta(t, I, DR.akim); const son = f !== "artar"; if (son || p > 0.72) yazi(ctx, "8 C", A.X(2.8), A.Y(1), { hiza: "center", ag: 700, renk: DR.volt }); if (f === "ort" || (f === "sabit" && p > 0.72)) yazi(ctx, "16 C", A.X(6), A.Y(1.4), { hiza: "center", ag: 700, renk: TC.hiz });
  const c = [470, 96], a = q * 1.7; cember(ctx, ...c, 36, TC.cizgi, 2.8); for (let i = 0; i < 3; i++) { const z = a + i * 2 * Math.PI / 3; kalem(ctx, [c, [c[0] + 32 * Math.cos(z), c[1] + 32 * Math.sin(z)]], TC.cizgi, 3); } yazi(ctx, "motor", 470, 150, { hiza: "center", renk: TC.soluk, ag: 700 }); m(ctx, 1, `*I* = ${ond(I, 1)} A`, 378, 190, DR.akim); m(ctx, 1, `*q* = ${ond(q, 1)} C`, 378, 220, DR.volt);
  if (f === "artar") m(ctx, e(0.75, 0.88), "üçgen: 4·4 / 2 = 8 C", 378, 268, DR.volt); if (f === "sabit") { m(ctx, e(0.75, 0.86), "4 A · 4 s = 16 C", 378, 268, TC.hiz); m(ctx, e(0.86, 0.96), "toplam 24 C", 378, 298); } if (f === "ort") { saydam(ctx, e(0.15, 0.4), () => A.cizgi([[0, 3], [8, 3]], TC.cizgi, 2.6, { kesik: [8, 6] })); m(ctx, e(0.4, 0.55), "ortalama akım:", 378, 268); m(ctx, e(0.4, 0.55), "24 C / 8 s = 3 A", 378, 298, DR.akim); }
}
