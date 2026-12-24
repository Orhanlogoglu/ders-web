// `reflectionLaw` (11. sınıf Optik; web'e özel, 2026-12-24): i = r, normal, dik geliş, dağınık yansıma.
import { TC, saydam, evre, kalem, karistir } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, ayna, normal, nokta, aciYay, yansit, DER } from "./_optik.js";
export const fazlar = [{ name: "gelen", duration: 5 }, { name: "yansiyan", duration: 5 }, { name: "acilar", duration: 8 }, { name: "dik", duration: 4 }, { name: "daginik", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 362, y, { renk, ag: 700 })), X = 175, Y = 300, U = 158;
  if (f !== "daginik") {
    const i = f === "acilar" ? karistir(40, 70, e(0, 0.3)) - 55 * e(0.4, 0.85) : f === "dik" ? karistir(15, 0, e(0, 0.35)) : 40, a = i * DER; ayna(ctx, 30, Y, 320, Y, 1);
    saydam(ctx, f === "gelen" ? e(0.45, 0.6) : 1, () => { normal(ctx, X, Y, 90 * DER, 0, 210); etik(ctx, "normal", X, 76, { renk: TC.soluk }); });
    const G = nokta(X, Y, U, 90 * DER + a), R = nokta(X, Y, U, 90 * DER - a); isin(ctx, [G, [X, Y]], f === "gelen" ? e(0, 0.4) : 1); if (f !== "gelen") isin(ctx, [[X, Y], R], f === "yansiyan" ? e(0, 0.4) : 1, { renk: TC.ivme });
    if (i > 8) { saydam(ctx, f === "gelen" ? e(0.65, 0.8) : 1, () => { aciYay(ctx, X, Y, 66, 90 * DER, 90 * DER + a, TC.konum); etik(ctx, "*i*", ...nokta(X, Y, 88, 90 * DER + a / 2), { renk: TC.konum }); }); if (f !== "gelen") saydam(ctx, f === "yansiyan" ? e(0.45, 0.6) : 1, () => { aciYay(ctx, X, Y, 56, 90 * DER, 90 * DER - a, TC.ivme); etik(ctx, "*r*", ...nokta(X, Y, 78, 90 * DER - a / 2), { renk: TC.ivme }); }); }
    if (f === "gelen") { sag(e(0.45, 0.6), "Normal: yüzeye", 130); sag(e(0.45, 0.6), "dik doğru", 158); sag(e(0.68, 0.82), "*i*: gelme açısı", 210, TC.konum); }
    if (f === "yansiyan") { sag(e(0.45, 0.6), "*r*: yansıma açısı", 130, TC.ivme); sag(e(0.62, 0.76), "*i* = *r*", 180); sag(e(0.8, 0.92), "Üç doğru aynı", 230); sag(e(0.8, 0.92), "düzlemdedir", 258); }
    if (f === "acilar") { sag(1, `*i* = ${Math.round(i)}°`, 140, TC.konum); sag(1, `*r* = ${Math.round(i)}°`, 176, TC.ivme); sag(e(0.85, 0.96), "Her açıda eşit", 230); }
    if (f === "dik") { sag(e(0.4, 0.55), "*i* = 0°,  *r* = 0°", 140); sag(e(0.6, 0.75), "Işın kendi üstüne", 190); sag(e(0.6, 0.75), "geri döner", 218); }
  } else {
    const yol = [[30, 296], [75, 288], [120, 302], [165, 290], [210, 304], [255, 288], [320, 298]]; kalem(ctx, yol, TC.cizgi, 3.4); kalem(ctx, yol.map(([x, y]) => [x, y + 9]), TC.soluk, 1.3);
    for (let k = 0; k < 6; k++) { const [x0, y0] = yol[k], [x1, y1] = yol[k + 1], P = [(x0 + x1) / 2, (y0 + y1) / 2 - 2], a = Math.atan2(y0 - y1, x1 - x0), d = [0.62, 0.785], R = yansit(d, a); isin(ctx, [[P[0] - 200 * d[0], P[1] - 200 * d[1]], P], e(0, 0.35)); normal(ctx, ...P, a + 90 * DER, 0, 42 * e(0.35, 0.45)); isin(ctx, [P, [P[0] + 84 * R[0], P[1] + 84 * R[1]]], e(0.4, 0.75), { renk: TC.ivme }); }
    sag(1, "Pürüzlü yüzey", 110); sag(e(0.35, 0.5), "Normaller farklı", 160, TC.soluk); sag(e(0.6, 0.75), "Her noktada *i* = *r*,", 210); sag(e(0.6, 0.75), "ama ışınlar dağılır", 238, TC.ivme);
  }
}
