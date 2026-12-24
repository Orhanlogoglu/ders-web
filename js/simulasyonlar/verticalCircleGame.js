// "Düşey çemberde" oyunu (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-24): çukur, tepe, sarkaç, halka. g = 10 m/s², sürtünme yok.
import { TC, kalem, ok, etiket, kutu, alfaRenk, yorunge, yerCizgisi, olcuDusey, bilye, disk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { salinim } from "../sahneler/pendulumTension.js";

// ---------- Fizik ----------
const G = 10;
export const cukurHizi = (s) => Math.sqrt((s.N / s.m - G) * s.r);
export const tepeHizi = (s) => Math.sqrt(G * s.r);
export const sarkacYukseklik = (s) => (s.T - s.m * G) * s.L / (2 * s.m * G);
export const gerilmeAlt = (s, h) => s.m * G * (1 + 2 * h / s.L);
export const halkaYukseklik = (s) => 2.5 * s.r;

const CX = 270, R = 230, U = 0.87, BLOK = 13;
const yer = (yon, a) => [CX + R * Math.sin(a), (yon > 0 ? 100 : 420) + yon * R * Math.cos(a)];
function yol(ctx, yon, r) {
  kalem(ctx, Array.from({ length: 41 }, (_, i) => yer(yon, -U + U * i / 20)), TC.cizgi, 3); kalem(ctx, Array.from({ length: 41 }, (_, i) => { const a = -U + U * i / 20, q = R + yon * 9; return [CX + q * Math.sin(a), (yon > 0 ? 100 : 420) + yon * q * Math.cos(a)]; }), TC.soluk, 1.3);
  if (yon > 0) { kalem(ctx, [[CX, 100], yer(1, 0)], alfaRenk(TC.konum, 0.6), 1.5, { kesik: [6, 6] }); disk(ctx, CX, 100, 4, TC.konum); etiket(ctx, `*r* = ${nb(r, "m")}`, CX + 12, 130, TC.konum, "leading"); } else { kalem(ctx, [yer(-1, 0), [CX, 372]], alfaRenk(TC.konum, 0.6), 1.5, { kesik: [6, 6] }); etiket(ctx, `*r* = ${nb(r, "m")}`, CX + 12, 300, TC.konum, "leading"); }
}
/** Blok, yolun üstünde; → merkezi */
function blok(ctx, x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); kutu(ctx, -BLOK, -2 * BLOK, 2 * BLOK, 2 * BLOK, { r: 3, dolgu: TC.alt, renk: TC.konum, kal: 2.4 }); ctx.restore(); return [x + BLOK * Math.sin(a), y - BLOK * Math.cos(a)]; }

