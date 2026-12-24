// "Sürtünmeyi hesapla" oyunu (11. sınıf, Sürtünme Kuvveti; web'e özel, 2026-12-23): kayan sandığın hızı ve durma yeri, en büyük
// statik sürtünme, sabit hızla çekme, kamyonette kaymayan koli. g = 10 m/s², hava direnci yok.
import { TC, tebesirCiz, tebesir, kalem, ok, etiket, kutu, saydam, alfaRenk, ipucuYeri } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const G = 10, Y0 = 316, PX = 16, X0 = 74;
// ---------- Fizik ----------
export const durma = (v, mu) => v * v / (2 * mu * G);
const ex = (x) => X0 + x * PX;

function yer(ctx, w, olcek = true) {
  kalem(ctx, [[12, Y0], [w - 12, Y0]], TC.cizgi, 2);
  for (let x = 18; x < w - 12; x += 11) kalem(ctx, [[x, Y0], [x - 7, Y0 + 8]], alfaRenk(TC.cizgi, 0.5), 1);
  if (olcek) for (let x = 0; x <= 30; x += 10) { kalem(ctx, [[ex(x), Y0 - 5], [ex(x), Y0 + 5]], TC.cizgi, 1.6); etiket(ctx, x ? nb(x, "m") : "0", ex(x), Y0 + 26, TC.soluk); }
}
function sandik(ctx, x, m, b = 46, h = 36, y = Y0) { // x: ön (sağ) kenar
  kutu(ctx, x - b, y - h, b, h, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.22) });
  if (m) etiket(ctx, nb(m, "kg"), x - b / 2, y - h - 16, TC.cizgi);
}
function bayrak(ctx, x, etk, renk = TC.konum) {
  kalem(ctx, [[x, Y0], [x, Y0 - 86]], renk, 2.6); ctx.beginPath(); ctx.moveTo(x, Y0 - 86); ctx.lineTo(x + 26, Y0 - 76); ctx.lineTo(x, Y0 - 66); ctx.closePath();
  ctx.fillStyle = tebesir(ctx, alfaRenk(renk, 0.65), "yazi"); ctx.fill(); tebesirCiz(ctx, renk, 1.6); etiket(ctx, etk, x, Y0 - 102, renk);
}
const kosul = (ctx, metin) => etiket(ctx, metin, 24, 78, TC.surtunme, "leading");

