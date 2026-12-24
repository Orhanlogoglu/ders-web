// `insideMatter` (9. sınıf Fizik Biliminin Alt Dalları: maddenin içine yolculuk; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "kati", duration: 6 }, { name: "atom", duration: 7 }, { name: "cekirdek", duration: 7 }, { name: "kuark", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["kati", "atom", "cekirdek", "kuark"].indexOf(f), k = 0.6 + 0.4 * e(0, 0.25), t = 7 * p; ctx.save(); ctx.globalAlpha *= e(0, 0.2); if (f === "kuark") { cember(ctx, 185, 190, 90 * k, TC.kuvvet, 3.4); const Q = [0, 1, 2].map((j) => { const a = j * PI2 / 3 + 0.8 * t; return [185 + 44 * k * Math.cos(a), 190 + 44 * k * Math.sin(a)]; }); Q.forEach((c, j) => { const d = Q[(j + 1) % 3]; kalem(ctx, Array.from({ length: 25 }, (_, n) => { const s = n / 24, w1 = 5 * Math.sin(n * 1.6); return [c[0] + (d[0] - c[0]) * s + w1 * 0.5, c[1] + (d[1] - c[1]) * s + w1]; }), TC.soluk, 2); }); Q.forEach(([x, y], j) => { disk(ctx, x, y, 17, ["#FF8A8A", "#9BE8A0", "#6FE3FF"][j]); }); } else resim(ctx, { kati: "kristal", atom: "atom", cekirdek: "cekirdek" }[f], 185, 190, t, 2.3 * k); ctx.restore(); satir(ctx, e, [[["Katı: düzenli", TC.konum, 0], ["dizilmiş atomlar", TC.konum, 0], ["Aralık: 10⁻¹⁰ m", TC.hiz, 2], ["katı hâl fiziği", TC.ivme, 3.6]], [["Atom: çekirdek ve", TC.konum, 0], ["elektronlar", TC.konum, 0], ["Çap: 10⁻¹⁰ m", TC.hiz, 2], ["atom fiziği", TC.ivme, 3.6], ["(ölçekli değil)", TC.soluk, 5]], [["Çekirdek: proton ve", TC.konum, 0], ["nötronlar", TC.konum, 0], ["Çap: 10⁻¹⁵–10⁻¹⁴ m", TC.hiz, 2], ["nükleer fizik", TC.ivme, 3.6]], [["Protonun içinde", TC.konum, 0], ["üç kuark var.", TC.konum, 0], ["yüksek enerji", TC.ivme, 2.6], ["fiziği", TC.ivme, 2.6], ["(renkler temsilî)", TC.soluk, 4]]][i], 366);
}
