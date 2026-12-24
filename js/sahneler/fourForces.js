// `fourForces` (9. sınıf Doğadaki Temel Kuvvetler: karşılaştırma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "etki", duration: 8 }, { name: "menzil", duration: 8 }, { name: "siddet", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["güçlü nükleer", "proton, nötron", "bir arada tutar", "çekirdek boyu", 1], ["elektromanyetik", "yüklü parçacıklar", "çeker ya da iter", "sonsuz", 2], ["zayıf nükleer", "parçacıklar", "tür değiştirir", "daha da kısa", 3], ["kütle çekim", "kütlesi olanlar", "yalnız çeker", "sonsuz", 4]], R = [TC.hiz, TC.konum, TC.ivme, TC.kuvvet], c = f === "etki" ? 0 : f === "menzil" ? 1 : 2; m(ctx, 1, ["kime etki eder?", "menzili", "şiddet sırası"][c], 300, 62, TC.cizgi, "center", 16); if (c === 0) m(ctx, 1, "ne yapar?", 470, 62, TC.cizgi, "center", 16); L.forEach((s, i) => { const y = 106 + 62 * i, g = e(0.18 * i, 0.18 * i + 0.13); kutucuk(ctx, 30, y - 24, 526, 48, R[i], 0.1, 1.8); m(ctx, 1, s[0], 44, y + 1, R[i], "left", 17); if (c === 0) { m(ctx, g, s[1], 300, y + 1, TC.cizgi, "center", 17); m(ctx, g, s[2], 470, y + 1, TC.cizgi, "center", 17); } else if (c === 1) { m(ctx, g, s[3], 300, y + 1, TC.cizgi, "center", 17); if (i % 2) ok(ctx, 390, y, 390 + 150 * g, y, R[i], 4); else saydam(ctx, g, () => kalem(ctx, [[390, y], [i ? 394 : 402, y]], R[i], 7)); } else { m(ctx, g, `${s[4]}.`, 300, y + 1, TC.cizgi, "center", 22); saydam(ctx, g, () => kutucuk(ctx, 340, y - 10, [200, 110, 40, 5][i], 20, R[i], 0.7, 1.6)); } }); m(ctx, e(0.8, 0.92), ["Dördü de bir etkileşimdir", "Çekirdeğin dışında yalnız ikisi hissedilir", "Aynı iki proton için sıralama (çubuklar temsilî)"][c], 292, 354, TC.soluk, "center", 16);
}
