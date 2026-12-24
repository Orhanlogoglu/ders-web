// `elasticCollision` (12. sınıf Kuvvet ve Hareket, Maarif: esnek çarpışma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "carp", duration: 9 }, { name: "hesap", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 210, k = 0.42, u = 30; toprak(ctx, 14, 345, Y); const x = p < k ? 40 + 6 * u * p / k * 0.42 : 0, C = 40 + 6 * u * 0.42, z = Math.max(0, p - k);

  const son = f === "hesap", zz = son ? 0.58 : z, xa = !son && p < k ? x : C - 2 * u * zz, xb = (!son && p < k ? C : C + 4 * u * zz) + 64; arabacik(ctx, xb, Y, TC.ivme, "4 kg", 62); arabacik(ctx, xa, Y, TC.hiz, "2 kg", 50); if (!son && p < k) { vOk(ctx, xa, Y - 58, 66, TC.hiz, "6 m/s"); m(ctx, 1, "durgun", xb, Y - 58, TC.ivme, "center", 16); } else { vOk(ctx, xa, Y - 58, -30, TC.hiz, "2 m/s"); vOk(ctx, xb - 24, Y - 58, 50, TC.ivme, "4 m/s"); }
  if (son) { m(ctx, e(0.05, 0.2), "*p*: 12 = 2 · (−2) + 4 · 4", 30, 280, TC.konum); m(ctx, e(0.35, 0.5), "*E*ₖ: 36 = 4 + 32 J", 30, 314, YESIL); } satir(ctx, e, son ? [["Momentum korunur.", TC.konum, 0], ["Kinetik enerji de", YESIL, 2.5], ["korunur.", YESIL, 2.5], ["Kısa yol:", 0, 4.4], ["*v*₁ + *v*₁′ = *v*₂ + *v*₂′", 0, 4.4], ["6 − 2 = 0 + 4", 0, 5.4]] : [["Yaylı tamponlar:", 0, 0], ["arabalar yapışmaz.", 0, 0], ["Hafif olan geri", TC.hiz, 4], ["sekti, ağır olan", TC.hiz, 4], ["ilerledi.", TC.ivme, 4]], 366, 110);
}
