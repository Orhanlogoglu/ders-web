// `rocketMotion` (12. sınıf Kuvvet ve Hareket, Maarif: roketin hareketi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "kalk", duration: 9 }, { name: "uzay", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kalk") { const y = 250 - 120 * e(0.2, 1) ** 1.6; toprak(ctx, 60, 300, 316); roket(ctx, 180, y, 1.1, p > 0.1 ? 0.9 + 0.1 * Math.sin(20 * t) : 0); if (p > 0.15) { for (let i = 0; i < 16; i++) { const z = (i / 16 + 0.9 * t) % 1; disk(ctx, 180 + 26 * Math.sin(i * 2.1) * z, y + 40 + 90 * z, 4, alfaRenk(TC.ivme, 0.8 * (1 - z))); } ok(ctx, 232, y - 10, 232, y - 62, TC.hiz, 5); m(ctx, 1, "roket: +*p*", 244, y - 34, TC.hiz); ok(ctx, 120, y + 40, 120, y + 92, TC.kuvvet, 5); m(ctx, 1, "gaz: −*p*", 108, y + 66, TC.kuvvet, "right"); } satir(ctx, e, [["Roket gazı aşağı iter,", TC.kuvvet, 0.5], ["gaz roketi yukarı.", TC.hiz, 0.5], ["Kazandıkları", 0, 3], ["momentumlar eşit", 0, 3], ["ve zıt.", 0, 3]], 372, 120); return; }
  for (let i = 0; i < 18; i++) disk(ctx, 20 + (i * 97) % 320, 80 + (i * 61) % 260, 1.6, alfaRenk(TC.cizgi, 0.7)); ctx.save(); const x = 100 + 130 * e(0.05, 1) ** 1.5; ctx.translate(x, 210); ctx.rotate(Math.PI / 2); roket(ctx, 0, 0, 1, 0.9 + 0.1 * Math.sin(20 * t)); ctx.restore(); satir(ctx, e, [["Boşlukta da çalışır:", TC.konum, 0], ["ittiği şey hava değil,", 0, 1.5], ["kendi gazıdır.", 0, 1.5], ["Yakıt azaldıkça kütle", TC.soluk, 4], ["azalır, ivme büyür.", TC.soluk, 4]], 360, 120);
}
