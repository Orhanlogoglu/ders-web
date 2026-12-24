// `thermostatLoop` (9. sınıf Isı, Öz Isı, Isı Sığası: termostat; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "serit", duration: 9 }, { name: "cevrim", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "serit") { const k = e(0.15, 0.6), P2 = (o) => Array.from({ length: 16 }, (_, i) => { const x = 170 * i / 15; return [100 + x, 180 + o - 44 * k * (x / 170) ** 2]; }); kalem(ctx, P2(0), TC.kuvvet, 7); kalem(ctx, P2(-9), TC.hiz, 7); kutucuk(ctx, 70, 158, 32, 40, TC.cizgi, 0.3); disk(ctx, 270, 192, 7, TC.konum); kalem(ctx, [[270, 192], [270, 290], [215, 290]], TC.konum, 3.4); kalem(ctx, [[86, 198], [86, 290], [125, 290]], TC.konum, 3.4); isitici(ctx, 170, 282, 90, p * 8, k < 0.3); m(ctx, 1, k < 0.3 ? "ısıtıcı açık" : "ısıtıcı kapandı", 170, 322, k < 0.3 ? TC.ivme : TC.soluk, "center", 17); m(ctx, 1, "iki metal şerit", 180, 110, TC.cizgi, "center", 16); } else { const G = grafik(ctx, { x: 66, y: 90, w: 276, h: 150 }, { x: [0, 60], y: [17, 24], xs: [], ys: [19, 21], xAd: "*t*", yAd: "*T* (°C)", renk: TC.kuvvet }), s = 60 * e(0, 0.9), F = (x) => { const a = x % 20; return a < 8 ? 19 + 2 * a / 8 : 21 - 2 * (a - 8) / 12; }; const L = []; for (let x = 0; x <= s; x += 0.5) L.push([x, F(x)]); if (L.length > 1) G.cizgi(L, TC.kuvvet, 4); for (let i = 0; i < 3; i++) if (s > 20 * i) { const a = G.X(20 * i), b1 = G.X(Math.min(20 * i + 8, s)); if (b1 - a > 3) kutucuk(ctx, a, 290, b1 - a, 24, TC.ivme, 0.6); } m(ctx, 1, "kombi çalışıyor", 66, 332, TC.ivme, "left", 16); } satir(ctx, e, f === "serit" ? [["Isınınca iki metal", 0, 0], ["farklı uzar; şerit", 0, 0], ["bükülür.", TC.konum, 0], ["Devre açılır,", TC.konum, 4], ["ısıtıcı kapanır.", TC.konum, 4], ["Soğuyunca düzelir.", 0, 6]] : [["19 °C'ye inince kombi", TC.ivme, 0], ["açılır, 21 °C'de", TC.ivme, 0], ["kapanır.", TC.ivme, 0], ["Sıcaklık iki sınır", 0, 5], ["arasında gidip gelir.", 0, 5]], 366, 115);
}
