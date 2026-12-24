// `innerFactors` (9. sınıf İç Enerji, Isı ve Sıcaklık: iç enerji neye bağlı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kutle", duration: 6 }, { name: "sicaklik", duration: 6 }, { name: "hal", duration: 7 }, { name: "cins", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = p * 6, D = { kutle: [["1 bardak", 30, 60, 1, "sivi"], ["2 bardak", 30, 120, 2, "sivi"]], sicaklik: [["20 °C", 20, 100, 1, "sivi"], ["80 °C", 80, 100, 1.5, "sivi"]], hal: [["0 °C buz", 0, 100, 1, "kati"], ["0 °C su", 0, 100, 1.7, "sivi"]], cins: [["100 g su", 40, 100, 1.7, "sivi"], ["100 g yağ", 40, 110, 1, "sivi"]] }[f]; D.forEach(([ad, T, sev, E, hal], i) => { const x = 36 + 165 * i, c = f === "cins" && i ? TC.konum : renkT(T, 0, 90); if (hal === "kati") kutucuk(ctx, x + 6, 132, 98, 98, c, 0.2, 3); else bardak(ctx, x, 235, 110, 140, sev, c, 0.2); parca(ctx, x + 8, (hal === "kati" ? 230 : 233) - (hal === "kati" ? 96 : sev), 94, hal === "kati" ? 94 : sev - 4, { nx: 5, ny: Math.round(sev / 22), v: hal === "kati" ? 0.45 : T > 60 ? 1.2 : 0.5, t, hal, renk: c, r: f === "cins" && i ? 7 : 5 }); m(ctx, 1, ad, x + 55, 256, c, "center", 16); const L = 62 * E * e(0.15, 0.6); kutucuk(ctx, x, 290, Math.max(L, 2), 22, TC.konum, 0.5); }); m(ctx, 1, "iç enerji", 36, 332, TC.konum, "left", 16); satir(ctx, e, { kutle: [["Madde miktarı", TC.konum, 0], ["Aynı sıcaklıkta", 0, 1], ["2 kat su, 2 kat", 0, 1], ["iç enerji.", 0, 1]], sicaklik: [["Sıcaklık", TC.konum, 0], ["Isınınca tanecikler", 0, 1], ["hızlanır, iç enerji", 0, 1], ["artar.", 0, 1]], hal: [["Maddenin hâli", TC.konum, 0], ["Sıcaklık aynı,", 0, 1], ["ama su erirken ısı", 0, 1], ["almıştı: iç enerjisi", 0, 1], ["daha büyük.", 0, 1]], cins: [["Maddenin cinsi", TC.konum, 0], ["Tanecikler farklı:", 0, 1], ["aynı kütle ve", 0, 1], ["sıcaklıkta iç enerji", 0, 1], ["de farklıdır.", 0, 1]] }[f], 372, 120);
}
