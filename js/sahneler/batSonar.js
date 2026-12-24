// `batSonar` (9. sınıf Fizik Bilimi: yarasa yankısı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "yanki", duration: 10 }, { name: "sonuc", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = f === "sonuc", s = R ? 1e4 : 760 * sinirla(p / 0.9); [[110, 180, "yakın engel", 1], [240, 360, "uzak engel", 2]].forEach(([y, d, ad, n]) => { const X = 90 + d; kutucuk(ctx, X, y - 46, 16, 92, TC.soluk, 0.5); m(ctx, 1, ad, X + 8, y + 64, TC.soluk, "center", 16); ctx.save(); ctx.translate(58, y); ctx.scale(0.6, 0.6); const k = 18 * Math.sin(90 * p); kalem(ctx, [[-44, -k], [-20, -10], [0, 2], [20, -10], [44, -k]], TC.konum, 5); disk(ctx, 0, 4, 10, TC.konum); ctx.restore(); const go = s <= d, x = go ? 90 + s : X - (s - d); if (s < 2 * d) for (let i = 0; i < 3; i++) { const c = x - (go ? 1 : -1) * 9 * i; kalem(ctx, Array.from({ length: 11 }, (_, j) => { const a = -0.55 + 0.11 * j; return [c + (go ? 1 : -1) * 40 * (Math.cos(a) - 1), y + 40 * Math.sin(a)]; }), alfaRenk(go ? TC.hiz : TC.kuvvet, 0.95 - 0.25 * i), 3); } else m(ctx, 1, `yankı süresi: ${n} birim`, n > 1 ? 330 : 96, y - 56, TC.kuvvet, "left", 17); if (R) olcuYatay(ctx, y + 30, 90, X, TC.hiz); }); m(ctx, R ? 1 : e(0.1, 0.2), R ? "Uzaklık 2 katı olunca yankı 2 kat geç gelir" : "Ses engele gider, çarpar, geri döner: yankı", 292, 350, TC.cizgi, "center");
}
