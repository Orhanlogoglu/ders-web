// `vesselShapes` (9. sınıf Sıvılarda Basınç: kabın biçimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "bilesik", duration: 8 }, { name: "taban", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "bilesik") { const s = 130 * e(0, 0.45) + 14, Y = 300, su = (P) => dolu(ctx, P, SU, 0.35), yy = Y - s; ctx.save(); ctx.beginPath(); ctx.rect(20, yy, 340, 400); ctx.clip(); su([[50, 130], [80, 130], [80, Y], [50, Y]]); su([[110, 130], [200, 130], [170, Y], [140, Y]]); su([[230, 130], [260, 130], [330, Y], [300, Y]]); su([[50, Y - 16], [330, Y - 16], [330, Y], [50, Y]]); ctx.restore(); kalem(ctx, [[50, 130], [50, Y], [330, Y], [260, 130]], TC.cizgi, 3); kalem(ctx, [[80, 130], [80, Y - 16], [142, Y - 16], [110, 130]], TC.cizgi, 3); kalem(ctx, [[200, 130], [172, Y - 16], [292, Y - 16], [230, 130]], TC.cizgi, 3); kalem(ctx, [[36, yy], [346, yy]], TC.konum, 2, { kesik: [7, 6] }); if (p > 0.55) for (const [x, t] of [[65, "K"], [155, "L"]]) { disk(ctx, x, 236, 5, TC.kuvvet); m(ctx, 1, t, x, 217, TC.kuvvet, "center", 16); } } else { [[70, 0], [185, 34], [300, -18]].forEach(([x, k]) => { const P = [[x - 30, 290], [x + 30, 290], [x + 30 + k, 170], [x - 30 - k, 170]]; dolu(ctx, P, SU, 0.35); kalem(ctx, [[x - 30 - k * 1.2, 146], [x - 30, 290], [x + 30, 290], [x + 30 + k * 1.2, 146]], TC.cizgi, 3); for (const c of [-18, 0, 18]) ok(ctx, x + c, 296, x + c, 328, TC.kuvvet, 3.4); }); kalem(ctx, [[20, 170], [350, 170]], TC.konum, 2, { kesik: [7, 6] }); } satir(ctx, e, f === "bilesik" ? [["Bileşik kaplar:", TC.konum, 0], ["su her kolda aynı", 0, 0], ["düzeye çıkar.", 0, 0], ["K ve L aynı derinlikte:", TC.kuvvet, 4], ["basınçlar eşit.", TC.kuvvet, 4]] : [["Taban alanları eşit,", 0, 0], ["derinlik eşit.", 0, 0], ["Tabandaki basınç ve", TC.kuvvet, 2.4], ["kuvvet de eşit,", TC.kuvvet, 2.4], ["su miktarı farklı", TC.konum, 4.6], ["olsa bile!", TC.konum, 4.6]], 370, 110);
}
