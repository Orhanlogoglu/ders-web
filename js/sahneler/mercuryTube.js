// `mercuryTube` (9. sınıf Açık Hava Basıncı: Torricelli deneyi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "denge", duration: 9 }, { name: "egik", duration: 8 }, { name: "dag", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 300, k = 2.4, D = f === "dag", hh = f === "denge" ? 100 - 24 * e(0.1, 0.45) : D ? 76 - 16 * e(0.2, 0.6) : 76, C = TC.soluk; dolu(ctx, [[60, Y], [310, Y], [310, 336], [60, 336]], C, 0.6); kalem(ctx, [[60, 280], [60, 336], [310, 336], [310, 280]], TC.cizgi, 3); const tup = (x, a) => { const u = [Math.sin(a), -Math.cos(a)], n = [Math.cos(a), Math.sin(a)], L = 100 * k, s = hh * k / Math.cos(a), q = (t, c) => [x + u[0] * t + n[0] * c, Y + 16 + u[1] * t + n[1] * c]; dolu(ctx, [q(0, -9), q(0, 9), q(s + 16, 9), q(s + 16, -9)], C, 0.85); kalem(ctx, [q(0, -9), q(L + 8, -9), q(L + 8, 9), q(0, 9)], TC.cizgi, 3); }; tup(f === "egik" ? 110 : 185, 0); if (f === "egik") tup(185, 0.62 * e(0.1, 0.5)); const x0 = f === "egik" ? 80 : 150; olcuDusey(ctx, x0, Y - hh * k, Y, TC.konum); m(ctx, 1, `${ond(hh, 0)} cm`, x0 - 8, Y - hh * k / 2, TC.konum, "right", 15); if (f === "egik") kalem(ctx, [[70, Y - 76 * k], [345, Y - 76 * k]], TC.konum, 2, { kesik: [7, 6] }); else for (const x of [90, 120, 240, 270]) ok(ctx, x, Y - (D ? 40 : 52), x, Y - 4, TC.kuvvet, 4); if (f !== "egik") m(ctx, 1, "*P*₀", 255, Y - 74, TC.kuvvet, "center"); m(ctx, f === "denge" ? e(0.5, 0.6) : 0, "boşluk", 204, 76, TC.hiz, "left", 15); satir(ctx, e, { denge: [["Cıva 76 cm'de durur.", 0, 0], ["Açık hava basıncı", TC.kuvvet, 3], ["cıva sütununu", TC.kuvvet, 3], ["dengeler.", TC.kuvvet, 3], ["1 atm = 76 cmHg", TC.konum, 5]], egik: [["Boruyu eğ: cıvanın", 0, 0], ["boyu uzar.", 0, 0], ["Düşey yükseklik", TC.konum, 3], ["yine 76 cm.", TC.konum, 3]], dag: [["Dağa çık: üstte daha", 0, 0], ["az hava var.", 0, 0], ["Sütun kısalır,", TC.konum, 3], ["örneğin 60 cm.", TC.konum, 3]] }[f], 372, 120);
}
