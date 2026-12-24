// `unitChain` (9. sınıf Temel ve Türetilmiş Nicelikler: newton, joule, watt; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "newton", duration: 7 }, { name: "joule", duration: 7 }, { name: "watt", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = f === "newton" ? sinirla(p / 0.8) ** 2 : sinirla(p / 0.8), x = f === "newton" ? 60 + 180 * q : f === "joule" ? 80 + 160 * q : 0; if (f !== "watt") { kalem(ctx, [[24, 250], [350, 250]], TC.cizgi, 3); kutucuk(ctx, x, 200, 50, 50, TC.konum, 0.35, 3); m(ctx, 1, "1 kg", x + 25, 226, TC.konum, "center", 16); ok(ctx, x + 52, 225, x + 98, 225, TC.kuvvet, 5); m(ctx, 1, "1 N", x + 76, 200, TC.kuvvet, "center"); if (f === "joule") { olcuYatay(ctx, 280, 80, 240, TC.hiz); m(ctx, 1, "1 m", 160, 304, TC.hiz, "center"); } else m(ctx, 1, "sürtünme yok", 185, 280, TC.soluk, "center", 15); } else { resim(ctx, "saat", 110, 170, 7 * p, 1.2); const n = Math.min(Math.floor(5 * p) + 1, 5); for (let i = 0; i < n; i++) { kutucuk(ctx, 216, 280 - 38 * i, 90, 30, TC.ivme, 0.5); m(ctx, 1, "1 J", 261, 296 - 38 * i, TC.cizgi, "center", 16); } m(ctx, 1, "her saniye 1 J", 185, 336, TC.ivme, "center"); } satir(ctx, e, { newton: [["Kuvvet birimi", TC.konum, 0], ["1 kg kütleye", 0, 1.4], ["1 m/s² ivme veren", 0, 1.4], ["kuvvet: 1 newton", 0, 1.4], ["1 N = 1 kg·m/s²", TC.kuvvet, 4.4]], joule: [["Enerji birimi", TC.konum, 0], ["1 N kuvvetle 1 m", 0, 1.4], ["itmek: 1 joule", 0, 1.4], ["1 J = 1 N·m", TC.hiz, 4.4]], watt: [["Güç birimi", TC.konum, 0], ["Saniyede 1 J enerji", 0, 1.4], ["aktarmak: 1 watt", 0, 1.4], ["1 W = 1 J/s", TC.ivme, 4.4]] }[f], 372, 100);
}