// ---------- Sarkaç ----------
const PX = 250, PY = 72, LP = 220, hizli = new Map();
const sal = (h, L) => { const k = Math.round(1000 * h / L); if (!hizli.has(k)) hizli.set(k, salinim(Math.acos(1 - h / L), 5, 3)); return hizli.get(k); };
// ---------- Halka: r = 1, g = 1 birimleriyle ön hesap; HR px = r ----------
const HR = 60, HX = 400, HY = 350, RX = 300, RW = 236, HMAX = 4, yollar = new Map(), rampaX = (h) => RX - RW * Math.sqrt(h / HMAX);
/** h (r biriminde) yükseklikten bırakılan arabanın ekran yolu: [{x, y, a}], 1/60 birim zamanla. dustu: halkadan ayrıldı mı. */
export function halkaYolu(h) {
  const k = Math.round(h * 1000); if (yollar.has(k)) return yollar.get(k);
  const P = [], dt = 1 / 60, HZ = (y) => Math.sqrt(Math.max(2 * (h - y), 0.03)); let faz = 0, x = rampaX(h), fi = 0, dustu = false, vx = 0, vy = 0, X = 0, Yy = 0;
  for (let i = 0; i < 2400; i++) {
    if (faz === 0) { const y = HMAX * ((RX - x) / RW) ** 2, eg = 2 * HMAX * (RX - x) / (RW * RW) * HR; P.push([x, HY - HR * y, Math.atan(eg)]); x += HZ(y) * dt * HR / Math.hypot(1, eg); if (x >= RX) { x = RX; faz = 1; } }
    else if (faz === 1) { P.push([x, HY, 0]); x += HZ(0) * dt * HR; if (x >= HX) faz = 2; }
    else if (faz === 2) { const v2 = 2 * (h - 1 + Math.cos(fi)); P.push([HX + HR * Math.sin(fi), HY - HR * (1 - Math.cos(fi)), -fi]); if (v2 + Math.cos(fi) < -0.02) { const v = Math.sqrt(Math.max(v2, 0)); dustu = true; faz = 4; X = Math.sin(fi); Yy = 1 - Math.cos(fi); vx = v * Math.cos(fi); vy = v * Math.sin(fi); } else { fi += Math.sqrt(Math.max(v2, 0.01)) * dt; if (fi >= 2 * Math.PI) { faz = 3; x = HX; } } }
    else if (faz === 3) { P.push([x, HY, 0]); x += HZ(0) * dt * HR; if (x > 590) break; }
    else { X += vx * dt; Yy += vy * dt - dt * dt / 2; vy -= dt; P.push([HX + HR * X, HY - HR * Math.max(Yy, 0), P.at(-1)[2] + 0.02]); if (Yy <= 0 || (P.length > 5 && Math.hypot(X, Yy - 1) > 1.001 && vy < 0)) break; }
  }
  const s = { P, dustu }; yollar.set(k, s); return s;
}
const HIZ = 150; // saniyede ön hesap karesi
const YAY = R * U, hizPx = (q) => 90 + 9 * q;
const OK = 8, basla = (yon) => { const [x, y] = yer(yon, -U), t = [Math.cos(U), yon * Math.sin(U)]; return { x, y, t }; };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Düşey çemberde", formuller: ["Çukurun dibi: *N* − *m*·*g* = *m*·*v*² / *r*", "Tepenin üstü: *m*·*g* − *N* = *m*·*v*² / *r*", "Enerji: *v*² = 2·*g*·*h*"],
  bolumler: [
    { ad: "Çukur", sayilar: [{ m: 2, r: 5, N: 30 }, { m: 2, r: 2.5, N: 40 }, { m: 1, r: 4, N: 19 }, { m: 2, r: 8, N: 24 }, { m: 4, r: 10, N: 50 }], gorev: (s) => `Dipte *N* = ${nb(s.N, "N")} olsun: hız okunu çek.`, dugme: "GÖNDER", basari: "Tam istenen kuvvet!", kart: [350, 66, 276],
      ipucu: (s) => ["Merkez yukarıda: *N* > *m*·*g*", `${s.N} − ${s.m * G} = ${s.m}·*v*² / ${say(s.r)}`, `*v*² = ${say(cukurHizi(s) ** 2)}`], cozum: (s) => `*v*² = (${s.N} − ${s.m * G})·${say(s.r)} / ${s.m} = ${say(cukurHizi(s) ** 2)},  *v* = ${nb(cukurHizi(s), "m/s")}`,
      ilk: () => 2, surukle: (y, px, py) => { const b = basla(1); return adimla(((px - b.x) * b.t[0] + (py - b.y) * b.t[1]) / (2 * OK), 0.5, 1, 9); }, sure: (y) => otur(y, cukurHizi(y.s), YAY / hizPx(y.q), 0.26), iyi: (y) => Math.abs(y.q - cukurHizi(y.s)) <= 0.26, fark: (y) => `Dipte *N* = ${nb(y.s.m * (G + y.q * y.q / y.s.r), "N", 1)} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, a = o.hazir ? -U : -U * (1 - Math.min(u * hizPx(y.q) / YAY, 1)), [x, yy] = yer(1, a), N = s.m * (G + y.q * y.q / s.r), K = 60 / (s.m * G); yol(ctx, 1, s.r); const c = blok(ctx, x, yy, -a), b = basla(1);
        if (o.hazir) { const l = 2 * OK * y.q; ok(ctx, c[0], c[1], c[0] + b.t[0] * l, c[1] + b.t[1] * l, TC.hiz, 4.4); tutamak(ctx, c[0] + b.t[0] * l, c[1] + b.t[1] * l, o.nefes, TC.hiz); } if (o.bitti) { ok(ctx, x - 26, yy - 13, x - 26, yy + 47, TC.kuvvet, 4.4); etiket(ctx, `${nb(s.m * G, "N")}`, x - 38, yy + 34, TC.kuvvet, "trailing"); ok(ctx, x + 26, yy - 13, x + 26, yy - 13 - Math.min(K * N, 190), TC.hiz, 4.4); etiket(ctx, `*N* = ${nb(N, "N", 1)}`, x + 38, yy - 60, TC.hiz, "leading"); }
        etiket(ctx, `*v* = ${nb(y.q, "m/s")} (sabit)`, 30, 90, TC.hiz, "leading"); etiket(ctx, `*m* = ${nb(s.m, "kg")}`, 30, 120, TC.cizgi, "leading"); return c;
      },
      okuma: (y, b) => [{ ad: "Sürat *v*", deger: say(y.q), birim: "m/s" }, { ad: "Ağırlık *m*·*g*", deger: say(y.s.m * G), birim: "N" }, { ad: "Dipte *N*", deger: b ? say(y.s.m * (G + y.q * y.q / y.s.r), 1) : "?", birim: "N" }] },
    { ad: "Tepe", sayilar: [{ m: 2, r: 10 }, { m: 1, r: 40 }, { m: 2, r: 2.5 }, { m: 3, r: 22.5 }, { m: 1, r: 3.6 }], gorev: "Tepede *N* tam sıfır olsun: hız okunu ayarla.", dugme: "GÖNDER", basari: "Tam sınır: *N* = 0!", kart: [350, 66, 276],
      ipucu: (s) => ["Tepede *N* = 0", "*m*·*g* = *m*·*v*² / *r*", `*v*² = 10·${say(s.r)}`], cozum: (s) => `*v*² = *g*·*r* = ${say(G * s.r)},  *v* = ${nb(tepeHizi(s), "m/s")}  (kütleye bağlı değil)`, ilk: () => 2, surukle: (y, px) => adimla((px - CX) / OK, 0.5, 1, 26), sure: (y) => otur(y, tepeHizi(y.s), 1.4, 0.26), iyi: (y) => Math.abs(y.q - tepeHizi(y.s)) <= 0.26, fark: (y) => (y.q > tepeHizi(y.s) ? "Sınırı aştı: yoldan ayrıldı" : `Yavaş: tepede *N* = ${nb(y.s.m * (G - y.q * y.q / y.s.r), "N", 1)}`),
      sahne(ctx, w, y, u, o) {
        const s = y.s, k = y.q * y.q / (G * s.r), t = o.hazir ? 0 : Math.min(u / 1.4, 1), [x0, y0] = yer(-1, 0); yol(ctx, -1, s.r); let c;
        if (k >= 1 - 1e-6) { const d = 230 * t, P = (q) => [x0 + q, y0 + q * q / (2 * R * k)]; if (d > 2) yorunge(ctx, [], Array.from({ length: 31 }, (_, i) => { const q = P(d * i / 30); return [q[0], q[1] - BLOK]; })); const q = P(d); c = blok(ctx, q[0], q[1], Math.atan(d / (R * k))); } else { const a = Math.min(Math.acos((2 + k) / 3), U) * t * t * 0.95, q = yer(-1, a); c = blok(ctx, q[0], q[1], a); }
        if (o.hazir) { ok(ctx, c[0], c[1], c[0] + OK * y.q, c[1], TC.hiz, 4.4); tutamak(ctx, c[0] + OK * y.q, c[1], o.nefes, TC.hiz); } etiket(ctx, `*v* = ${nb(y.q, "m/s")}`, 30, 90, TC.hiz, "leading"); etiket(ctx, `*m* = ${nb(s.m, "kg")}`, 30, 120, TC.cizgi, "leading"); return c;
      },
      okuma: (y, b) => [{ ad: "Sürat *v*", deger: say(y.q), birim: "m/s" }, { ad: "Yarıçap *r*", deger: say(y.s.r), birim: "m" }, { ad: "Tepede *N*", deger: b ? say(Math.max(y.s.m * (G - y.q * y.q / y.s.r), 0), 1) : "?", birim: "N" }] },
    { ad: "Sarkaç", sayilar: [{ m: 2, L: 2, T: 40 }, { m: 2, L: 4, T: 50 }, { m: 1, L: 2, T: 15 }, { m: 4, L: 5, T: 80 }, { m: 1, L: 3, T: 30 }], gorev: (s) => `En altta ip gerilmesi ${nb(s.T, "N")} olsun: topu kaldır.`, dugme: "BIRAK", basari: "Tam istenen gerilme!", kart: [384, 226, 242],
      ipucu: (s) => ["*T* − *m*·*g* = *m*·*v*² / *L*", "*v*² = 2·*g*·*h*", `${s.T} − ${s.m * G} = ${2 * s.m * G}·*h* / ${say(s.L)}`], cozum: (s) => `*h* = (${s.T} − ${s.m * G})·${say(s.L)} / ${2 * s.m * G} = ${nb(sarkacYukseklik(s), "m")}`, ilk: (s) => s.L * 0.1,
      surukle: (y, px, py) => { const a = Math.min(Math.atan2(Math.max(PX - px, 0), py - PY), Math.PI / 2); return adimla(y.s.L * (1 - Math.cos(a)), 0.1, 0.1, y.s.L); }, sure: (y) => otur(y, sarkacYukseklik(y.s), sal(y.q, y.s.L).ceyrek, 0.06), iyi: (y) => Math.abs(y.q - sarkacYukseklik(y.s)) <= 0.06, fark: (y) => `En altta ${nb(gerilmeAlt(y.s, y.q), "N", 0)} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, S = sal(y.q, s.L), a0 = Math.acos(1 - y.q / s.L), a = o.hazir ? a0 : o.bitti || u >= S.ceyrek ? 0 : S.a[Math.min(Math.round(u / 0.005), S.a.length - 1)], P = (q) => [PX - LP * Math.sin(q), PY + LP * Math.cos(q)], [x, yy] = P(a);
        kalem(ctx, [[PX - 70, PY], [PX + 70, PY]], TC.cizgi, 3); yorunge(ctx, Array.from({ length: 41 }, (_, i) => P(Math.PI / 2 * (1 - i / 40))), null); kalem(ctx, [[PX, PY], [PX, PY + LP]], alfaRenk(TC.cizgi, 0.35), 1.3, { kesik: [6, 6] }); kalem(ctx, [[PX, PY], [x, yy]], TC.cizgi, 2.2); bilye(ctx, x, yy, 12);
        const yh = P(a0)[1]; kalem(ctx, [[P(a0)[0], yh], [PX + 40, yh]], alfaRenk(TC.ivme, 0.7), 1.4, { kesik: [5, 5] }); if (y.q > 0) olcuDusey(ctx, PX + 34, yh, PY + LP, TC.ivme); etiket(ctx, `*h* = ${nb(y.q, "m")}`, PX + 46, Math.min((yh + PY + LP) / 2, 276), TC.ivme, "leading"); if (o.hazir) tutamak(ctx, x, yy, 3 + o.nefes, TC.konum);
        if (o.bitti) { const T = gerilmeAlt(s, y.q); ok(ctx, x, yy, x, yy - T * 50 / (s.m * G), TC.konum, 4.6); ok(ctx, x, yy, x, yy + 50, TC.kuvvet, 4.6); etiket(ctx, `*T* = ${nb(T, "N", 0)}`, x - 14, yy - 70, TC.konum, "trailing"); etiket(ctx, nb(s.m * G, "N"), x - 14, yy + 40, TC.kuvvet, "trailing"); }
        etiket(ctx, `*m* = ${nb(s.m, "kg")}`, 420, 90, TC.cizgi, "leading"); etiket(ctx, `*L* = ${nb(s.L, "m")}`, 420, 120, TC.cizgi, "leading"); return [x, yy];
      },
      okuma: (y, b) => [{ ad: "Bırakma yüksekliği *h*", deger: say(y.q), birim: "m" }, { ad: "En altta sürat", deger: b ? say(Math.sqrt(2 * G * y.q), 1) : "?", birim: "m/s" }, { ad: "En altta *T*", deger: b ? say(gerilmeAlt(y.s, y.q), 0) : "?", birim: "N" }] },
    { ad: "Halka", sayilar: [{ r: 4 }, { r: 2 }, { r: 6 }, { r: 8 }, { r: 3 }], gorev: "Halkayı düşmeden dönebileceği en alçak yerden bırak.", dugme: "BIRAK", basari: "Tam yeten yükseklik!", kart: [250, 66, 256],
      ipucu: (s) => ["Tepede *v*² = *g*·*r*", "*g*·*h* = ½·*v*² + *g*·2*r*", `*h* = 2,5·*r* = 2,5·${say(s.r)}`], cozum: (s) => `*h* = ½·*r* + 2·*r* = 2,5·${say(s.r)} = ${nb(halkaYukseklik(s), "m")}`, ilk: (s) => 1.5 * s.r,
      surukle: (y, px, py) => adimla((HY - py) / HR * y.s.r, 0.5, 1.5 * y.s.r, HMAX * y.s.r), sure: (y) => { otur(y, halkaYukseklik(y.s), 1, 0.51); return halkaYolu(y.q / y.s.r).P.length / HIZ; }, iyi: (y) => Math.abs(y.q - halkaYukseklik(y.s)) <= 0.51, fark: (y) => (y.q < halkaYukseklik(y.s) ? "Alçak: halkadan ayrıldı" : "Döndü, ama daha alçak yeter"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, h = y.q / s.r, { P } = halkaYolu(h), i = o.hazir ? 0 : Math.min(Math.floor(u * HIZ), P.length - 1), [x, yy, a] = P[i]; yerCizgisi(ctx, 14, 626, HY + 10); kalem(ctx, [...Array.from({ length: 41 }, (_, k) => { const X = RX - RW + RW * k / 40; return [X, HY - HR * HMAX * ((RX - X) / RW) ** 2]; }), [606, HY]], TC.cizgi, 3); kalem(ctx, Array.from({ length: 61 }, (_, k) => [HX + HR * Math.sin(k * Math.PI / 30), HY - HR + HR * Math.cos(k * Math.PI / 30)]), TC.cizgi, 3);
        kalem(ctx, [[HX, HY - HR], [HX + HR, HY - HR]], alfaRenk(TC.konum, 0.7), 1.5, { kesik: [5, 5] }); etiket(ctx, `*r* = ${nb(s.r, "m")}`, HX + HR + 12, HY - HR, TC.konum, "leading"); if (i > 1) yorunge(ctx, [], P.filter((_, k) => k <= i && k % 4 === 0).map((q) => [q[0], q[1]])); ctx.save(); ctx.translate(x, yy); ctx.rotate(a); kutu(ctx, -9, -18, 18, 16, { r: 3, dolgu: TC.alt, renk: TC.konum, kal: 2.2 }); ctx.restore();
        const y0 = HY - HR * h; kalem(ctx, [[30, y0], [rampaX(h), y0]], alfaRenk(TC.ivme, 0.7), 1.4, { kesik: [5, 5] }); olcuDusey(ctx, 36, y0, HY, TC.ivme); etiket(ctx, `*h* = ${nb(y.q, "m")}`, 48, Math.max((y0 + HY) / 2, 300), TC.ivme, "leading"); if (o.hazir) tutamak(ctx, x, yy - 8, 3 + o.nefes, TC.konum); return [x, yy - 8];
      },
      okuma: (y, b) => [{ ad: "Bırakma yüksekliği *h*", deger: say(y.q), birim: "m" }, { ad: "Halkanın tepesi 2*r*", deger: say(2 * y.s.r), birim: "m" }, { ad: "En az *h*", deger: b ? say(halkaYukseklik(y.s)) : "?", birim: "m" }] },
  ],
});
