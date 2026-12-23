// "Çemberde tut" oyunu (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-23): hava masasında ipe bağlı disk, üstten görünüş.
// Sürat, merkezcil kuvvet, ipi bırakma; "Serbest" bölümünde eski simülasyonun ayarları (r, T, m). Oyunda π = 3 alınır.
import { TC, tebesirCiz, tebesir, kalem, ok, etiket, saydam, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const CX = 250, CY = 222, R = 118;
// ---------- Fizik ----------
export const merkezcil = (s) => s.m * s.v * s.v / s.r;
/** Merkeze doğru sabit büyüklükte kuvvetle yol (r = 1 biriminde; f: kuvvet / gereken). Yarıçap 1,45'i aşınca ya da 0,5'in altına inince biter. */
export function yolu(f) {
  let x = 1, y = 0, vx = 0, vy = 1; const e = 0.002, l = [[1, 0]];
  for (let i = 1; i * e <= 2 * Math.PI; i++) {
    const iv = (X, Y) => { const q = Math.hypot(X, Y); return [-f * X / q, -f * Y / q]; };
    let [ax, ay] = iv(x, y); vx += ax * e / 2; vy += ay * e / 2; x += vx * e; y += vy * e; [ax, ay] = iv(x, y); vx += ax * e / 2; vy += ay * e / 2;
    if (i % 10 === 0) l.push([x, y]);
    const q = Math.hypot(x, y); if (q > 1.45 || q < 0.5) break;
  }
  return l;
}
const nokta = (a, r = R) => [CX + r * Math.cos(a), CY - r * Math.sin(a)];
const D2 = Math.PI / 180;

// ---------- Çizim ----------
function masa(ctx, r) {
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.setLineDash([6, 6]); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 1.4); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(CX, CY, 5, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill();
  if (r) { const [x, y] = nokta(-2.3); kalem(ctx, [[CX, CY], [x, y]], TC.konum, 1.8, { kesik: [5, 4] }); etiket(ctx, `*r* = ${nb(r, "m")}`, (CX + x) / 2 - 4, (CY + y) / 2 + 4, TC.konum); }
}
function disk(ctx, x, y) { ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fillStyle = tebesir(ctx, TC.cisim, "yazi"); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2); }
const yay = (ctx, a0, a1, renk = alfaRenk(TC.cizgi, 0.8)) => { if (a1 > a0) kalem(ctx, Array.from({ length: 73 }, (_, i) => nokta(a0 + (a1 - a0) * i / 72)), renk, 2.4); };
const V = 15, F = 6;
const surat = (s) => 6 * s.r / s.T;
/** Topun bırakıldığı açıya göre hedefe en yakın geçişi (px). */
export function gecis(aci, s) { const [hx, hy] = hedef(s), [x, y] = nokta(aci * D2), tx = -Math.sin(aci * D2), ty = -Math.cos(aci * D2), b = Math.max((hx - x) * tx + (hy - y) * ty, 0); return Math.hypot(hx - x - b * tx, hy - y - b * ty); }
function hedef(s) { const [x, y] = nokta(s.a * D2); return [x - s.d * Math.sin(s.a * D2), y - s.d * Math.cos(s.a * D2)]; }

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Çemberde tut", formuller: ["*v* = 2π·*r* / *T*", "*a*ₘ = *v*² / *r*", "*F*ₘ = *m*·*v*² / *r*"],
  bolumler: [
    { ad: "Sürat", sayilar: [{ r: 2, T: 3 }, { r: 3, T: 2 }, { r: 2, T: 1.5 }, { r: 1.5, T: 3 }, { r: 2.5, T: 3 }],
      gorev: (s) => `Disk bir turu ${nb(s.T, "s")}'de tamamlasın: süratini ayarla (π = 3).`, dugme: "DÖNDÜR", basari: "Tam zamanında!", kart: [400, 80, 226],
      ipucu: (s) => ["Bir turda yol: 2π·*r*", `2·3·${say(s.r)} = ${nb(6 * s.r, "m")}`, "*v* = yol / *T*"], cozum: (s) => `*v* = 2·3·${say(s.r)} / ${say(s.T)} = ${nb(surat(s), "m/s")}`,
      ilk: () => 2, surukle: (y, px, py) => adimla((CY - py) / V, 0.5, 0.5, 11), sure: (y) => Math.min(6 * y.s.r / y.q, 9), iyi: (y) => Math.abs(y.q - surat(y.s)) < 0.3, fark: (y) => `Bir tur ${nb(6 * y.s.r / y.q, "s", 1)} sürdü`,
      sahne(ctx, w, y, u, o) {
        masa(ctx, y.s.r); const T = 6 * y.s.r / y.q, a = o.bitti ? 2 * Math.PI : 2 * Math.PI * u / Math.min(T, 9), [x, Y] = nokta(a);
        yay(ctx, 0, a); kalem(ctx, [[CX, CY], [x, Y]], TC.cizgi, 1.8); const L = y.q * V, ux = x - L * Math.sin(a), uy = Y - L * Math.cos(a); if (!o.bitti) ok(ctx, x, Y, ux, uy, TC.hiz, 4); disk(ctx, x, Y);
        if (o.hazir) { tutamak(ctx, ux, uy, o.nefes, TC.hiz); etiket(ctx, nb(y.q, "m/s"), ux + 22, uy, TC.hiz, "leading"); }
        etiket(ctx, `*t* = ${nb(o.hazir ? 0 : o.bitti ? T : u * T / Math.min(T, 9), "s", 1)}`, 500, 260, TC.cizgi); etiket(ctx, `istenen ${nb(y.s.T, "s")}`, 500, 292, TC.konum);
        return [x, Y];
      },
      okuma: (y, b) => [{ ad: "Yarıçap *r*", deger: say(y.s.r), birim: "m" }, { ad: "İstenen periyot", deger: say(y.s.T), birim: "s" }, { ad: "Gereken sürat", deger: b ? say(surat(y.s)) : "?", birim: "m/s" }] },
    { ad: "Kuvvet", sayilar: [{ m: 2, v: 4, r: 2 }, { m: 1, v: 6, r: 3 }, { m: 2, v: 3, r: 1.5 }, { m: 0.5, v: 8, r: 2 }, { m: 1, v: 5, r: 2.5 }],
      gorev: "Disk çemberden çıkmasın: ipin çekme kuvvetini ayarla.", dugme: "BIRAK", basari: "Çemberde kaldı!", kart: [400, 80, 226],
      ipucu: (s) => ["Merkeze doğru kuvvet:", "*F*ₘ = *m*·*v*² / *r*", `*v*² = ${s.v * s.v}`], cozum: (s) => `*F*ₘ = ${say(s.m)}·${s.v}² / ${say(s.r)} = ${nb(merkezcil(s), "N")}`,
      ilk: () => 4, surukle: (y, px) => adimla((CX + R - px) / F, 1, 1, 19), iyi: (y) => Math.abs(y.q - merkezcil(y.s)) < 0.6,
      sure(y) { y.veri = yolu(y.iyiMi = Math.abs(y.q - merkezcil(y.s)) < 0.6 ? 1 : y.q / merkezcil(y.s)); return y.veri.length / 314 * 4; }, fark: (y) => (y.q < merkezcil(y.s) ? "Kuvvet az: disk dışa gitti" : "Kuvvet fazla: disk içe girdi"),
      sahne(ctx, w, y, u, o) {
        const s = y.s; masa(ctx, s.r); etiket(ctx, `*m* = ${nb(s.m, "kg")},  *v* = ${nb(s.v, "m/s")}`, 24, 78, TC.cizgi, "leading");
        const l = o.hazir ? [[1, 0]] : y.veri, i = Math.min(Math.floor(u / 4 * 314), l.length - 1), c = l.slice(0, i + 1).map(([a, b]) => [CX + a * R, CY - b * R]), [x, Y] = c.at(-1); if (c.length > 1) kalem(ctx, c, alfaRenk(TC.cizgi, 0.8), 2.4);
        const q = Math.hypot(CX - x, CY - Y), nx = (CX - x) / q, ny = (CY - Y) / q; kalem(ctx, [[CX, CY], [x, Y]], alfaRenk(TC.cizgi, 0.6), 1.6);
        const [ox, oy] = i ? [l[i][0] - l[i - 1][0], -(l[i][1] - l[i - 1][1])] : [0, -1], ob = Math.hypot(ox, oy) || 1; ok(ctx, x, Y, x + ox / ob * s.v * 12, Y + oy / ob * s.v * 12, TC.hiz, 3.6);
        const fx = x + nx * y.q * F, fy = Y + ny * y.q * F; ok(ctx, x, Y, fx, fy, TC.kuvvet, 4.4); disk(ctx, x, Y);
        if (o.hazir) { tutamak(ctx, fx, fy, o.nefes, TC.kuvvet); etiket(ctx, `*F* = ${nb(y.q, "N")}`, fx, fy - 28, TC.kuvvet); }
        return [x, Y];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "Sürat *v*", deger: say(y.s.v), birim: "m/s" }, { ad: "Gereken *F*ₘ", deger: b ? say(merkezcil(y.s)) : "?", birim: "N" }] },
    { ad: "İpi bırak", sayilar: [{ a: -50, d: 270 }, { a: 20, d: 90 }, { a: 95, d: 170 }, { a: -20, d: 200 }, { a: 170, d: 95 }],
      gorev: "Disk halkaya gitsin: ip nerede bırakılmalı? Noktayı sürükle.", dugme: "BAŞLAT", basari: "Teğet doğrultuda!", kart: [400, 80, 226],
      ipucu: () => ["İp bırakılınca kuvvet kalkar", "Disk o anki hızıyla düz gider", "Hız çembere teğettir"], cozum: () => "Disk teğet boyunca düz gider: hız yarıçapa diktir",
      ilk: () => 60, surukle: (y, px, py) => Math.round(Math.atan2(CY - py, px - CX) / D2), sure: (y) => 2.6 + (y.s.d + 10) / 230, iyi: (y) => gecis(y.q, y.s) <= 17, fark: () => "Halkanın yanından geçti",
      sahne(ctx, w, y, u, o) {
        masa(ctx); const [hx, hy] = hedef(y.s); for (const r of [17, 8]) { ctx.beginPath(); ctx.arc(hx, hy, r, 0, 7); tebesirCiz(ctx, TC.konum, 2.4); }
        const A = y.q * D2, [qx, qy] = nokta(A), a = A - 1.8 * Math.PI * Math.max(1 - u / 2.6, 0), ic = (q) => { const X = qx - q * Math.sin(A), Z = qy - q * Math.cos(A); return X > 24 && X < 616 && Z > 62 && Z < 376; };
        let yol = Math.max(u - 2.6, 0) * 230; while (yol > 0 && !ic(yol)) yol -= 3; yol = Math.max(yol, 0); // çizimin dışına çıkmaz
        let [x, Y] = nokta(a), tx = -Math.sin(a), ty = -Math.cos(a); yay(ctx, A - 1.8 * Math.PI, a); if (yol) { kalem(ctx, [[qx, qy], [qx + tx * yol, qy + ty * yol]], TC.cizgi, 2.4); x = qx + tx * yol; Y = qy + ty * yol; } else kalem(ctx, [[CX, CY], [x, Y]], TC.cizgi, 1.8);
        if (o.bitti) kalem(ctx, [[CX, CY], [qx, qy]], alfaRenk(TC.konum, 0.8), 1.8, { kesik: [5, 4] });
        tutamak(ctx, qx, qy, o.nefes, TC.konum); if (o.hazir) etiket(ctx, "bırak", CX + (R - 44) * Math.cos(A), CY - (R - 44) * Math.sin(A), TC.konum);
        if (!o.bitti) ok(ctx, x, Y, x + tx * 52, Y + ty * 52, TC.hiz, 3.6); disk(ctx, x, Y); return [hx, hy];
      },
      okuma: (y, b) => [{ ad: "Dönme yönü", deger: "saatin tersi", birim: "" }, { ad: "Halkaya en yakın geçiş", deger: b ? (gecis(y.q, y.s) <= 17 ? "içinden" : "dışından") : "?", birim: "" }] },
  ],
  serbest: { ad: "Serbest",
    ayarlar: [{ id: "radius", ad: "Yarıçap *r*", min: 0.2, max: 1, adim: 0.1, varsayilan: 0.5, birim: "m", ondalik: 1 }, { id: "period", ad: "Periyot *T*", min: 0.5, max: 3, adim: 0.1, varsayilan: 1, birim: "s", ondalik: 1 }, { id: "mass", ad: "Kütle *m*", min: 0.1, max: 1, adim: 0.1, varsayilan: 0.5, birim: "kg", ondalik: 1 }],
    okuma(d) { const { v, a, F: f } = serbestHesap(d); return [{ ad: "Sürat *v*", deger: say(v), birim: "m/s" }, { ad: "Merkezcil ivme *a*ₘ", deger: say(a), birim: "m/s²" }, { ad: "Merkezcil kuvvet *F*ₘ", deger: say(f), birim: "N" }]; },
    sahne(ctx, w, d, t) {
      const { r, T, v, F: f } = serbestHesap(d), pr = 50 + 100 * r, a = 0.6 + 2 * Math.PI * t / T, x = CX + pr * Math.cos(a), y = CY - pr * Math.sin(a), q = (L) => 26 + 74 * Math.min(L, 1);
      ctx.beginPath(); ctx.arc(CX, CY, pr, 0, 7); ctx.setLineDash([6, 6]); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.5), 1.4); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(CX, CY, 5, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill();
      for (let i = 1; i < 14; i++) saydam(ctx, 0.5 * (1 - i / 14), () => { const k = a - i * 0.07; ctx.beginPath(); ctx.arc(CX + pr * Math.cos(k), CY - pr * Math.sin(k), 3, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill(); });
      kalem(ctx, [[CX, CY], [x, y]], TC.cizgi, 1.8); const Lv = q(v / 8), Lf = Math.min(q(f / 20), pr - 8);
      ok(ctx, x, y, x - Lv * Math.sin(a), y - Lv * Math.cos(a), TC.hiz, 4); ok(ctx, x, y, x - Lf * Math.cos(a), y + Lf * Math.sin(a), TC.kuvvet, 4.4); disk(ctx, x, y);
      etiket(ctx, `*v* = ${nb(v, "m/s")}`, 616, 170, TC.hiz, "trailing"); etiket(ctx, `*F*ₘ = ${nb(f, "N")}`, 616, 206, TC.kuvvet, "trailing"); etiket(ctx, `*r* = ${nb(r, "m")}`, 616, 242, TC.konum, "trailing");
    } },
});
export function serbestHesap(d) { const r = d.radius ?? 0.5, T = d.period ?? 1, m = d.mass ?? 0.5, v = 2 * Math.PI * r / T, a = v * v / r; return { r, T, m, v, a, F: m * a }; }
