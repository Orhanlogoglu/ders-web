// `mixWater` (9. sınıf Isıl Denge: sıcak ve soğuk su karışımı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "esit", duration: 7 }, { name: "sicak", duration: 7 }, { name: "soguk", duration: 7 }, { name: "yag", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = { esit: [100, 100, 40, 1], sicak: [200, 100, 50, 1], soguk: [100, 200, 30, 1], yag: [100, 100, 50, 0.5] }[f], k = e(0.3, 0.65), Yg = f === "yag", kv = (x, M, T, ad, c) => { bardak(ctx, x, 200, 80, 108, M * 0.4 * (1 - k), c, 0.4); m(ctx, 1, `${M} g`, x + 40, 222, c, "center", 16); m(ctx, 1, `${ad} ${T} °C`, x + 40, 76, c, "center", 16); }; kv(50, D[0], 70, "su", renkT(70, 0, 75)); kv(230, D[1], 10, Yg ? "yağ" : "su", Yg ? TC.konum : renkT(10)); const c = renkT(D[2], 0, 75), H = (D[0] + D[1]) * 0.28 * k; if (k > 0.02 && k < 0.98) for (const [x, r] of [[136, renkT(70, 0, 75)], [224, Yg ? TC.konum : renkT(10)]]) kalem(ctx, [[x, 206], [180 + (x - 180) * 0.6, 240], [180 + (x - 180) * 0.6, 320]], r, 6); bardak(ctx, 110, 334, 140, 92, H, c, 0.45); if (Yg && k > 0.9) kalem(ctx, [[112, 334 - H / 2], [248, 334 - H / 2]], TC.konum, 2.4); m(ctx, e(0.7, 0.8), `${D[2]} °C`, 180, 334 - H - 18, c, "center", 22); satir(ctx, e, { esit: [["Kütleler eşit:", 0, 0], ["denge tam ortada,", TC.konum, 5], ["40 °C.", TC.konum, 5]], sicak: [["Sıcak su 2 kat:", 0, 0], ["denge sıcağa yakın,", TC.konum, 5], ["50 °C.", TC.konum, 5]], soguk: [["Soğuk su 2 kat:", 0, 0], ["denge soğuğa yakın,", TC.konum, 5], ["30 °C.", TC.konum, 5]], yag: [["100 g soğuk yağ:", 0, 0], ["öz ısısı suyun", 0, 1], ["yarısı.", 0, 1], ["Denge suya yakın,", TC.konum, 5], ["50 °C.", TC.konum, 5]] }[f], 366, 130);
}
