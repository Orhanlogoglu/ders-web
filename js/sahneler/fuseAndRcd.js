// `fuseAndRcd` (10. sınıf Elektrik Akımının Tehlikeleri: sigorta ve kaçak akım rölesi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "normal", duration: 6 }, { name: "kacak", duration: 8 }, { name: "kisa", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kacak", Kd = f === "kisa", d = K ? e(0.12, 0.24) : Kd ? e(0.12, 0.2) : 0, at = (K && p > 0.5) || (Kd && p > 0.34), X = [[40, 96, "16 A", "sigorta", Kd], [110, 104, "30 mA", "röle", K]];
  hat(ctx, [16, 130], [290, 130]); hat(ctx, [16, 250], [290, 250]); yazi(ctx, "faz", 20, 108, { ag: 700, boyut: 16, renk: DR.volt }); yazi(ctx, "nötr", 20, 272, { ag: 700, boyut: 16, renk: DR.elektron });
  X.forEach(([x, y, a, t, s]) => { const c = at && s ? TC.kuvvet : TC.konum, y1 = t === "röle" ? 276 : 164; kutucuk(ctx, x + 14, y, 52, y1 - y, TC.alt, 1, 0); kutucuk(ctx, x + 14, y, 52, y1 - y, c, 0.2); yazi(ctx, t, x + 40, y - 34, { hiza: "center", ag: 700, boyut: 16, renk: c }); yazi(ctx, a, x + 40, y - 14, { hiza: "center", ag: 700, boyut: 16, renk: c }); for (const q of t === "röle" ? [130, 250] : [130]) { disk(ctx, x + 22, q, 4, c); disk(ctx, x + 58, q, 4, c); kalem(ctx, [[x + 22, q], [x + 58, at && s ? q - 20 : q]], c, 3.4); } });
  hat(ctx, [290, 130], [290, 250], [[60, 26]]); direnc(ctx, 290, 190, { dik: true }); yazi(ctx, "cihaz", 268, 190, { hiza: "right", ag: 700, boyut: 16, renk: DR.direnc });
  if (Kd && d > 0) { saydam(ctx, d, () => kalem(ctx, [[206, 130], [206, 250]], TC.kuvvet, 5)); }
  if (K && d > 0) saydam(ctx, d, () => { toprak(ctx, 292, 356, 346); insan(ctx, 330, 344, { s: 1.35, yon: -1, el: [292, 232], renk: TC.kuvvet }); });
  if (!at) { if (Kd && d > 0.5) yukler(ctx, [[16, 130], [206, 130], [206, 250], [16, 250]], 6 * p, 30, TC.ivme, 4.4); else yukler(ctx, [[16, 130], [290, 130], [290, 250], [16, 250]], 1.2 * p, 17, TC.ivme); if (K && d > 0.5) yukler(ctx, [[290, 232], [328, 282], [330, 312], [340, 344]], 1.6 * p, 5, TC.kuvvet, 3.6); }
  m(ctx, 1, at ? "giden 0" : Kd && d > 0.5 ? "çok büyük!" : "giden 5 A", 226, 110, DR.akim, "center", 16); if (!Kd) m(ctx, 1, at ? "dönen 0" : K && d > 0.5 ? "dönen 4,95 A" : "dönen 5 A", 230, 272, DR.akim, "center", 16);
  satir(ctx, e, f === "normal" ? [["Giden akım =", 0, 0], ["dönen akım: 5 A", DR.akim, 0], ["Fark 0: röle kapalı.", TC.konum, 2], ["5 A < 16 A:", 0, 3], ["sigorta kapalı.", TC.konum, 3]] : K ? [["Akımın bir kısmı", TC.kuvvet, 1], ["insandan toprağa:", TC.kuvvet, 1], ["5 − 4,95 = 0,05 A", DR.akim, 2], ["50 mA > 30 mA:", DR.akim, 2], ["röle hemen keser.", TC.konum, 3], ["Sigorta sezmez:", 0, 5], ["5 A < 16 A", 0, 5]] : [["Faz ile nötr birleşti:", TC.kuvvet, 1], ["kısa devre, akım", TC.kuvvet, 1], ["çok büyür.", TC.kuvvet, 1], ["Sigorta hemen keser.", TC.konum, 2], ["Giden = dönen:", 0, 4], ["röle bunu sezmez.", 0, 4]], 368);
}
