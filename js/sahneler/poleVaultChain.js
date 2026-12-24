// `poleVaultChain` (10. sınıf Enerji Biçimleri; web'e özel, 2026-12-24): sırıkla atlama; kinetik → esneklik → çekim potansiyel → ısı.
import { TC, evre, kalem, sinirla, saydam } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, cember, EN } from "./_enerjiMavi.js";
import { kosucu } from "./_yol.js";
export const fazlar = [{ name: "kos", duration: 5 }, { name: "buk", duration: 5 }, { name: "yuksel", duration: 6 }, { name: "in", duration: 6 }];
const ucan = (ctx, x, y, a) => { const c = Math.cos(a), s = Math.sin(a), P = (u, v) => [x + u * c - v * s, y + u * s + v * c]; cember(ctx, ...P(24, 0), 6, TC.konum, 2.2); kalem(ctx, [P(18, 0), P(-4, 0), P(-24, 5)], TC.konum, 2.8); kalem(ctx, [P(-4, 0), P(-24, -4)], TC.konum, 2.4); kalem(ctx, [P(14, 0), P(10, 14)], TC.konum, 2.2); };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, q = sinirla(p / 0.85), Y = 330, B = 210; arka(ctx, w, h, kare, ortam); kalem(ctx, [[16, Y], [340, Y]], TC.cizgi, 2.6); kalem(ctx, [[232, Y], [232, 130]], TC.soluk, 2.4); kalem(ctx, [[222, 130], [252, 130]], TC.ivme, 3); kutucuk(ctx, 256, Y - 24, 78, 24, TC.cizgi, 0.2); let E;
  if (f === "kos") { const x = 40 + 120 * q; kosucu(ctx, x, Y, { renk: TC.konum, adim: q < 1 ? (q * 5) % 1 : null, s: 1.1 }); kalem(ctx, [[x - 40, Y - 26], [x + 70, Y - 44]], EN.esneklik, 3); E = [100 * q, 0, 0, 0]; }
  if (f === "buk") { const x = 160 + 14 * q, y = Y - 28 - 40 * q, k = 60 * q; kalem(ctx, Array.from({ length: 21 }, (_, i) => { const u = i / 20, X0 = B, X1 = x + 8, Y1 = y - 34 + 20 * q; return [X0 + (X1 - X0) * u - Math.sin(Math.PI * u) * k, Y + (Y1 - Y) * u - Math.sin(Math.PI * u) * 6]; }), EN.esneklik, 3.6); ucan(ctx, x, y, -1.2); E = [100 - 75 * q, 75 * q, 0, 0]; }
  if (f === "yuksel") { const x = 174 + 58 * q, y = Y - 68 - 148 * Math.sin(q * Math.PI / 2); if (q < 0.85) kalem(ctx, Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [B + (x - B) * u - Math.sin(Math.PI * u) * 60 * (1 - q), Y + (y - Y) * u]; }), EN.esneklik, 3.4); else kalem(ctx, [[B, Y], [B - 60, Y - 130]], EN.esneklik, 3); ucan(ctx, x, y, -1.4 + 1.4 * q); E = [25 - 20 * q, 75 * (1 - q), 95 * q, 0]; }
  if (f === "in") { const k = sinirla(p / 0.5), x = 232 + 62 * k, y = 114 + 184 * k * k, v = sinirla((p - 0.5) / 0.15); ucan(ctx, x, y, 0.15); E = [(5 + 95 * k * k) * (1 - v), 0, 95 * (1 - k * k), 100 * v]; }
  cubuklar(ctx, { x: 366, y: 320, w: 36, ara: 17, h: 170, cok: 100, boyut: 14 }, [["kinetik", E[0], EN.kinetik, " "], ["esnek", E[1], EN.esneklik, " "], ["çekim", E[2], EN.potansiyel, " "], ["ısı", E[3], EN.isi, " "]]);
  yazi(ctx, { kos: "Koşu: kinetik enerji", buk: "Sırık bükülür", yuksel: "Sırık açılır, yükselir", in: "Düşer, minderde durur" }[f], 462, 60, { hiza: "center", ag: 700 }); yazi(ctx, { kos: "kimyasal → kinetik", buk: "kinetik → esneklik", yuksel: "esneklik → çekim", in: "çekim → kinetik → ısı" }[f], 462, 92, { hiza: "center", ag: 700, renk: TC.konum, boyut: 17 });
}
