// `prefixLadder` (9. sınıf Temel ve Türetilmiş Nicelikler: ön ekler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "buyuk", duration: 8 }, { name: "kucuk", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["mega (M)", "1 000 000", "türbin: 3 MW", 1], ["kilo (k)", "1000", "okul yolu: 1,5 km", 1], ["birim", "1", "m, g, W, A", 2], ["santi (c)", "0,01", "kalem: 15 cm", 0], ["mili (m)", "0,001", "karınca: 5 mm", 0], ["mikro (µ)", "0,000 001", "bakteri: 2 µm", 0]], K = f === "kucuk"; m(ctx, 1, "ön ek", 60, 56, TC.soluk, "left", 15); m(ctx, 1, "çarpan", 260, 56, TC.soluk, "center", 15); m(ctx, 1, "örnek", 380, 56, TC.soluk, "left", 15); L.forEach(([a, c, o, t], i) => { const y = 92 + 44 * i, g = t === 2 ? 1 : t === 1 ? (K ? 1 : e(0.5 - 0.3 * i, 0.64 - 0.3 * i)) : K ? e(0.24 * (i - 3), 0.24 * (i - 3) + 0.14) : 0, r = t === 2 ? TC.cizgi : t ? TC.ivme : TC.hiz; saydam(ctx, g, () => kutucuk(ctx, 44, y - 18, 500, 36, r, 0.1, 1.6)); m(ctx, g, a, 60, y + 1, r); m(ctx, g, c, 260, y + 1, TC.konum, "center"); m(ctx, g, o, 380, y + 1, TC.cizgi, "left", 17); }); m(ctx, e(0.8, 0.92), K ? "Aşağı indikçe birim küçülür" : "Yukarı çıktıkça birim büyür", 292, 360, TC.soluk, "center", 16);
}
