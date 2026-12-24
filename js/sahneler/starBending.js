// `starBending` (9. sınıf Fizik Bilimine Yön Verenler: 1919 Güneş tutulması; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "uzak", duration: 7 }, { name: "bukulme", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Bq = f === "bukulme", G = [290, 190]; disk(ctx, 60, 270, 13, TC.hiz); m(ctx, 1, "Dünya", 60, 306, TC.hiz, "center", 16); const S = [510, 116]; resim(ctx, "ampul", ...S, 0, 0.5); m(ctx, 1, "yıldız", S[0], S[1] + 34, TC.konum, "center", 16); if (!Bq) { kalem(ctx, [S, [S[0] + (60 - S[0]) * sinirla(p / 0.6), S[1] + (270 - S[1]) * sinirla(p / 0.6)]], TC.konum, 2.8); } else { disk(ctx, G[0], G[1] + 46, 34, TC.ivme); disk(ctx, G[0] - 4, G[1] + 46, 33, "#0a2547"); m(ctx, 1, "tutulan Güneş", G[0], G[1] + 102, TC.ivme, "center", 16); const N = Array.from({ length: 41 }, (_, i) => { const s = i / 40, u = 1 - s; return [u * u * S[0] + 2 * u * s * 290 + s * s * 60, u * u * S[1] + 2 * u * s * 136 + s * s * 270]; }), k = Math.max(2, Math.ceil(41 * sinirla(p / 0.45))); kalem(ctx, N.slice(0, k), TC.konum, 2.8); const g = e(0.5, 0.62), Z = [500, 14 + 42]; saydam(ctx, g, () => { kalem(ctx, [[60, 270], [290 + 26, 136 - 15], [430, 58]], TC.soluk, 1.8, { kesik: [6, 6] }); resim(ctx, "ampul", 440, 56, 0, 0.42); }); m(ctx, g, "görünen yeri", 424, 40, TC.soluk, "right", 15); } m(ctx, e(0.5, 0.65), Bq ? "Güneş yakınından geçen ışık bükülür: yıldız kaymış görünür" : "Güneş arada değilken ışık doğru gelir", 292, 340, TC.cizgi, "center", 18); m(ctx, Bq ? e(0.75, 0.87) : 0, "Einstein'ın öngörüsü gözlemle desteklendi (açı çok büyütüldü)", 292, 366, TC.soluk, "center", 15);
}
