// `obliqueLight` (11. sınıf Optik; web'e özel, 2026-12-24): eğik gelen ışık geniş alana yayılır. 60° eğilince alan 2 kat, aydınlanma yarı (600 → 300 lx).
import { TC, saydam, evre, kalem, yerCizgisi, olcuYatay, karistir } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, lamba, DER, aciYay } from "./_optik.js";
export const fazlar = [{ name: "dik", duration: 5 }, { name: "egik", duration: 7 }, { name: "mevsim", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f !== "mevsim") {
    const X = 165, Y = 250, a = f === "egik" ? 60 * DER * e(0.08, 0.6) : 0, L = 128, y = (dx) => Y - dx * Math.tan(a), k = 55 / Math.cos(a);
    for (let i = -2; i <= 2; i++) isin(ctx, [[X + i * 27, 60], [X + i * 27, y(i * 27) - 3]], f === "dik" ? e(0, 0.4) : 1);
    kalem(ctx, [[X - L * Math.cos(a), Y + L * Math.sin(a)], [X + L * Math.cos(a), Y - L * Math.sin(a)]], TC.cizgi, 3); kalem(ctx, [[X - k * Math.cos(a), Y + k * Math.sin(a)], [X + k * Math.cos(a), Y - k * Math.sin(a)]], TC.konum, 8);
    if (a > 0.1) { kalem(ctx, [[X, Y], [X + 100, Y]], TC.soluk, 1.4, { kesik: [6, 5] }); aciYay(ctx, X, Y, 74, 0, a, TC.hiz); etik(ctx, `${Math.round(a / DER)}°`, X + 104, Y - 34, { renk: TC.hiz }); }
    const sag = (g, m, yy, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 345, yy, { renk, ag: 700 }));
    sag(1, f === "dik" ? "Işık dik geliyor" : "Yüzey eğiliyor", 90); sag(1, "Akı aynı: 5 ışın", 140); sag(1, `Alan: ${(1 / Math.cos(a)).toFixed(1).replace(".", ",")} m²`, 180, TC.hiz); sag(1, `*E* = ${Math.round(600 * Math.cos(a))} lx`, 220, TC.konum); if (f === "egik") sag(e(0.65, 0.8), "Alan 2 kat, *E* yarı", 270);
  } else {
    yerCizgisi(ctx, 20, 565, 300);
    [["Yaz: dike yakın", 130, 75, 0], ["Kış: eğik", 345, 30, 0.35]].forEach(([ad, X, d, t]) => {
      const g = e(t, t + 0.3), a = d * DER, B = 25, u = B / Math.sin(a), L = d > 50 ? 170 : 200; if (g < 0.02) return;
      for (const i of [-1, -0.5, 0, 0.5, 1]) isin(ctx, [[X + i * u + L * Math.cos(a), 297 - L * Math.sin(a)], [X + i * u, 297]], g); kalem(ctx, [[X - u, 300], [X + u, 300]], TC.konum, 7); saydam(ctx, g, () => { olcuYatay(ctx, 326, X - u, X + u, TC.hiz); yazi(ctx, ad, X, 360, { hiza: "center", ag: 800 }); }); lamba(ctx, X + (L + 26) * Math.cos(a), 297 - (L + 26) * Math.sin(a), 15);
    });
    saydam(ctx, e(0.7, 0.85), () => yazi(ctx, "Aynı demet geniş alana yayılır: yer daha az ısınır", 292, 34, { hiza: "center", ag: 700, renk: TC.konum }));
  }
}
