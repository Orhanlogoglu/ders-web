// `conjugate` (Matematik, 9. sınıf Sayılar: payda ve eşlenik; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "tek", duration: 8 }, { name: "eslenik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 190, a = (i) => e(0.05 + 0.2 * i, 0.18 + 0.2 * i);
  if (f === "tek") { m(ctx, 1, "Paydada tek kök", 292, 92, TC.soluk, "center", 20); kes(ctx, 1, "6", "√2", 70, Y, TC.cizgi, 30); yz(ctx, a(1), "·", 112, Y, TC.cizgi, 30); kes(ctx, a(1), "√2", "√2", 154, Y, TC.konum, 30); yz(ctx, a(2), "=", 206, Y, TC.cizgi, 30); kes(ctx, a(2), "6√2", "2", 262, Y, TC.cizgi, 30); yz(ctx, a(3), "= 3√2", 368, Y, TC.konum, 32); m(ctx, a(1), "Kesri 1 ile çarpıyoruz: √2 / √2 = 1", 292, 280, TC.konum, "center", 20); m(ctx, a(2), "√2 · √2 = 2 olduğundan paydada kök kalmaz.", 292, 316, TC.cizgi, "center", 20); }
  else { m(ctx, 1, "Paydada iki terim: eşlenikle çarp", 292, 92, TC.soluk, "center", 20); kes(ctx, 1, "1", "√3 − 1", 74, Y, TC.cizgi, 28); yz(ctx, a(1), "·", 134, Y, TC.cizgi, 30); kes(ctx, a(1), "√3 + 1", "√3 + 1", 198, Y, TC.konum, 28); yz(ctx, a(2), "=", 264, Y, TC.cizgi, 28); kes(ctx, a(2), "√3 + 1", "3 − 1", 334, Y, TC.cizgi, 28); yz(ctx, a(3), "=", 402, Y, TC.cizgi, 28); kes(ctx, a(3), "√3 + 1", "2", 470, Y, TC.konum, 28); m(ctx, a(1), "√3 − 1'in eşleniği √3 + 1'dir.", 292, 280, TC.konum, "center", 20); m(ctx, a(2), "(√3 − 1)(√3 + 1) = 3 + √3 − √3 − 1 = 2", 292, 316, TC.cizgi, "center", 20); }
}
