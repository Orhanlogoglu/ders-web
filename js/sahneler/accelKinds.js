// `accelKinds` (9. sınıf Hareket ve Hareket Türleri: ivme; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "hizlan", duration: 7 }, { name: "yavasla", duration: 7 }, { name: "viraj", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f !== "viraj") { const Y = f === "yavasla", t = p, x = Y ? 60 + 220 * (2 * t - t * t) : 60 + 220 * t * t, v = Y ? 1 - t : t; kalem(ctx, [[24, 220], [350, 220]], TC.cizgi, 3); araba(ctx, x, 220, { renk: TC.hiz }); if (v > 0.06) ok(ctx, x + 34, 200, x + 34 + 66 * v, 200, TC.konum, 5); if (Y) ok(ctx, x, 156, x - 52, 156, TC.kuvvet, 5); else ok(ctx, x, 156, x + 52, 156, TC.kuvvet, 5); m(ctx, 1, "ivme", x, 134, TC.kuvvet, "center", 16); m(ctx, 1, "hız", 60, 262, TC.konum); } else { const a = -Math.PI * 0.95 + Math.PI * 0.9 * p, O = [185, 290], c = [O[0] + 130 * Math.cos(a), O[1] + 130 * Math.sin(a)], d = [-Math.sin(a), Math.cos(a)]; for (const r of [112, 150]) kalem(ctx, Array.from({ length: 41 }, (_, i) => { const u = -Math.PI + Math.PI * i / 40; return [O[0] + r * Math.cos(u), O[1] + r * Math.sin(u)]; }), TC.soluk, 2.4); disk(ctx, ...c, 13, TC.hiz); ok(ctx, ...c, c[0] + 62 * d[0], c[1] + 62 * d[1], TC.konum, 5); ok(ctx, ...c, c[0] - 48 * Math.cos(a), c[1] - 48 * Math.sin(a), TC.kuvvet, 5); } satir(ctx, e, { hizlan: [["Hızlanırken ivme", 0, 0], ["hareketle aynı yönde", TC.kuvvet, 1.6], ["Kalkan metro", TC.hiz, 4]], yavasla: [["Yavaşlarken ivme", 0, 0], ["harekete ters yönde", TC.kuvvet, 1.6], ["İstasyona giren metro", TC.hiz, 4]], viraj: [["Sürat sabit ama hızın", 0, 0], ["yönü değişiyor:", 0, 0], ["yine ivme var.", TC.kuvvet, 2.4], ["İvme virajın içine", TC.kuvvet, 4.4], ["doğrudur.", TC.kuvvet, 4.4]] }[f], 366, 110);
}
