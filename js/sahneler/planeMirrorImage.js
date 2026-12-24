// `planeMirrorImage` (11. sınıf Optik; web'e özel, 2026-12-24): düzlem aynada görüntünün yeri, boyu, türü, sağ-sol.
import { TC, saydam, evre, kalem, karistir, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, ayna, goz, cisimOku } from "./_optik.js";
export const fazlar = [{ name: "isinlar", duration: 6 }, { name: "uzanti", duration: 6 }, { name: "uzaklik", duration: 5 }, { name: "yaklas", duration: 7 }, { name: "sagsol", duration: 5 }];
const M = 285, YB = 290, B = 85, G = [70, 80];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const d = f === "yaklas" ? 150 - 90 * Math.sin(Math.PI * e(0.05, 0.95)) : 150, X = M - d, Xg = M + d, alt = (g, m, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 292, 370, { hiza: "center", ag: 700, renk }));
  ayna(ctx, M, 50, M, 315, -1); kalem(ctx, [[30, YB], [555, YB]], TC.soluk, 1.3, { kesik: [6, 5] });
  if (f === "sagsol") {
    const F = (x, s, a) => saydam(ctx, a, () => { for (const L of [[[0, 0], [0, -110]], [[0, -110], [62 * s, -110]], [[0, -60], [44 * s, -60]]]) kalem(ctx, L.map(([u, v]) => [x + u, YB - 8 + v]), a < 1 ? TC.hiz : TC.cizgi, 7); });
    F(M - 150, 1, 1); F(M + 150, -1, 0.85 * e(0.15, 0.4)); etik(ctx, "cisim", M - 120, YB + 22); etik(ctx, "görüntü", M + 120, YB + 22, { renk: TC.hiz }); alt(e(0.5, 0.65), "Yakın taraf yakın kalır: harf ters yazılmış görünür.");
  } else {
    cisimOku(ctx, X, YB, YB - B, TC.cizgi); const kes = (y) => [M, y + (G[1] - y) * d / (Xg - G[0])], g = f === "isinlar" ? e(0.05, 0.6) : 1, u = f === "isinlar" ? 0 : f === "uzanti" ? e(0.05, 0.4) : 1;
    if (f !== "uzaklik") [[YB - B, TC.konum], [YB, TC.ivme]].forEach(([y, renk]) => { isin(ctx, [[X, y], kes(y), [G[0] + 18, G[1] + (y - G[1]) * 18 / (Xg - G[0])]], g, { renk }); if (u > 0) kalem(ctx, [kes(y), [Xg, y]], renk, 1.8, { oran: u, kesik: [7, 6] }); });
    goz(ctx, ...G); saydam(ctx, f === "isinlar" ? 0 : f === "uzanti" ? e(0.4, 0.55) : 1, () => { cisimOku(ctx, Xg, YB, YB - B, TC.hiz, true); etik(ctx, "görüntü", Xg + 46, YB - B - 20, { renk: TC.hiz }); }); etik(ctx, "cisim", X - 38, YB - 40);
    if (f === "uzaklik" || f === "yaklas") { olcuYatay(ctx, 326, X, M, TC.konum); olcuYatay(ctx, 326, M, Xg, TC.hiz); etik(ctx, f === "uzaklik" ? "*d*" : `${(d / 50).toFixed(1).replace(".", ",")} m`, (X + M) / 2, 326, { renk: TC.konum }); etik(ctx, f === "uzaklik" ? "*d*" : `${(d / 50).toFixed(1).replace(".", ",")} m`, (M + Xg) / 2, 326, { renk: TC.hiz }); }
    if (f === "isinlar") alt(e(0.6, 0.75), "Işınlar aynadan yansıyıp göze gelir."); if (f === "uzanti") alt(e(0.55, 0.7), "Uzantılar aynanın arkasında kesişir: görüntü sanaldır.", TC.hiz); if (f === "uzaklik") alt(e(0.2, 0.4), "Görüntü aynı boyda, düz ve aynaya eşit uzaklıkta."); if (f === "yaklas") alt(1, "Cisim yaklaşınca görüntü de yaklaşır, boyu değişmez.");
  }
}
