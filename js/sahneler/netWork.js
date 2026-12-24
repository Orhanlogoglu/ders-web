// `netWork` (10. sınıf İş, Enerji ve Güç, ek bilgi; web'e özel, 2026-12-24): 35 N çekme, 15 N sürtünme, 8 m; net iş = kinetik enerji.
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { insan, kutucuk, cubuklar, EN } from "./_enerjiMavi.js";
import { yol, ond } from "./_yol.js";
export const fazlar = [{ name: "hareket", duration: 9 }, { name: "net", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "hareket" ? sinirla(p / 0.85) : 1, d = 8 * t * t, X = (m) => 70 + 45 * m, Y = 130, x = X(d); arka(ctx, w, h, kare, ortam); yol(ctx, Y, X, [0, 2, 4, 6, 8]);
  kutucuk(ctx, x - 44, Y - 40, 44, 40, TC.konum); kalem(ctx, [[x, Y - 24], [x + 46, Y - 28]], TC.cizgi, 1.8); insan(ctx, x + 66, Y, { el: [x + 46, Y - 28], egik: 8, adim: t < 1 ? (d / 1.4) % 1 : null }); ok(ctx, x - 22, Y - 52, x + 48, Y - 52, TC.kuvvet, 3.4); yazi(ctx, "35 N", x + 6, Y - 70, { hiza: "center", renk: TC.kuvvet, ag: 700 }); ok(ctx, x - 44, Y - 8, x - 74, Y - 8, TC.surtunme, 3.4); yazi(ctx, "15 N", x - 62, Y - 28, { hiza: "center", renk: TC.surtunme, ag: 700 });
  cubuklar(ctx, { x: 60, y: 340, w: 52, ara: 40, h: 130, cok: 280, birim: " J" }, [["çekme", 35 * d, TC.kuvvet], ["sürtünme", 15 * d, TC.surtunme, `−${ond(15 * d)} J`], ["net", 20 * d, TC.hiz]]);
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 352, y, { renk, ag: 700 })); s(1, "Çekme: 35·8 = 280 J", 206, TC.kuvvet); s(1, "Sürtünme: −120 J", 236, TC.surtunme); if (f === "net") { s(e(0.05, 0.2), "Net iş: +160 J", 272, TC.hiz); s(e(0.35, 0.5), "Kinetik enerji +160 J", 306, EN.kinetik); s(e(0.6, 0.75), "Isıya dönüşen 120 J", 336, EN.isi); }
}
