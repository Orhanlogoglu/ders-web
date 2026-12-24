// `unitCompare` (9. sınıf Temel ve Türetilmiş Nicelikler: ölçmek karşılaştırmaktır; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "karis", duration: 9 }, { name: "metre", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 72, L = 440, Mt = f === "metre", sira = (n, y, renk, ad, a, b1) => { const q = Mt ? n : n * sinirla((p - a) / (b1 - a)), d = L / n; for (let i = 0; i < Math.ceil(q); i++) { const g = Math.min(q - i, 1); kalem(ctx, egri((x) => y - 26 * Math.sin(Math.PI * (x - X - d * i) / d), X + d * i, X + d * (i + g), 16), renk, 3); } if (q >= n) m(ctx, 1, `${ad}: ${n} karış`, X + L / 2, y + 22, renk, "center"); }; saydam(ctx, Mt ? 0.35 : 1, () => { sira(7, 104, TC.konum, "Ali", 0.02, 0.35); sira(8, 176, TC.hiz, "Lina", 0.4, 0.75); }); kutucuk(ctx, X, 226, L, 18, TC.ivme, 0.5); for (const x of [X + 24, X + L - 24]) kalem(ctx, [[x, 244], [x, 292]], TC.ivme, 5); if (Mt) { olcuYatay(ctx, 268, X, X + L * e(0, 0.35), TC.kuvvet); m(ctx, e(0.35, 0.45), "1,4 m", X + L / 2, 292, TC.kuvvet, "center", 22); } m(ctx, e(0.8, 0.92), Mt ? "Metre herkeste aynıdır: ortak birim" : "Aynı masa, farklı sayı: karış kişiden kişiye değişir", 292, 344, TC.cizgi, "center");
}
