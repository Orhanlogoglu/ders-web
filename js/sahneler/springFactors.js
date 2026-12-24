// `springFactors` (10. sınıf Periyodik Hareketler: yay sarkacının periyodu neye bağlı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "kutle", duration: 8 }, { name: "sertlik", duration: 8 }, { name: "genlik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = 8 * p, K = f === "kutle", R = f === "sertlik", Y = 54; tavan(ctx, 40, 330, Y); const S = K ? [[110, 1, 24, 14, 2.6, "*m*"], [255, 2, 24, 26, 2.6, "4*m*"]] : R ? [[110, 2, 24, 19, 2.2, "*k*"], [255, 1, 24, 19, 4.6, "4*k*"]] : [[110, 2, 36, 19, 2.6, "geniş"], [255, 2, 16, 19, 2.6, "dar"]]; S.forEach(([x, T, A, b, kal, ad], i) => { const y = 190 + A * Math.cos(PI2 * t / T); yay(ctx, x, Y, y, { kal }); kutle(ctx, x, y, b, i ? TC.hiz : TC.konum); kalem(ctx, [[x - 48, 190], [x + 48, 190]], alfaRenk(TC.cizgi, 0.4), 1.4, { kesik: [5, 5] }); yazi(ctx, ad, x, 322, { hiza: "center", ag: 700, renk: i ? TC.hiz : TC.konum }); yazi(ctx, `${Math.floor(t / T + 0.001)} salınım`, x, 352, { hiza: "center", ag: 700 }); });
  satir(ctx, e, K ? [["Yaylar aynı.", 0, 0], ["Kütle 4 katı olunca", TC.hiz, 4], ["periyot 2 katı:", TC.hiz, 4], ["ağır cisim yavaş", 0, 5.6], ["salınır.", 0, 5.6]] : R ? [["Kütleler aynı.", 0, 0], ["Yay 4 kat sert olunca", TC.hiz, 4], ["periyot yarısı:", TC.hiz, 4], ["sert yay hızlı", 0, 5.6], ["salınır.", 0, 5.6]] : [["Biri çok, biri az", 0, 0], ["çekildi:", 0, 0], ["ikisi de 4 salınım", TC.konum, 5], ["Genlik periyodu", 0, 6], ["değiştirmez.", 0, 6]]);
}
