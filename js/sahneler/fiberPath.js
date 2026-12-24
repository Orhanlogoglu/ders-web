// `fiberPath` (11. sınıf Optik; web'e özel, 2026-12-24): lifin katmanları, tam yansımayla ilerleme, koşul (1,50/1,44: c = 74°), bükülme.
import { TC, saydam, evre, kalem } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, normal, nokta, DER } from "./_optik.js";
import { ortamAlani, yuzey } from "./_kirilma.js";
import { zikzak } from "./_prizma.js";
import { altYazi } from "./_ozelIsinSahnesi.js";
export const fazlar = [{ name: "yapi", duration: 7 }, { name: "zikzak", duration: 7 }, { name: "kosul", duration: 7 }, { name: "bukulme", duration: 7 }];
const lif = (ctx, x0, x1, y, c, k) => { ortamAlani(ctx, x0, y - k, x1 - x0, 2 * k, TC.hiz, 0.12); ortamAlani(ctx, x0, y - c, x1 - x0, 2 * c, TC.hiz, 0.24); for (const s of [-1, 1]) { yuzey(ctx, x0, x1, y + s * c); kalem(ctx, [[x0, y + s * k], [x1, y + s * k]], TC.soluk, 1.6); } };
const yay = (X, Y, R, a, b) => Array.from({ length: 41 }, (_, i) => nokta(X, Y, R, (a + (b - a) * i / 40) * DER));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "yapi") {
    const K = [["çekirdek", 535, 26, TC.konum, 0.35], ["kılıf", 405, 52, TC.hiz, 0.3], ["kaplama", 280, 76, TC.ivme, 0.3], ["dış kılıf", 150, 102, TC.surtunme, 0.35]];
    K.forEach(([m, x, r, renk, a], i) => saydam(ctx, e(0.05 + 0.2 * i, 0.2 + 0.2 * i), () => { ctx.fillStyle = "#12407c"; ctx.fillRect(30, 195 - r, x - 30, 2 * r); ortamAlani(ctx, 30, 195 - r, x - 30, 2 * r, renk, a); kalem(ctx, [[30, 195 - r], [x, 195 - r], [x, 195 + r], [30, 195 + r]], renk, 2.2); etik(ctx, m, x - 58, 195, { renk }); }));
    altYazi(ctx, e(0.8, 0.95), "Çekirdeğin indisi kılıfınkinden biraz büyüktür.");
  }
  if (f === "zikzak") { lif(ctx, 90, 571, 190, 36, 66); etik(ctx, "çekirdek: *n*₁", 480, 190, { renk: TC.konum }); etik(ctx, "kılıf: *n*₂", 480, 137, { renk: TC.hiz }); const P = zikzak(90, 190, 16, 154, 226, 571); isin(ctx, [[24, 218], ...P], e(0, 0.7)); altYazi(ctx, e(0.6, 0.75), "Işık her sınırda tam yansır, çekirdekte kalır."); }
  if (f === "kosul") [[80, 115], [70, 265]].forEach(([i, y], k) => {
    const g = k ? e(0.45, 0.8) : e(0, 0.35), P = zikzak(30, y, 90 - i, y - 26, y + 26, 571); lif(ctx, 30, 571, y, 26, 52); if (!k) isin(ctx, P, g); else P.slice(0, -1).forEach((q, j) => { const son = P[j + 1], a = 0.55 ** j; saydam(ctx, a * evre(g, j / P.length, (j + 1) / P.length), () => isin(ctx, [q, son])); if (j) saydam(ctx, a * evre(g, (j + 0.3) / P.length, (j + 1) / P.length), () => isin(ctx, [q, [q[0] + 70, q[1] + (q[1] < y ? -1 : 1) * 14]], 1, { ince: true })); });
    normal(ctx, P[1][0], P[1][1], 90 * DER, 26, 30); etik(ctx, `${i}°`, P[1][0] - 26, y + 2, { renk: TC.konum }); yazi(ctx, k ? "*i* = 70° < 74°: ışık kılıfa kaçar" : "Sınır açısı 74°,  *i* = 80°: tam yansıma", 36, y - 72, { ag: 700, renk: k ? TC.ivme : TC.cizgi });
  });
  if (f === "kosul") altYazi(ctx, e(0.82, 0.95), "Işık ancak *i* > *c* ise çekirdekte kalır.");
  if (f === "bukulme") {
    for (const R of [260, 234]) kalem(ctx, yay(150, 345, R, 120, 48), TC.cizgi, 2.4); isin(ctx, [120, 96, 72, 48].map((a) => nokta(150, 345, 259, a * DER)), e(0, 0.4)); etik(ctx, "yumuşak kıvrım: ışık içeride", 160, 215);
    const X = 440, Y = 220; kalem(ctx, [[340, Y - 70], ...yay(X, Y, 70, 90, 0), [X + 70, 320]], TC.cizgi, 2.4); kalem(ctx, [[340, Y - 44], ...yay(X, Y, 44, 90, 0), [X + 44, 320]], TC.cizgi, 2.4); const H = [X + Math.sqrt(70 ** 2 - 57 ** 2), Y - 57]; isin(ctx, [[340, Y - 57], H], e(0.45, 0.65)); saydam(ctx, 0.9, () => isin(ctx, [H, [H[0] + 76, H[1] + 5]], e(0.65, 0.8))); saydam(ctx, 0.45, () => isin(ctx, [H, [X + 70, 248], [X + 52, 300]], e(0.65, 0.85))); etik(ctx, "keskin kıvrım:", 408, 260, { a: e(0.65, 0.8), renk: TC.ivme }); etik(ctx, "ışık kaçar", 408, 288, { a: e(0.65, 0.8), renk: TC.ivme });
    altYazi(ctx, e(0.8, 0.95), "Keskin kıvrımda *i*, sınır açısının altına düşer.");
  }
}
