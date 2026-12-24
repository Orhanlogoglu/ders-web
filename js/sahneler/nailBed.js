// `nailBed` (9. sınıf Basınç: çivili yatak; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "tek", duration: 7 }, { name: "cok", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = f === "cok", Y = 280; kalem(ctx, [[24, Y + 26], [350, Y + 26]], TC.cizgi, 3); const X = C ? Array.from({ length: 27 }, (_, i) => 42 + 11 * i) : [185]; for (const x of X) kalem(ctx, [[x - 3, Y + 24], [x, Y], [x + 3, Y + 24]], TC.cizgi, 2); if (C) { const y = Y - 16; kalem(ctx, [[60, y], [268, y]], TC.konum, 12); cember(ctx, 292, y - 4, 16, TC.konum, 4); ok(ctx, 170, y - 90, 170, y - 14, TC.kuvvet, 6); m(ctx, 1, "600 N", 184, y - 60, TC.kuvvet); } else { cember(ctx, 185, Y - 84, 84, TC.konum, 4); m(ctx, 1, "balon", 185, Y - 84, TC.konum, "center"); if (p > 0.6) for (let i = 0; i < 10; i++) { const a = i * PI2 / 10; kalem(ctx, [[185 + 94 * Math.cos(a), Y - 84 + 94 * Math.sin(a)], [185 + 112 * Math.cos(a), Y - 84 + 112 * Math.sin(a)]], TC.kuvvet, 3); } } satir(ctx, e, C ? [["Ağırlık yaklaşık 1000", 0, 0], ["çiviye dağılır.", 0, 0], ["600 N / 1000", TC.konum, 2.4], ["= 0,6 N her çiviye", TC.konum, 2.4], ["Basınç 1000 kat", TC.hiz, 4.6], ["küçülür.", TC.hiz, 4.6]] : [["Bütün kuvvet tek", 0, 0], ["çivinin ucunda.", 0, 0], ["Alan çok küçük,", TC.kuvvet, 2.4], ["basınç çok büyük:", TC.kuvvet, 2.4], ["balon patlar.", TC.kuvvet, 2.4]], 366, 110);
}
