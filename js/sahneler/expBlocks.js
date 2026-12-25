// `expBlocks` (Matematik, 9. sınıf Sayılar: üs kuralları; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const K = (ctx, x, y, a = 1, c = TC.hiz) => saydam(ctx, a, () => { kutucuk(ctx, x, y, 38, 38, c, 0.28, 2.4); yazi(ctx, "2", x + 19, y + 20, { hiza: "center", boyut: 22, ag: 700 }); });
export const fazlar = [{ name: "carp", duration: 7 }, { name: "bol", duration: 7 }, { name: "kuvvet", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "carp") { const k = e(0.3, 0.6); us(ctx, 1, "2", "3", 78, 96, TC.hiz, 26); us(ctx, 1, "2", "2", 236, 96, TC.konum, 26); for (let i = 0; i < 3; i++) K(ctx, 30 + 44 * i, 130 + 90 * k); for (let i = 0; i < 2; i++) K(ctx, 200 + 44 * i - 38 * k, 130 + 90 * k, 1, TC.konum); m(ctx, 1 - k, "·", 178, 148, TC.cizgi, "center", 28); if (k > 0.9) olcuYatay(ctx, 280, 30, 244, TC.cizgi); us(ctx, e(0.6, 0.75), "2", "5", 126, 316, TC.konum, 34); }
  if (f === "bol") { const k = e(0.3, 0.55); for (let i = 0; i < 5; i++) K(ctx, 46 + 46 * i, 120, i < 3 ? 1 : 1 - 0.75 * k); kalem(ctx, [[36, 176], [280, 176]], TC.cizgi, 3); for (let i = 3; i < 5; i++) K(ctx, 46 + 46 * i, 194, 1 - 0.75 * k, TC.konum); for (let i = 3; i < 5; i++) for (const y of [120, 194]) kalem(ctx, [[48 + 46 * i, y + 36], [82 + 46 * i, y + 2]], TC.kuvvet, 3, { oran: k }); if (k > 0.9) olcuYatay(ctx, 250, 46, 176, TC.cizgi); us(ctx, e(0.55, 0.7), "2", "3", 98, 290, TC.konum, 34); }
  if (f === "kuvvet") { const k = e(0.3, 0.55); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) K(ctx, 40 + 46 * i + 138 * j * k, 130 + 54 * j * (1 - k) + 40 * k, 1, j ? TC.konum : TC.hiz); m(ctx, 1 - k, "2 sıra", 200, 178, TC.soluk); if (k > 0.9) olcuYatay(ctx, 226, 40, 308, TC.cizgi); us(ctx, e(0.55, 0.7), "2", "6", 158, 268, TC.konum, 34); }
  satir(ctx, e, { carp: [["Tabanlar aynı:", 0, 0], ["3 çarpan ve 2 çarpan", TC.hiz, 1], ["yan yana gelir.", TC.hiz, 1], ["Çarpmada üsler toplanır.", TC.konum, 4], ["2³ · 2² = 2⁵ = 32", TC.konum, 5]], bol: [["Pay ve paydadaki", 0, 0], ["ortak çarpanlar", 0, 0], ["sadeleşir.", 0, 0], ["Bölmede üsler çıkarılır.", TC.konum, 4], ["2⁵ / 2² = 2³ = 8", TC.konum, 5]], kuvvet: [["2³ iki kez çarpılır:", 0, 0], ["2 sırada 3'er çarpan.", TC.hiz, 1], ["Kuvvetin kuvvetinde", TC.konum, 4], ["üsler çarpılır.", TC.konum, 4], ["(2³)² = 2⁶ = 64", TC.konum, 5]] }[f], 345, 120);
}
