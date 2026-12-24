// `homeWiring` (10. sınıf Dirençlerin Bağlanması: lambalardan biri bozulunca seri ve paralel devre; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "seri", duration: 7 }, { name: "paralel", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const boz = e(0.35, 0.45) > 0.5, L = ["K", "L", "M"];
  if (f === "seri") { const X0 = 60, X1 = 530, Y0 = 130, Y1 = 260, x = [175, 295, 415]; hat(ctx, [X0, Y0], [X0, Y1], [[65, 7]]); pil(ctx, X0, 195, { dik: true }); hat(ctx, [X0, Y0], [X1, Y0], x.map((a) => [a - X0, 15])); hat(ctx, [X1, Y0], [X1, Y1]); hat(ctx, [X0, Y1], [X1, Y1]); x.forEach((a, i) => { lamba(ctx, a, Y0, boz ? 0 : 0.55, { ad: L[i], adYer: [0, -38] }); }); if (boz) { kalem(ctx, [[280, 115], [310, 145]], TC.kuvvet, 5); kalem(ctx, [[280, 145], [310, 115]], TC.kuvvet, 5); } else yukler(ctx, cevre(X0, Y0, X1, Y1), -0.9 * p, 22); yazi(ctx, "Seri", 295, 48, { hiza: "center", ag: 700, boyut: 22 }); m(ctx, e(0.45, 0.6), "L bozuldu: devre açıldı, hepsi söndü", 295, 314, TC.kuvvet, "center"); m(ctx, e(0.62, 0.78), "Eski tip süs ışıkları gibi", 295, 346, TC.cizgi, "center"); return; }
  const X0 = 60, Y0 = 90, Y1 = 280, x = [200, 340, 480]; hat(ctx, [X0, Y0], [X0, Y1], [[95, 7]]); pil(ctx, X0, 185, { dik: true }); hat(ctx, [X0, Y0], [480, Y0]); hat(ctx, [X0, Y1], [480, Y1]); x.forEach((a, i) => { hat(ctx, [a, Y0], [a, Y1], [[95, 15]]); const s = boz && i === 1; if (!s) yukler(ctx, cevre(X0, Y0, a, Y1), -(1.2 - 0.3 * i) * p, 10 + 3 * i); lamba(ctx, a, 185, s ? 0 : 1, { ad: L[i], adYer: [-34, 0] }); if (s) { kalem(ctx, [[a - 15, 170], [a + 15, 200]], TC.kuvvet, 5); kalem(ctx, [[a - 15, 200], [a + 15, 170]], TC.kuvvet, 5); } }); yazi(ctx, "Paralel", 295, 48, { hiza: "center", ag: 700, boyut: 22 }); m(ctx, e(0.45, 0.6), "L bozuldu: K ve M yanmayı sürdürüyor", 295, 326, TC.konum, "center"); m(ctx, e(0.62, 0.78), "Evdeki prizler de böyle: hepsine 220 V ulaşır", 295, 356, TC.cizgi, "center");
}
