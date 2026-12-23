// "Virajı güvenle dön" oyunu (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-23): düz virajda en büyük sürat ve gereken sürtünme
// katsayısı (üstten görünüş), buzlu eğimli virajda ideal açı (arkadan görünüş). g = 10 m/s².
import { TC, tebesirCiz, kalem, ok, etiket, kutu, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const G = 10;
// ---------- Fizik ----------
export const enBuyuk = (s) => Math.sqrt(s.mu * G * s.r);
export const gereken = (s) => s.v * s.v / (G * s.r);
export const ideal = (s) => Math.atan(s.v * s.v / (G * s.r)) * 180 / Math.PI;

// ---------- Üstten görünüş ----------
const XC = 290, YC = 268, R = 150, YOL = 58, BAS = 356;
/** Yol boyunca s px ilerleyen araç; yarıçap k·R (k > 1: kayıyor). → [x, y, yön açısı] */
function konum(s, k) {
  const duz = BAS - YC, r = R * k, X = XC + R; if (s < duz) return [X, BAS - s, Math.PI / 2];
  const a = Math.min((s - duz) / r, k > 1 ? 1.2 / k : Math.PI / 2), x = X - r + r * Math.cos(a), y = YC - r * Math.sin(a), kalan = s - duz - a * r, y2 = Math.PI / 2 + a;
  return [x + Math.cos(y2) * kalan, y - Math.sin(y2) * kalan, y2];
}
function yol(ctx, r) {
  for (const [q, renk, kal, kesik] of [[YOL / 2, TC.cizgi, 2.4], [-YOL / 2, TC.cizgi, 2.4], [0, alfaRenk(TC.cizgi, 0.5), 1.6, [12, 10]]]) {
    const n = [[XC + R + q, BAS + 14]]; for (let i = 0; i <= 40; i++) { const a = Math.PI / 2 * i / 40; n.push([XC + (R + q) * Math.cos(a), YC - (R + q) * Math.sin(a)]); } n.push([20, YC - R - q]); kalem(ctx, n, renk, kal, kesik ? { kesik } : {});
  }
  ctx.beginPath(); ctx.arc(XC, YC, 4, 0, 7); ctx.fillStyle = TC.konum; ctx.fill(); const a = 0.62; kalem(ctx, [[XC, YC], [XC + R * Math.cos(a), YC - R * Math.sin(a)]], TC.konum, 1.8, { kesik: [6, 5] }); etiket(ctx, `*r* = ${nb(r, "m")}`, XC + 60, YC - 43, TC.konum);
}
function araba(ctx, x, y, yon) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-yon); kutu(ctx, -24, -13, 48, 26, { r: 7, dolgu: TC.kart }); kutu(ctx, -10, -10, 20, 20, { r: 4, kal: 1.5 }); for (const [a, b] of [[-15, -14], [15, -14], [-15, 14], [15, 14]]) kalem(ctx, [[a - 5, b], [a + 5, b]], TC.cizgi, 3.6); ctx.restore();
}
const DUZ = BAS - YC, YOLU = DUZ + R * Math.PI / 2 + XC - 60, KAYIS = DUZ + 190;
/** Virajı dönen araç: v sürati, vm güvenli sınır. */
function donus(ctx, v, vm, u, o) {
  const k = v > vm + 1e-6 ? (v / vm) ** 2 : 1, hizPx = 90 + v * 7, son = k > 1 ? KAYIS : YOLU, s = Math.min(u * hizPx, son), l = []; for (let q = 0; q <= s; q += 6) l.push(konum(q, k).slice(0, 2));
  if (l.length > 1) kalem(ctx, l, alfaRenk(k > 1 && s > DUZ ? TC.ivme : TC.cizgi, 0.7), 2);
  const [x, y, a] = konum(s, k); araba(ctx, x, y, a + (k > 1 && s > DUZ ? Math.min((s - DUZ) / 260, 0.6) : 0));
  if (o.ucus) { ok(ctx, x, y, x + Math.cos(a) * (20 + v * 3), y - Math.sin(a) * (20 + v * 3), TC.hiz, 3.4); if (s > DUZ && s < DUZ + R * Math.PI / 2) ok(ctx, x, y, x - Math.sin(a) * 58, y - Math.cos(a) * 58, TC.surtunme, 3.6); }
  return [x, y];
}
const sure = (v, vm) => (v > vm + 1e-6 ? KAYIS : YOLU) / (90 + v * 7);
const V = 7, CUB = { x: 50, y: 318, w: 220 };
const katsayi = (m) => (m <= 0.25 ? "buz, kar" : m <= 0.55 ? "ıslak yol" : "kuru asfalt");