/** Kayan ve duran sandık (bölüm 1–2). */
function kayma(ctx, v, mu, u) {
  const a = mu * G, T = v / a, t = Math.min(u, T), x = v * t - a * t * t / 2;
  kalem(ctx, [[ex(0), Y0 - 18], [ex(durma(v, mu)), Y0 - 18]], alfaRenk(TC.cizgi, u ? 0.3 : 0), 1.2, { kesik: [4, 5] });
  for (let i = 0; i * 0.4 < t; i++) { const q = i * 0.4; saydam(ctx, 0.3, () => sandik(ctx, ex(v * q - a * q * q / 2))); }
  sandik(ctx, ex(x));
  if (u && t < T) { ok(ctx, ex(x) + 4, Y0 - 24, ex(x) + 4 + (v - a * t) * 7, Y0 - 24, TC.hiz, 3.6); ok(ctx, ex(x) - 50, Y0 - 8, ex(x) - 50 - a * 7, Y0 - 8, TC.surtunme, 3.4); }
  return x;
}
const F_PX = 5;
const mu = (s) => `*k* = ${say(s.mu)}`;

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Sürtünme", formuller: ["*f*ₖ = *k*ₖ·*N*", "*f*ₛ ≤ *k*ₛ·*N*", "*F*ₙₑₜ = *m*·*a*"],
  bolumler: [
    { ad: "Hızı bul", sayilar: [{ mu: 0.2, d: 16, v: 8 }, { mu: 0.5, d: 10, v: 10 }, { mu: 0.4, d: 8, v: 8 }, { mu: 0.2, d: 9, v: 6 }, { mu: 0.3, d: 24, v: 12 }],
      gorev: "Sandık kayıp tam bayrakta dursun: ilk hızını ayarla.", dugme: "BIRAK", basari: "Tam bayrakta durdu!",
      ipucu: (s) => ["Yavaşlatan yalnız sürtünme:", `*a* = *k*·*g* = ${nb(s.mu * G, "m/s²")}`, "*v*² = 2·*a*·*x*"], cozum: (s) => `*a* = ${nb(s.mu * G, "m/s²")},  *v*² = 2·${say(s.mu * G)}·${s.d} = ${s.v * s.v},  *v* = ${nb(s.v, "m/s")}`,
      ilk: () => 4, surukle: (y, px) => adimla((px - X0 - 4) / 9, 0.5, 1, 16), sure: (y) => y.q / (y.s.mu * G) + 0.2, iyi: (y) => Math.abs(y.q - y.s.v) < 0.3,
      fark: (y) => `${nb(Math.abs(durma(y.q, y.s.mu) - y.s.d), "m", 1)} ${durma(y.q, y.s.mu) > y.s.d ? "ileride" : "geride"} durdu`,
      sahne(ctx, w, y, u, o) {
        yer(ctx, w); kosul(ctx, mu(y.s)); bayrak(ctx, ex(y.s.d), nb(y.s.d, "m")); kayma(ctx, y.q, y.s.mu, u);
        if (o.hazir) { const x = ex(0) + 4 + y.q * 9; ok(ctx, ex(0) + 4, Y0 - 18, x, Y0 - 18, TC.hiz, 4); tutamak(ctx, x, Y0 - 18, o.nefes, TC.hiz); etiket(ctx, nb(y.q, "m/s"), x + 20, Y0 - 40, TC.hiz, "leading"); }
        return [ex(y.s.d), Y0 - 18];
      },
      okuma: (y, b) => [{ ad: "*k*ₖ", deger: say(y.s.mu), birim: "" }, { ad: "Bayrak", deger: say(y.s.d), birim: "m" }, { ad: "Durma yolu", deger: b ? say(durma(y.q, y.s.mu), 1) : "?", birim: "m" }] },
    { ad: "Nerede durur?", sayilar: [{ v: 10, mu: 0.5 }, { v: 8, mu: 0.2 }, { v: 12, mu: 0.4 }, { v: 6, mu: 0.3 }, { v: 12, mu: 0.3 }],
      gorev: "Sandık nerede durur? Bayrağı oraya sürükle.", dugme: "BIRAK", basari: "Doğru hesap!",
      ipucu: (s) => [`*a* = *k*·*g* = ${nb(s.mu * G, "m/s²")}`, "Durunca *v* = 0", "*x* = *v*² / (2·*a*)"], cozum: (s) => `*x* = ${s.v}² / (2·${say(s.mu * G)}) = ${nb(durma(s.v, s.mu), "m")}`,
      ilk: () => 4, surukle: (y, px) => adimla((px - X0) / PX, 0.5, 2, 31), sure: (y) => y.s.v / (y.s.mu * G) + 0.2, iyi: (y) => Math.abs(y.q - durma(y.s.v, y.s.mu)) <= 0.5,
      fark: (y) => { const f = durma(y.s.v, y.s.mu) - y.q; return `Bayrağın ${nb(Math.abs(f), "m", 1)} ${f > 0 ? "ilerisinde" : "gerisinde"}`; },
      sahne(ctx, w, y, u, o) {
        yer(ctx, w); kosul(ctx, mu(y.s)); bayrak(ctx, ex(y.q), nb(y.q, "m")); kayma(ctx, y.s.v, y.s.mu, u);
        if (o.hazir) { ipucuYeri(ctx, ex(y.q) + 26, Y0 - 50); const x = ex(0) + 4 + y.s.v * 9; ok(ctx, ex(0) + 4, Y0 - 18, x, Y0 - 18, TC.hiz, 4); etiket(ctx, nb(y.s.v, "m/s"), X0 - 30, Y0 - 56, TC.hiz, "leading"); for (const k of [-1, 1]) ok(ctx, ex(y.q) + k * 34, Y0 - 104, ex(y.q) + k * (54 + o.nefes), Y0 - 104, alfaRenk(TC.konum, 0.75), 2); }
        return [ex(y.q), Y0 - 18];
      },
      okuma: (y, b) => [{ ad: "İlk hız *v*", deger: say(y.s.v), birim: "m/s" }, { ad: "*k*ₖ", deger: say(y.s.mu), birim: "" }, { ad: "Durma yolu", deger: b ? say(durma(y.s.v, y.s.mu), 1) : "?", birim: "m" }] },
    { ad: "Kıpırdatma", sayilar: [{ m: 4, mu: 0.5 }, { m: 3, mu: 0.6 }, { m: 6, mu: 0.5 }, { m: 8, mu: 0.3 }, { m: 10, mu: 0.25 }],
      gorev: "Sandığı kaydırmayan en büyük kuvveti bul.", dugme: "ÇEK", basari: "Tam sınırda!",
      ipucu: (s) => [`*N* = *m*·*g* = ${nb(s.m * G, "N")}`, "*f*ₛ çeken kuvvet kadar büyür", "ama en çok *k*ₛ·*N* olur"], cozum: (s) => `*f*ₛ en çok = ${say(s.mu)}·${say(s.m * G)} = ${nb(s.mu * s.m * G, "N")}`,
      ilk: () => 8, surukle: (y, px) => adimla((px - 254) / F_PX, 1, 1, 45), sure: () => 2.8, iyi: (y) => Math.abs(y.q - y.s.mu * y.s.m * G) < 0.6,
      fark: (y) => { const f = y.q - y.s.mu * y.s.m * G; return f > 0 ? "Sandık kaydı!" : `${nb(-f, "N", 1)} daha dayanırdı`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, sinir = s.mu * s.m * G, F = o.hazir ? y.q : Math.min(u / 1.6, 1) * y.q, kay = y.q > sinir + 1e-9, t = kay ? Math.max(u - 1.6, 0) : 0, x = 250 + 60 * t * t;
        yer(ctx, w, false); kosul(ctx, `*k*ₛ = ${say(s.mu)}`); sandik(ctx, x, s.m, 84, 62);
        ok(ctx, x + 4, Y0 - 34, x + 4 + F * F_PX, Y0 - 34, TC.kuvvet, 4.4); etiket(ctx, `*F* = ${nb(F, "N", 0)}`, x + 4 + F * F_PX + 20, Y0 - (o.hazir ? 62 : 34), TC.kuvvet, "leading");
        if (o.hazir) tutamak(ctx, x + 4 + F * F_PX, Y0 - 34, o.nefes, TC.kuvvet);
        else { const f = Math.min(F, sinir) * (t > 0 ? 0.8 : 1); ok(ctx, x - 88, Y0 - 12, x - 88 - Math.min(f * F_PX, 150), Y0 - 12, TC.surtunme, 4); etiket(ctx, `*f* = ${nb(f, "N", 0)}`, x - 92, Y0 - 38, TC.surtunme, "trailing"); }
        return [x - 42, Y0 - 32];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "*k*ₛ", deger: say(y.s.mu), birim: "" }, { ad: "En büyük *f*ₛ", deger: b ? say(y.s.mu * y.s.m * G) : "?", birim: "N" }] },
    { ad: "Sabit hız", sayilar: [{ m: 5, mu: 0.3 }, { m: 4, mu: 0.25 }, { m: 10, mu: 0.2 }, { m: 6, mu: 0.4 }],
      gorev: "Kayan sandığın hızı değişmesin: çeken kuvveti ayarla.", dugme: "ÇEK", basari: "Hız hiç değişmedi!",
      ipucu: (s) => ["Hız sabitse net kuvvet sıfır", "*F* = *f*ₖ = *k*ₖ·*N*", `*N* = ${nb(s.m * G, "N")}`], cozum: (s) => `*F* = *f*ₖ = ${say(s.mu)}·${say(s.m * G)} = ${nb(s.mu * s.m * G, "N")}: net kuvvet sıfır`,
      ilk: () => 5, surukle: (y, px) => adimla((px - ex(0) - 4) / 8, 1, 1, 40), iyi: (y) => Math.abs(y.q - y.s.mu * y.s.m * G) < 0.6,
      sure(y) { const a = (y.q - y.s.mu * y.s.m * G) / y.s.m; let t = 0; while (t < 4 && 4 * t + a * t * t / 2 < 27 && 4 + a * t > 0) t += 0.01; return t; },
      fark: (y) => { const a = (y.q - y.s.mu * y.s.m * G) / y.s.m; return `Sandık ${a > 0 ? "hızlandı" : "yavaşladı"}`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, a = (y.q - s.mu * s.m * G) / s.m, x = (t) => ex(4 * t + a * t * t / 2);
        yer(ctx, w); kosul(ctx, `*k*ₖ = ${say(s.mu)}`);
        for (let q = 0; q < u - 0.05; q += 0.5) saydam(ctx, 0.3, () => sandik(ctx, x(q)));
        const X = x(u), v = Math.max(4 + a * u, 0); sandik(ctx, X, s.m);
        const fx = X + 4 + y.q * (o.hazir ? 8 : 3); ok(ctx, X + 4, Y0 - 18, fx, Y0 - 18, TC.kuvvet, 4);
        if (o.hazir) { tutamak(ctx, fx, Y0 - 18, o.nefes, TC.kuvvet); etiket(ctx, `*F* = ${nb(y.q, "N")}`, fx + 20, Y0 - 40, TC.kuvvet, "leading"); }
        else ok(ctx, X - 50, Y0 - 8, X - 50 - s.mu * s.m * G * 3, Y0 - 8, TC.surtunme, 3.4);
        ok(ctx, X - 23, Y0 - 84, X - 23 + v * 9, Y0 - 84, TC.hiz, 3.4); etiket(ctx, `*v* = ${nb(v, "m/s", 1)}`, X - 23, Y0 - 106, TC.hiz, X > 480 ? "trailing" : "leading");
        return [X - 23, Y0 - 18];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "*k*ₖ", deger: say(y.s.mu), birim: "" }, { ad: "Sürtünme *f*ₖ", deger: b ? say(y.s.mu * y.s.m * G) : "?", birim: "N" }] },
    { ad: "Kamyonet", sayilar: [{ mu: 0.4 }, { mu: 0.3 }, { mu: 0.5 }, { mu: 0.25 }],
      gorev: "Koli kaymadan en büyük ivmeyle kalk.", dugme: "KALK", basari: "Koli yerinden oynamadı!",
      ipucu: () => ["Koliyi hızlandıran sürtünmedir", "*f*ₛ = *m*·*a*, en çok *k*ₛ·*m*·*g*", "Kütle sadeleşir"], cozum: (s) => `*a* en çok = *k*ₛ·*g* = ${say(s.mu)}·10 = ${nb(s.mu * G, "m/s²")}`,
      ilk: () => 1, surukle: (y, px) => adimla((px - 214) / 24, 0.5, 0.5, 8), sure: (y) => Math.min(2.4, Math.sqrt(2 * 20 / y.q)), iyi: (y) => Math.abs(y.q - y.s.mu * G) < 0.3,
      fark: (y) => (y.q > y.s.mu * G ? "Koli geriye kaydı!" : "Daha hızlı kalkabilirdin"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, X = 30 + y.q * u * u / 2 * PX, kay = Math.min(Math.max(y.q - s.mu * G, 0) * u * u / 2 * PX, 52), Y = Y0 - 44;
        yer(ctx, w, false); kosul(ctx, `*k*ₛ = ${say(s.mu)}`);
        kutu(ctx, X, Y, 124, 12); kutu(ctx, X + 124, Y - 46, 56, 58, { r: 8 }); kutu(ctx, X + 142, Y - 38, 30, 22, { kal: 1.5 });
        for (const k of [30, 146]) { ctx.beginPath(); ctx.arc(X + k, Y0 - 17, 16, 0, 7); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.4); const q = (X - 30) / 16; kalem(ctx, [[X + k - 12 * Math.cos(q), Y0 - 17 - 12 * Math.sin(q)], [X + k + 12 * Math.cos(q), Y0 - 17 + 12 * Math.sin(q)]], TC.cizgi, 1.4); }
        const kx = X + 100 - kay; if (kay > 1) { ctx.beginPath(); ctx.rect(X + 58, Y - 34, 42, 34); ctx.setLineDash([4, 4]); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.6), 1.3); ctx.setLineDash([]); }
        sandik(ctx, kx, 0, 42, 34, Y);
        if (!o.hazir) { ok(ctx, kx - 21, Y - 48, kx - 21 + Math.min(y.q, s.mu * G) * 12, Y - 48, TC.surtunme, 3.6); etiket(ctx, "*f*", kx - 21, Y - 70, TC.surtunme); }
        const ax = X + 184, au = ax + y.q * 24; if (o.hazir || !o.bitti) ok(ctx, ax, Y - 16, o.hazir ? au : ax + y.q * 10, Y - 16, TC.ivme, 4);
        if (o.hazir) { tutamak(ctx, au, Y - 16, o.nefes, TC.ivme); etiket(ctx, `*a* = ${nb(y.q, "m/s²")}`, ax + 8, Y - 48, TC.ivme, "leading"); }
        return [kx - 21, Y - 17];
      },
      okuma: (y, b) => [{ ad: "*k*ₛ", deger: say(y.s.mu), birim: "" }, { ad: "Seçilen ivme", deger: say(y.q), birim: "m/s²" }, { ad: "En büyük ivme", deger: b ? say(y.s.mu * G) : "?", birim: "m/s²" }] },
    { ad: "Eğik düzlem", sayilar: [{ mu: 0.75, a: 37 }, { mu: 1, a: 45 }, { mu: 0.58, a: 30 }, { mu: 1.33, a: 53 }],
      gorev: "Kutu hangi açıda kaymaya başlar? Tahtayı oraya kaldır.", dugme: "DENE", basari: "Tam kayma sınırı!",
      ipucu: (s) => ["*m*·*g*·sin *θ* = *k*·*m*·*g*·cos *θ*", `tan *θ* = *k* = ${say(s.mu)}`, "tan 30° ≈ 0,58;  tan 37° = 0,75"], cozum: (s) => `tan *θ* = *k* = ${say(s.mu)}  →  *θ* = ${s.a}°`,
      ilk: () => 12, surukle: (y, px, py) => adimla(Math.atan2(Y0 - py, Math.max(px - 120, 1)) * 180 / Math.PI, 1, 3, 65), sure: () => 2.4, iyi: (y) => Math.abs(y.q - y.s.a) <= 1.01,
      fark: (y) => (y.q > y.s.a ? "Çoktan kaymaya başladı!" : "Daha dik olabilirdi"),
      sahne(ctx, w, y, u, o) {
        const a = y.q * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), L = 262, iv = !o.iyi && y.q > y.s.a + 1.01 ? G * (s - y.s.mu * c) * 40 : 0, d = Math.max(170 - iv * u * u / 2, 30), P = (q, h) => [120 + q * c - h * s, Y0 - q * s - h * c];
        yer(ctx, w, false); kosul(ctx, `*k*ₛ = ${say(y.s.mu)}`); kalem(ctx, [P(0, 0), P(L, 0)], TC.cizgi, 5); ctx.beginPath(); ctx.arc(120, Y0, 56, -a, 0); tebesirCiz(ctx, TC.konum, 2); etiket(ctx, `${y.q}°`, 204, Y0 - 16, TC.konum);
        const [bx, by] = P(d, 3); ctx.save(); ctx.translate(bx, by); ctx.rotate(-a); kutu(ctx, -26, -38, 52, 38, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.22) }); ctx.restore();
        if (!o.hazir) { const [fx, fy] = P(d + 30, 14), f = Math.min(s, y.s.mu * c) * 70; ok(ctx, fx, fy, fx + f * c, fy - f * s, TC.surtunme, 3.6); const [gx, gy] = P(d - 30, 14); ok(ctx, gx, gy, gx - s * 70 * c, gy + s * 70 * s, TC.kuvvet, 3.6); }
        const [tx, ty] = P(L, 0); if (o.hazir) tutamak(ctx, tx, ty, o.nefes, TC.konum); return P(d, 20);
      },
      okuma: (y, b) => [{ ad: "*k*ₛ", deger: say(y.s.mu), birim: "" }, { ad: "Seçilen açı", deger: String(y.q), birim: "°" }, { ad: "Kayma açısı", deger: b ? String(y.s.a) : "?", birim: "°" }] },
    { ad: "Duvar", sayilar: [{ m: 2, mu: 0.5 }, { m: 1, mu: 0.25 }, { m: 3, mu: 0.6 }, { m: 4, mu: 0.8 }, { m: 3, mu: 0.5 }],
      gorev: "Kutuyu düşürmeyen en küçük kuvvetle bastır.", dugme: "TUT", basari: "Tam yetti!", kart: [302, 66, 324],
      ipucu: (s) => ["Duvarda *N* = *F*", "Sürtünme ağırlığı dengeler", `${say(s.mu)}·*F* = ${nb(s.m * G, "N")}`], cozum: (s) => `*k*·*F* = *m*·*g*  →  *F* = ${say(s.m * G)} / ${say(s.mu)} = ${nb(s.m * G / s.mu, "N")}`,
      ilk: () => 15, surukle: (y, px) => adimla((206 - px) / 2.2, 1, 5, 80), sure: () => 1.8, iyi: (y) => Math.abs(y.q - y.s.m * G / y.s.mu) < 0.6,
      fark: (y) => { const f = y.q - y.s.m * G / y.s.mu; return f < 0 ? "Kutu aşağı kaydı!" : `Durdu, ama ${nb(f, "N")} fazla bastın`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, kay = Math.max(G - s.mu * y.q / s.m, 0), Y = 170 + (o.iyi || kay < 0.05 ? 0 : Math.min(kay * u * u / 2 * 26, 120)), X = 272;
        yer(ctx, w, false); kosul(ctx, `*k*ₛ = ${say(s.mu)}`); kutu(ctx, X, 104, 16, Y0 - 104, { r: 1 }); for (let q = 116; q < Y0; q += 11) kalem(ctx, [[X, q], [X + 16, q - 9]], alfaRenk(TC.cizgi, 0.5), 1);
        kutu(ctx, X - 60, Y - 30, 60, 60, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.22) }); etiket(ctx, nb(s.m, "kg"), X - 30, Y, TC.cizgi);
        const fx = 206 - y.q * 2.2; ok(ctx, fx, Y, 208, Y, TC.kuvvet, 4.4); if (o.hazir) tutamak(ctx, fx, Y, o.nefes, TC.kuvvet); etiket(ctx, `*F* = ${nb(y.q, "N")}`, Math.max((fx + 206) / 2, 70), Y - 26, TC.kuvvet);
        if (!o.hazir) { ok(ctx, X - 30, Y + 34, X - 30, Y + 34 + s.m * G * 1.3, TC.kuvvet, 3.8); ok(ctx, X - 10, Y - 34, X - 10, Y - 34 - Math.min(s.m * G, s.mu * y.q) * 1.3, TC.surtunme, 3.8); }
        return [X - 30, Y];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "*k*ₛ", deger: say(y.s.mu), birim: "" }, { ad: "En küçük kuvvet", deger: b ? say(y.s.m * G / y.s.mu) : "?", birim: "N" }] },
  ],
});
