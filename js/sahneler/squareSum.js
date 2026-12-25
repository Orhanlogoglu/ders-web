// `squareSum` (Matematik, 9. sınıf Sayılar: iki terimin toplamının karesi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const KAR = (ctx, x, y, w, h, c, t, a = 1, b = 24) => saydam(ctx, a, () => { kutucuk(ctx, x, y, w, h, c, 0.34, 3); if (t) yazi(ctx, t, x + w / 2, y + h / 2 + 1, { hiza: "center", boyut: b, ag: 700 }); });
export const fazlar = [{ name: "kare", duration: 5 }, { name: "parca", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const g = f === "parca" ? 16 * e(0.05, 0.3) : 0, X = 50, Y = 110, A = 140, B = 74, k = f === "parca" ? e(0.05, 0.25) : 0; if (f === "kare") KAR(ctx, X, Y, A + B, A + B, TC.hiz, "(*a* + *b*)²", 1, 28); else { KAR(ctx, X, Y, A, A, TC.hiz, "*a*²", 1, 28); KAR(ctx, X + A + g, Y, B, A, TC.ivme, "*a*·*b*"); KAR(ctx, X, Y + A + g, A, B, TC.ivme, "*a*·*b*"); KAR(ctx, X + A + g, Y + A + g, B, B, TC.konum, "*b*²"); }
  olcuYatay(ctx, 92, X, X + A, TC.hiz); olcuYatay(ctx, 92, X + A + g, X + A + B + g, TC.konum); m(ctx, 1, "*a*", X + A / 2, 74, TC.hiz, "center", 21); m(ctx, 1, "*b*", X + A + g + B / 2, 74, TC.konum, "center", 21); m(ctx, 1, "*a*", 32, Y + A / 2, TC.hiz, "center", 21); m(ctx, 1, "*b*", 32, Y + A + g + B / 2, TC.konum, "center", 21);
  satir(ctx, e, f === "kare" ? [["Kenarı *a* + *b* olan", 0, 0], ["karenin alanı:", 0, 0], ["(*a* + *b*)²", TC.konum, 2]] : [["Dört parça:", 0, 1], ["bir *a*² karesi", TC.hiz, 2], ["iki *a*·*b* dikdörtgeni", TC.ivme, 3], ["bir *b*² karesi", TC.konum, 4], ["*a*² + 2*ab* + *b*²", TC.konum, 5], ["2*ab* unutulmaz!", TC.kuvvet, 6]], 330, 130);
}
