// `gapDiffraction` (10. sınıf Su Dalgalarında Yansıma ve Kırılma: dar aralıktan geçen dalga; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle, cepheYansi, cepheKir } from "./_dalga.js";
export const fazlar = [{ name: "genis", duration: 8 }, { name: "dar", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dar", a = D ? 13 : 62, X = 170, Y = 195, L = 26, t = 4 * p; kutucuk(ctx, 24, 56, 330, 280, TC.hiz, 0.1); kalem(ctx, [[X, 58], [X, Y - a]], TC.cizgi, 7); kalem(ctx, [[X, Y + a], [X, 334]], TC.cizgi, 7); for (let i = 0; i < 6; i++) { const x = 28 + ((L * i + L * t) % 156); if (x < 164) kalem(ctx, [[x, 64], [x, 328]], TC.cizgi, 2.8); } for (let i = 0; i < 7; i++) { const r = 4 + ((L * i + L * t) % 182); if (D) { const N = Array.from({ length: 25 }, (_, j) => { const u = -Math.PI / 2 + j * Math.PI / 24; return [X + r * Math.cos(u), Y + r * Math.sin(u)]; }).filter(([, y]) => y > 60 && y < 332); if (N.length > 2) kalem(ctx, N, alfaRenk(TC.konum, 1 - r / 260), 2.8); } else { kalem(ctx, [[X + r, Y - a], [X + r, Y + a]], TC.konum, 2.8); for (const s of [-1, 1]) kalem(ctx, Array.from({ length: 9 }, (_, j) => { const u = j * 0.09; return [X + r * Math.cos(u), Y + s * (a + r * Math.sin(u))]; }), alfaRenk(TC.konum, 0.5), 2.2); } } satir(ctx, e, D ? [["Aralık dalga boyu", 0, 0], ["kadar darsa dalga", 0, 0], ["her yöne bükülür:", TC.konum, 2.5], ["ayrılma (kırınım).", TC.konum, 2.5], ["Kapı aralığından sesi", TC.hiz, 5], ["bu yüzden duyarız.", TC.hiz, 5]] : [["Aralık dalga boyundan", 0, 0], ["çok genişse dalga", 0, 0], ["neredeyse düz geçer.", TC.konum, 2.5], ["Yalnız kenarlarda", 0, 5], ["biraz bükülür.", 0, 5]]);
}
