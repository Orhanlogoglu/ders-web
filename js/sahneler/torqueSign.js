// `torqueSign` (12. sınıf Kuvvet ve Hareket, Maarif: torkun yönü; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "ters", duration: 8 }, { name: "saat", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const y = f === "ters" ? -1 : 1, a = y * 1.1 * e(0.1, 0.95) - (y > 0 ? 1.1 : 0) + 0.1, C = [176, 210], P = cubuk(ctx, ...C, 0, a, TC.cizgi, 7, 118), A = P(112), n = [-Math.sin(a) * y, Math.cos(a) * y]; ok(ctx, A[0], A[1], A[0] + 66 * n[0], A[1] + 66 * n[1], TC.kuvvet, 5); m(ctx, 1, "*F*", A[0] + 80 * n[0] + 14, A[1] + 80 * n[1], TC.kuvvet, "center", 20); kivrik(ctx, ...C, 58, y < 0 ? 2.6 : -2.6 - 1.4, y < 0 ? 1.2 : -2.6 + 0, TC.ivme);
  const R = TC.konum; ctx.beginPath(); ctx.arc(...C, 17, 0, 7); ctx.fillStyle = "#12407c"; ctx.fill(); daire(ctx, ...C, 17, R, 3); if (y < 0) disk(ctx, ...C, 5, R); else for (const z of [-1, 1]) kalem(ctx, [[C[0] - 10, C[1] - 10 * z], [C[0] + 10, C[1] + 10 * z]], R, 3);
  satir(ctx, e, y < 0 ? [["Saat yönünün tersine", TC.ivme, 0], ["döndürür: + sayılır.", TC.ivme, 0], ["Sağ elin parmakları", 0, 2], ["dönme yönünde:", 0, 2], ["başparmak sayfadan", TC.konum, 4], ["dışa (⊙) bakar.", TC.konum, 4]] : [["Saat yönünde", TC.ivme, 0], ["döndürür: − sayılır.", TC.ivme, 0], ["Başparmak bu kez", 0, 2], ["sayfadan içe bakar:", TC.konum, 2], ["torkun yönü ⊗", TC.konum, 4]], 366, 96);
}
