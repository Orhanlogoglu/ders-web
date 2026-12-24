// `rodEmfAngle` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): hareket eden telde emk: alan, tel ve hız arasındaki açı; B = 0,5 T, ℓ = 0,4 m, v = 5 m/s.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "dik", duration: 6 }, { name: "boyuna", duration: 6 }, { name: "egik", duration: 7 }, { name: "alana", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const al = f === "alana", V = f === "dik" || al ? [1, 0] : f === "boyuna" ? [0, -1] : [0.5, -0.866], d = 130 * e(0.05, 0.9), O = f === "boyuna" ? [180, 262] : f === "egik" ? [130, 252] : [90, 200], x = O[0] + V[0] * d, y = O[1] + V[1] * d; if (al) { for (let i = 0; i < 6; i++) ok(ctx, 26, 82 + 48 * i, 336, 82 + 48 * i, alfaRenk(ALAN, 0.5), 2); yazi(ctx, "*B*", 344, 64, { renk: ALAN, ag: 700 }); } else bolge(ctx, 24, 60, 338, 344, -1);
  if (f === "dik" || f === "egik") { ctx.save(); ctx.fillStyle = alfaRenk(TC.konum, 0.16); ctx.beginPath(); ctx.moveTo(O[0], O[1] - 60); ctx.lineTo(x, y - 60); ctx.lineTo(x, y + 60); ctx.lineTo(O[0], O[1] + 60); ctx.fill(); ctx.restore(); }
  kalem(ctx, [[x, y - 60], [x, y + 60]], TC.cisim, 9); ok(ctx, x, y, x + V[0] * 62, y + V[1] * 62, TC.hiz, 4.4); yazi(ctx, "*v*", x + V[0] * 76 + (f === "boyuna" ? 16 : 0), y + V[1] * 70, { hiza: "center", renk: TC.hiz, ag: 700 }); const g = f === "dik" ? 1 : f === "egik" ? 0.8 : 0; if (g) { yukIsareti(ctx, x, y - 60, 1, 11, g * e(0.15, 0.3)); yukIsareti(ctx, x, y + 60, -1, 11, g * e(0.15, 0.3)); } if (f === "egik") saydam(ctx, e(0.3, 0.45), () => { ok(ctx, x, y, x + 31, y, TC.konum, 3.4); yazi(ctx, "30°", x - 24, y - 26, { hiza: "center", renk: TC.konum, ag: 700, boyut: 16 }); }); yazi(ctx, "K", x - 18, y - 62, { hiza: "right", ag: 800 }); yazi(ctx, "L", x - 18, y + 62, { hiza: "right", ag: 800 });
  satir(ctx, p, f === "dik" ? [["Tel, hız ve alan", 0, 0], ["birbirine dik:", 0, 0], ["*ε* = *B*·*v*·ℓ", AKIM, 2], ["0,5 · 5 · 0,4 = 1 V", AKIM, 3], ["K ucu +, L ucu −", TC.kuvvet, 4], ["Tel alanı süpürür.", TC.konum, 5]] : f === "boyuna" ? [["Hız tele paralel:", 0, 0], ["tel alan süpürmez,", TC.konum, 1], ["*ε* = 0", AKIM, 3]] : f === "egik" ? [["Hız telle 30° açılı:", 0, 0], ["yalnızca tele dik", TC.konum, 2], ["bileşen iş görür:", TC.konum, 2], ["*ε* = *B*·*v*·ℓ·sin 30°", AKIM, 4], ["= 0,5 V", AKIM, 4]] : [["Hız alana paralel:", 0, 0], ["tel alan çizgilerini", TC.konum, 1], ["kesmez,", TC.konum, 1], ["*ε* = 0", AKIM, 3]], 358);
}
