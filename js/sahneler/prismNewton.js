// `prismNewton` (9. sınıf Fizik Bilimine Yön Verenler: prizma deneyi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "ayir", duration: 9 }, { name: "birlestir", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = f === "birlestir", q = R ? 1 : sinirla(p / 0.6), z = R ? sinirla(p / 0.6) : 0, PZ = (x, y, s) => { const N = [[x - 46, y + 40 * s], [x, y - 40 * s], [x + 46, y + 40 * s]]; dolu(ctx, N, TC.hiz, 0.14); kalem(ctx, [...N, N[0]], TC.cizgi, 3); }, kes = (N, u) => { const L = N.slice(1).map((c, i) => Math.hypot(c[0] - N[i][0], c[1] - N[i][1])); let r = u * L.reduce((a, c) => a + c, 0); const o = [N[0]]; for (let i = 0; i < L.length && r > 0; i++) { const k = Math.min(r / L[i], 1); o.push([N[i][0] + (N[i + 1][0] - N[i][0]) * k, N[i][1] + (N[i + 1][1] - N[i][1]) * k]); r -= L[i]; } return o; }; kalem(ctx, [[30, 210], [30 + 112 * Math.min(4 * q, 1), 210 - 26 * Math.min(4 * q, 1)]], TC.cisim, 5); if (q > 0.25) RENKLER.forEach((r, i) => { const N = [[142, 184], [178, 184 + 2 * i], [330, 200 + 18 * i]]; kalem(ctx, kes(N, (q - 0.25) / 0.75), r, 3); if (z > 0) kalem(ctx, kes([[330, 200 + 18 * i], [376, 244]], z * 2), r, 3); }); if (z > 0.5) kalem(ctx, [[376, 244], [376 + 170 * (2 * z - 1), 244 + 10 * (2 * z - 1)]], TC.cisim, 5); PZ(160, 190, 1); if (R) PZ(352, 236, -1.35); m(ctx, 1, "beyaz ışık", 34, 238, TC.cisim, "left", 16); if (!R) { m(ctx, e(0.6, 0.7), "kırmızı: en az sapar", 342, 198, RENKLER[0], "left", 17); m(ctx, e(0.6, 0.7), "mor: en çok sapar", 342, 294, RENKLER[5], "left", 17); } else m(ctx, e(0.6, 0.7), "yeniden beyaz", 540, 230, TC.cisim, "right", 16); m(ctx, 1, R ? "Ters duran ikinci prizma renkleri birleştirir" : "Prizma, beyaz ışığı renklere ayırır", 292, 76, TC.konum, "center"); m(ctx, e(0.7, 0.82), R ? "Demek ki renkler beyaz ışığın içindedir" : "Renkleri prizma mı yapıyor, yoksa ışıkta mı var?", 292, 346, TC.cizgi, "center");
}
