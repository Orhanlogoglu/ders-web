// `snowWalk` (9. sınıf Basınç: karda yürüyüş; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "bot", duration: 7 }, { name: "raket", duration: 7 }, { name: "bicak", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "bicak") { [[100, 14, "kör"], [260, 2, "bilenmiş"]].forEach(([x, u, t], i) => { const y = 214 + (i ? 60 : 12) * e(0.25, 0.7); dolu(ctx, [[x - 60, 238], [x + 60, 238], [x + 60, 300], [x - 60, 300]], TC.ivme, 0.35); kalem(ctx, [[x - 60, 238], [x + 60, 238], [x + 60, 300], [x - 60, 300], [x - 60, 238]], TC.ivme, 2.6); const P = [[x - 16, y - 90], [x + 16, y - 90], [x + u, y], [x - u, y]]; dolu(ctx, P, TC.cizgi, 0.5); kalem(ctx, [...P, P[0]], TC.cizgi, 2.6); ok(ctx, x, y - 150, x, y - 96, TC.kuvvet, 5); m(ctx, 1, t, x, 326, TC.soluk, "center", 16); }); } else { const R = f === "raket", d = (R ? 6 : 46) * e(0.1, 0.5); dolu(ctx, [[24, 240], [350, 240], [350, 320], [24, 320]], TC.cizgi, 0.22); kalem(ctx, R ? [[24, 240], [128, 240], [134, 240 + d], [236, 240 + d], [242, 240], [350, 240]] : [[24, 240], [158, 240], [164, 240 + d], [206, 240 + d], [212, 240], [350, 240]], TC.cizgi, 3); insan(ctx, 185, 240 + d - (R ? 6 : 0), { renk: TC.konum, s: 2.2 }); if (R) for (const x of [160, 210]) kutucuk(ctx, x - 24, 234 + d, 48, 7, TC.ivme, 0.8); ok(ctx, 262, 130, 262, 200, TC.kuvvet, 6); m(ctx, 1, "600 N", 274, 164, TC.kuvvet); } satir(ctx, e, { bot: [["Botla yürüyen kişi", 0, 0], ["kara gömülür.", 0, 0], ["Ağırlık küçük bir", TC.ivme, 3], ["alana biniyor.", TC.ivme, 3]], raket: [["Aynı kişi, aynı", 0, 0], ["ağırlık.", 0, 0], ["Kar raketi alanı", TC.ivme, 3], ["büyütür: batmaz.", TC.ivme, 3]], bicak: [["Kör bıçak ezer,", 0, 0], ["bilenmiş bıçak keser.", 0, 0], ["Kuvvet aynı,", TC.kuvvet, 3], ["temas alanı farklı.", TC.ivme, 3]] }[f], 366, 120);
}
