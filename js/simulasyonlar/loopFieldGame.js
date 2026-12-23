// "Çemberin merkezi" oyunu (11. sınıf, Manyetik Alan, ek bilgi; web'e özel, 2026-12-23): çemberin yarıçapı, yayın açısı, düz tel ile çemberin bileşkesi.
// B = 2πk·N·I/r·α/360; π = 3, I amper, r cm alınınca B = 60·N·I/r·α/360 (μT). Düz tel: B = 20·I/d (μT).
import { TC, kalem, ok, etiket, alfaRenk, olcuYatay } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, sayfaya, otur } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const cember = (N, I, r, aci = 360) => 60 * N * I / r * aci / 360;
export const yaricap = (N, I, B) => 60 * N * I / B;
export const yayAcisi = (I, r, B) => 360 * B * r / (60 * I);
export const telUzakligi = (I1, r, I2) => r * I2 / (3 * I1);   // 60·I₁/r = 20·I₂/d

// ---------- Çizim ----------
const uT = (v, b = 1) => nb(v, "μT", b), CX = 400, CY = 222, nk = (x, y, r, a) => [x + r * Math.cos(a), y - r * Math.sin(a)];
function halka(ctx, x, y, r, a0, a1, kal = 5) { const n = Math.max(Math.round(Math.abs(a1 - a0) * 24), 6); kalem(ctx, Array.from({ length: n + 1 }, (_, i) => nk(x, y, r, a0 + (a1 - a0) * i / n)), TC.cisim, kal); }
/** Çember üstünde akım okları (saat yönünün tersi). */
function akimlar(ctx, x, y, r, a1, u) { const n = Math.max(Math.round(a1 / (Math.PI / 2)), 1); for (let i = 0; i < n; i++) { const a = (a1 * (i + 0.5) / n + (a1 > 6.2 ? u * 0.4 : 0)) % (a1 || 1), b = a + 12 / r; ok(ctx, ...nk(x, y, r, a - 12 / r), ...nk(x, y, r, b), AKIM, 4); } }
function merkez(ctx, x, y, buyukluk, isaret) { const r = Math.min(8 + 12 * Math.sqrt(buyukluk), 30); if (buyukluk > 0.02) sayfaya(ctx, x, y, isaret, r, ALAN); else { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill(); } }

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Çemberin merkezi", formuller: ["*B* = 2π·*k*·*N*·*I* / *r* · *α*/360", "π = 3 ve *r* cm ise *B* = 60·*N*·*I* / *r* · *α*/360 (μT)", "Düz tel: *B* = 20·*I* / *d* (μT)"],
  bolumler: [
    { ad: "Çember", sayilar: [{ N: 1, I: 2, B: 20 }, { N: 1, I: 3, B: 45 }, { N: 2, I: 1, B: 15 }, { N: 5, I: 1, B: 60 }, { N: 3, I: 2, B: 45 }],
      gorev: (s) => `Merkezde ${uT(s.B)} olsun: çemberi kenarından çek.`, dugme: "AKIM VER", basari: "Doğru yarıçap!", kart: [24, 214, 230],
      ipucu: (s) => ["*r* = 60·*N*·*I* / *B*", `60·${s.N}·${s.I} = ${60 * s.N * s.I}`, `*r* = ${60 * s.N * s.I} / ${s.B}`], cozum: (s) => `*r* = 60·${s.N}·${s.I} / ${s.B} = ${nb(yaricap(s.N, s.I, s.B), "cm")}`,
      ilk: () => 2.5, surukle: (y, px, py) => adimla(Math.hypot(px - CX, py - CY) / 17, 0.1, 2, 9), sure: (y) => otur(y, yaricap(y.s.N, y.s.I, y.s.B), 1.8, 0.16), iyi: (y) => Math.abs(y.q - yaricap(y.s.N, y.s.I, y.s.B)) <= 0.16,
      fark: (y) => `${uT(cember(y.s.N, y.s.I, y.q))} oldu: ${y.q > yaricap(y.s.N, y.s.I, y.s.B) ? "büyük" : "küçük"} çember`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, r = 17 * y.q, B = cember(s.N, s.I, y.q), p = Math.min(u / 1.2, 1);
        for (let i = 0; i < s.N; i++) halka(ctx, CX, CY, r - 3.5 * i, 0, 2 * Math.PI, s.N > 1 ? 2.4 : 5); if (!o.hazir) akimlar(ctx, CX, CY, r, 2 * Math.PI, u);
        kalem(ctx, [[CX, CY], [CX + r, CY]], ALAN, 1.8, { kesik: [6, 5] }); if (o.hazir) tutamak(ctx, CX + r, CY, o.nefes, ALAN); merkez(ctx, CX, CY, o.hazir ? 0 : B / s.B * p, 1);
        [[`*N* = ${s.N},  *I* = ${nb(s.I, "A")}`, AKIM], [`istenen ${uT(s.B)}`, ALAN], [`*r* = ${nb(y.q, "cm", 1)}`, ALAN]].forEach(([m, c], i) => etiket(ctx, m, 24, 92 + 32 * i, c, "leading")); if (!o.hazir) etiket(ctx, `*B* = ${uT(B * p)}`, 24, 188, TC.cizgi, "leading");
        return [CX, CY];
      },
      okuma: (y, b) => [{ ad: "Akım *I*", deger: say(y.s.I), birim: "A" }, { ad: "Yarıçap *r*", deger: say(y.q, 1), birim: "cm" }, { ad: "Merkezde *B*", deger: b ? say(cember(y.s.N, y.s.I, y.q), 1) : "?", birim: "μT" }] },
    { ad: "Yay", sayilar: [{ I: 6, r: 6, B: 30 }, { I: 4, r: 6, B: 10 }, { I: 3, r: 3, B: 45 }, { I: 8, r: 8, B: 20 }, { I: 6, r: 4, B: 15 }],
      gorev: (s) => `Merkezde ${uT(s.B)} olsun: yayın ucunu çekip açısını ayarla.`, dugme: "AKIM VER", basari: "Doğru açı!", kart: [24, 214, 230],
      ipucu: (s) => [`Tam çember: ${uT(cember(1, s.I, s.r))}`, "*B* açıyla orantılı", `*α* / 360 = ${s.B} / ${say(cember(1, s.I, s.r))}`], cozum: (s) => `*α* = 360·${s.B} / ${say(cember(1, s.I, s.r))} = ${say(yayAcisi(s.I, s.r, s.B))}°`,
      ilk: () => 40, surukle(y, px, py) { let a = Math.atan2(CY - py, px - CX) * 180 / Math.PI; if (a < 0) a += 360; if (y.q > 300 && a < 60) a = 360; if (y.q < 60 && a > 300) a = 15; return adimla(a, 5, 15, 360); }, sure: (y) => otur(y, yayAcisi(y.s.I, y.s.r, y.s.B), 1.8, 5.1), iyi: (y) => Math.abs(y.q - yayAcisi(y.s.I, y.s.r, y.s.B)) <= 5.1,
      fark: (y) => `${uT(cember(1, y.s.I, y.s.r, y.q))} oldu: yay ${y.q > yayAcisi(y.s.I, y.s.r, y.s.B) ? "uzun" : "kısa"}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, r = 17 * s.r, a = y.q * Math.PI / 180, B = cember(1, s.I, s.r, y.q), p = Math.min(u / 1.2, 1), uc = nk(CX, CY, r, a);
        halka(ctx, CX, CY, r, 0, 2 * Math.PI, 1); kalem(ctx, [[CX + r, CY], [CX, CY], uc], alfaRenk(TC.cisim, 0.75), 2, { kesik: [6, 5] }); halka(ctx, CX, CY, r, 0, a, 6);
        kalem(ctx, Array.from({ length: 25 }, (_, i) => nk(CX, CY, 38, a * i / 24)), ALAN, 1.8); etiket(ctx, `*α* = ${say(y.q)}°`, ...nk(CX, CY, y.q > 340 ? 62 : r + 44, a / 2), ALAN);
        if (!o.hazir) akimlar(ctx, CX, CY, r, a, u); else tutamak(ctx, ...uc, o.nefes, ALAN); merkez(ctx, CX, CY, o.hazir ? 0 : B / s.B * p * 0.6, 1);
        [[`*I* = ${nb(s.I, "A")},  *r* = ${nb(s.r, "cm")}`, AKIM], [`istenen ${uT(s.B)}`, ALAN]].forEach(([m, c], i) => etiket(ctx, m, 24, 92 + 32 * i, c, "leading")); if (!o.hazir) etiket(ctx, `*B* = ${uT(B * p)}`, 24, 156, TC.cizgi, "leading");
        return [CX, CY];
      },
      okuma: (y, b) => [{ ad: "Yarıçap *r*", deger: say(y.s.r), birim: "cm" }, { ad: "Açı *α*", deger: say(y.q), birim: "°" }, { ad: "Merkezde *B*", deger: b ? say(cember(1, y.s.I, y.s.r, y.q), 1) : "?", birim: "μT" }] },
    { ad: "Tel ve çember", sayilar: [{ I1: 1, I2: 6, r: 3 }, { I1: 2, I2: 9, r: 4 }, { I1: 1, I2: 4, r: 6 }, { I1: 2, I2: 10, r: 3 }, { I1: 1, I2: 5, r: 3 }],
      gorev: "Merkezde alan sıfır olsun: düz teli doğru uzaklığa sürükle.", dugme: "AKIM VER", basari: "Alanlar birbirini götürdü!", kart: [402, 66, 224],
      ipucu: (s) => ["Çember ⊙, düz tel ⊗", `Çember: ${uT(cember(1, s.I1, s.r))}`, `20·${s.I2} / *d* = ${say(cember(1, s.I1, s.r))}`], cozum: (s) => `60·${s.I1}/${s.r} = 20·${s.I2}/*d*  →  *d* = ${say(20 * s.I2)} / ${say(cember(1, s.I1, s.r))} = ${nb(telUzakligi(s.I1, s.r, s.I2), "cm")}`,
      ilk: (s) => (telUzakligi(s.I1, s.r, s.I2) > 9 ? 7.5 : 11), surukle: (y, px) => adimla((px - 160) / 22, 0.1, y.s.r + 0.6, 12), sure: (y) => otur(y, telUzakligi(y.s.I1, y.s.r, y.s.I2), 1.8, 0.16), iyi: (y) => Math.abs(y.q - telUzakligi(y.s.I1, y.s.r, y.s.I2)) <= 0.16,
      fark: (y) => (y.q > telUzakligi(y.s.I1, y.s.r, y.s.I2) ? "Tel uzak: çemberin alanı büyük" : "Tel yakın: telin alanı büyük"),
      sahne(ctx, w, y, u, o) {
        // çember saat yönünün tersinde: merkezde ⊙; sağdaki telin akımı aşağı: solunda ⊗
        const s = y.s, x = 160, r = 22 * s.r, X = x + 22 * y.q, b1 = cember(1, s.I1, s.r), b2 = 20 * s.I2 / y.q, p = Math.min(u / 1.2, 1), n = b1 - b2;
        halka(ctx, x, CY, r, 0, 2 * Math.PI, 5); kalem(ctx, [[X, 74], [X, 372]], TC.cisim, 5); if (!o.hazir) { akimlar(ctx, x, CY, r, 2 * Math.PI, u); }
        for (const q of [110, 330]) ok(ctx, X, q - 14, X, q + 14, AKIM, 4); ok(ctx, ...nk(x, CY, r, 2.2), ...nk(x, CY, r, 2.2 + 24 / r), AKIM, 4);
        olcuYatay(ctx, CY + 34, x, X, ALAN); etiket(ctx, `*d* = ${nb(y.q, "cm", 1)}`, (x + X) / 2, CY + 56, ALAN); if (o.hazir) tutamak(ctx, X, CY, 4 + o.nefes, ALAN);
        merkez(ctx, x, CY, o.hazir || Math.abs(n) < 0.05 ? 0 : Math.abs(n) / b1 * p, n);
        etiket(ctx, `*I*₁ = ${nb(s.I1, "A")},  *r* = ${nb(s.r, "cm")}`, 622, 262, AKIM, "trailing"); etiket(ctx, `*I*₂ = ${nb(s.I2, "A")}`, X + 18, 330, AKIM, "leading");
        if (!o.hazir) { etiket(ctx, `çember ⊙ ${uT(b1 * p)}`, 622, 200, ALAN, "trailing"); etiket(ctx, `tel ⊗ ${uT(b2 * p)}`, 622, 230, ALAN, "trailing"); }
        return [x, CY];
      },
      okuma: (y, b) => [{ ad: "Telin uzaklığı *d*", deger: say(y.q, 1), birim: "cm" }, { ad: "Çemberin alanı", deger: b ? say(cember(1, y.s.I1, y.s.r), 1) : "?", birim: "μT" }, { ad: "Telin alanı", deger: b ? say(20 * y.s.I2 / y.q, 1) : "?", birim: "μT" }] },
  ],
});
