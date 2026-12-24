// `comMotion` (12. sınıf Kuvvet ve Hareket, Maarif: kütle merkezinin hareketi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "carp", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 210, k = 0.5, u = 66, X = (T, ad) => (T < k ? (ad === "a" ? 40 + 6 * u * T * 0.62 : 40 + 6 * u * k * 0.62 + 56) : (ad === "a" ? 40 : 96) + 6 * u * k * 0.62 + 2 * u * (T - k) * 0.62), km = (T) => (2 * X(T, "a") + 4 * X(T, "b")) / 6; toprak(ctx, 14, 345, Y); arabacik(ctx, X(p, "b"), Y, TC.ivme, "4 kg", 60); arabacik(ctx, X(p, "a"), Y, TC.hiz, "2 kg", 50); for (let T = 0; T <= p + 1e-6; T += 0.1) disk(ctx, km(T), 262, 4.5, TC.konum); const K = km(p); kalem(ctx, [[K, Y + 4], [K, 258]], TC.konum, 1.6, { kesik: [4, 4] }); daire(ctx, K, Y - 58, 9, TC.konum, 2.6); disk(ctx, K, Y - 58, 4, TC.konum); m(ctx, 1, "kütle merkezi", K, Y - 84, TC.konum, "center", 16); m(ctx, 1, "eşit zamanlarda eşit yol", 180, 292, TC.konum, "center", 17);
  satir(ctx, e, [["Kütle merkezi", 0, 0], ["önce de sonra da", 0, 0], ["2 m/s ile gider.", TC.konum, 1], ["Dış kuvvet yoksa", YESIL, 5], ["hızı değişmez.", YESIL, 5]], 366, 120);
}
