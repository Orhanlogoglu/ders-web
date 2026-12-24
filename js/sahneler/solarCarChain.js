// `solarCarChain` (12. sınıf Enerji, Maarif: güneşten tekerleğe enerji dönüşümü; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "zincir", duration: 12 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["ışık", 100, GUNES], ["elektrik", 20, TC.hiz], ["kimyasal", 18, MOR], ["hareket", 15, YESIL]], AD = ["güneş paneli", "batarya", "motor"]; L.forEach(([ad, v, c], i) => { const g = e(0.04 + 0.2 * i, 0.16 + 0.2 * i), y = 70 + 74 * i; saydam(ctx, g, () => { kutucuk(ctx, 130, y, 200 * v / 100, 30, c, 0.5, 2.4); yazi(ctx, ad, 118, y + 15, { renk: c, hiza: "right", boyut: 18, ag: 700 }); yazi(ctx, `${v} J`, 140 + 200 * v / 100, y + 15, { renk: c, boyut: 18, ag: 700 }); if (i) { ok(ctx, 150, y - 40, 150, y - 6, TC.cizgi, 3); yazi(ctx, AD[i - 1], 164, y - 22, { boyut: 16, renk: TC.soluk, ag: 700 }); } }); });
  satir(ctx, e, [["Güneş paneliyle", 0, 0], ["şarj olan araç", 0, 0], ["Her adımda biçim", TC.konum, 2.5], ["değişir, bir kısmı", TC.konum, 2.5], ["ısıya dönüşür.", TC.ivme, 2.5], ["Toplam hep 100 J.", YESIL, 5.4]], 392, 100);
}
