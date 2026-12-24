// `waterJet` (12. sınıf Kuvvet ve Hareket, Maarif: su jetinin kuvveti; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "jet", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  kutucuk(ctx, 14, 178, 86, 30, TC.cizgi, 0.3, 3); kalem(ctx, [[300, 100], [300, 300]], TC.ivme, 5); for (let i = 0; i < 26; i++) { const z = (i / 26 + 0.55 * t) % 1, x = 100 + 200 * z; disk(ctx, x, 193 + 6 * Math.sin(i * 2.4), 4.5, alfaRenk(TC.hiz, 0.85)); } for (let i = 0; i < 14; i++) { const z = (i / 14 + 0.8 * t) % 1, y = i % 2 ? 1 : -1; disk(ctx, 292 - 10 * z, 193 + y * (12 + 90 * z), 3.5, alfaRenk(TC.hiz, 0.8 * (1 - z))); } ok(ctx, 304, 193, 344, 193, TC.kuvvet, 6); m(ctx, 1, "10 m/s", 190, 160, TC.hiz, "center"); m(ctx, 1, "her saniye 2 kg su", 160, 236, TC.cizgi, "center", 17);
  satir(ctx, e, [["Su duvara çarpınca", 0, 0], ["ilerlemesi durur.", 0, 0], ["1 s'de momentum", TC.hiz, 1.6], ["değişimi: 2 · 10 = 20", TC.hiz, 1.6], ["*F* = 20 / 1 = 20 N", TC.kuvvet, 4]], 360, 120);
}
