// `emSpectrum` (10. sınıf Dalgaların Sınıflandırılması: elektromanyetik tayf; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "tayf", duration: 9 }, { name: "kullanim", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = ["radyo", "mikrodalga", "kızılötesi", "görünür ışık", "morötesi", "X ışını", "gama"], K = ["yayın, telsiz", "fırın, wifi", "kumanda", "gözümüz", "bronzlaşma", "röntgen", "tıp"], R = [TC.kuvvet, TC.ivme, TC.ivme, TC.konum, TC.surtunme, TC.hiz, TC.hiz], U = f === "kullanim", q = U ? 1 : e(0, 0.5), X = (i) => 62 + 77 * i, s = (x) => { const v = (x - 24) / 540; return 5.2 * (Math.exp(1.8 * v) - 1) / 1.8 * 2.2; }; kalem(ctx, egri((x) => 130 - 40 * Math.sin(PI2 * (s(x) - 1.5 * p)), 24, 24 + 540 * Math.max(q, 0.02), 420), TC.cizgi, 3); A.forEach((a, i) => { const g = U ? 1 : e(0.07 * i, 0.07 * i + 0.1), y = i % 2 ? 236 : 206; m(ctx, g, a, X(i), y, R[i], "center", 16); if (U) m(ctx, e(0.09 * i, 0.09 * i + 0.1), K[i], X(i), y + 62, TC.cizgi, "center", 15); }); if (!U) { m(ctx, e(0.56, 0.66), "dalga boyu büyük", 24, 66, TC.konum); m(ctx, e(0.56, 0.66), "dalga boyu küçük", 560, 66, TC.konum, "right"); saydam(ctx, e(0.66, 0.76), () => ok(ctx, 60, 274, 520, 274, TC.kuvvet, 3)); m(ctx, e(0.68, 0.78), "Frekans ve taşınan enerji sağa doğru artar", 292, 302, TC.kuvvet, "center"); m(ctx, e(0.82, 0.92), "Hepsi boşlukta aynı süratle yayılır: 300 000 km/s", 292, 338, TC.cizgi, "center"); } else m(ctx, e(0.76, 0.88), "X ve gama ışınları canlı hücrelere zarar verebilir", 292, 346, TC.kuvvet, "center");
}
