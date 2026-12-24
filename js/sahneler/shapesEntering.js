// `shapesEntering` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): alana giren üçgen ve çember, ivmelenerek çıkan dikdörtgen: akımın yönü ve değişimi.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "ucgen", duration: 8 }, { name: "cember", duration: 8 }, { name: "ivme", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = e(0.05, 0.85), iv = f === "ivme", s = f === "cember" ? 1 : -1, B0 = iv ? 40 : 150, B1 = iv ? 190 : 338; bolge(ctx, B0, 66, B1, 330, s, { adim: 44, a: 0.45 }); let P, g, y; const D = 110;
  if (f === "ucgen") { const x = 150 + D * q; P = [[x, 200], [x - D, 200 - 74], [x - D, 200 + 74]]; g = (t) => t; y = 1; } else if (f === "cember") { const r = 58, x = 150 + 2 * r * q - r; P = cemberNk(x, 200, r); g = (t) => 2 * Math.sqrt(Math.max(t - t * t, 0)); y = -1; } else { const x = 80 + 110 * q * q; P = [[x, 150], [x + 110, 150], [x + 110, 250], [x, 250]]; g = (t) => t; y = 1; }
  ctx.save(); ctx.fillStyle = alfaRenk(TC.hiz, 0.16); ctx.beginPath(); P.forEach((a, i) => (i ? ctx.lineTo(...a) : ctx.moveTo(...a))); ctx.fill(); ctx.restore(); kalem(ctx, kapali(P), TC.cizgi, 4.4); const n = P.length, Z = n > 10 ? P : P.flatMap((a, i) => [0, 0.5].map((k) => [a[0] + (P[(i + 1) % n][0] - a[0]) * k, a[1] + (P[(i + 1) % n][1] - a[1]) * k])); akimlar(ctx, Z, y * (f === "ucgen" ? -1 : 1), n > 10 ? 4 : n, g(q) > 0.05 ? 1 : 0); const xs = Math.max(...P.map((a) => a[0])), hz = iv ? 10 + 26 * q : 36; ok(ctx, xs, 200, xs + hz, 200, TC.hiz, 4.2);
  if (!iv) { const xk = 150, u = f === "ucgen" ? 74 * q : 58 * g(q); if (u > 4) kalem(ctx, [[xk, 200 - u], [xk, 200 + u]], TC.konum, 5); } else kalem(ctx, [[190, 150], [190, 250]], TC.konum, 5);
  const A = grafik(ctx, { x: 390, y: 84, w: 150, h: 104 }, { x: [0, 1], y: [0, 1.15], xs: [], ys: [], yAd: "*I*", xAd: "*t*", renk: AKIM }); A.egri(g, 0, q, AKIM, 3.6); A.nokta(q, g(q), AKIM);
  satir(ctx, p, f === "ucgen" ? [["Hız sabit, ⊗ akı artar:", ALAN, 0], ["akım: saat yönü tersi", AKIM, 1], ["Sınırdaki kesit (sarı)", TC.konum, 2], ["düzgün büyür:", TC.konum, 2], ["akım da düzgün artar.", AKIM, 3]] : f === "cember" ? [["Hız sabit, ⊙ akı artar:", ALAN, 0], ["akım saat yönünde", AKIM, 1], ["Kesit önce büyür, yarı", TC.konum, 2], ["yoldan sonra küçülür:", TC.konum, 2], ["akım artar, azalır.", AKIM, 3]] : [["Çıkarken ⊗ akı azalır:", ALAN, 0], ["akım saat yönünde", AKIM, 1], ["Kesit sabit ama hız", TC.konum, 2], ["düzgün artıyor:", TC.hiz, 2], ["akım da düzgün artar.", AKIM, 3]], 352, 234, 28);
}
