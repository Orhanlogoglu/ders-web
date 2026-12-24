// `decayTypes` (12. sınıf Madde ve Doğası, Maarif: alfa, beta ve gama ışıması; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 2.6, y1 = y) => { if (Math.hypot(x1 - x0, y1 - y) > 3) { const L = Math.hypot(x1 - x0, y1 - y), n = [-(y1 - y) / L, (x1 - x0) / L]; kalem(ctx, Array.from({ length: 81 }, (_, i) => { const s = (L * i) / 80, q = -A * Math.sin(PI2 * (s / lam - faz)); return [x0 + ((x1 - x0) * i) / 80 + n[0] * q, y + ((y1 - y) * i) / 80 + n[1] * q]; }), renk, kal); } };
const kutuY = (ctx, x, y, en, boy, renk, ad, bo = 16) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: bo, ag: 700 }); };
const top = (ctx, x, y, r, renk, ad, bo = 16) => { disk(ctx, x, y, r, renk); if (ad) yazi(ctx, ad, x, y + 1, { hiza: "center", boyut: bo, ag: 700, renk: "#0B2347" }); };
const ampulC = (ctx, x, y, a) => { if (a > 0.02) { ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fillStyle = alfaRenk(GUNES, 0.35 * a); ctx.fill(); } daire(ctx, x, y, 18, a > 0.3 ? GUNES : TC.soluk, 3); kalem(ctx, [[x - 6, y + 8], [x - 4, y - 6], [x + 4, y - 6], [x + 6, y + 8]], a > 0.3 ? GUNES : TC.soluk, 2.2); };
export const fazlar = [{ name: "alfa", duration: 7 }, { name: "beta", duration: 7 }, { name: "gama", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const cek = (x, y, n, s = 1) => { for (let i = 0; i < n; i++) { const a = i * 2.39996, q = 12 * s * Math.sqrt(i + 0.3); top(ctx, x + q * Math.cos(a), y + q * Math.sin(a), 11 * s, i % 5 < 2 ? TC.kuvvet : TC.soluk); } }, u = e(0.3, 0.95); if (f === "alfa") { cek(110, 200, 24); const x = 160 + 150 * u, y = 190 - 60 * u; for (const [a, b, c] of [[-8, -8, 1], [8, -8, 0], [-8, 8, 0], [8, 8, 1]]) top(ctx, x + a, y + b, 10, c ? TC.kuvvet : TC.soluk); m(ctx, 1, "²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He", 30, 318, TC.konum, "left", 19); } else if (f === "beta") { cek(110, 200, 13); const k = p > 0.3; top(ctx, 134, 178, 13, k ? TC.kuvvet : TC.soluk, k ? "p" : "n", 13); if (k) { top(ctx, 146 + 170 * u, 170 - 70 * u, 9, TC.konum, "−", 14); disk(ctx, 146 + 150 * u, 186 + 50 * u, 6, YES); } m(ctx, 1, "¹⁴₆C → ¹⁴₇N + e⁻ + ν̄", 30, 318, TC.konum, "left", 19); } else { const s = 1 + 0.12 * (1 - e(0.3, 0.45)) * Math.sin(sn * 18); cek(110, 200, 18, s); if (p > 0.3) sin(ctx, 150 + 130 * u, 200 + 130 * u, 186 - 40 * u, 10, 11, sn * 3, MOR, 3.4, 170 - 40 * u); m(ctx, 1, "*A* ve *Z* değişmez", 30, 318, TC.konum, "left", 19); }
  satir(ctx, e, { alfa: [["Alfa (α) ışıması", TC.kuvvet, 0], ["2 proton + 2 nötron", 0, 1], ["çekirdekten çıkar.", 0, 1], ["*Z* 2 azalır,", YESIL, 3.5], ["*A* 4 azalır.", YESIL, 3.5]], beta: [["Beta (β⁻) ışıması", TC.konum, 0], ["Bir nötron protona", 0, 1], ["dönüşür, elektron çıkar.", 0, 1], ["*Z* 1 artar,", YESIL, 3.5], ["*A* değişmez.", YESIL, 3.5]], gama: [["Gama (γ) ışıması", MOR, 0], ["Uyarılmış çekirdek", 0, 1], ["fazla enerjisini foton", 0, 1], ["olarak yayar.", 0, 1]] }[f], 356, 112);
}
