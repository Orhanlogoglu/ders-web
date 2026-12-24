// `threeWords` (9. sınıf İç Enerji, Isı ve Sıcaklık: üç kavramı ayıralım; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "sicaklik", duration: 7 }, { name: "icenerji", duration: 7 }, { name: "isi", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = ["sicaklik", "icenerji", "isi"].indexOf(f), D = [["Sıcaklık", TC.kuvvet, "Taneciklerin", "ortalama kinetik", "enerjisinin", "göstergesi", "Ölçülür:", "termometreyle", "Birim: °C, K"], ["İç enerji", TC.konum, "Bütün tanecik-", "lerin kinetik +", "potansiyel", "enerjileri toplamı", "Maddede", "bulunur", "Birim: cal, J"], ["Isı", TC.ivme, "Sıcaklık farkı", "yüzünden", "aktarılan", "enerji", "Maddede", "bulunmaz!", "Birim: cal, J"]]; D.forEach(([ad, c, ...L], i) => { if (i > n) return; const a = i === n ? e(0, 0.15) : 1, x = 18 + 188 * i; saydam(ctx, a, () => { kutucuk(ctx, x, 44, 174, 312, c, i === n ? 0.22 : 0.08, i === n ? 3.4 : 2); yazi(ctx, ad, x + 87, 68, { hiza: "center", boyut: 22, renk: c, ag: 700 }); }); if (i === 0) termo(ctx, x + 78, 158, 20 + 60 * (i === n ? e(0.1, 0.5) : 1), { boy: 58, yaz: "" }); else if (i === 1) parca(ctx, x + 40, 92, 94, 72, { nx: 6, ny: 4, v: 0.9, t: p * 6, renk: c, r: 5 }); else { kutucuk(ctx, x + 16, 106, 40, 48, TC.kuvvet, 0.4); kutucuk(ctx, x + 118, 106, 40, 48, TC.hiz, 0.4); isiOk(ctx, x + 60, 130, x + 114, 130, c, p * 4); } L.forEach((s, j) => m(ctx, i === n ? e(0.12 + 0.07 * j, 0.24 + 0.07 * j) : 1, s, x + 87, 190 + 23 * j + (j > 3 ? 4 : 0), j < 4 ? TC.cizgi : j < 6 ? c : TC.soluk, "center", 16)); });
  calNot(ctx);
}
