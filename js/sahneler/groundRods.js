// `groundRods` (10. sınıf Topraklamanın Önemi: topraklayıcı çeşitleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "cubuk", duration: 6 }, { name: "levha", duration: 6 }, { name: "serit", duration: 6 }, { name: "temel", duration: 6 }, { name: "direnc", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 150, N = f === "direnc"; toprak(ctx, 20, 350, Y); dolu(ctx, [[20, Y], [350, Y], [350, 340], [20, 340]], TC.ivme, 0.08); saydam(ctx, 0.9, () => dolu(ctx, [[20, 268], [350, 268], [350, 340], [20, 340]], DR.elektron, 0.16)); yazi(ctx, "nemli toprak", 32, 326, { hiza: "left", boyut: 16, renk: DR.elektron, ag: 700 });
  const g = N ? 1 : e(0.08, 0.45);
  if (N) { const c = [90, 185, 280]; c.forEach((x, i) => { const k = e(0.08 + 0.22 * i, 0.2 + 0.22 * i); saydam(ctx, k, () => { kalem(ctx, [[x, Y - 22], [x, 300]], TC.konum, 7); if (i) kalem(ctx, [[c[i - 1], Y - 22], [x, Y - 22]], TC.konum, 4); }); }); m(ctx, 1, "Çubuklar paralel", 185, 96, TC.cizgi, "center"); satir(ctx, e, [["Bir çubuk: 30 Ω", DR.direnc, 0], ["İki çubuk: 15 Ω", DR.direnc, 2], ["Üç çubuk: 10 Ω", DR.direnc, 4], ["Nemli toprak ve", DR.elektron, 5], ["geniş yüzey de", DR.elektron, 5], ["direnci azaltır.", DR.elektron, 5]]); return; }
  kutucuk(ctx, 60, 66, 110, Y - 66, TC.cizgi, 0.12, 3); yazi(ctx, "bina", 115, 104, { hiza: "center", ag: 700 }); if (f === "cubuk") { kalem(ctx, [[170, 130], [240, 130]], TC.konum, 4); kalem(ctx, [[240, 130], [240, 140 + 172 * g]], TC.konum, 8); } else if (f === "levha") { kalem(ctx, [[170, 130], [240, 130], [240, 220]], TC.konum, 4); saydam(ctx, g, () => kutucuk(ctx, 200, 220, 80, 80, TC.konum, 0.45, 3)); } else if (f === "serit") { kalem(ctx, [[170, 130], [196, 130], [196, 196]], TC.konum, 4); kalem(ctx, [[196 - 150 * g, 196], [196 + 140 * g, 196]], TC.konum, 8); } else { kutucuk(ctx, 50, Y, 130, 46, TC.soluk, 0.35, 2.4); yazi(ctx, "beton", 200, Y + 34, { renk: TC.soluk, ag: 700, boyut: 16 }); kalem(ctx, [[115 - 54 * g, Y + 26], [115 + 54 * g, Y + 26]], TC.konum, 7); kalem(ctx, [[115, Y + 26], [115, 124]], TC.konum, 4); }
  satir(ctx, e, { cubuk: [["Çubuk (kazık)", TC.konum, 0], ["Dik çakılır.", 0, 1], ["Derindeki nemli", DR.elektron, 2], ["toprağa ulaşır.", DR.elektron, 2]], levha: [["Levha", TC.konum, 0], ["Dik gömülür.", 0, 1], ["Geniş yüzeyi toprağa", DR.elektron, 2], ["değer.", DR.elektron, 2]], serit: [["Şerit", TC.konum, 0], ["Az derine yatay", 0, 1], ["döşenir ya da binayı", 0, 1], ["halka gibi çevreler.", 0, 1]], temel: [["Temel topraklayıcısı", TC.konum, 0], ["Bina yapılırken temel", 0, 1], ["betonunun içine", 0, 1], ["konur.", 0, 1]] }[f]);
}
