// `neutralGiants` (9. sınıf Doğadaki Temel Kuvvetler: Ay'ı neden kütle çekim tutar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "yuk", duration: 8 }, { name: "kutle", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Q = f === "yuk", C = [[120, 200, 56, "Dünya", TC.hiz], [300, 200, 26, "Ay", TC.konum]]; C.forEach(([x, y, r, t, c]) => { disk(ctx, x, y, r, alfaRenk(c, 0.4)); cember(ctx, x, y, r, c, 3); m(ctx, 1, t, x, y + r + 22, c, "center", 16); const n = r > 40 ? 10 : 6; if (Q) for (let i = 0; i < n; i++) { const a = i * 2.4, q = r * 0.75 * Math.sqrt((i + 0.5) / n); m(ctx, 1, i % 2 ? "−" : "+", x + q * Math.cos(a), y + q * Math.sin(a), i % 2 ? TC.cizgi : TC.kuvvet, "center", 18); } }); if (!Q) { const g = e(0.1, 0.35); ok(ctx, 180, 200, 180 + 40 * g, 200, TC.kuvvet, 6); ok(ctx, 270, 200, 270 - 40 * g, 200, TC.kuvvet, 6); } satir(ctx, e, Q ? [["Elektromanyetik daha", 0, 0], ["güçlü ama artı ve", 0, 0], ["eksi yükler eşit:", 0, 0], ["çekme ve itmeler", TC.konum, 3.4], ["birbirini dengeler.", TC.konum, 3.4]] : [["Kütlenin eksisi yok:", 0, 0], ["her parça çeker,", TC.kuvvet, 2], ["çekimler toplanır.", TC.kuvvet, 2], ["Büyük cisimlerde", TC.konum, 4.4], ["kütle çekim kazanır.", TC.konum, 4.4]], 366, 120);
}
