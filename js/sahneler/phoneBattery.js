// `phoneBattery` (10. sınıf Elektrik Akımı, ek bilgi; web'e özel, 2026-12-24): 4000 mAh pil: 400 mA ile 10 sa, 1000 mA ile 4 sa; alan aynı; 4 A · 3600 s = 14 400 C.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "az", duration: 7 }, { name: "cok", duration: 7 }, { name: "yuk", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), k = sinirla(p / 0.75), az = f === "az", T = az ? 10 : 4, I = az ? 400 : 1000, t = f === "yuk" ? 0 : T * k, d = f === "yuk" ? 1 : 1 - k; arka(ctx, w, h, kare, ortam);
  kutucuk(ctx, 40, 90, 110, 200, TC.cizgi, 0.12); kalem(ctx, [[80, 278], [110, 278]], TC.cizgi, 2.4); kutucuk(ctx, 66, 130, 58, 110, DR.volt, 0.06); kutucuk(ctx, 84, 122, 22, 8, DR.volt, 0.3); if (d > 0.01) dolu(ctx, [[68, 238], [122, 238], [122, 238 - 106 * d], [68, 238 - 106 * d]], d < 0.2 ? TC.kuvvet : DR.volt, 0.6); yazi(ctx, `%${ond(100 * d)}`, 95, 316, { hiza: "center", ag: 700, renk: DR.volt }); yazi(ctx, az ? "mesajlaşma" : f === "cok" ? "oyun" : "dolu pil", 95, 64, { hiza: "center", ag: 700 });
  if (f === "yuk") { const L = [["4000 mAh = 4000 mA · 1 sa", DR.volt], ["4000 mA = 4 A", 0], ["1 sa = 3600 s", 0], ["*q* = 4 A · 3600 s", DR.akim], ["*q* = 14 400 C", DR.akim]]; L.forEach(([s, r], i) => m(ctx, e(0.05 + 0.17 * i, 0.18 + 0.17 * i), s, 210, 100 + 46 * i, r || TC.cizgi)); m(ctx, e(0.86, 0.97), "mAh, pilin taşıyabildiği yükü söyler.", 292, 356, DR.volt, "center"); return; }
  const A = grafik(ctx, { x: 236, y: 80, w: 300, h: 190 }, { x: [0, 11], y: [0, 1150], xs: [4, 10], ys: [400, 1000], yAd: "*I* (mA)", xAd: "*t* (sa)", renk: DR.akim }); if (!az) A.cizgi([[0, 400], [10, 400], [10, 0]], TC.soluk, 1.8, { kesik: [6, 5] }); A.alan([[0, 0], [t, 0], [t, I], [0, I]], DR.volt, 0.4); A.cizgi([[0, I], [t || 0.01, I]], DR.akim, 3.4); A.nokta(t, I, DR.akim); m(ctx, 1, `${I} mA · ${ond(t, 1)} sa`, 300, 330, DR.akim); m(ctx, e(0.78, 0.9), `4000 mAh / ${I} mA = ${T} sa`, 300, 360, DR.volt);
}
