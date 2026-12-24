// `refractionLaw` (11. sınıf Optik; web'e özel, 2026-12-24): kırılma, dalga cepheleriyle nedeni, Snell yasası (cam n = 1,5).
import { TC, saydam, evre, kalem, ok, disk, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, normal, nokta, aciYay, DER } from "./_optik.js";
import { kir, ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "havasu", duration: 6 }, { name: "neden", duration: 7 }, { name: "suhava", duration: 6 }, { name: "dik", duration: 4 }, { name: "acilar", duration: 9 }];
const X = 168, Y = 185;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const cam = f === "acilar", n = cam ? 1.5 : 4 / 3, sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 345, y, { renk, ag: 700 })); ortamAlani(ctx, 14, Y, 312, 160); yuzey(ctx, 14, 326, Y); etik(ctx, "hava", 46, 60, { renk: TC.soluk }); etik(ctx, cam ? "cam" : "su", 42, 325, { renk: TC.hiz });
  if (f === "neden") {
    const i = 53 * DER, r = kir(53, 1, n) * DER, d1 = [Math.sin(i), Math.cos(i)], d2 = [Math.sin(r), Math.cos(r)], P = (s, L) => { const hx = X + s / Math.cos(i), o = s * Math.tan(i), k = L < o ? L - o : (L - o) / n, d = L < o ? d1 : d2; return [hx + k * d[0], Y + k * d[1]]; };
    for (const s of [-34, 34]) kalem(ctx, [P(s, -150), P(s, s * Math.tan(i)), P(s, 195)], alfaRenk(TC.konum, 0.8), 1.8); const kay = 26 * ((p * 9) % 1); for (let L = -150 + kay; L < 195; L += 26) kalem(ctx, Array.from({ length: 15 }, (_, k) => P(-34 + 68 * k / 14, L)), TC.cizgi, 2);
    sag(1, "Dalga cepheleri", 90); sag(e(0.15, 0.3), "Suda ışık yavaşlar,", 140, TC.hiz); sag(e(0.15, 0.3), "cepheler sıklaşır", 168, TC.hiz); sag(e(0.45, 0.6), "Önce giren uç önce", 218); sag(e(0.45, 0.6), "yavaşlar: demet döner", 246); return;
  }
  normal(ctx, X, Y, 90 * DER, 145, 130); const i = f === "havasu" ? 53 : f === "suhava" ? 37 : f === "dik" ? 0 : 5 + 75 * e(0.05, 0.8), ters = f === "suhava", r = ters ? kir(i, n, 1) : kir(i, 1, n), U = 140, sg = ters ? -1 : 1, G = nokta(X, Y, U, (ters ? -90 : 90) * DER + sg * i * DER), K = nokta(X, Y, U, (ters ? 90 : -90) * DER + sg * r * DER), g = cam ? 1 : e(0, 0.5);
  isin(ctx, [G, [X, Y], K], g); if (i > 8) saydam(ctx, cam ? 1 : e(0.45, 0.6), () => { const a = ters ? -90 : 90; aciYay(ctx, X, Y, 48, a * DER, (a + sg * i) * DER, TC.konum); etik(ctx, cam ? "*i*" : `${i}°`, ...nokta(X, Y, 78, (a + sg * i * 0.55) * DER), { renk: TC.konum }); aciYay(ctx, X, Y, 48, -a * DER, (-a + sg * r) * DER, TC.ivme); etik(ctx, cam ? "*r*" : `${Math.round(r)}°`, ...nokta(X, Y, 78, (-a + sg * r * 0.55) * DER), { renk: TC.ivme }); });
  if (f === "havasu") { sag(1, "Havadan suya", 90); sag(e(0.5, 0.65), "Gelme açısı 53°", 140, TC.konum); sag(e(0.5, 0.65), "Kırılma açısı 37°", 170, TC.ivme); sag(e(0.7, 0.85), "Normale yaklaştı", 220); }
  if (f === "suhava") { sag(1, "Sudan havaya", 90); sag(e(0.5, 0.65), "Aynı yol, ters yön", 140); sag(e(0.7, 0.85), "Normalden uzaklaştı", 190); }
  if (f === "dik") { sag(1, "Dik geliş", 90); sag(e(0.5, 0.7), "Yavaşlar ama", 140); sag(e(0.5, 0.7), "doğrultusu değişmez", 168); }
  if (cam) {
    const x0 = 372, y0 = 330, s = 2.05; ok(ctx, x0, y0, x0 + 192, y0, TC.cizgi, 2); ok(ctx, x0, y0, x0, y0 - 130, TC.cizgi, 2); yazi(ctx, "*r*", x0 - 18, y0 - 116, { renk: TC.ivme }); yazi(ctx, "*i*", x0 + 180, y0 + 22, { renk: TC.konum });
    kalem(ctx, Array.from({ length: 41 }, (_, k) => { const q = i * k / 40; return [x0 + s * q, y0 - s * kir(q, 1, n)]; }), TC.konum, 3); disk(ctx, x0 + s * i, y0 - s * r, 6, TC.konum);
    yazi(ctx, `*i* = ${Math.round(i)}°`, 345, 60, { renk: TC.konum, ag: 700 }); yazi(ctx, `*r* = ${Math.round(r)}°`, 455, 60, { renk: TC.ivme, ag: 700 }); yazi(ctx, "sin *i* / sin *r* = 1,50", 345, 96, { ag: 700 }); saydam(ctx, e(0.8, 0.92), () => yazi(ctx, "Oran hep aynı kalır", 345, 130, { ag: 700, renk: TC.hiz }));
  }
}
