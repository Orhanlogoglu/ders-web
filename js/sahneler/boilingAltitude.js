// `boilingAltitude` (9. sınıf Açık Hava Basıncı: kaynama sıcaklığı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "dag", duration: 9 }, { name: "duduklu", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const oc = (x, y, T, t, kp) => { kutucuk(ctx, x - 44, y - 62, 88, 62, TC.soluk, 0.3, 3); dolu(ctx, [[x - 42, y - 44], [x + 42, y - 44], [x + 42, y - 2], [x - 42, y - 2]], SU, 0.45); for (let i = 0; i < 6; i++) { const u = (4 * p + i * 0.37) % 1; cember(ctx, x - 32 + 13 * i, y - 6 - 36 * u, 3 + 2 * u, TC.cizgi, 1.6); } for (const a of [-24, 0, 24]) kalem(ctx, [[x + a - 7, y + 20], [x + a, y + 4], [x + a + 7, y + 20]], TC.ivme, 3); if (kp) { kalem(ctx, [[x - 48, y - 66], [x + 48, y - 66]], TC.cizgi, 7); kalem(ctx, [[x, y - 70], [x, y - 82]], TC.cizgi, 5); } m(ctx, 1, T, x, y - 100, TC.kuvvet, "center", 22); m(ctx, 1, t, x, y + 38, TC.soluk, "center", 15); }; if (f === "dag") { oc(96, 300, "100 °C", "deniz düzeyi"); const Y = [[180, 330], [240, 236], [330, 236], [350, 330]]; dolu(ctx, Y, TC.ivme, 0.3); oc(284, 214, "90 °C", "3000 m"); ok(ctx, 30, 130, 30, 220, TC.kuvvet, 7); ok(ctx, 346, 86, 346, 140, TC.kuvvet, 4); } else { oc(96, 280, "100 °C", "açık tencere"); oc(270, 280, "120 °C", "düdüklü", true); for (const a of [-26, 0, 26]) ok(ctx, 270 + a, 222, 270 + a, 236, TC.kuvvet, 4); } satir(ctx, e, f === "dag" ? [["Dış basınç azalınca", 0, 0], ["su daha düşük", 0, 0], ["sıcaklıkta kaynar.", 0, 0], ["Dağda yemek", TC.konum, 4], ["geç pişer.", TC.konum, 4]] : [["Kapalı kapta buhar", 0, 0], ["basıncı artar:", TC.kuvvet, 0], ["su 120 °C dolayında", 0, 2.4], ["kaynar.", 0, 2.4], ["Yemek çabuk pişer.", TC.konum, 4.4]], 376, 120);
}
