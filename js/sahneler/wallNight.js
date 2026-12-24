// `wallNight` (9. sınıf Isı İletim Hızı: soğuk gecede duvar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "sifir", duration: 7 }, { name: "eksi", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X1 = f === "eksi", d = X1 ? -10 * e(0.05, 0.3) : 0, q = 300 * (20 - d) / 20; dolu(ctx, [[20, 80], [150, 80], [150, 310], [20, 310]], TC.ivme, 0.16); dolu(ctx, [[210, 80], [350, 80], [350, 310], [210, 310]], TC.hiz, X1 ? 0.3 : 0.16); kutucuk(ctx, 150, 80, 60, 230, TC.soluk, 0.5, 3); for (let i = 0; i < 5; i++) kalem(ctx, [[150, 126 + 46 * i - 10], [210, 126 + 46 * i - 10]], TC.cizgi, 1.6); termo(ctx, 52, 270, 20, { min: -20, max: 40, boy: 120, renk: TC.ivme, yaz: "" }); m(ctx, 1, "20 °C", 52, 298, TC.ivme, "center", 16); termo(ctx, 322, 270, d, { min: -20, max: 40, boy: 120, renk: TC.hiz, yaz: "" }); m(ctx, 1, `${ond(d, 0)} °C`, 322, 298, TC.hiz, "center", 16); isiOk(ctx, 86, 190, 86 + 0.62 * q * e(0, 0.2), 190, TC.kuvvet, p * 6, 3 + q / 100, 6); m(ctx, 1, `saatte ${ond(q, 0)} kcal`, 180, 336, TC.kuvvet, "center", 18); satir(ctx, e, X1 ? [["Fark 30 °C oldu:", 0, 0], ["1,5 katı.", TC.konum, 2], ["Isı kaybı da 1,5 katı:", 0, 3], ["450 kcal.", TC.kuvvet, 3], ["Yalıtım soğukta daha", 0, 5], ["çok işe yarar.", 0, 5]] : [["Fark 20 °C:", TC.konum, 0], ["duvardan saatte", 0, 1], ["300 kcal kaçar.", TC.kuvvet, 1]], 368, 125); calNot(ctx);
}
