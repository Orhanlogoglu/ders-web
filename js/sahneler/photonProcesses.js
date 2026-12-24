// `photonProcesses` (12. sınıf Madde ve Doğası, Maarif: ışıma olayları; web'e özel, 2026-12-25).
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
const ikiSev = (ctx, x, u, y0 = 270, y1 = 150) => { for (const y of [y0, y1]) kalem(ctx, [[x - 44, y], [x + 44, y]], TC.hiz, 3.4); disk(ctx, x, y0 + (y1 - y0) * u - 11, 10, TC.konum); };
export const fazlar = [{ name: "sogur", duration: 6 }, { name: "kendi", duration: 6 }, { name: "uyar", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const k = p, son = Math.max(0, (k - 0.45) / 0.55); if (f === "sogur") { ikiSev(ctx, 180, e(0.45, 0.6)); if (k < 0.45) sin(ctx, 20 + 240 * k, 70 + 240 * k, 210, 9, 13, sn * 2, KIR, 3.2); } else if (f === "kendi") { ikiSev(ctx, 180, 1 - e(0.4, 0.55)); if (k > 0.45) sin(ctx, 200 + 80 * son, 240 + 80 * son, 200 - 70 * son, 9, 13, sn * 2, KIR, 3.2, 176 - 70 * son); } else { ikiSev(ctx, 180, 1 - e(0.42, 0.55)); if (k < 0.45) sin(ctx, 20 + 240 * k, 70 + 240 * k, 210, 9, 13, sn * 2, KIR, 3.2); else for (const y of [196, 226]) sin(ctx, 200 + 90 * son, 250 + 90 * son, y, 9, 13, sn * 2, KIR, 3.2); } m(ctx, 1, "üst seviye", 180, 126, TC.hiz, "center", 15); m(ctx, 1, "alt seviye", 180, 294, TC.hiz, "center", 15);
  satir(ctx, e, { sogur: [["Soğurma", TC.konum, 0], ["Atom fotonu yutar,", 0, 1], ["elektron yukarı çıkar.", 0, 1]], kendi: [["Kendiliğinden ışıma", TC.konum, 0], ["Elektron kendi kendine", 0, 1], ["iner; foton rastgele", 0, 1], ["bir yöne çıkar.", 0, 1], ["Lamba böyle ışır.", SAR, 3]], uyar: [["Uyarılmış ışıma", TC.konum, 0], ["Gelen foton, uyarılmış", 0, 1], ["atomu tetikler.", 0, 1], ["Bir foton girer, iki", KIR, 4], ["özdeş foton çıkar.", KIR, 4]] }[f], 366, 112);
}
