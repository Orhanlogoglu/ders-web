// `dyeSpread` (9. sınıf İç Enerji, Isı ve Sıcaklık: boya hangi suda hızlı yayılır; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
const rs = (i) => { const q = Math.sin(12.9898 * i + 4.1) * 43758.5453; return q - Math.floor(q); };
export const fazlar = [{ name: "damla", duration: 9 }, { name: "neden", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const N = f === "neden", t = p * 8; for (const [x, T, ad, hiz] of [[40, 10, "soğuk su", 0.4], [205, 80, "sıcak su", 1.25]]) { const c = renkT(T); bardak(ctx, x, 300, 125, 190, 165, c, 0.14); m(ctx, 1, `${ad}: ${T} °C`, x + 62, 326, c, "center", 16); if (N) { parca(ctx, x + 6, 142, 113, 152, { nx: 5, ny: 6, v: hiz, t: p * 7, renk: c, r: 6 }); for (let i = 0; i < 4; i++) { const X = x + 28 + 24 * i, Y = 170 + 34 * ((i * 2) % 4), L = 10 + 20 * hiz, z = 1.3 * i + 0.5; ok(ctx, X, Y, X + L * Math.cos(z), Y + L * Math.sin(z), TC.konum, 2.6); } } else { const k = e(0.08, 0.9) * (T > 50 ? 1 : 0.36); for (let i = 0; i < 70; i++) { const X = x + 8 + 109 * rs(i + 1), Y = 146 + 146 * rs(i + 80); disk(ctx, x + 62 + (X - x - 62) * k + 2 * Math.sin(t + i), 150 + (Y - 150) * k + 2 * Math.cos(t + 2 * i), 4.2, TC.kuvvet); } } } satir(ctx, e, N ? [["Tanecikler hiç", 0, 0], ["durmaz.", 0, 0], ["Sıcak suyun", TC.konum, 2], ["tanecikleri daha", TC.konum, 2], ["hızlıdır; boyayı", TC.konum, 2], ["çabuk dağıtır.", TC.konum, 2]] : [["Aynı anda birer", 0, 0], ["damla boya damlat.", 0, 0], ["Sıcak suda boya", TC.kuvvet, 4], ["çok daha çabuk", TC.kuvvet, 4], ["yayılır.", TC.kuvvet, 4]], 366, 120);
}
