// `comVsCog` (12. sınıf Kuvvet ve Hareket, Maarif: kütle merkezi ile ağırlık merkezi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "ayni", duration: 8 }, { name: "uzun", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "ayni") { toprak(ctx, 20, 345, 300); kutucuk(ctx, 110, 180, 130, 118, TC.cizgi, 0.2, 3); for (const [x, y] of [[135, 205], [175, 205], [215, 205], [135, 262], [215, 262]]) ok(ctx, x, y, x, y + 26, alfaRenk(TC.kuvvet, 0.7), 2.4); merkez(ctx, 175, 240, TC.konum, 11); satir(ctx, e, [["Kütle merkezi: kütlenin", TC.konum, 0], ["ortalama yeri", TC.konum, 0], ["Ağırlık merkezi: yer", TC.kuvvet, 1.6], ["çekiminin uygulama", TC.kuvvet, 1.6], ["noktası", TC.kuvvet, 1.6], ["*g* her yerinde aynıysa", 0, 4.4], ["ikisi çakışır.", 0, 4.4]], 350, 84); return; }
  toprak(ctx, 20, 345, 336); kutucuk(ctx, 140, 70, 60, 264, TC.cizgi, 0.18, 3); for (let i = 0; i < 6; i++) { const L = 14 + 4.4 * i; ok(ctx, 170, 82 + 42 * i, 170, 82 + 42 * i + L, alfaRenk(TC.kuvvet, 0.8), 3); } m(ctx, 1, "*g* küçük", 128, 90, TC.soluk, "right", 16); m(ctx, 1, "*g* büyük", 128, 316, TC.soluk, "right", 16); if (p > 0.3) { kalem(ctx, [[206, 202], [226, 202]], TC.konum, 2); m(ctx, 1, "kütle m.", 232, 200, TC.konum, "left", 16); disk(ctx, 200, 202, 6, TC.konum); } if (p > 0.55) { m(ctx, 1, "ağırlık m.", 232, 226, TC.kuvvet, "left", 16); disk(ctx, 200, 222, 6, TC.kuvvet); } satir(ctx, e, [["Kilometrelerce yüksek", 0, 0], ["bir kule düşün:", 0, 0], ["altta *g* biraz büyük.", TC.kuvvet, 1.5], ["Ağırlık merkezi biraz", TC.kuvvet, 4], ["aşağıda kalır.", TC.kuvvet, 4], ["(çizimde abartıldı)", TC.soluk, 5.4]], 356, 96);
}
