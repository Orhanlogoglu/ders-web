// `circuitSymbols` (10. sınıf Basit Elektrik Devreleri; web'e özel, 2026-12-24): devre elemanlarının sembolleri ve sembollerle kurulan devre.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "eleman", duration: 7 }, { name: "olcu", duration: 7 }, { name: "devre", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "eleman" ? [["Üreteç (pil)", "akımı başlatır", (x, y) => pil(ctx, x, y), 7], ["Lamba", "ışık verir", (x, y) => lamba(ctx, x, y, 0.6), 15], ["Direnç", "akıma karşı koyar", (x, y) => direnc(ctx, x, y), 26], ["Anahtar", "devreyi açar, kapatır", (x, y) => anahtar(ctx, x, y, 0), 17]] : [["Ampermetre", "akımı ölçer (A)", (x, y) => olcer(ctx, x, y, "A"), 16], ["Voltmetre", "potansiyel farkı ölçer (V)", (x, y) => olcer(ctx, x, y, "V"), 16], ["Ohmmetre", "direnci ölçer (Ω)", (x, y) => olcer(ctx, x, y, "Ω"), 16], ["Reosta", "ayarlanabilir direnç", (x, y) => { direnc(ctx, x, y); ok(ctx, x - 20, y + 20, x + 22, y - 22, DR.direnc, 2.4); }, 26]];
  if (f !== "devre") { S.forEach(([ad, is, c, g], i) => { const y = 72 + 84 * i, k = e(0.04 + 0.2 * i, 0.2 + 0.2 * i); saydam(ctx, k, () => { hat(ctx, [36, y], [156, y], [[60, g]]); c(96, y); yazi(ctx, ad, 186, y, { ag: 700, renk: DR.volt }); yazi(ctx, is, 330, y, { ag: 600 }); }); }); return; }
  const X0 = 70, X1 = 330, Y0 = 100, Y1 = 290, yo = cevre(X0, Y0, X1, Y1), k = e(0.4, 0.52), ak = sinirla((p - 0.5) / 0.5); hat(ctx, [X0, Y0], [X0, Y1], [[95, 7]]); pil(ctx, X0, 195, { dik: true }); hat(ctx, [X0, Y0], [X1, Y0], [[130, 17]]); anahtar(ctx, 200, Y0, k); hat(ctx, [X1, Y0], [X1, Y1], [[95, 15]]); lamba(ctx, X1, 195, k); hat(ctx, [X0, Y1], [X1, Y1], [[130, 26]]); direnc(ctx, 200, Y1); if (k > 0.98) { yukler(ctx, yo, -ak * 0.35, 14); akimOku(ctx, 270, Y0 - 20, [1, 0], "*I*", [30, 0]); }
  m(ctx, e(0.02, 0.12), "Semboller birleşince", 366, 90); m(ctx, e(0.02, 0.12), "devre şeması olur.", 366, 118); m(ctx, 1 - k, "Anahtar açık:", 366, 176); m(ctx, 1 - k, "yol kesik, akım yok", 366, 204); m(ctx, k, "Anahtar kapalı:", 366, 176, DR.akim); m(ctx, k, "akım dolaşır,", 366, 204, DR.akim); m(ctx, k, "lamba yanar", 366, 232, DR.volt);
}
