// `plugOverload` (10. sınıf Elektrik Akımının Tehlikeleri: çoklu prizde aşırı yük; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "tek", duration: 6 }, { name: "iki", duration: 7 }, { name: "sigorta", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const k = f === "tek" ? 0 : f === "iki" ? e(0.1, 0.25) : 1, at = f === "sigorta" && p > 0.4, I = at ? 0 : 9 + 9 * k, sicak = f === "tek" ? 0 : f === "iki" ? e(0.35, 0.8) : 1 - e(0.45, 0.8);
  kutucuk(ctx, 26, 150, 44, 60, at ? TC.kuvvet : TC.cizgi, 0.15); kalem(ctx, [[48, 196], [at ? 62 : 48, at ? 172 : 164]], at ? TC.kuvvet : TC.konum, 5); yazi(ctx, "16 A", 48, 134, { hiza: "center", ag: 700, renk: TC.konum }); yazi(ctx, "sigorta", 48, 228, { hiza: "center", ag: 700, boyut: 16 });
  if (sicak > 0.02) kalem(ctx, [[70, 180], [180, 180]], alfaRenk(TC.kuvvet, 0.55 * sicak), 18); hat(ctx, [70, 180], [180, 180], [], sicak > 0.5 ? TC.kuvvet : DR.tel, 4); kutucuk(ctx, 180, 90, 26, 180, TC.cizgi, 0.15); for (const y of [125, 180, 235]) cember(ctx, 193, y, 7, TC.cizgi, 2);
  hat(ctx, [206, 125], [250, 125]); kutucuk(ctx, 250, 96, 78, 56, DR.elektron, 0.25); yazi(ctx, "ısıtıcı", 289, 116, { hiza: "center", ag: 700, boyut: 16, renk: DR.elektron }); yazi(ctx, "9 A", 289, 138, { hiza: "center", ag: 700, boyut: 16, renk: DR.akim });
  saydam(ctx, k, () => { hat(ctx, [206, 235], [250, 235]); kutucuk(ctx, 250, 206, 78, 56, DR.volt, 0.25); yazi(ctx, "ütü", 289, 226, { hiza: "center", ag: 700, boyut: 16, renk: DR.volt }); yazi(ctx, "9 A", 289, 248, { hiza: "center", ag: 700, boyut: 16, renk: DR.akim }); });
  if (I) { yukler(ctx, [[70, 180], [180, 180]], (k > 0.5 ? 2.4 : 1.2) * p, k > 0.5 ? 10 : 5, TC.ivme, 4); yukler(ctx, [[206, 125], [250, 125]], 1.2 * p, 2, TC.ivme, 4); if (k > 0.5) yukler(ctx, [[206, 235], [250, 235]], 1.2 * p, 2, TC.ivme, 4); } m(ctx, 1, `${ond(I)} A`, 125, 152, I > 16 ? TC.kuvvet : DR.akim, "center", 20); if (sicak > 0.4) for (const x of [95, 125, 155]) kalem(ctx, Array.from({ length: 9 }, (_, i) => [x + 4 * Math.sin(i + 9 * p), 206 + 5 * i]), alfaRenk(TC.kuvvet, 0.7), 2);
  satir(ctx, e, f === "tek" ? [["Yalnız ısıtıcı: 9 A", DR.akim, 0], ["Prizin sınırı 16 A", TC.konum, 1], ["9 A < 16 A:", 0, 2], ["kablo serin.", 0, 2]] : f === "iki" ? [["Cihazlar paralel:", 0, 0], ["9 + 9 = 18 A", DR.akim, 1], ["18 A > 16 A", TC.kuvvet, 2], ["Kablo aşırı ısınır,", TC.kuvvet, 3], ["yalıtkanı eriyip", TC.kuvvet, 3], ["tutuşabilir!", TC.kuvvet, 3]] : [["Akım sınırı aşınca", 0, 0], ["sigorta bir süre sonra", TC.konum, 1], ["devreyi açar.", TC.konum, 1], ["Kablo soğur:", DR.elektron, 4], ["yangın önlenir.", DR.elektron, 4]]);
}
