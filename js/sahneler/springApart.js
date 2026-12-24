// `springApart` (12. sınıf Kuvvet ve Hareket, Maarif: ayrılan arabalar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "ayril", duration: 9 }, { name: "hesap", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 220, z = f === "ayril" ? sinirla((p - 0.3) / 0.65) : 1, ya = Math.min(z * 6, 1), xa = 176 - 24 - 26 - 72 * z, xb = 176 + 24 + 34 + 24 * z; toprak(ctx, 14, 345, Y); arabacik(ctx, xb, Y, TC.ivme, "3 kg", 62); arabacik(ctx, xa, Y, TC.hiz, "1 kg", 46); if (z < 0.16) { yay(ctx, xa + 24, xb - 32, Y - 24); if (z <= 0) kalem(ctx, [[xa, Y - 40], [xa + 20, Y - 62], [xb - 20, Y - 62], [xb, Y - 40]], TC.konum, 2); } else { yay(ctx, xb - 32 - 44, xb - 32, Y - 24); vOk(ctx, xa, Y - 60, -46, TC.hiz, "6 m/s"); vOk(ctx, xb, Y - 60, 24, TC.ivme, "2 m/s"); }
  if (f === "hesap") { m(ctx, e(0.05, 0.2), "1 · (−6) + 3 · (+2) = 0", 180, 286, TC.konum, "center", 20); m(ctx, e(0.4, 0.55), "*E*ₖ = 18 + 6 = 24 J", 180, 322, YESIL, "center", 20); } satir(ctx, e, f === "ayril" ? [["İp kesilince sıkışık", 0, 0], ["yay arabaları iter.", 0, 0], ["İlk momentum 0,", TC.konum, 3], ["son momentum da 0.", TC.konum, 3], ["Hafif olan daha hızlı.", TC.hiz, 5]] : [["Momentum korunur.", TC.konum, 0], ["Kinetik enerji artar:", YESIL, 2.6], ["yayda depolanan", YESIL, 2.6], ["enerjiden gelir.", YESIL, 2.6]], 366, 120);
}