// ---------- Arkadan görünüş (eğimli viraj) ----------
const EX = 130, EY = 344, EL = 320;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Virajı güvenle dön", formuller: ["*v*ₘₐₓ = √(*k*ₛ·*g*·*r*)", "tan *θ* = *v*² / (*g*·*r*)"],
  bolumler: [
    { ad: "En büyük sürat", sayilar: [{ mu: 0.5, r: 20 }, { mu: 0.8, r: 50 }, { mu: 0.5, r: 45 }, { mu: 0.2, r: 50 }, { mu: 0.4, r: 36 }],
      gorev: "Kaymadan dönülebilen en büyük sürati ayarla.", dugme: "DÖN", basari: "Tam sınırda döndü!", kart: [24, 152, 250],
      ipucu: (s) => ["Merkezcil kuvveti sürtünme sağlar", "*k*·*m*·*g* = *m*·*v*² / *r*", `*v*² = ${say(s.mu)}·10·${s.r}`], cozum: (s) => `*v*² = ${say(s.mu)}·10·${s.r} = ${say(s.mu * G * s.r)},  *v* = ${nb(enBuyuk(s), "m/s")}`,
      ilk: () => 5, surukle: (y, px, py) => adimla((BAS - 26 - py) / V, 1, 1, 30), sure: (y) => sure(y.q, enBuyuk(y.s)), iyi: (y) => Math.abs(y.q - enBuyuk(y.s)) < 0.6,
      fark: (y) => (y.q > enBuyuk(y.s) ? "Araç yoldan kaydı!" : `Güvenli, ama sınır ${nb(enBuyuk(y.s), "m/s")}`),
      sahne(ctx, w, y, u, o) {
        yol(ctx, y.s.r); etiket(ctx, `*k*ₛ = ${say(y.s.mu)} (${katsayi(y.s.mu)})`, 40, 336, TC.surtunme, "leading"); const p = donus(ctx, y.q, enBuyuk(y.s), u, o);
        if (o.hazir) { const X = XC + R, Y = BAS - 26 - y.q * V; ok(ctx, X, BAS - 26, X, Y, TC.hiz, 4); tutamak(ctx, X, Y, o.nefes, TC.hiz); etiket(ctx, nb(y.q, "m/s"), X + 38, Y, TC.hiz, "leading"); }
        return p;
      },
      okuma: (y, b) => [{ ad: "*k*ₛ", deger: say(y.s.mu), birim: "" }, { ad: "Yarıçap *r*", deger: say(y.s.r), birim: "m" }, { ad: "En büyük sürat", deger: b ? say(enBuyuk(y.s)) : "?", birim: "m/s" }] },
    { ad: "Lastik", sayilar: [{ v: 10, r: 20 }, { v: 20, r: 50 }, { v: 12, r: 36 }, { v: 15, r: 37.5 }, { v: 10, r: 50 }],
      gorev: (s) => `Araç ${nb(s.v, "m/s")} ile dönecek: en az kaç *k*ₛ gerekir?`, dugme: "DÖN", basari: "Tam yeten sürtünme!", kart: [24, 152, 250],
      ipucu: (s) => ["*k*·*g* = *v*² / *r*", `*v*² / *r* = ${s.v * s.v} / ${say(s.r)}`, "Kütleye bağlı değil"], cozum: (s) => `*k*ₛ = *v*² / (*g*·*r*) = ${s.v * s.v} / ${say(G * s.r)} = ${say(gereken(s))}`,
      ilk: () => 0.1, surukle: (y, px) => adimla((px - CUB.x) / CUB.w, 0.05, 0.05, 1), sure: (y) => sure(y.s.v, Math.sqrt(y.q * G * y.s.r)), iyi: (y) => Math.abs(y.q - gereken(y.s)) < 0.03,
      fark: (y) => (y.q < gereken(y.s) ? "Sürtünme yetmedi: kaydı!" : `Döndü, ama ${say(gereken(y.s))} yeterdi`),
      sahne(ctx, w, y, u, o) {
        yol(ctx, y.s.r); const x = CUB.x + y.q * CUB.w; kalem(ctx, [[CUB.x, CUB.y], [CUB.x + CUB.w, CUB.y]], TC.surtunme, 3); for (let i = 0; i <= 10; i++) kalem(ctx, [[CUB.x + i * CUB.w / 10, CUB.y], [CUB.x + i * CUB.w / 10, CUB.y + (i % 5 ? 6 : 11)]], TC.surtunme, 1.5);
        for (const i of [0, 0.5, 1]) etiket(ctx, say(i), CUB.x + i * CUB.w, CUB.y + 28, TC.soluk); tutamak(ctx, x, CUB.y, o.nefes, TC.surtunme); etiket(ctx, `*k*ₛ = ${say(y.q)} (${katsayi(y.q)})`, CUB.x, CUB.y - 32, TC.surtunme, "leading");
        const p = donus(ctx, y.s.v, Math.sqrt(y.q * G * y.s.r), u, o); if (o.hazir) { const X = XC + R; ok(ctx, X, BAS - 26, X, BAS - 26 - y.s.v * 4, TC.hiz, 4); etiket(ctx, nb(y.s.v, "m/s"), X + 38, BAS - 60, TC.hiz, "leading"); } return p;
      },
      okuma: (y, b) => [{ ad: "Sürat *v*", deger: say(y.s.v), birim: "m/s" }, { ad: "Yarıçap *r*", deger: say(y.s.r), birim: "m" }, { ad: "Gereken *k*ₛ", deger: b ? say(gereken(y.s)) : "?", birim: "" }] },
    { ad: "Buzlu eğim", sayilar: [{ v: 15, r: 30 }, { v: 20, r: 40 }, { v: 20, r: 30 }, { v: 30, r: 120 }, { v: 15, r: 22.5 }],
      gorev: "Yol buzlu, sürtünme yok: hangi eğimde kaymadan döner?", dugme: "DÖN", basari: "Buzda bile kaymadı!", kart: [296, 66, 330],
      ipucu: (s) => ["Merkezcil kuvvet *N*'nin yatayı", `tan *θ* = ${s.v * s.v} / (10·${say(s.r)})`, "tan 37° = 0,75;  tan 53° = 1,33"], cozum: (s) => `tan *θ* = ${s.v * s.v} / ${say(G * s.r)} = ${say(gereken(s))},  *θ* = ${say(ideal(s), 0)}°`,
      ilk: () => 15, surukle: (y, px, py) => adimla(Math.atan2(EY - py, Math.max(px - EX, 1)) * 180 / Math.PI, 1, 2, 60), sure: () => 2.6, iyi: (y) => Math.abs(y.q - ideal(y.s)) <= 1.2,
      fark: (y) => (y.q < ideal(y.s) ? "Eğim az: dışa kaydı" : "Eğim fazla: içe kaydı"),
      sahne(ctx, w, y, u, o) {
        const a = y.q * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), P = (d, h) => [EX + d * c - h * s, EY - d * s - h * c], iv = o.iyi || Math.abs(y.q - ideal(y.s)) <= 1.2 ? 0 : (y.s.v ** 2 / y.s.r * c - G * s) * 22, d = Math.min(Math.max(170 + iv * u * u / 2, 30), EL - 30);
        const [tx, ty] = P(EL, 0); kalem(ctx, [[EX, EY], [EX + EL, EY]], alfaRenk(TC.cizgi, 0.7), 1.6, { kesik: [7, 6] }); kalem(ctx, [[EX, EY], [tx, ty], [tx, EY]], TC.cizgi, 2.6);
        ctx.beginPath(); ctx.arc(EX, EY, 62, -a, 0); tebesirCiz(ctx, TC.konum, 2); etiket(ctx, `${y.q}°`, EX + 92, EY - 18, TC.konum);
        const [bx, by] = P(d, 0); ctx.save(); ctx.translate(bx, by); ctx.rotate(-a); kutu(ctx, -30, -34, 60, 24, { r: 6, dolgu: TC.kart }); kutu(ctx, -20, -52, 40, 18, { r: 5, dolgu: TC.kart }); for (const k of [-20, 20]) kutu(ctx, k - 6, -12, 12, 12, { r: 3, dolgu: TC.kart }); ctx.restore();
        const [mx, my] = P(d, 26), N = 62 * (c + y.s.v ** 2 / y.s.r / G * s); ok(ctx, mx, my, mx, my + 62, TC.kuvvet, 3.8); ok(ctx, mx, my, mx - N * s, my - N * c, TC.kuvvet, 3.8); etiket(ctx, "*m*·*g*", mx + 12, my + 56, TC.kuvvet, "leading"); etiket(ctx, "*N*", mx - N * s - 16, my - N * c, TC.kuvvet, "trailing");
        ok(ctx, 104, 150, 40, 150, TC.konum, 2.6); etiket(ctx, "merkez", 72, 128, TC.konum); etiket(ctx, `*v* = ${nb(y.s.v, "m/s")}`, 616, 300, TC.hiz, "trailing"); etiket(ctx, `*r* = ${nb(y.s.r, "m")}`, 616, 330, TC.konum, "trailing");
        if (o.hazir) tutamak(ctx, tx, ty, o.nefes, TC.konum); return [mx, my];
      },
      okuma: (y, b) => [{ ad: "Sürat *v*", deger: say(y.s.v), birim: "m/s" }, { ad: "Yarıçap *r*", deger: say(y.s.r), birim: "m" }, { ad: "İdeal açı", deger: b ? say(ideal(y.s), 0) : "?", birim: "°" }] },
  ],
});
