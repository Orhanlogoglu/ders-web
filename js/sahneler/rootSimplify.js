// `rootSimplify` (Matematik, 9. sınıf Sayılar: kökün dışına çıkarma, toplama; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "kare", duration: 6 }, { name: "bol", duration: 7 }, { name: "topla", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 60, Y = 90, s = 46; if (f !== "topla") { const k = f === "bol" ? e(0.05, 0.5) : 0; kutucuk(ctx, X, Y, 230, 230, TC.hiz, 0.22, 3); for (let i = 1; i < 5; i++) { kalem(ctx, [[X + s * i, Y], [X + s * i, Y + 230]], TC.soluk, 1.8, { oran: k }); kalem(ctx, [[X, Y + s * i], [X + 230, Y + s * i]], TC.soluk, 1.8, { oran: k }); } if (k < 0.5) m(ctx, 1 - 2 * k, "alan 50", X + 115, Y + 115, TC.cizgi, "center", 26); else { kutucuk(ctx, X, Y, s, s, TC.konum, 0.5, 3); m(ctx, 2 * k - 1, "2", X + 23, Y + 24, TC.cizgi, "center", 22); } olcuYatay(ctx, 338, X, X + 230, TC.konum); m(ctx, 1, f === "kare" ? "√50" : "5 · √2", X + 115, 362, TC.konum, "center", 24);
    satir(ctx, e, f === "kare" ? [["50 tam kare değil.", 0, 0], ["Ama içinde tam kare", 0, 2], ["bir çarpan var:", 0, 2], ["50 = 25 · 2", TC.konum, 4]] : [["25 küçük kare:", 0, 1], ["her birinin alanı 2,", TC.konum, 2], ["kenarı √2", TC.konum, 2], ["Bir kenarda 5 tane var:", 0, 4], ["√50 = √25 · √2 = 5√2", TC.konum, 5]], 340, 130); }
  else { const k = e(0.35, 0.6); for (let i = 0; i < 5; i++) { const g = i > 1; saydam(ctx, g ? 1 - 0.75 * k : 1, () => { kutucuk(ctx, 40 + 60 * i, 140, 56, 40, g ? TC.kuvvet : TC.hiz, 0.3, 2.4); yazi(ctx, "√2", 68 + 60 * i, 161, { hiza: "center", boyut: 21, ag: 700 }); }); if (g) kalem(ctx, [[44 + 60 * i, 178], [92 + 60 * i, 142]], TC.kuvvet, 3, { oran: k }); } yz(ctx, 1, "5√2 − 3√2", 190, 108, TC.cizgi, 28); yz(ctx, e(0.6, 0.72), "= 2√2", 190, 230, TC.konum, 32); m(ctx, e(0.75, 0.88), "√2 + √3 toplanıp tek kök yazılamaz.", 190, 310, TC.kuvvet, "center", 19);
    satir(ctx, e, [["Kök içi aynıysa", 0, 0], ["katsayılar toplanır", 0, 0], ["ya da çıkarılır.", 0, 0], ["√50 − √18", TC.hiz, 3], ["= 5√2 − 3√2 = 2√2", TC.konum, 4]], 366, 130); }
}
