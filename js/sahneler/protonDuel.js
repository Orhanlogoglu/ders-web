// `protonDuel` (9. sınıf Doğadaki Temel Kuvvetler: iki protonda iki kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kuvvet", duration: 8 }, { name: "oran", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const nuk = (x) => { disk(ctx, x, 150, 26, TC.kuvvet); m(ctx, 1, "p", x, 151, "#0B3566", "center", 20); }; if (f === "kuvvet") { nuk(210); nuk(374); const g = e(0.1, 0.35); ok(ctx, 180, 150, 180 - 130 * g, 150, TC.konum, 7); ok(ctx, 404, 150, 404 + 130 * g, 150, TC.konum, 7); m(ctx, g, "elektriksel itme", 104, 112, TC.konum, "center", 17); const k = e(0.5, 0.65); if (k > 0.1) { ok(ctx, 240, 150, 252, 150, TC.hiz, 2); ok(ctx, 344, 150, 332, 150, TC.hiz, 2); } m(ctx, k, "kütle çekimi", 292, 196, TC.hiz, "center", 17); m(ctx, e(0.75, 0.88), "Oklar ölçekli değil: ölçekli çizilse çekim görünmezdi", 292, 300, TC.cizgi, "center"); } else { m(ctx, e(0, 0.15), "İtme, çekimin", 292, 96, TC.konum, "center", 22); m(ctx, e(0.15, 0.35), "1 000 000 000 000 000 000", 292, 150, TC.kuvvet, "center", 26); m(ctx, e(0.35, 0.55), "000 000 000 000 000 000", 292, 190, TC.kuvvet, "center", 26); m(ctx, e(0.55, 0.65), "katından fazladır (yaklaşık 10³⁶ kat).", 292, 244, TC.konum, "center", 22); m(ctx, e(0.75, 0.88), "Parçacıklar dünyasında kütle çekimi hesaba katılmaz", 292, 310, TC.cizgi, "center"); }
}
