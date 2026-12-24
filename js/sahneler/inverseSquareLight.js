// `inverseSquareLight` (11. sınıf Optik; web'e özel, 2026-12-24): E = I/d². I = 100 cd; 1, 2, 3 m'de 100, 25, 11,1 lx. Aynı 36 ışın 1, 4, 9 kareye yayılır.
import { TC, saydam, evre, alfaRenk, karistir, kalem, disk, ok, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cokgen } from "./_manyetikKuvvet.js";
import { lamba } from "./_optik.js";
export const fazlar = [{ name: "bir", duration: 5 }, { name: "iki", duration: 6 }, { name: "uc", duration: 6 }, { name: "grafik", duration: 9 }];
export const aydinlanma = (I, d) => I / (d * d);
const LX = 34, LY = 185, yer = (i, u, v) => [LX + 88 * i + 11 * i * u, LY + 25 * i * v - 6 * i * u];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f !== "grafik") {
    const N = { bir: 1, iki: 2, uc: 3 }[f], g = e(0.05, 0.5), D = karistir(N - 1, N, g);
    for (let i = 0; i < 36; i++) { const u = (i % 6 - 2.5) / 3, v = (Math.floor(i / 6) - 2.5) / 3; kalem(ctx, [[LX, LY], yer(D, u, v)], alfaRenk(TC.konum, 0.34), 1); }
    for (let i = 1; i <= N; i++) saydam(ctx, i === N ? g : 0.45, () => {
      cokgen(ctx, [yer(i, -1, -1), yer(i, 1, -1), yer(i, 1, 1), yer(i, -1, 1)], { zeminli: false, dolgu: alfaRenk(TC.konum, 0.5 / (i * i)) });
      for (let k = 1; k < i; k++) { const t = -1 + 2 * k / i; kalem(ctx, [yer(i, t, -1), yer(i, t, 1)], TC.cizgi, 1.3); kalem(ctx, [yer(i, -1, t), yer(i, 1, t)], TC.cizgi, 1.3); }
      if (i === N) for (let k = 0; k < 36; k++) disk(ctx, ...yer(i, (k % 6 - 2.5) / 3, (Math.floor(k / 6) - 2.5) / 3), 2.4, TC.konum);
    });
    lamba(ctx, LX, LY, 11); olcuYatay(ctx, 315, LX, LX + 88 * D, TC.hiz); yazi(ctx, `*d* = ${N} m`, LX + 44 * N, 345, { hiza: "center", renk: TC.hiz, ag: 700 });
    const sag = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 372, y, { renk, ag: 700 }));
    sag(1, "*I* = 100 cd", 90); sag(e(0.45, 0.6), ["", "36 ışın, 1 kare", "36 ışın, 4 kare", "36 ışın, 9 kare"][N], 140); sag(e(0.55, 0.7), `Karede ${36 / (N * N)} ışın`, 172, TC.konum); sag(e(0.72, 0.85), `*E* = ${["", "100", "25", "11"][N]} lx`, 226, TC.konum); if (N > 1) sag(e(0.85, 0.95), `${N === 2 ? "4'te" : "9'da"} 1'ine indi`, 260);
  } else {
    const x0 = 70, y0 = 345, sx = 118, sy = 0.44, d = karistir(0.5, 2, e(0.05, 0.8)), E = aydinlanma(100, d), X = x0 + sx * d;
    lamba(ctx, x0, 74, 11); kalem(ctx, [[x0 + 12, 74], [X, 74]], alfaRenk(TC.konum, 0.6), 1.6); cokgen(ctx, [[X, 56], [X + 10, 56], [X + 10, 92], [X, 92]], { dolgu: alfaRenk(TC.konum, Math.min(0.1 + E / 450, 0.95)) }); kalem(ctx, [[X, 96], [X, y0]], alfaRenk(TC.cizgi, 0.4), 1.2, { kesik: [5, 5] });
    ok(ctx, x0, y0, x0 + 262, y0, TC.cizgi, 2); ok(ctx, x0, y0, x0, 122, TC.cizgi, 2); yazi(ctx, "*E* (lx)", x0 + 10, 126); yazi(ctx, "*d* (m)", x0 + 270, y0);
    for (const [q, m] of [[0.5, "0,5"], [1, "1"], [2, "2"]]) yazi(ctx, m, x0 + sx * q, y0 + 20, { hiza: "center", boyut: 18, renk: TC.soluk }); for (const q of [400, 100, 25]) if (q !== 25) yazi(ctx, String(q), x0 - 8, y0 - sy * q, { hiza: "right", boyut: 18, renk: TC.soluk });
    kalem(ctx, Array.from({ length: 61 }, (_, i) => { const q = 0.5 + (d - 0.5) * i / 60; return [x0 + sx * q, y0 - sy * aydinlanma(100, q)]; }), TC.konum, 3.2); disk(ctx, X, y0 - sy * E, 6, TC.konum);
    yazi(ctx, `*d* = ${d.toFixed(1).replace(".", ",")} m`, 372, 110, { renk: TC.hiz, ag: 700 }); yazi(ctx, `*E* = ${Math.round(E)} lx`, 372, 144, { renk: TC.konum, ag: 700 }); saydam(ctx, e(0.8, 0.95), () => { yazi(ctx, "Uzaklık 2 kat:", 372, 204, { ag: 700 }); yazi(ctx, "aydınlanma 4'te 1", 372, 234, { ag: 700, renk: TC.konum }); });
  }
}
export const model = { aydinlanma };
