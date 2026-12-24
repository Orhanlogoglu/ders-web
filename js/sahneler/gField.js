// `gField` (12. sınıf Çembersel Hareket: kürenin çekim alanı ve grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "cizgi", duration: 8 }, { name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "cizgi") { const C = [180, 200], R = 58; kure(ctx, ...C, R, YER, 0.25); for (let i = 0; i < 12; i++) { const u = PI2 * i / 12, q = e(0.05 + 0.03 * i, 0.3 + 0.03 * i), c = [Math.cos(u), Math.sin(u)], K = [0.05, 0.75, 0.45, 0.75, 0.05, 0.75, 0.05, 0.75, 0.45, 0.75, 0.05, 0.75][i] * R, a = 146, z = a - (a - R) * q; ok(ctx, C[0] + a * c[0], C[1] + a * c[1], C[0] + z * c[0], C[1] + z * c[1], TC.kuvvet, 3); if (q > 0.98) kalem(ctx, [[C[0] + R * c[0], C[1] + R * c[1]], [C[0] + K * c[0], C[1] + K * c[1]]], alfaRenk(TC.kuvvet, 0.7), 2.4); } disk(ctx, ...C, 4, TC.cizgi); satir(ctx, e, [["Çizgiler merkeze doğru.", TC.kuvvet, 0], ["Dışarıda uzaklaştıkça", 0, 2], ["seyrekleşir: alan zayıflar.", 0, 2], ["İçeride merkeze doğru", TC.konum, 4], ["çizgi azalır; merkezde", TC.konum, 4], ["alan sıfırdır.", TC.konum, 4]], 344, 115); return; }
  const G = grafik(ctx, { x: 58, y: 86, w: 272, h: 220 }, { x: [0, 4.3], y: [0, 11.5], xs: [1, 2, 3, 4], ys: [2.5, 5, 10], yAd: "*g* (m/s²)", xAd: "*r* (*R*)", renk: TC.kuvvet, boyut: 15 }), s = 4 * e(0.02, 0.75); G.alan([[0, 0], [1, 0], [1, 11.2], [0, 11.2]], YER, 0.14); G.cizgi([[0, 0], [Math.min(s, 1), 10 * Math.min(s, 1)]], TC.konum, 4.5); if (s > 1) G.egri((x) => 10 / x / x, 1, s, TC.kuvvet, 4.5); if (s > 2) G.nokta(2, 2.5, TC.cizgi, 6); m(ctx, 1, "içi", G.X(0.5), G.Y(10.7), YER, "center", 16); satir(ctx, e, [["İçeride *g*, *r* ile", TC.konum, 0], ["doğru orantılı artar.", TC.konum, 0], ["En büyük yüzeyde.", 0, 2.5], ["Dışarıda 1 / *r*² ile azalır:", TC.kuvvet, 4], ["2*R*'de dörtte bir.", TC.kuvvet, 4], ["(homojen küre için)", TC.soluk, 6]], 346, 110);
}
