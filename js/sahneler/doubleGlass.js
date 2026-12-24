// `doubleGlass` (9. sınıf Isı İletim Hızı: tek cam çift cam; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "tek", duration: 7 }, { name: "cift", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = f === "cift", k = e(0.05, 0.4); dolu(ctx, [[20, 80], [170, 80], [170, 310], [20, 310]], TC.ivme, 0.16); dolu(ctx, [[C ? 226 : 190, 80], [350, 80], [350, 310], [C ? 226 : 190, 310]], TC.hiz, 0.16); kutucuk(ctx, 170, 80, 16, 230, TC.cizgi, 0.5, 3); if (C) { kutucuk(ctx, 214, 80, 16, 230, TC.cizgi, 0.5, 3); parca(ctx, 190, 90, 20, 210, { nx: 2, ny: 9, v: 0.3, t: p * 6, renk: TC.soluk, r: 3 }); m(ctx, 1, "durgun hava", 200, 64, TC.soluk, "center", 15); } for (const y of [140, 200, 260]) isiOk(ctx, 90, y, C ? 90 + 160 * k : 90 + 210 * k, y, TC.kuvvet, p * 6, C ? 2.4 : 6, C ? 3 : 6); m(ctx, 1, "içerisi 20 °C", 92, 330, TC.ivme, "center", 16); m(ctx, 1, "dışarısı 0 °C", 288, 330, TC.hiz, "center", 16); satir(ctx, e, C ? [["İki camın arasında", 0, 0], ["durgun hava var:", TC.konum, 0], ["iyi bir yalıtkan.", TC.konum, 0], ["Yün kazak, kuş tüyü", 0, 4], ["ve strafor da havayı", 0, 4], ["hapseder.", 0, 4]] : [["Cam ince: ısı hızla", TC.kuvvet, 0], ["dışarı iletilir.", TC.kuvvet, 0]], 368, 125);
}
