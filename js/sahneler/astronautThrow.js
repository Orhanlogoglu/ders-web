// `astronautThrow` (12. sınıf Kuvvet ve Hareket, Maarif: uzayda geri dönüş; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "at", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  for (let i = 0; i < 18; i++) disk(ctx, 20 + (i * 97) % 320, 80 + (i * 61) % 260, 1.6, alfaRenk(TC.cizgi, 0.7)); const z = sinirla((p - 0.3) / 0.65), x = 190 - 60 * z, y = 230, q = z > 0 ? 1 : e(0.1, 0.3); kutucuk(ctx, 14, 150, 40, 130, TC.cizgi, 0.25, 3); m(ctx, 1, "gemi", 34, 300, TC.soluk, "center", 16); daire(ctx, x, y - 52, 19, TC.cizgi, 3); kutucuk(ctx, x - 17, y - 32, 34, 44, TC.cizgi, 0.25, 3); kalem(ctx, [[x + 14, y - 22], [x + 30 + 10 * q, y - 22]], TC.cizgi, 6); for (const s of [-1, 1]) kalem(ctx, [[x + 9 * s, y + 12], [x + 13 * s, y + 44]], TC.cizgi, 6); const tx = z > 0 ? 238 + 62 * z : x + 44; kalem(ctx, [[tx - 12, y - 12], [tx + 10, y - 34]], TC.konum, 6); daire(ctx, tx + 12, y - 37, 6, TC.konum, 3); if (z > 0) { vOk(ctx, x - 20, y - 92, -34, TC.hiz, "0,5 m/s"); vOk(ctx, tx - 8, y - 62, 34, TC.konum, "10 m/s"); }
  satir(ctx, e, [["80 kg astronot", TC.hiz, 0], ["gemiden kopmuş.", 0, 0], ["4 kg aleti gemiden", TC.konum, 1.6], ["uzağa fırlatır.", TC.konum, 1.6], ["80 · *v* = 4 · 10", 0, 4], ["*v* = 0,5 m/s: döner!", YESIL, 5]], 366, 110);
}
