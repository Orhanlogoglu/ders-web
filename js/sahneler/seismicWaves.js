// `seismicWaves` (10. sınıf Rezonans ve Deprem: P, S ve yüzey dalgaları; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "p", duration: 8 }, { name: "s", duration: 8 }, { name: "yuzey", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = 4 * p, k = PI2 / 170, P = f === "p", Q = f === "s", D = (x, y) => { const w = k * x - PI2 * t / 2; if (P) return [x + 11 * Math.sin(w), y]; if (Q) return [x, y - 14 * Math.sin(w)]; const a = 16 * Math.exp(-(y - 100) / 60); return [x + 0.7 * a * Math.sin(w), y - a * Math.cos(w)]; }; for (let y = 100; y <= 226; y += 21) kalem(ctx, Array.from({ length: 47 }, (_, i) => D(50 + 10.4 * i, y)), y === 100 ? TC.ivme : alfaRenk(TC.cizgi, 0.8), y === 100 ? 3.6 : 1.8); for (let x = 50; x <= 530; x += 20) kalem(ctx, Array.from({ length: 13 }, (_, i) => D(x, 100 + 10.5 * i)), alfaRenk(TC.cizgi, 0.8), 1.8); const Z = D(290, P || Q ? 163 : 100); disk(ctx, ...Z, 8, TC.kuvvet); m(ctx, 1, P ? "P dalgası (boyuna)" : Q ? "S dalgası (enine)" : "Yüzey dalgası (Rayleigh)", 50, 60, TC.konum); ok(ctx, 470, 60, 540, 60, TC.hiz, 3.4); (P ? ["Yer ilerleme doğrultusunda sıkışır ve açılır", "En hızlısıdır: istasyona ilk ulaşır"] : Q ? ["Yer ilerlemeye dik sallanır", "P'den yavaştır, sıvıda yayılmaz"] : ["Yüzey su dalgası gibi döner; derinde etki azalır", "Love dalgası ise yüzeyi yana sallar", "Yüzey dalgaları genellikle en yıkıcı olandır"]).forEach((s, i) => m(ctx, e(0.1 + 0.25 * i, 0.22 + 0.25 * i), s, 292, 274 + 32 * i, [TC.kuvvet, TC.cizgi, TC.konum][i], "center"));
}
