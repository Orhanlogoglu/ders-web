// `scalarVectorPairs` (9. sınıf Skaler ve Vektörel Nicelikler: kardeş nicelikler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kutle", duration: 8 }, { name: "surat", duration: 8 }, { name: "yol", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kutle") { cember(ctx, 185, 170, 34, TC.konum, 3); disk(ctx, 185, 170, 33, alfaRenk(TC.konum, 0.35)); m(ctx, 1, "2 kg", 185, 171, TC.cizgi, "center"); ok(ctx, 185, 206, 185, 206 + 90 * e(0.4, 0.6), TC.kuvvet, 6); m(ctx, e(0.6, 0.7), "20 N", 204, 280, TC.kuvvet); } else if (f === "surat") { const q = p; for (const [y, yon, r] of [[150, 1, TC.hiz], [270, -1, TC.konum]]) { kalem(ctx, [[24, y], [346, y]], TC.cizgi, 2.6); const x = 185 + yon * (-90 + 150 * q); araba(ctx, x, y, { renk: r, yon }); ok(ctx, x + yon * 36, y - 16, x + yon * 82, y - 16, r, 4); m(ctx, 1, "50 km/h", 185, y + 22, r, "center", 16); } } else { const X = (a) => 60 + 26 * a, q = 8 * sinirla(p / 0.6), x = q < 5 ? q : 10 - q; kalem(ctx, [[36, 230], [340, 230]], TC.cizgi, 2.6); for (const [a, t] of [[0, "ev"], [5, "market"]]) { kalem(ctx, [[X(a), 230], [X(a), 240]], TC.cizgi, 2); m(ctx, 1, t, X(a), 256, TC.soluk, "center", 16); } kosucu(ctx, X(x), 228, { renk: TC.konum, adim: 4 * p, yon: q < 5 ? 1 : -1 }); kalem(ctx, q < 5 ? [[X(0), 160], [X(q), 160]] : [[X(0), 160], [X(5), 160], [X(5), 146], [X(x), 146]], TC.ivme, 3.4); if (q >= 8) { ok(ctx, X(0), 296, X(2), 296, TC.hiz, 5); } } satir(ctx, e, { kutle: [["Kütle: 2 kg", TC.konum, 0], ["yön yok: skaler", 0, 1], ["Ağırlık: 20 N, aşağı", TC.kuvvet, 3.6], ["yön var: vektörel", 0, 4.6]], surat: [["İkisinin sürati aynı:", 0, 0], ["50 km/h (skaler)", TC.ivme, 1], ["Hızları farklı:", 0, 3.4], ["50 km/h, doğuya", TC.hiz, 4.4], ["50 km/h, batıya", TC.konum, 5.4]], yol: [["500 m git, 300 m dön", 0, 0], ["Alınan yol: 800 m", TC.ivme, 4.6], ["(skaler)", TC.ivme, 4.6], ["Yer değiştirme:", TC.hiz, 5.8], ["200 m, doğuya", TC.hiz, 5.8], ["(vektörel)", TC.hiz, 5.8]] }[f], 372, 100);
}
