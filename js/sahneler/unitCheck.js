// `unitCheck` (9. sınıf Temel ve Türetilmiş Nicelikler: birimle denklem sınama; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "dogru", duration: 8 }, { name: "yanlis", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dogru", r = D ? "#9BE8A0" : TC.kuvvet, L = D ? ["yol = sürat · zaman", "m = (m/s) · s", "m = m"] : ["yol = sürat / zaman", "m = (m/s) / s", "m = m/s²"]; L.forEach((t, i) => { const y = 92 + 74 * i, g = e(0.24 * i, 0.24 * i + 0.14); saydam(ctx, g, () => { kutucuk(ctx, 122, y - 25, 340, 50, i === 2 ? r : TC.cizgi, 0.14, 2.4); if (i) ok(ctx, 292, y - 48, 292, y - 28, TC.soluk, 2.4); }); m(ctx, g, t, 292, y + 1, i === 2 ? r : TC.cizgi, "center", 22); }); m(ctx, e(0.72, 0.85), D ? "İki yanın birimi aynı: denklem doğru olabilir" : "Birimler tutmuyor: denklem kesinlikle yanlış", 292, 312, r, "center"); m(ctx, D ? e(0.86, 0.97) : 0, "(Birim, 2 ya da ½ gibi sayıları denetleyemez.)", 292, 346, TC.soluk, "center", 15);
}
