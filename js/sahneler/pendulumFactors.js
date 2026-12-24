// `pendulumFactors` (10. sınıf Periyodik Hareketler: basit sarkacın periyodu neye bağlı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "boy", duration: 8 }, { name: "kutle", duration: 8 }, { name: "genlik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = 8 * p, B = f === "boy", K = f === "kutle", Y = 60; tavan(ctx, 40, 330, Y); const S = B ? [[110, 220, 2, 0.32, 13, "1 m"], [255, 55, 1, 0.32, 13, "0,25 m"]] : K ? [[110, 210, 2, 0.32, 11, "0,5 kg"], [255, 210, 2, 0.32, 18, "1 kg"]] : [[110, 210, 2, 0.36, 13, "geniş"], [255, 210, 2, 0.16, 13, "dar"]]; S.forEach(([x, L, T, A, r, ad], i) => { sarkac(ctx, x, Y, L, A * Math.cos(PI2 * t / T), { r, renk: i ? TC.hiz : TC.konum }); yazi(ctx, ad, x, 326, { hiza: "center", ag: 700, renk: i ? TC.hiz : TC.konum }); yazi(ctx, `${Math.floor(t / T + 0.001)} salınım`, x, 354, { hiza: "center", ag: 700 }); });
  satir(ctx, e, B ? [["8 saniyede:", 0, 0], ["uzun ip: 4 salınım", TC.konum, 5], ["*T* = 2 s", TC.konum, 5], ["kısa ip: 8 salınım", TC.hiz, 5.6], ["*T* = 1 s", TC.hiz, 5.6], ["Boy 4 katı: *T* 2 katı", 0, 6]] : K ? [["İpler aynı, kütleler", 0, 0], ["farklı:", 0, 0], ["ikisi de 4 salınım", TC.konum, 5], ["Kütle periyodu", 0, 6], ["değiştirmez.", 0, 6]] : [["Biri çok, biri az", 0, 0], ["çekildi:", 0, 0], ["ikisi de 4 salınım", TC.konum, 5], ["Küçük açılarda genlik", 0, 6], ["periyodu değiştirmez.", 0, 6]]);
}
