// `staticTruck` (10. sınıf Topraklamanın Önemi: akaryakıt tankerinin topraklanması; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "yuk", duration: 7 }, { name: "bagla", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "bagla", q = T ? 1 - e(0.15, 0.6) : e(0.05, 0.7), dx = T ? 0 : 4 * Math.sin(30 * p); toprak(ctx, 20, 356, 300); const P = Array.from({ length: 32 }, (_, i) => { const a = i * Math.PI / 16; return [150 + dx + 104 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.5, 200 + 46 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.5]; }); dolu(ctx, P, TC.cizgi, 0.14); kalem(ctx, [...P, P[0]], TC.cizgi, 3); kutucuk(ctx, 262 + dx, 184, 54, 82, TC.cizgi, 0.14, 3); kutucuk(ctx, 282 + dx, 194, 28, 28, DR.elektron, 0.3, 2); kalem(ctx, [[50 + dx, 264], [316 + dx, 264]], TC.cizgi, 5); for (const x of [90, 130, 286]) { disk(ctx, x + dx, 280, 18, TC.alt); cember(ctx, x + dx, 280, 18, TC.cizgi, 3); }
  yazi(ctx, "akaryakıt", 150 + dx, 204, { hiza: "center", ag: 700, renk: TC.konum }); for (let i = 0; i < 12; i++) if (i < 12 * q) yazi(ctx, "+", 62 + 16 * i + dx, i % 2 ? 142 : 136, { hiza: "center", renk: TC.kuvvet, ag: 700, boyut: 20 }); if (T) { kalem(ctx, [[206, 240], [214, 320], [206, 348]], TC.konum, 4); kalem(ctx, [[188, 348], [226, 348]], TC.konum, 6); if (q > 0.05) yukler(ctx, [[206, 346], [214, 320], [206, 240]], 2 * p, 6, DR.elektron, 4); } else m(ctx, e(0.7, 0.8), "bir kıvılcım yeter!", 160, 98, TC.kuvvet, "center");
  satir(ctx, e, T ? [["Boşaltmadan önce", TC.konum, 0], ["tanker toprağa", TC.konum, 0], ["bağlanır.", TC.konum, 0], ["Topraktan gelen", DR.elektron, 2], ["elektronlar yükü", DR.elektron, 2], ["nötrler.", DR.elektron, 2], ["Kıvılcım oluşmaz.", 0, 4]] : [["Yakıt çalkalanır,", 0, 0], ["sürtünür:", 0, 0], ["gövdede durgun yük", TC.kuvvet, 2], ["birikir.", TC.kuvvet, 2], ["Lastikler yalıtkandır,", 0, 3], ["yük toprağa akamaz.", 0, 3]], 368);
}
