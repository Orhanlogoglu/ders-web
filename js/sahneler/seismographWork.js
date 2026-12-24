// `seismographWork` (10. sınıf Rezonans ve Deprem: sismograf; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "duzenek", duration: 8 }, { name: "kayit", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kayit", sars = (s) => (s < 1.5 ? 0 : s < 4 ? 5 * Math.sin(9 * s) : s < 8 ? 17 * Math.exp(-(((s - 5.4) / 1.6) ** 2)) * Math.sin(6 * s) + 3 * Math.sin(9 * s) * Math.max(0, 1 - (s - 4) / 3) : 0), t = 10 * p, g = K ? sars(t) : 0; toprak(ctx, 20, 350, 316 + g); kalem(ctx, [[60, 316 + g], [60, 70 + g], [200, 70 + g]], TC.cizgi, 6); yay(ctx, 150, 70 + g, 176, { g: 11 }); kutucuk(ctx, 118, 176, 64, 46, TC.konum, 0.55); m(ctx, 1, "kütle", 150, 200, TC.konum, "center", 16); kalem(ctx, [[182, 200], [226, 200]], TC.kuvvet, 3.6); kutucuk(ctx, 226, 130 + g, 112, 140, TC.cizgi, 0.12); kalem(ctx, [[282, 270 + g], [282, 316 + g]], TC.cizgi, 6); if (K) kalem(ctx, Array.from({ length: 111 }, (_, i) => { const s = t - i * 0.045; return [227 + i, 200 + g - (s > 0 ? sars(s) : 0)]; }), TC.kuvvet, 2.6); else kalem(ctx, [[227, 200], [338, 200]], TC.kuvvet, 2.6); if (K) { ok(ctx, 36, 200, 36, 168, TC.ivme, 3); ok(ctx, 36, 200, 36, 232, TC.ivme, 3); } satir(ctx, e, K ? [["Yer sarsılır: gövde ve", TC.ivme, 1], ["silindir oynar.", TC.ivme, 1], ["Kütle eylemsizliğiyle", TC.konum, 3.4], ["yerinde kalmaya", TC.konum, 3.4], ["çalışır.", TC.konum, 3.4], ["Kalem aradaki farkı", TC.kuvvet, 6], ["çizer: sismogram.", TC.kuvvet, 6]] : [["Gövde yere sabit", 0, 0], ["Yaya asılı ağır kütle", TC.konum, 1.6], ["Kütleye bağlı kalem", TC.kuvvet, 3.2], ["Dönen kâğıt silindir", 0, 4.8], ["Sarsıntı yok: düz çizgi", TC.kuvvet, 6.2]], 366);
}
