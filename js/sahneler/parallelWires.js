// `parallelWires` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): paralel iki telin birbirine uyguladığı kuvvet, F = 2k·I₁·I₂·ℓ/d.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "ayni", duration: 8 }, { name: "zit", duration: 6 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "zit" ? -1 : 1, c = f === "ayni" ? e(0.45, 0.6) : f === "zit" ? e(0.25, 0.4) : 1, s = Math.sin(p * 6.28 * 2) * 2, X = [120, 230], k = z * (8 + s) * c, x = [X[0] + k, X[1] - k];
  for (const xx of [270, 305]) for (let i = 0; i < 5; i++) sayfaSimge(ctx, xx, 90 + 58 * i, -1, { r: 6.5, a: 0.55 }); for (const xx of [35, 75]) for (let i = 0; i < 5; i++) sayfaSimge(ctx, xx, 90 + 58 * i, 1, { r: 6.5, a: 0.55 });
  x.forEach((q, i) => { kalem(ctx, [[q, 60], [q, 340]], TC.cizgi, 5); const y = i ? z : 1; ok(ctx, q, 118 + 26 * y, q, 118 - 26 * y, AKIM, 5); yazi(ctx, i ? "*I*₂" : "*I*₁", q + (i ? 14 : -14), 82, { hiza: i ? "left" : "right", renk: AKIM, ag: 700 }); }); if (c > 0) saydam(ctx, c, () => { ok(ctx, x[0], 215, x[0] + 42 * z, 215, KUVVET, 4.6); ok(ctx, x[1], 215, x[1] - 42 * z, 215, KUVVET, 4.6); yazi(ctx, "*F*", x[0] + (z > 0 ? 20 : -20), 240, { hiza: "center", renk: KUVVET, ag: 700 }); yazi(ctx, "*F*", x[1] + (z > 0 ? -20 : 20), 240, { hiza: "center", renk: KUVVET, ag: 700 }); });
  if (f === "hesap") olcuYatay(ctx, 306, x[0], x[1], TC.konum), yazi(ctx, "*d*", 175, 326, { hiza: "center", renk: TC.konum, ag: 700 });
  satir(ctx, p, f === "ayni" ? [["*I*₁'in alanı *I*₂'nin", ALAN, 0], ["yerinde sayfaya girer.", ALAN, 0], ["Sağ el kuralı: *I*₂'ye", 0, 2], ["kuvvet sola,", KUVVET, 2], ["*I*₁'e kuvvet sağa.", KUVVET, 3], ["Aynı yönlü akımlar", TC.konum, 5], ["birbirini çeker.", TC.konum, 5]] : f === "zit" ? [["*I*₂ ters çevrildi:", AKIM, 0], ["kuvvetler de ters", KUVVET, 1], ["döndü.", KUVVET, 1], ["Zıt yönlü akımlar", TC.konum, 3], ["birbirini iter.", TC.konum, 3]] : [["*F* = 2*k*·*I*₁·*I*₂·ℓ / *d*", KUVVET, 0], ["*I*₁ = 5 A, *I*₂ = 10 A", AKIM, 1], ["ℓ = 1 m, *d* = 0,1 m", TC.konum, 1], ["*k* = 10⁻⁷ N/A²", 0, 2], ["*F* = 10⁻⁴ N", KUVVET, 4], ["İki tele eşit ve zıt:", 0, 5], ["etki ve tepki.", 0, 5]], 350);
}
