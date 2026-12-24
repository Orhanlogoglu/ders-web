// `plumbLine` (12. sınıf Kuvvet ve Hareket, Maarif: asarak kütle merkezini bulma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "bir", duration: 8 }, { name: "iki", duration: 8 }, { name: "nokta", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S0 = [[0, 0], [120, -26], [176, 62], [92, 150], [22, 108]], G = agirlik(S0), H = f === "iki" ? 2 : 0, on = S0[H], dn = [G[0] - on[0], G[1] - on[1]], a0 = Math.PI / 2 - Math.atan2(dn[1], dn[0]), sal = f === "nokta" ? 0 : 0.5 * Math.exp(-0.75 * t) * Math.cos(3.4 * t), a = a0 + sal, T = [178, 86], R = ([x, y]) => { const u = x - on[0], v = y - on[1]; return [T[0] + u * Math.cos(a) - v * Math.sin(a), T[1] + u * Math.sin(a) + v * Math.cos(a)]; }, K = S0.map(R);
  dolu(ctx, K, TC.hiz, 0.25); kalem(ctx, [...K, K[0]], TC.cizgi, 3); const izgi = (h, c) => { const o = S0[h], u = [G[0] - o[0], G[1] - o[1]], q = 1.75; kalem(ctx, [R(o), R([o[0] + q * u[0], o[1] + q * u[1]])], c, 2.6, { kesik: [7, 5] }); }; if (f === "bir" && p > 0.75) izgi(0, TC.konum); if (f === "iki") { izgi(0, TC.konum); if (p > 0.75) izgi(2, YESIL); } if (f === "nokta") { izgi(0, TC.konum); izgi(2, YESIL); merkez(ctx, ...R(G), TC.ivme, 11); }
  if (f !== "nokta") { kalem(ctx, [T, [T[0], 318]], TC.cizgi, 1.8); dolu(ctx, [[T[0] - 8, 318], [T[0] + 8, 318], [T[0], 338]], TC.ivme, 0.8); } disk(ctx, ...T, 7, TC.ivme); satir(ctx, e, { bir: [["Levhayı bir noktadan", 0, 0], ["as, çekül sarkıt.", 0, 0], ["Durunca ipin izini", TC.konum, 4], ["levhaya çiz.", TC.konum, 4]], iki: [["Başka bir noktadan", 0, 0], ["yeniden as.", 0, 0], ["İkinci izi çiz.", YESIL, 5]], nokta: [["İzlerin kesiştiği", TC.ivme, 0], ["nokta ağırlık", TC.ivme, 0], ["merkezidir.", TC.ivme, 0], ["Asılan cismin ağırlık", 0, 2.5], ["merkezi hep asma", 0, 2.5], ["noktasının altında.", 0, 2.5]] }[f], 356, 110);
}
