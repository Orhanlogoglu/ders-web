// `interfFactors` (12. sınıf Dalgalar, Maarif: girişim desenini değiştiren etmenler; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "ilk", duration: 5 }, { name: "uzak", duration: 7 }, { name: "frekans", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const c = f === "uzak" ? 40 + 40 * e(0.05, 0.4) : 40, lam = f === "frekans" ? 44 - 20 * e(0.05, 0.4) : 44; ikiKaynak(ctx, { x: 50, yc: 198, c, lam, dal: 0.9, dugum: 0.9, halka: 0 }); if (e(0.1, 0.4) >= 0.999 || f === "ilk") kirp(ctx, 26, 56, 320, 284, () => { for (const s of [-1, 1]) for (let r = lam * ((sn * 0.8) % 1); r < 420; r += lam) yayC(ctx, 50, 198 + s * c, r, -Math.PI / 2, Math.PI / 2, alfaRenk(TC.hiz, 0.35), 1.6); });
  satir(ctx, e, { ilk: [["Başlangıç deseni", 0, 0], ["dal: sarı", TC.konum, 1], ["düğüm: kırmızı", TC.kuvvet, 1.5]], uzak: [["Kaynaklar uzaklaşınca", TC.konum, 0], ["çizgi sayısı artar,", 0, 3], ["çizgiler sıklaşır.", 0, 3]], frekans: [["Frekans artınca", TC.hiz, 0], ["dalga boyu kısalır.", TC.hiz, 1], ["Çizgi sayısı artar,", 0, 3], ["çizgiler sıklaşır.", 0, 3]] }[f], 360, 130);
}
