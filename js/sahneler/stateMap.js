// `stateMap` (9. sınıf Hâl Değişimi: hâl değişimleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "al", duration: 9 }, { name: "ver", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A1 = f === "al", c = A1 ? TC.ivme : TC.hiz, K = [[96, 280], [292, 100], [488, 280]]; [["katı", "kati"], ["sıvı", "sivi"], ["gaz", "gaz"]].forEach(([ad, hal], i) => { const [x, y] = K[i]; kutucuk(ctx, x - 54, y - 42, 108, 84, TC.cizgi, 0.1, 2.6); parca(ctx, x - 48, y - 36, 96, 50, { nx: i === 2 ? 4 : 6, ny: i === 2 ? 2 : 3, v: 0.7, t: p * 7, hal, renk: TC.cizgi, r: 5 }); m(ctx, 1, ad, x, y + 28, TC.konum, "center", 18); }); const yol2 = (a, b1, k) => { const [P0, P1] = A1 ? [a, b1] : [b1, a]; ok(ctx, P0[0], P0[1], P0[0] + (P1[0] - P0[0]) * k, P0[1] + (P1[1] - P0[1]) * k, c, 6); }; const s = [e(0.05, 0.25), e(0.35, 0.55), e(0.65, 0.85)]; if (s[0] > 0.05) yol2([138, 226], [226, 136], s[0]); if (s[1] > 0.05) yol2([358, 136], [446, 226], s[1]); if (s[2] > 0.05) yol2([162, 290], [422, 290], s[2]); m(ctx, s[0], A1 ? "erime" : "donma", 168, 158, c, "right", 20); m(ctx, s[1], A1 ? "buharlaşma" : "yoğuşma", 414, 158, c, "left", 20); m(ctx, s[2], A1 ? "süblimleşme" : "kırağılaşma", 292, 262, c, "center", 20); m(ctx, 1, A1 ? "Madde ısı alır." : "Madde ısı verir.", 292, 354, c, "center", 20);
}
