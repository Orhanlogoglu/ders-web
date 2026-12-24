// `balancePoint` (9. sınıf Isıl Denge: denge sıcaklığı bir tahterevalli; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "esit", duration: 8 }, { name: "agir", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A1 = f === "agir", X = (T) => 40 + 4 * T, Td = A1 ? 50 : 40, k = e(0.35, 0.75), Tp = A1 ? 40 + 10 * k : 20 + 20 * k, eg = (Td - Tp) * (A1 ? 0.012 : 0.01), yy = (T) => 220 + (X(T) - X(Tp)) * eg; kalem(ctx, [[X(5), yy(5)], [X(75), yy(75)]], TC.cizgi, 6); for (let T = 10; T <= 70; T += 10) { kalem(ctx, [[X(T), yy(T) - 6], [X(T), yy(T) + 6]], TC.cizgi, 2); if (Math.abs(T - Tp) > 4) m(ctx, 1, `${T}`, X(T), yy(T) + 20, TC.soluk, "center", 14); } const s1 = A1 ? 68 : 48; kutucuk(ctx, X(10) - 24, yy(10) - 52, 48, 48, TC.hiz, 0.45); m(ctx, 1, "100 g", X(10), yy(10) - 68, TC.hiz, "center", 15); kutucuk(ctx, X(70) - s1 / 2, yy(70) - 4 - s1, s1, s1, TC.kuvvet, 0.45); m(ctx, 1, A1 ? "200 g" : "100 g", X(70), yy(70) - s1 - 20, TC.kuvvet, "center", 15); dolu(ctx, [[X(Tp), 226], [X(Tp) - 20, 290], [X(Tp) + 20, 290]], TC.konum, 0.7); kalem(ctx, [[30, 291], [350, 291]], TC.cizgi, 3); m(ctx, k, `denge ${Td} °C`, X(Tp), 312, TC.konum, "center", 18); satir(ctx, e, A1 ? [["Ağır olan, dengeyi", 0, 0], ["kendine çeker.", 0, 0], ["200 · 20 = 100 · 40", TC.konum, 5], ["Uzaklık = sıcaklık", 0, 5.5], ["değişimi", 0, 5.5]] : [["Uçlara kütleleri koy,", 0, 0], ["desteği kaydır.", 0, 0], ["100 · 30 = 100 · 30", TC.konum, 5], ["*m*₁·Δ*T*₁ = *m*₂·Δ*T*₂", TC.konum, 5.5]], 368, 125);
}
