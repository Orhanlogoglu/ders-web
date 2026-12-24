// `nanoScale` (12. sınıf Madde ve Doğası, Maarif: nano ölçek; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "sac", duration: 5 }, { name: "bakteri", duration: 5 }, { name: "virus", duration: 5 }, { name: "atom", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const K = ["sac", "bakteri", "virus", "atom"].indexOf(f), z = 0.4 + 0.6 * e(0, 0.35); ctx.save(); ctx.translate(180, 180); ctx.scale(z, z); ctx.translate(-180, -180); if (K === 0) { kalem(ctx, [[96, 290], [150, 80]], TUR, 3); kalem(ctx, [[196, 290], [250, 80]], TUR, 3); dolu(ctx, [[96, 290], [150, 80], [250, 80], [196, 290]], TUR, 0.35); } else if (K === 1) { kalem(ctx, [...elips(120, 180, 40, 40, Math.PI / 2, 1.5 * Math.PI), ...elips(230, 180, 40, 40, -Math.PI / 2, Math.PI / 2), [120, 140]], YES, 4); for (let i = 0; i < 5; i++) kalem(ctx, Array.from({ length: 12 }, (_, j) => [270 + 5 * j, 164 + 8 * i + 5 * Math.sin(j * 0.8 + sn * 4)]), YES, 2); } else if (K === 2) { daire(ctx, 180, 180, 54, MOR, 4); for (let i = 0; i < 12; i++) { const a = (PI2 * i) / 12 + sn * 0.2; kalem(ctx, [[180 + 54 * Math.cos(a), 180 + 54 * Math.sin(a)], [180 + 74 * Math.cos(a), 180 + 74 * Math.sin(a)]], MOR, 3); disk(ctx, 180 + 78 * Math.cos(a), 180 + 78 * Math.sin(a), 6, KIR); } } else for (let i = 0; i < 9; i++) top(ctx, 110 + 70 * (i % 3), 110 + 70 * Math.floor(i / 3), 32, i % 2 ? TC.hiz : MAV); ctx.restore(); kalem(ctx, [[30, 316], [330, 316]], TC.cizgi, 3); ["80 μm", "2 μm", "100 nm", "0,1 nm"].forEach((t, i) => { disk(ctx, 50 + 87 * i, 316, i === K ? 10 : 5, i === K ? TC.konum : TC.soluk); yazi(ctx, t, 50 + 87 * i, 342, { hiza: "center", boyut: 15, ag: 700, renk: i === K ? TC.konum : TC.soluk }); });
  satir(ctx, e, { sac: [["Saç teli", TUR, 0], ["80 μm = 80 000 nm", 0, 1]], bakteri: [["Bakteri", YES, 0], ["2 μm = 2000 nm", 0, 1], ["Saç telinden 40 kat", 0, 2], ["ince.", 0, 2]], virus: [["Virüs", MOR, 0], ["Yaklaşık 100 nm", 0, 1], ["Nano ölçek:", YESIL, 2], ["1 nm ile 100 nm arası", YESIL, 2]], atom: [["Atom", MAV, 0], ["Yaklaşık 0,1 nm", 0, 1], ["1 nm'ye yan yana", 0, 2], ["yaklaşık on atom sığar.", 0, 2]] }[f], 356, 120);
}
