// `lightningRod` (10. sınıf Topraklamanın Önemi: paratoner; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "bulut", duration: 7 }, { name: "yok", duration: 7 }, { name: "var", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const B0 = f === "bulut", V = f === "var", s = B0 ? 0 : p > 0.2 && p < 0.92 ? 0.75 + 0.25 * Math.sin(60 * p) : 0.12, D = Array.from({ length: 40 }, (_, i) => { const a = i * Math.PI / 20, r = 1 + 0.09 * Math.sin(7 * a); return [190 + 120 * r * Math.cos(a), 74 + 30 * r * Math.sin(a)]; }); dolu(ctx, D, TC.soluk, 0.25); kalem(ctx, [...D, D[0]], TC.soluk, 2.6); for (let i = 0; i < 6; i++) { yazi(ctx, "+", 115 + 30 * i, 60, { hiza: "center", renk: TC.kuvvet, ag: 700 }); yazi(ctx, "−", 115 + 30 * i, 88, { hiza: "center", renk: DR.elektron, ag: 700 }); }
  toprak(ctx, 20, 350, 316); kutucuk(ctx, 140, 206, 100, 110, TC.cizgi, 0.12, 3); for (const x of [156, 204]) for (const y of [222, 266]) kutucuk(ctx, x, y, 20, 24, TC.cizgi, 0.1, 1.8);
  if (V) { kalem(ctx, [[190, 206], [190, 168]], TC.konum, 4); kalem(ctx, [[190, 200], [258, 200], [258, 352]], TC.konum, 4.4); kalem(ctx, [[238, 352], [280, 352]], TC.konum, 6); }
  if (B0) saydam(ctx, e(0.3, 0.5), () => { for (let i = 0; i < 8; i++) yazi(ctx, "+", 50 + 40 * i, i > 1 && i < 5 ? 194 : 302, { hiza: "center", renk: TC.kuvvet, ag: 700 }); });
  else { const uc = V ? 168 : 206, Z = [[190, 104], [178, 124], [198, 134], [183, 152], [190, uc]]; saydam(ctx, s, () => { kalem(ctx, Z, TC.konum, 10); kalem(ctx, Z, TC.cizgi, 4); }); if (s > 0.2) V ? yukler(ctx, [[190, 200], [258, 200], [258, 350]], 5 * p, 18, TC.ivme, 4.6) : yukler(ctx, [[190, 206], [190, 260], [168, 280], [168, 316]], 5 * p, 14, TC.kuvvet, 4.6); if (!V) { saydam(ctx, e(0.3, 0.45), () => kutucuk(ctx, 140, 206, 100, 110, TC.kuvvet, 0.35, 4)); } }
  satir(ctx, e, B0 ? [["Bulutun altı genelde", DR.elektron, 0], ["eksi yüklüdür.", DR.elektron, 0], ["Yerde ve binanın", TC.kuvvet, 2], ["tepesinde artı yükler", TC.kuvvet, 2], ["birikir.", TC.kuvvet, 2], ["Hava dayanamayınca", 0, 4], ["yıldırım düşer.", 0, 4]] : V ? [["Sivri metal çubuk,", TC.konum, 0], ["kalın iletken, gömülü", TC.konum, 0], ["levha.", TC.konum, 0], ["Akım binanın dışından", DR.akim, 2], ["toprağa geçer.", DR.akim, 2], ["Yıldırımı engellemez,", 0, 4], ["yolunu değiştirir.", 0, 4]] : [["Paratoner yok:", 0, 0], ["binlerce amperlik", TC.kuvvet, 1], ["akım binadan geçer.", TC.kuvvet, 1], ["Yangın, yıkım ve", TC.kuvvet, 3], ["cihaz arızası.", TC.kuvvet, 3]]);
}
