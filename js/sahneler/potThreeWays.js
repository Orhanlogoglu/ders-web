// `potThreeWays` (9. sınıf Isı Aktarım Yolları: bir tencerede üç yol; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "iletim", duration: 8 }, { name: "konveksiyon", duration: 8 }, { name: "isima", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = p * 8; isitici(ctx, 160, 300, 190, t); bardak(ctx, 70, 298, 180, 130, 104, renkT(60), 0.22); kalem(ctx, [[130, 280], [262, 92]], TC.soluk, 8); if (f === "iletim") { const k = e(0.05, 0.9), n = 14; for (let i = 0; i < n; i++) { const a = i / n, T = 100 * sinirla(1.6 * k - a); kalem(ctx, [[130 + 132 * a, 280 - 188 * a], [130 + 132 * (a + 1 / n), 280 - 188 * (a + 1 / n)]], renkT(T), 9); } } else if (f === "konveksiyon") for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const a = PI2 * (i / 9 + p * 1.2), x = 160 + s * (44 - 38 * Math.cos(a)), y = 246 - 38 * Math.sin(a); disk(ctx, x, y, 6, renkT(50 + 50 * Math.cos(a))); } else { for (const y of [150, 200, 250]) isiOk(ctx, 258, y + 20, 258 + 56 * e(0.05, 0.3), y + 14, TC.ivme, t); kalem(ctx, [[322, 140], [322, 290]], TC.konum, 6); for (const y of [160, 180, 200]) kalem(ctx, [[322, y], [346, y - 8]], TC.konum, 5); m(ctx, 1, "el", 334, 312, TC.konum, "center", 16); } satir(ctx, e, { iletim: [["İletim", TC.konum, 0], ["Kaşığın ucu ısınır;", 0, 1], ["tanecikler çarpışarak", 0, 1], ["ısıyı sapa taşır.", 0, 1], ["Madde akmaz.", TC.hiz, 4]], konveksiyon: [["Konveksiyon", TC.konum, 0], ["Dipte ısınan su", TC.kuvvet, 1], ["yükselir, soğuk su", 0, 1], ["iner.", 0, 1], ["Madde akarak ısıyı", TC.hiz, 4], ["taşır.", TC.hiz, 4]], isima: [["Işıma", TC.konum, 0], ["Değmeden de ısınırız:", 0, 1], ["ışınlar enerji taşır.", 0, 1], ["Madde gerekmez;", TC.hiz, 4], ["boşlukta da olur.", TC.hiz, 4]] }[f], 368, 115);
}
