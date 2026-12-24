// `heatingGraph` (9. sınıf Fizik Bilimi: ölçümden grafiğe; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "isinma", duration: 10 }, { name: "kaynama", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kaynama", t = K ? 5 + 2 * sinirla(p / 0.6) : 5 * sinirla(p / 0.85), Tt = (x) => Math.min(20 + 16 * x, 100), T = Tt(t); kalem(ctx, [[46, 130], [46, 270], [166, 270], [166, 130]], TC.cizgi, 3); dolu(ctx, [[46, 160], [166, 160], [166, 270], [46, 270]], TC.hiz, 0.28); for (const x of [76, 106, 136]) kalem(ctx, [[x - 10, 306], [x, 280 + 3 * Math.sin(60 * p + x)], [x + 10, 306]], TC.ivme, 3); kutucuk(ctx, 100, 84, 12, 150, TC.cizgi, 0.15, 2.4); kutucuk(ctx, 103, 230 - 1.3 * T, 6, 1.3 * T, TC.kuvvet, 0.95, 1); disk(ctx, 106, 240, 11, TC.kuvvet); if (K) for (let i = 0; i < 9; i++) cember(ctx, 56 + (i * 37) % 100, 264 - ((i * 23 + 300 * p) % 100), 4, TC.cizgi, 1.8); m(ctx, 1, `${ond(T, 0)} °C`, 106, 62, TC.kuvvet, "center", 20); const G = grafik(ctx, { x: 270, y: 80, w: 280, h: 190 }, { x: [0, 7.6], y: [0, 112], xs: [1, 2, 3, 4, 5, 6, 7], ys: [20, 60, 100], yAd: "sıcaklık (°C)", xAd: "zaman (dk)", renk: TC.kuvvet }); G.egri(Tt, 0, Math.max(t, 0.01), TC.kuvvet, 3); for (let i = 0; i <= Math.floor(t + 1e-6); i++) disk(ctx, G.X(i), G.Y(Tt(i)), 5, TC.konum); m(ctx, e(0.4, 0.5), K ? "Su kaynarken sıcaklık değişmez: çizgi yatay" : "Her dakika ölçüm: noktalar bir doğru üzerinde", 292, 332, TC.konum, "center"); m(ctx, 1, "Örnek veri", 540, 60, TC.soluk, "right", 14);
}
