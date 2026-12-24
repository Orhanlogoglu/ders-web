// `pipeFlow` (9. sınıf Bernoulli İlkesi: daralan boru; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "durgun", duration: 5 }, { name: "akis", duration: 9 }, { name: "hizli", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R1 = f === "durgun", H = f === "hizli", v = R1 ? 0 : H ? 1.5 : 1, a = (x) => 15 + 15 * (1 - Math.exp(-(((x - 292) / 72) ** 4))), Y = 240, sv = (dar) => (R1 ? 96 : dar ? 96 - (H ? 72 : 42) * e(0.05, 0.3) - 0 : 96 - (H ? 8 : 0) * e(0.05, 0.3)); const U = Array.from({ length: 81 }, (_, i) => 30 + 6.56 * i); dolu(ctx, [...U.map((x) => [x, Y - a(x)]), ...U.slice().reverse().map((x) => [x, Y + a(x)])], SU, 0.35); kalem(ctx, U.map((x) => [x, Y - a(x)]), TC.cizgi, 3); kalem(ctx, U.map((x) => [x, Y + a(x)]), TC.cizgi, 3); for (const x of [110, 292, 474]) { const s = sv(x === 292), y = Y - a(x); dolu(ctx, [[x - 8, y], [x + 8, y], [x + 8, y - s], [x - 8, y - s]], SU, 0.75); kalem(ctx, [[x - 8, y], [x - 8, 92]], TC.cizgi, 2.4); kalem(ctx, [[x + 8, y], [x + 8, 92]], TC.cizgi, 2.4); } const T = [0]; for (let x = 30; x < 555; x += 3) T.push(T[T.length - 1] + a(x) / 30); const top = T[T.length - 1]; for (let i = 0; i < 16; i++) for (const c of [-0.55, 0, 0.55]) { const s = ((i / 16 + v * 1.1 * p + 0.3 * Math.abs(c)) % 1) * top; let j = T.findIndex((q) => q >= s); if (j < 0) j = 0; const x = 30 + 3 * j; disk(ctx, x, Y + c * a(x), 3.2, TC.konum); } if (!R1) { for (const [x, l] of [[110, 30], [292, 60], [474, 30]]) ok(ctx, x - l * v / 2, Y + 50, x + l * v / 2, Y + 50, TC.konum, 5); } m(ctx, 1, R1 ? "Su dururken üç tüpte de düzey aynı" : H ? "Akış artınca düzey farkı da büyür" : "Dar yerde su hızlı akar, tüpteki düzey alçalır", 292, 326, TC.cizgi, "center"); m(ctx, R1 ? 0 : e(0.45, 0.6), H ? "Hız arttıkça basınç daha çok düşer" : "Sürat büyük → basınç küçük", 292, 356, TC.kuvvet, "center");
}
