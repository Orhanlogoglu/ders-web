// `rodRace` (9. sınıf Isı İletim Hızı: ısı iletim yarışı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "yaris", duration: 11 }, { name: "sonuc", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R1 = f === "sonuc", t = R1 ? 60 : 60 * e(0, 0.95); kutucuk(ctx, 22, 84, 30, 230, TC.kuvvet, 0.7, 3); [["bakır", 8, "95"], ["alüminyum", 14, "57"], ["demir", 40, "19"], ["cam", 999, "0,24"]].forEach(([ad, s, k2], i) => { const y = 104 + 56 * i, q = Math.min(t / s, 1), n = 18; for (let j = 0; j < n; j++) kalem(ctx, [[52 + 13 * j, y], [65 + 13 * j, y]], renkT(100 * sinirla(1.15 * Math.sqrt(q) * 1.5 - 1.1 * j / n)), 10); m(ctx, 1, ad, 60, y - 18, TC.cizgi, "left", 16); const d = q >= 1 ? 26 * sinirla((t - s) / 2) : 0; disk(ctx, 294, y + 10 + d, 6, q >= 1 ? TC.konum : TC.soluk); m(ctx, 1, R1 ? k2 : q >= 1 ? `${s} s` : "", 312, y, TC.konum, "left", 16); }); if (!R1) m(ctx, 1, `süre: ${ond(t, 0)} s`, 180, 334, TC.konum, "center", 18); else m(ctx, 1, "ısı iletim katsayısı, cal/(s·m·°C)", 190, 338, TC.konum, "center", 15); satir(ctx, e, R1 ? [["Katsayısı büyük olan", TC.konum, 0], ["ısıyı hızlı iletir.", TC.konum, 0], ["Metaller iletken;", 0, 3], ["cam, tahta, plastik,", 0, 3], ["durgun hava yalıtkan.", 0, 3]] : [["Uçlarda mumla", 0, 0], ["tutturulmuş toplar.", 0, 0], ["Isı ulaşınca mum", TC.konum, 2], ["erir, top düşer.", TC.konum, 2], ["Camdaki düşmedi!", 0, 5.8]], 372, 120); if (R1) calNot(ctx);
}
