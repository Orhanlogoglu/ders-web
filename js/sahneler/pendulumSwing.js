// `pendulumSwing` (10. sınıf Periyodik Hareketler: bir tam salınım, periyot ve frekans; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "tam", duration: 8 }, { name: "say", duration: 10 }, { name: "frekans", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 190, Y = 56, L = 210, S = f === "say", t = p * (S ? 10 : 8), a = 0.5 * Math.cos(f === "tam" ? PI2 * sinirla(p / 0.8) : Math.PI * t); tavan(ctx, X - 60, X + 60, Y); for (const [q, ad] of [[0.5, "A"], [0, "O"], [-0.5, "B"]]) { const x = X + L * Math.sin(q), y = Y + L * Math.cos(q); kalem(ctx, [[X, Y], [x, y]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [6, 6] }); yazi(ctx, ad, x + (q ? Math.sign(q) * 26 : 0), y + (q ? 6 : 32), { hiza: "center", ag: 700, renk: TC.soluk }); } kalem(ctx, egri((q) => q, -0.5, 0.5, 30).map(([q]) => [X + L * Math.sin(q), Y + L * Math.cos(q)]), alfaRenk(TC.konum, 0.4), 1.6, { kesik: [4, 6] }); sarkac(ctx, X, Y, L, a);
  if (f === "tam") { const D = ["A", "O", "B", "O", "A"], k = sinirla(p / 0.8) * 4; D.forEach((c, i) => { const g = k >= i - 0.02 ? 1 : 0.2; m(ctx, g, c, 60 + 65 * i, 340, TC.konum, "center", 20); if (i) saydam(ctx, g, () => ok(ctx, 10 + 65 * i, 340, 42 + 65 * i, 340, TC.soluk, 2)); }); satir(ctx, e, [["A ucundan bırakıldı.", 0, 0], ["Öbür uca gidip aynı", 0, 2], ["uca dönünce bir tam", 0, 2], ["salınım biter.", 0, 2], ["Süresi: periyot (*T*)", TC.konum, 5]]); return; }
  if (S) { m(ctx, 1, `salınım: ${Math.min(Math.floor(t / 2 + 0.001), 5)}`, 110, 340, TC.konum, "center", 20); m(ctx, 1, `süre: ${ond(t, 1)} s`, 270, 340, TC.hiz, "center", 20); satir(ctx, e, [["Tek salınımı ölçmek", 0, 0], ["zordur: çok sayılır.", 0, 0], ["5 salınım: 10 s", TC.hiz, 4], ["*T* = 10 / 5 = 2 s", TC.konum, 5.4]]); return; }
  satir(ctx, e, [["Frekans: saniyedeki", TC.ivme, 0], ["salınım sayısı (*f*)", TC.ivme, 0], ["*T* = 2 s ise", TC.konum, 2], ["1 s'de yarım salınım", 0, 2], ["*f* = 1 / *T* = 1 / 2", TC.ivme, 4], ["= 0,5 Hz", TC.ivme, 4]]);
}
