// `thinFilm` (12. sınıf Dalgalar, Maarif: ince zarda girişim; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
const sn1 = (p) => 6 * p;
export const fazlar = [{ name: "isin", duration: 8 }, { name: "renk", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.5), a = 160, c = 230; if (f === "isin") { dolu(ctx, [[30, a], [330, a], [330, c], [30, c]], TC.hiz, 0.22); kalem(ctx, [[30, a], [330, a]], TC.hiz, 3); kalem(ctx, [[30, c], [330, c]], TC.hiz, 3); kalem(ctx, [[50, 60], [130, a]], TC.cizgi, 3); ok(ctx, 82, 100, 100, 122.5, TC.cizgi, 3); kalem(ctx, [[130, a], [210, 60]], KIR, 3.4, { oran: z }); kalem(ctx, [[130, a], [170, c], [210, a], [290, 60]], MAV, 3.4, { oran: z }); m(ctx, 1, "sabun zarı", 36, 250, TC.hiz, "left", 16); }
  else { const r = 92, O = [180, 196]; for (let i = 0; i < 24; i++) yayC(ctx, ...O, r - 3.4 * i, 0, 7, alfaRenk(GOKK[Math.floor(i + sn1(p)) % 6], 0.5 * z), 3.2); daire(ctx, ...O, r, TC.cizgi, 3); }
  satir(ctx, e, f === "isin" ? [["Işık zarın iki", 0, 0], ["yüzeyinden de yansır.", 0, 0], ["Yansıyan iki ışın", TC.konum, 3], ["girişim yapar.", TC.konum, 3]] : [["Zarın kalınlığına göre", 0, 0], ["bazı renkler güçlenir,", TC.konum, 1.5], ["bazıları söner.", TC.kuvvet, 1.5], ["Yağ lekesindeki renkler", 0, 4], ["de böyle oluşur.", 0, 4]], 356, 120);
}
