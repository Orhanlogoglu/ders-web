// `phoneInside` (9. sınıf Fizik Biliminin Alt Dalları: bir telefonda dört dal; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "kamera", duration: 7 }, { name: "cip", duration: 7 }, { name: "anten", duration: 7 }, { name: "algilayici", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["kamera", "cip", "anten", "algilayici"].indexOf(f), N = [[62, 92], [84, 190], [106, 66], [84, 276]]; kutucuk(ctx, 36, 48, 96, 292, TC.cizgi, 0.08, 3.4); N.forEach(([x, y], j) => { const s = i === j; cember(ctx, x, y, 12, s ? TC.konum : TC.soluk, s ? 4 : 2); if (s) disk(ctx, x, y, 6, TC.konum); }); const [a, b1] = N[i]; kalem(ctx, [[a + 13, b1], [160, 190]], TC.konum, 1.8, { kesik: [6, 6] }); cember(ctx, 252, 190, 88, TC.konum, 2.6); const tt = 7 * p; if (f === "algilayici") { ctx.save(); ctx.translate(252, 190); ctx.rotate(0.5 * Math.sin(2 * tt)); kutucuk(ctx, -22, -42, 44, 84, TC.cizgi, 0.15, 3); ctx.restore(); ok(ctx, 252, 190, 252 + 50 * Math.sin(2 * tt), 190, TC.kuvvet, 4); } else resim(ctx, { kamera: "mercek", cip: "cip", anten: "anten" }[f], 252, 190, tt, 1.15); satir(ctx, e, { kamera: [["Kamera", TC.konum, 0], ["Mercek ışığı kırar,", 0, 1.4], ["görüntü oluşturur.", 0, 1.4], ["optik", TC.hiz, 4]], cip: [["İşlemci çipi", TC.konum, 0], ["Yarı iletken katıdan", 0, 1.4], ["yapılır.", 0, 1.4], ["katı hâl fiziği", TC.hiz, 4]], anten: [["Anten", TC.konum, 0], ["Radyo dalgalarıyla", 0, 1.4], ["haberleşir.", 0, 1.4], ["elektromanyetizma", TC.hiz, 4]], algilayici: [["Hareket algılayıcı", TC.konum, 0], ["Eğilmeyi, sallanmayı", 0, 1.4], ["ölçer.", 0, 1.4], ["mekanik", TC.hiz, 4]] }[f], 366, 120);
}
