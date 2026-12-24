// `expandUniverse` (12. sınıf Madde ve Doğası, Maarif: genişleyen evren; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "basla", duration: 6 }, { name: "uzak", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const z = f === "basla" ? 0.12 + 0.88 * e(0.1, 0.95) : 0.75 + 0.25 * e(0.05, 0.95), L = [[0, 0], [70, -20], [-60, 40], [30, 80], [-90, -60], [88, 60], [-20, -90], [70, -92], [-108, 84], [96, -34]], c = ["#FFF3C4", TUR, MAV, MOR, GUNES]; L.forEach(([a, b], i) => { const x = 180 + a * z, y = 205 + b * z; kalem(ctx, elips(x, y, 11, 5), i ? c[i % 5] : YESIL, 2.6); disk(ctx, x, y, 3.6, i ? c[i % 5] : YESIL); if (f === "uzak" && i && i !== 3 && i !== 6) { const r = Math.hypot(a, b), k = 0.42 * e(0.2, 0.4); ok(ctx, x + (a / r) * 14, y + (b / r) * 14, x + a * (14 / r + k), y + b * (14 / r + k), TC.kuvvet, 2.6); } }); if (f === "uzak") m(ctx, 1, "biz", 180, 226, YESIL, "center", 16);
  satir(ctx, e, f === "basla" ? [["13,8 milyar yıl önce", TC.konum, 0], ["evren çok sıcak ve", 0, 0], ["çok yoğundu.", 0, 0], ["Uzayın kendisi genişler:", YESIL, 3], ["gökadaların arası açılır.", YESIL, 3]] : [["Hangi gökadadan", YESIL, 0], ["bakılsa ötekiler", YESIL, 0], ["uzaklaşır.", YESIL, 0], ["Uzak olan daha hızlı", TC.kuvvet, 3], ["uzaklaşır: Hubble", TC.kuvvet, 3], ["Yasası.", TC.kuvvet, 3]], 352, 110);
}
