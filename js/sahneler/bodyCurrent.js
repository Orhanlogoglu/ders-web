// `bodyCurrent` (10. sınıf Elektrik Akımının Tehlikeleri: vücuttan geçen akım; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "kuru", duration: 7 }, { name: "islak", duration: 7 }, { name: "etki", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "etki") {
    // logaritmik akım cetveli: 1 mA … 1000 mA
    const X = (i) => 50 + 160 * Math.log10(i), L = [[1, 6, TC.konum, "karıncalanma"], [6, 30, TC.ivme, "kas kasılması:", "teli bırakamaz"], [50, 150, TC.kuvvet, "solunum durabilir,", "ölüm olabilir"]]; m(ctx, 1, "Vücuttan geçen akım (mA)", 292, 52, DR.akim, "center", 20);
    L.forEach(([a, c, r, t1, t2], i) => { const k = e(0.08 + 0.16 * i, 0.2 + 0.16 * i), x = (X(a) + X(c)) / 2; saydam(ctx, k, () => kutucuk(ctx, X(a), 150, X(c) - X(a), 40, r, 0.45, 2)); m(ctx, k, t1, i === 0 ? 50 : x, i === 1 ? 82 : i ? 116 : 134, r, i === 0 ? "left" : "center", 17); if (t2) m(ctx, k, t2, x, i === 1 ? 102 : 137, r, "center", 17); });
    ok(ctx, 40, 190, 548, 190, TC.cizgi, 2.4); for (const v of [1, 6, 30, 50, 150, 1000]) { kalem(ctx, [[X(v), 184], [X(v), 198]], TC.cizgi, 2); yazi(ctx, `${v}`, X(v) + (v === 30 ? -7 : v === 50 ? 7 : 0), 214, { hiza: "center", renk: TC.soluk, ag: 700, boyut: 16 }); }
    for (const [v, t, r, k] of [[2.2, "kuru el: 2,2 mA", DR.elektron, e(0.56, 0.68)], [220, "ıslak el: 220 mA", TC.kuvvet, e(0.7, 0.82)]]) { saydam(ctx, k, () => ok(ctx, X(v), 268, X(v), 224, r, 4)); m(ctx, k, t, X(v), 288, r, "center"); }
    m(ctx, e(0.86, 0.96), "Süre uzadıkça tehlike büyür; değerler kişiye göre değişir.", 292, 346, TC.cizgi, "center", 17); return; }
  const I = f === "islak", R = I ? "1000 Ω" : "100 000 Ω"; toprak(ctx, 40, 330, 320); insan(ctx, 210, 318, { s: 2.6, el: [112, 206], renk: I ? DR.elektron : TC.cizgi }); hat(ctx, [70, 80], [70, 206]); hat(ctx, [70, 206], [112, 206]); yildirim(ctx, 70, 62, 1.1, DR.volt); yazi(ctx, "220 V", 92, 74, { renk: DR.volt, ag: 700 });
  if (I) for (let i = 0; i < 6; i++) { const t = (1.5 * p + i / 6) % 1; disk(ctx, 118 + 13 * i, 212 - 5 * i + 34 * t, 3.4, alfaRenk(DR.elektron, 1 - t)); }
  yukler(ctx, [[70, 90], [70, 206], [112, 206], [162, 205], [210, 198], [210, 256], [228, 288], [243, 318]], (I ? 3 : 0.35) * p, I ? 26 : 5, TC.ivme, I ? 4.6 : 3.4);
  satir(ctx, e, I ? [["Islak ya da terli deri", DR.elektron, 0], [`*R* ≈ ${R}`, DR.direnc, 1], ["100 kat küçük!", DR.direnc, 1], ["*I* = 220 / 1000", DR.akim, 3], ["= 0,22 A = 220 mA", DR.akim, 3], ["Ölümcül olabilir!", TC.kuvvet, 5]] : [["Kuru deri", 0, 0], [`*R* ≈ ${R}`, DR.direnc, 1], ["*I* = *V* / *R*", DR.akim, 2], ["220 / 100 000", DR.akim, 3], ["= 2,2 mA", DR.akim, 3], ["Karıncalanma.", TC.konum, 5]]);
}
