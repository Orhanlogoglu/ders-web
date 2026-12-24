// `pulseSuperposition` (10. sınıf Dalgaların Temel Kavramları: iki atmanın üst üste gelmesi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "yapici", duration: 9 }, { name: "yikici", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "yikici", q = p < 0.45 ? 0.5 * p / 0.45 : p < 0.62 ? 0.5 : 0.5 + 0.5 * (p - 0.62) / 0.38, Y = 180, a = can(80 + 420 * q, 44, 26), c = can(500 - 420 * q, K ? -44 : 44, 26), O = Math.abs(q - 0.5) < 0.004; kalem(ctx, [[40, Y], [545, Y]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [6, 6] }); if (Math.abs(q - 0.5) < 0.12) { kalem(ctx, egri((x) => Y - a(x), 200, 380), alfaRenk(TC.konum, 0.55), 1.8, { kesik: [5, 5] }); kalem(ctx, egri((x) => Y - c(x), 200, 380), alfaRenk(TC.hiz, 0.55), 1.8, { kesik: [5, 5] }); } kalem(ctx, egri((x) => Y - a(x) - c(x), 40, 545, 200), TC.cizgi, 4); if (!O) { const y = 96, d = q < 0.5 ? 1 : 1; ok(ctx, 60 + 420 * q, y, 100 + 420 * q, y, TC.konum, 3); ok(ctx, 520 - 420 * q, K ? Y + 80 : y - 24, 480 - 420 * q, K ? Y + 80 : y - 24, TC.hiz, 3); } else m(ctx, 1, K ? "o an ip düz!" : "iki kat yüksek!", 290, 72, TC.kuvvet, "center"); const L = K ? ["Tepe ile eşit bir çukur karşılaşıyor", "Üst üste gelince birbirini yok eder: yıkıcı girişim", "Sonra ikisi de bozulmadan yoluna devam eder"] : ["İki tepe karşılıklı ilerliyor", "Üst üste gelince yükseklikler toplanır: yapıcı girişim", "Sonra ikisi de bozulmadan yoluna devam eder"]; [0.05, 0.45, 0.72].forEach((s, i) => m(ctx, e(s, s + 0.1), L[i], 292, 296 + 30 * i, [TC.cizgi, TC.konum, TC.hiz][i], "center"));
}
