// `bulbCurve` (10. sınıf Ohm Yasası, zenginleştirme; web'e özel, 2026-12-24): sabit 10 Ω direnç ile akkor lamba: 6 V'ta 0,60 A ve 0,50 A; lambanın direnci ısındıkça artar.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "artir", duration: 9 }, { name: "neden", duration: 8 }];
const lam = (V) => 0.5 * Math.pow(V / 6, 0.55);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), V = f === "artir" ? 6 * sinirla(p / 0.75) : 6; arka(ctx, w, h, kare, ortam);
  if (f === "artir") { const A = grafik(ctx, { x: 74, y: 66, w: 270, h: 250 }, { x: [0, 6.6], y: [0, 0.68], xs: [2, 4, 6], ys: [0.2, 0.4, 0.5, 0.6], yAd: "*I* (A)", xAd: "*V* (V)", renk: DR.akim }); A.cizgi([[0, 0], [V || 0.01, V / 10]], DR.direnc, 3.2); A.egri(lam, 0, V, DR.volt, 3.2); A.nokta(V, V / 10, DR.direnc); A.nokta(V, lam(V), DR.volt); lamba(ctx, 480, 90, V / 6, { r: 20 }); m(ctx, 1, `*V* = ${ond(V, 1)} V`, 480, 146, TC.cizgi, "center"); m(ctx, 1, "sabit direnç: doğru", 372, 200, DR.direnc); m(ctx, 1, "lamba: eğri", 372, 230, DR.volt); m(ctx, e(0.78, 0.9), "6 V'ta lambanın", 372, 282); m(ctx, e(0.78, 0.9), "direnci 6 / 0,5 = 12 Ω", 362, 310, DR.volt); return; }
  [["soğuk tel", 1.2, 60], ["sıcak tel", 6, 320]].forEach(([ad, g, x], i) => { kutucuk(ctx, x, 90, 210, 130, i ? TC.ivme : TC.hiz, 0.12); for (let a = 0; a < 5; a++) for (let c = 0; c < 3; c++) disk(ctx, x + 25 + 40 * a + g * Math.sin(p * 70 + a * 2.1 + c), 112 + 43 * c + g * Math.cos(p * 63 + a + c * 1.7), 9, i ? TC.ivme : TC.hiz); for (let k = 0; k < 6; k++) disk(ctx, x + 6 + ((((k * 57 - p * (i ? 130 : 330)) % 198) + 198) % 198), 100 + ((k * 43) % 112), 4, DR.volt); yazi(ctx, ad, x + 105, 60, { hiza: "center", ag: 700, renk: i ? TC.ivme : TC.hiz }); }); m(ctx, e(0.15, 0.3), "Sıcakta atomlar daha çok titreşir:", 292, 268, TC.cizgi, "center"); m(ctx, e(0.15, 0.3), "elektronlar daha zor sürüklenir.", 292, 298, TC.cizgi, "center"); m(ctx, e(0.5, 0.65), "Metalin direnci sıcaklıkla artar", 292, 344, DR.direnc, "center");
}
