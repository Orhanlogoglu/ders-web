// `bridgeBalance` (10. sınıf Dirençlerin Bağlanması: Wheatstone köprüsü (zenginleştirme); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "dengesiz", duration: 7 }, { name: "denge", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [50, 180], B = [185, 70], C = [320, 180], K = [185, 290], R4 = f === "denge" ? 6 + 6 * e(0.1, 0.5) : 6, d = 8 / (8 + R4) - 0.4;
  const kol = (a, c, t, yer, renk = DR.direnc) => { const x = (a[0] + c[0]) / 2, y = (a[1] + c[1]) / 2, u = [(c[0] - a[0]), (c[1] - a[1])], n = Math.hypot(...u); hat(ctx, a, c, [[n / 2, 26]]); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(u[1], u[0])); direnc(ctx, 0, 0, { renk }); ctx.restore(); yazi(ctx, t, x + yer[0], y + yer[1], { hiza: "center", renk, ag: 700 }); };
  kol(A, B, "4 Ω", [-32, -22]); kol(B, C, "6 Ω", [32, -22]); kol(A, K, "8 Ω", [-32, 24]); kol(K, C, `${ond(R4)} Ω`, [38, 24], TC.konum); hat(ctx, B, K, [[110, 22]]); cember(ctx, 185, 180, 22, DR.akim, 2.6); const a = -Math.PI / 2 + d * 5; ok(ctx, 185, 194, 185 + 26 * Math.cos(a), 194 + 26 * Math.sin(a), DR.akim, 2.4); yazi(ctx, "G", 222, 180, { hiza: "center", renk: DR.akim, ag: 700 });
  hat(ctx, A, [50, 350]); hat(ctx, C, [320, 350]); hat(ctx, [50, 350], [320, 350], [[135, 7]]); pil(ctx, 185, 350); [[A, "A"], [B, "B"], [C, "C"], [K, "D"]].forEach(([q, t], i) => { disk(ctx, ...q, 5, TC.cizgi); yazi(ctx, t, q[0] + [-18, 0, 18, 0][i], q[1] + [0, -20, 0, 20][i], { hiza: "center", ag: 700 }); });
  satir(ctx, e, f === "dengesiz" ? [["G: galvanometre, çok", DR.akim, 0], ["küçük akımı gösterir.", DR.akim, 0], ["B ile D arasında", 0, 2], ["gerilim var:", 0, 2], ["ibre sapar.", 0, 2]] : [["*R*₄ artarken ibre", 0, 0], ["ortaya döner.", 0, 0], ["12 Ω'da akım yok:", TC.konum, 4], ["köprü dengede.", TC.konum, 4], ["4 · 12 = 6 · 8", DR.direnc, 5], ["Karşılıklı çarpımlar", 0, 5], ["eşittir.", 0, 5]], 366);
}
