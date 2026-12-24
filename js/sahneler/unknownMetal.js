// `unknownMetal` (9. sınıf Isıl Denge: hangi metal; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "at", duration: 8 }, { name: "hesap", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", k = H ? 1 : e(0.25, 0.5), z = H ? 1 : e(0.5, 0.9), Tm = 100 - 70 * z, Ts = 20 + 10 * z; bardak(ctx, 60, 310, 190, 160, 110, renkT(Ts), 0.3); kutucuk(ctx, 50, 134, 210, 184, TC.soluk, 0.05, 5); const y = 84 + 160 * k; kalem(ctx, [[155, 60], [155, y]], TC.cizgi, 2.4); kutucuk(ctx, 125, y, 60, 56, renkT(Tm), 0.6, 3); m(ctx, 1, `${ond(Tm, 0)} °C`, k < 0.5 ? 196 : 155, k < 0.5 ? y + 28 : y - 16, renkT(Tm), k < 0.5 ? "left" : "center", 17); termo(ctx, 310, 296, Ts, { min: 0, max: 50, boy: 160, yaz: "" }); m(ctx, 1, `${ond(Ts, 0)} °C`, 310, 330, renkT(Ts, 0, 50), "center", 17); m(ctx, 1, "metal 200 g, su 300 g", 155, 340, TC.cizgi, "center", 16); satir(ctx, e, H ? [["Suyun aldığı:", TC.hiz, 0], ["300 · 1 · 10 = 3000 cal", TC.hiz, 0], ["Metalin verdiği aynı:", TC.kuvvet, 3], ["200 · *c* · 70 = 3000", TC.kuvvet, 3], ["*c* ≈ 0,21 cal/(g·°C)", TC.konum, 5], ["Alüminyum olabilir.", 0, 6]] : [["100 °C'lik metali 20 °C", 0, 0], ["suya at.", 0, 0], ["Denge 30 °C'de", TC.konum, 5], ["kurulur.", TC.konum, 5]], 366, 115); if (H) calNot(ctx);
}
