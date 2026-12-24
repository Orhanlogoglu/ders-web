// `chargeEnergy` (10. sınıf Basit Elektrik Devreleri, ek bilgi; web'e özel, 2026-12-24): akım harcanmaz (iki ampermetre aynı), enerji harcanır: 1,5 V = 1,5 J/C.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "akim", duration: 7 }, { name: "enerji", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X0 = 60, X1 = 330, Y0 = 90, Y1 = 280, yo = cevre(X0, Y0, X1, Y1), en = f === "enerji"; hat(ctx, [X0, Y0], [X0, Y1], [[95, 7]]); pil(ctx, X0, 185, { dik: true }); yazi(ctx, "1,5 V", X0 + 28, 185, { renk: DR.volt, ag: 700 }); hat(ctx, [X0, Y0], [X1, Y0], en ? [] : [[135, 16]]); hat(ctx, [X1, Y0], [X1, Y1], [[95, 15]]); lamba(ctx, X1, 185, 1); hat(ctx, [X0, Y1], [X1, Y1], en ? [] : [[135, 16]]);
  if (!en) { yukler(ctx, yo, -0.4 * p, 18); olcer(ctx, 195, Y0, "A", { deger: "0,2 A" }); olcer(ctx, 195, Y1, "A", { deger: "0,2 A", yer: [0, -32] }); m(ctx, 1, "Lambadan önce 0,2 A,", 362, 110, DR.akim); m(ctx, 1, "sonra yine 0,2 A", 362, 138, DR.akim); m(ctx, e(0.4, 0.55), "Akım harcanmaz:", 362, 200); m(ctx, e(0.4, 0.55), "giren yük kadar", 362, 228); m(ctx, e(0.4, 0.55), "yük çıkar.", 362, 256); return; }
  const n = 6; for (let i = 0; i < n; i++) { const t = ((i / n + 0.5 * p) % 1), [x, y] = yerde(yo, t), pay = 270 / 920, L = pay + 95 / 920, d = t < L ? 1 : t > 1 - 95 / 920 ? 1 : 0; if (d) { cember(ctx, x, y, 11, DR.volt, 2); dolu(ctx, Array.from({ length: 16 }, (_, j) => [x + 10 * Math.cos(j * Math.PI / 8), y + 10 * Math.sin(j * Math.PI / 8)]), DR.volt, 0.75); } else { dolu(ctx, Array.from({ length: 16 }, (_, j) => [x + 10 * Math.cos(j * Math.PI / 8), y + 10 * Math.sin(j * Math.PI / 8)]), TC.alt, 1); cember(ctx, x, y, 11, TC.soluk, 2); } } yazi(ctx, "her top: 1 C yük", 195, 330, { hiza: "center", ag: 700, renk: TC.soluk });
  m(ctx, 1, "Pil her 1 C yüke", 362, 100); m(ctx, 1, "1,5 J enerji verir", 362, 128, DR.volt); m(ctx, e(0.3, 0.42), "Yük bu enerjiyi", 362, 178); m(ctx, e(0.3, 0.42), "lambada bırakır", 362, 206, DR.akim); m(ctx, e(0.6, 0.72), "1 V = 1 J / 1 C", 362, 262, DR.volt); m(ctx, e(0.6, 0.72), "*W* = *q*·*V*", 362, 292, DR.volt);
}
