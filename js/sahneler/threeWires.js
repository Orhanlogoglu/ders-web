// `threeWires` (10. sınıf Topraklamanın Önemi: faz, nötr ve toprak hatlarının görevleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "normal", duration: 8 }, { name: "kacak", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kacak", k = K ? e(0.12, 0.26) : 0, at = K && p > 0.62, L = [[110, DR.volt, "faz", "220 V"], [170, DR.elektron, "nötr", "0 V"], [290, TC.konum, "toprak", "0 V"]]; L.forEach(([y, r, t, v]) => { yazi(ctx, t, 24, y - 18, { renk: r, ag: 700 }); yazi(ctx, v, 104, y - 18, { renk: TC.soluk, ag: 700, boyut: 16 }); }); hat(ctx, [80, 110], [290, 110], [], DR.volt, 4); hat(ctx, [80, 170], [290, 170], [], DR.elektron, 4); hat(ctx, [80, 290], [270, 290], [], TC.konum, 4); hat(ctx, [270, 290], [270, 232], [], TC.konum, 4);
  kutucuk(ctx, 218, 76, 130, 156, K && !at ? TC.kuvvet : TC.cizgi, 0.1, 3); yazi(ctx, "metal gövde", 283, 212, { hiza: "center", ag: 700, boyut: 16 }); hat(ctx, [290, 110], [290, 170], [[30, 22]]); direnc(ctx, 290, 140, { dik: true, b: 22 }); if (!at) yukler(ctx, [[80, 110], [290, 110], [290, 170], [80, 170]], 1.4 * p, 16, TC.ivme, 4); if (k > 0) { saydam(ctx, k, () => { kalem(ctx, [[240, 110], [240, 78]], TC.kuvvet, 4); if (!at) yildirim(ctx, 240, 56, 0.9); }); if (k > 0.6 && !at) yukler(ctx, [[80, 110], [240, 110], [240, 78], [218, 78], [218, 232], [270, 232], [270, 290], [80, 290]], 2.2 * p, 22, TC.kuvvet, 4); } if (at) { kalem(ctx, [[104, 98], [124, 122]], TC.kuvvet, 4); kalem(ctx, [[104, 122], [124, 98]], TC.kuvvet, 4); }
  satir(ctx, e, K ? [["Faz gövdeye değdi:", TC.kuvvet, 0], ["akım toprak hattından", TC.konum, 1], ["akar.", TC.konum, 1], ["Dönen akım azalır:", 0, 3], ["röle devreyi keser.", TC.konum, 4], ["Nötr bu işi yapmaz!", 0, 5]] : [["Faz: akımı getirir.", DR.volt, 0], ["Nötr: akımın dönüş", DR.elektron, 1], ["yolu.", DR.elektron, 1], ["Toprak: gövdeye bağlı,", TC.konum, 3], ["normalde akım", TC.konum, 3], ["taşımaz.", TC.konum, 3], ["Sarı-yeşil kablo", TC.konum, 5]], 368);
}
