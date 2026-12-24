// `magdeburgSpheres` (9. sınıf Açık Hava Basıncı: Magdeburg yarım küreleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "hava", duration: 7 }, { name: "bosalt", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const V = f === "bosalt", C = [185, 200], R = 62, q = V ? e(0.05, 0.3) : 1, g = V ? 0 : 60 * e(0.4, 0.8); for (const s of [-1, 1]) { const L = Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 20; return [C[0] + s * (g + R * Math.cos(a)), C[1] + R * Math.sin(a)]; }); kalem(ctx, L, TC.cizgi, 6); kalem(ctx, [[C[0] + s * (g + 1), C[1] - R - 10], [C[0] + s * (g + 1), C[1] - R]], TC.cizgi, 5); ok(ctx, C[0] + s * (g + R + 4), C[1], C[0] + s * (g + R + (V ? 62 : 34)), C[1], TC.konum, V ? 7 : 4); if (V) for (const a of [-1.15, -0.55, 0.55, 1.15]) { const c = s * Math.cos(a), d = Math.sin(a); bas(ctx, C[0] + (R + 6) * c, C[1] + (R + 6) * d, -c, -d, 40 * e(0.25, 0.4), TC.kuvvet, 4); } } if (!V || q < 0.9) tanecik(ctx, C[0] - 40, C[1] - 40, 80, 80, V ? Math.round(24 * (1 - q)) : 24, 6 * p, TC.hiz); if (V) m(ctx, e(0.35, 0.45), "boş", ...C, TC.soluk, "center"); m(ctx, 1, "1654, Otto von Guericke", 185, 330, TC.soluk, "center", 16); satir(ctx, e, V ? [["İçteki havayı boşalt:", 0, 0], ["dıştaki hava iki yarıyı", TC.kuvvet, 1.6], ["birbirine bastırır.", TC.kuvvet, 1.6], ["*F* = *P*₀·*A*", TC.konum, 4], ["100 000 · 0,2", TC.konum, 4], ["= 20 000 N: atlar", TC.konum, 5.2], ["bile ayıramadı!", TC.konum, 5.2]] : [["İçte ve dışta hava", 0, 0], ["varken basınçlar", 0, 0], ["dengededir.", 0, 0], ["Yarım küreler", TC.konum, 3], ["kolayca ayrılır.", TC.konum, 3]], 366, 90);
}
