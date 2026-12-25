// `factorTiles` (Matematik, 9. sınıf Sayılar: çarpanlara ayırma; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const KAR = (ctx, x, y, w, h, c, t, a = 1, b = 24) => saydam(ctx, a, () => { kutucuk(ctx, x, y, w, h, c, 0.34, 3); if (t) yazi(ctx, t, x + w / 2, y + h / 2 + 1, { hiza: "center", boyut: b, ag: 700 }); });
export const fazlar = [{ name: "ortak", duration: 7 }, { name: "parca", duration: 6 }, { name: "diz", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "ortak") { const k = e(0.3, 0.55); KAR(ctx, 50, 130, 120, 90, TC.hiz, "3*x*"); KAR(ctx, 170 + 24 * (1 - k), 130, 96, 90, TC.ivme, "12"); m(ctx, 1, "3", 32, 175, TC.konum, "center", 22); m(ctx, 1, "*x*", 110, 112, TC.hiz, "center", 22); m(ctx, 1, "4", 218 + 24 * (1 - k), 112, TC.ivme, "center", 22); satir(ctx, e, [["İki alanın ortak kenarı 3:", 0, 0], ["3*x* + 12 = 3·*x* + 3·4", 0, 1], ["= 3 · (*x* + 4)", TC.konum, 4], ["Buna ortak çarpan", TC.soluk, 5], ["parantezine almak denir.", TC.soluk, 5]], 325, 130); }
  else { const z = f === "diz" ? e(0.05, 0.5) : 0, L = 84, b = 30, X = 50, Y = 110, git = (a, b) => a + (b - a) * z; KAR(ctx, X, Y, L, L, TC.hiz, "*x*²"); for (let i = 0; i < 3; i++) KAR(ctx, git(X + 100 + 40 * i, X + L + b * i), Y, b, L, TC.ivme, "*x*", 1, 20); for (let i = 0; i < 2; i++) { const d = i; const w0 = [X + 220 + 38 * i, Y, b, L], w1 = [X, Y + L + b * i, L, b]; KAR(ctx, ...w0.map((v, j) => git(v, w1[j])), TC.ivme, "*x*", 1, 20); } for (let i = 0; i < 6; i++) KAR(ctx, git(X + 34 * i, X + L + b * (i % 3)), git(Y + 130, Y + L + b * Math.floor(i / 3)), b, b, TC.konum, "1", 1, 18);
    if (z > 0.98) { olcuYatay(ctx, 92, X, X + L + 3 * b, TC.konum); m(ctx, 1, "*x* + 3", X + 87, 72, TC.konum, "center", 21); olcuDusey(ctx, 34, Y, Y + L + 2 * b, TC.konum); m(ctx, 1, "*x* + 2", X + 30, Y + L + 2 * b + 24, TC.konum, "center", 21); }
    satir(ctx, e, f === "parca" ? [["*x*² + 5*x* + 6:", TC.konum, 0], ["1 büyük kare", TC.hiz, 1], ["5 şerit, 6 küçük kare", TC.ivme, 2]] : [["Şeritleri 3 ve 2 diye böl:", 0, 0], ["3 + 2 = 5 ve 3 · 2 = 6", TC.ivme, 1], ["Dikdörtgen tamamlandı:", 0, 4], ["*x*² + 5*x* + 6", TC.konum, 5], ["= (*x* + 3)(*x* + 2)", TC.konum, 5]], ...(f === "parca" ? [290, 245] : [345, 130])); }
}
