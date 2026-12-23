// Bağlı cisimler (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23).
// set 0: yatayda iple bağlı iki kutu. set 1: eğik düzlem + sarkan cisim, sabit makara, duvara bastırılan cisim.
// Kutular yukarı/aşağı sürüklenir (kütle), kuvvet okunun ucu ve eğik düzlemin alt ucu sürüklenir. Teknik çizim stili.
import { TC, zemin, kalem, ok, etiket, yaz, alfaRenk, sinirla, akici, taraliBlok, kutu, dugme, icinde } from "../anim/teknikCizim.js";
import { sayiTR } from "../anim/cizim.js";

// ---------- Fizik (çizimden bağımsız) ----------
export const G = 10, YOL = { a: 1, b: 0.6, c: 0.6, d: 0.7 }; // m
const HAZIR = { 0: [0, 1], 30: [0.5, Math.sqrt(3) / 2], 37: [0.6, 0.8], 45: [Math.SQRT1_2, Math.SQRT1_2], 53: [0.8, 0.6], 60: [Math.sqrt(3) / 2, 0.5] };
export const sc = (x) => HAZIR[x] ?? [Math.sin(x * Math.PI / 180), Math.cos(x * Math.PI / 180)];
const E = 1e-9;
/**
 * İpler ve makaralar kütlesiz; statik ve kinetik sürtünme katsayısı eşit (k).
 * a > 0: (a) sağa, (b) kutu yokuş yukarı, (c) sağdaki iner, (d) yukarı.
 * a: m1 arkadaki, m2 F ile çekilen. b: m1 eğik düzlemde, m2 sarkan. c: m1 solda, m2 sağda. d: m1 duvardaki cisim, F açısı alfa (yukarı doğru).
 */
export function coz(tur, { m1, m2 = 0, F = 0, k = 0, teta = 37, alfa = 0 }) {
  if (tur === "a") {
    const fMax = k * (m1 + m2) * G;
    if (F <= fMax + E) { const T = Math.max(F - k * m2 * G, 0); return { a: 0, T, f: F, N: (m1 + m2) * G }; }
    const a = (F - fMax) / (m1 + m2);
    return { a, T: m1 * (a + k * G), f: fMax, N: (m1 + m2) * G };
  }
  if (tur === "b") {
    const [s, c] = sc(teta), D = m2 * G - m1 * G * s, fMax = k * m1 * G * c, N = m1 * G * c;
    if (Math.abs(D) <= fMax + E) return { a: 0, T: m2 * G, f: Math.abs(D), N };
    const a = Math.sign(D) * (Math.abs(D) - fMax) / (m1 + m2);
    return { a, T: m2 * (G - a), f: fMax, N };
  }
  if (tur === "c") {
    const a = (m2 - m1) * G / (m1 + m2);
    return { a, T: 2 * m1 * m2 * G / (m1 + m2), f: 0, N: 0 };
  }
  const [s, c] = sc(alfa), N = F * c, D = F * s - m1 * G, fMax = k * N;
  if (Math.abs(D) <= fMax + E) return { a: 0, T: 0, f: Math.abs(D), N };
  return { a: Math.sign(D) * (Math.abs(D) - fMax) / m1, T: 0, f: fMax, N };
}

const NS = "\u202f";
const nb = (v, b, o = 2) => sayiTR(v, o) + NS + b;
const turu = (d) => (d.set ? ["b", "c", "d"][d.durum ?? 0] : "a");
const SECENEK = {
  a: [["Sağa hızlanır", 1], ["Durur", 0]],
  b: [["Yukarı çıkar", 1], ["Durur", 0], ["Aşağı iner", -1]],
  c: [["Sol iner", -1], ["Dengede", 0], ["Sağ iner", 1]],
  d: [["Yukarı kayar", 1], ["Durur", 0], ["Aşağı kayar", -1]],
};

export const ayarlar = [
  { id: "set", ad: "Takım", min: 0, max: 1, adim: 1, varsayilan: 0, gorunurmu: () => false },
  { id: "durum", ad: "Düzenek", tur: "secim", secenekler: ["Eğik", "Makara", "Duvar"], varsayilan: 0, gorunurmu: (d) => !!d.set },
  { id: "k", ad: "Sürtünme *k*", min: 0, max: 0.8, adim: 0.05, varsayilan: 0, ondalik: 2, gorunurmu: (d) => turu(d) !== "c" },
];
export const formuller = ["**F**ₙₑₜ = *m*·**a**", "Sürtünme en çok *k*·*N*", "Burada statik ve kinetik *k* eşit"];
export const aciklama = (d) => "Bağlı cisimler: kutuları ve kuvvet okunu sürükleyin, hareketin yönünü tahmin edip Bırak düğmesine basın.";

// ---------- Durum ----------
const DUGME = { x: 522, y: 368, w: 106, h: 42 };
const dugmeler = (tur) => { const l = SECENEK[tur], w = (490 - 8 * (l.length - 1)) / l.length; return l.map(([ad, v], i) => ({ ad, v, x: 14 + i * (w + 8), y: 368, w, h: 42 })); };

function hazirla(durum) {
  const y = durum.yerel, d = durum.deger, tur = turu(d);
  if (y.tur !== tur) {
    y.tur = tur; y.p = { a: { m1: 2, m2: 3, F: 20 }, b: { m1: 4, m2: 3, teta: 37 }, c: { m1: 2, m2: 3 }, d: { m1: 2, F: 40, alfa: 37 } }[tur];
    y.tahmin = null; y.durumu = "hazir"; y.dogdu ??= performance.now();
  }
  if (y.k !== d.k) { y.k = d.k; y.durumu = "hazir"; }
  return y;
}
const sonuc = (y) => coz(y.tur, { ...y.p, k: y.tur === "c" ? 0 : y.k ?? 0 });
export const surusu = (tur, a) => (a ? Math.sqrt(2 * YOL[tur] / Math.abs(a)) : 0);
const gecen = (y) => (performance.now() - y.t0) / 1000;

// ---------- Geometri ----------
const PXA = 180, TEPE = { x: 392, y: 130 }, L = 270, PXI = 150, ZEMIN = 262;
const boyA = (m) => 56 + 6 * m;
function yerler(y, s) { // s: işaretli yol (m)
  const p = y.p;
  if (y.tur === "a") {
    const x1 = 30 + s * PXA, w1 = boyA(p.m1), x2 = x1 + w1 + 60, w2 = boyA(p.m2);
    return { b1: { x: x1, y: ZEMIN - 52, w: w1, h: 52 }, b2: { x: x2, y: ZEMIN - 52, w: w2, h: 52 }, uc: [x2 + w2 + p.F * 2.2, ZEMIN - 26] };
  }
  if (y.tur === "b") {
    const [sn, cs] = sc(p.teta), alt = [TEPE.x - L * cs, TEPE.y + L * sn], u = 135 + s * PXI;
    const w = 46 + 4 * p.m1, h = 30 + 2 * p.m1, merkez = [alt[0] + cs * u + sn * -(h / 2), alt[1] - sn * u - cs * (h / 2)];
    const w2 = 40 + 4 * p.m2, b2 = { x: TEPE.x + 18 - w2 / 2, y: 220 + s * PXI, w: w2, h: 30 + 2 * p.m2 };
    return { alt, merkez, w, h, sn, cs, b1: { x: merkez[0] - w / 2, y: merkez[1] - h / 2, w, h }, b2 };
  }
  if (y.tur === "c") {
    const kt = (m, x, yy) => ({ x: x - 35, y: yy, w: 70, h: 30 + 3 * m });
    return { b1: kt(p.m1, 220, 215 - s * PXI), b2: kt(p.m2, 300, 215 + s * PXI) };
  }
  const b1 = { x: 360, y: 150 - s * PXI, w: 70, h: 80 }, [sn, cs] = sc(p.alfa), tip = [360, b1.y + 40];
  return { b1, tip, kuyruk: [tip[0] - p.F * 3 * cs, tip[1] + p.F * 3 * sn] };
}

export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum), p = y.p;
  if (tur === "bas") {
    y.tut = null;
    const t = dugmeler(y.tur).find((r) => icinde(r, px, py, 4));
    if (t) { if (y.durumu === "hazir") y.tahmin = t.v; return; }
    if (icinde(DUGME, px, py)) {
      if (y.durumu === "bitti") { y.durumu = "hazir"; y.tahmin = null; }
      else if (y.durumu === "hazir") {
        if (y.tahmin == null) y.uyar = performance.now();
        else { y.kosu = sonuc(y); y.durumu = "kosuyor"; y.t0 = performance.now() - (durum.azHareket ? 1e7 : 0); }
      }
      return;
    }
    if (y.durumu === "kosuyor") return;
    y.durumu = "hazir";
    const g = yerler(y, 0);
    if (y.tur === "a" && Math.hypot(px - g.uc[0], py - g.uc[1]) < 30) y.tut = { ne: "F" };
    else if (y.tur === "d" && Math.hypot(px - g.kuyruk[0], py - g.kuyruk[1]) < 30) y.tut = { ne: "F" };
    else if (y.tur === "b" && Math.hypot(px - g.alt[0], py - g.alt[1]) < 32) y.tut = { ne: "teta" };
    else if (icinde(g.b1, px, py, 8)) y.tut = { ne: "m1", py, m: p.m1 };
    else if (g.b2 && icinde(g.b2, px, py, 8)) y.tut = { ne: "m2", py, m: p.m2 };
    return;
  }
  if (!y.tut) return;
  if (tur === "birak") { y.tut = null; return; }
  const n = y.tut.ne;
  if (n === "m1" || n === "m2") p[n] = Math.round(sinirla(y.tut.m + (y.tut.py - py) / 18, 1, 8));
  else if (n === "teta") {
    const a = Math.atan2(py - TEPE.y, TEPE.x - px) * 180 / Math.PI;
    p.teta = [15, 30, 37, 45, 53, 60].reduce((q, v) => (Math.abs(v - a) < Math.abs(q - a) ? v : q));
  } else if (y.tur === "a") {
    const g = yerler(y, 0);
    p.F = Math.round(sinirla((px - g.b2.x - g.b2.w) / 2.2, 0, 60) / 2) * 2;
  } else {
    const g = yerler(y, 0), dx = g.tip[0] - px, dy = py - g.tip[1], a = Math.atan2(dy, dx) * 180 / Math.PI;
    p.alfa = [0, 30, 37, 45, 53, 60].reduce((q, v) => (Math.abs(v - a) < Math.abs(q - a) ? v : q));
    p.F = Math.round(sinirla(Math.hypot(dx, dy) / 3, 0, 60) / 2) * 2;
  }
}

export function okumalar(d, t, durum) {
  if (!durum) return [];
  const y = hazirla(durum);
  const bitti = y.durumu === "bitti", r = bitti ? y.kosu : null, q = (v) => (r ? sayiTR(v, 2) : "?");
  const l = [{ ad: "İvme *a*", deger: q(r && Math.abs(r.a)), birim: "m/s²" }];
  if (y.tur === "d") l.push({ ad: "Duvar tepkisi *N*", deger: q(r?.N), birim: "N" });
  else l.push({ ad: "İp gerilmesi *T*", deger: q(r?.T), birim: "N" });
  if (y.tur !== "c") l.push({ ad: y.tur === "a" ? "Toplam sürtünme" : "Sürtünme *f*", deger: q(r?.f), birim: "N" });
  return l;
}

// ---------- Çizim ----------
function cisim(ctx, b, ad, m, tut) {
  kutu(ctx, b.x, b.y, b.w, b.h, { renk: tut ? TC.konum : TC.cizgi });
  yaz(ctx, `${m}${NS}kg`, b.x + b.w / 2, b.y + b.h / 2 + 1, { ag: 700, capa: "center", renk: TC.cizgi });
}
const kulp = (ctx, x, y, renk) => { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = alfaRenk(renk, 0.25); ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 1.8; ctx.stroke(); };
function makara(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill();
}
const kuvvetOku = (ctx, x0, y0, x1, y1) => ok(ctx, x0, y0, x1, y1, TC.kuvvet, 3.2);

function cizA(ctx, y, g, goster) {
  const p = y.p, k = y.k ?? 0, { b1, b2 } = g;
  kalem(ctx, [[14, ZEMIN], [626, ZEMIN]], TC.cizgi, 2.4);
  if (k > 0) taraliBlok(ctx, 14, ZEMIN + 1, 612, 12, false);
  kalem(ctx, [[b1.x + b1.w, ZEMIN - 26], [b2.x, ZEMIN - 26]], TC.cizgi, 2);
  cisim(ctx, b1, "m1", p.m1, y.tut?.ne === "m1"); cisim(ctx, b2, "m2", p.m2, y.tut?.ne === "m2");
  yaz(ctx, "*m*₁ ↕", b1.x + b1.w / 2, b1.y - 18, { capa: "center", renk: TC.soluk });
  yaz(ctx, "*m*₂ ↕", b2.x + b2.w / 2, b2.y - 18, { capa: "center", renk: TC.soluk });
  const x0 = b2.x + b2.w, x1 = x0 + p.F * 2.2;
  kuvvetOku(ctx, x0, ZEMIN - 26, x1, ZEMIN - 26);
  if (y.durumu === "hazir") kulp(ctx, x1, ZEMIN - 26, TC.kuvvet);
  etiket(ctx, `*F* = ${nb(p.F, "N", 0)}`, Math.min(x0 + p.F * 1.1 + 20, 572), ZEMIN - 78, TC.kuvvet);
  if (goster) {
    const T = goster.T, uz = Math.min(T * 2.2, 26);
    kuvvetOku(ctx, b1.x + b1.w, ZEMIN - 40, b1.x + b1.w + uz, ZEMIN - 40); kuvvetOku(ctx, b2.x, ZEMIN - 12, b2.x - uz, ZEMIN - 12);
    etiket(ctx, `*T* = ${nb(T, "N")}`, b1.x + b1.w + 30, ZEMIN + 36, TC.kuvvet);
    if (k > 0 && goster.f > 0) for (const [b, m] of [[b1, p.m1], [b2, p.m2]]) kuvvetOku(ctx, b.x + b.w / 2, ZEMIN - 2, b.x + b.w / 2 - Math.min(goster.f * m / (p.m1 + p.m2) * 2.2, 60), ZEMIN - 2);
  }
}
function cizB(ctx, y, g, goster) {
  const p = y.p, { alt, sn, cs, merkez, w, h, b2 } = g;
  kalem(ctx, [alt, [TEPE.x, alt[1]], [TEPE.x, TEPE.y], alt], TC.cizgi, 2.4);
  if ((y.k ?? 0) > 0) kalem(ctx, [[alt[0] + sn * 4, alt[1] + cs * 4], [TEPE.x + sn * 4, TEPE.y + cs * 4]], alfaRenk(TC.cizgi, 0.7), 3, { kesik: [3, 5] });
  ctx.beginPath(); ctx.arc(alt[0], alt[1], 34, -p.teta * Math.PI / 180, 0); ctx.strokeStyle = TC.konum; ctx.lineWidth = 1.8; ctx.stroke();
  etiket(ctx, `${p.teta}°`, alt[0] + 68, alt[1] - 14, TC.konum);
  const pm = [TEPE.x + 2, TEPE.y - h / 2];
  kalem(ctx, [[merkez[0] + cs * w / 2, merkez[1] - sn * w / 2], [TEPE.x - sn * 14, TEPE.y - cs * 14]], TC.cizgi, 2);
  kalem(ctx, [[TEPE.x + 18, TEPE.y], [TEPE.x + 18, b2.y]], TC.cizgi, 2);
  makara(ctx, TEPE.x + 4, TEPE.y - 2, 14);
  ctx.save(); ctx.translate(merkez[0], merkez[1]); ctx.rotate(-p.teta * Math.PI / 180); kutu(ctx, -w / 2, -h / 2, w, h, { renk: y.tut?.ne === "m1" ? TC.konum : TC.cizgi }); ctx.restore();
  yaz(ctx, `${p.m1}${NS}kg`, merkez[0], merkez[1] + 1, { ag: 700, capa: "center", renk: TC.cizgi });
  cisim(ctx, b2, "m2", p.m2, y.tut?.ne === "m2");
  if (y.durumu === "hazir") kulp(ctx, alt[0], alt[1], TC.konum);
  yaz(ctx, "Kutuları ↕, köşeyi sürükle", 16, 66, { renk: TC.soluk });
  if (goster) {
    const uz = sinirla(goster.T * 1.4, 0, 60);
    kuvvetOku(ctx, merkez[0], merkez[1], merkez[0] + cs * uz, merkez[1] - sn * uz);
    kuvvetOku(ctx, TEPE.x + 18, b2.y, TEPE.x + 18, b2.y - Math.min(uz, b2.y - TEPE.y - 16));
    etiket(ctx, `*T* = ${nb(goster.T, "N")}`, 540, 150, TC.kuvvet);
    if (goster.f > 0.005) {
      const yon = goster.a ? -Math.sign(goster.a) : -Math.sign(p.m2 - p.m1 * sn), f = sinirla(goster.f * 1.6, 18, 60);
      kuvvetOku(ctx, merkez[0] + sn * h / 2, merkez[1] + cs * h / 2, merkez[0] + sn * h / 2 + cs * yon * f, merkez[1] + cs * h / 2 - sn * yon * f);
      etiket(ctx, `*f* = ${nb(goster.f, "N")}`, 540, 190, TC.kuvvet);
    }
  }
}
function cizC(ctx, y, g, goster) {
  const p = y.p, { b1, b2 } = g;
  taraliBlok(ctx, 190, 44, 140, 12);
  kalem(ctx, [[260, 56], [260, 92]], TC.cizgi, 2.4);
  kalem(ctx, [[220, 92], [220, b1.y]], TC.cizgi, 2); kalem(ctx, [[300, 92], [300, b2.y]], TC.cizgi, 2);
  ctx.beginPath(); ctx.arc(260, 92, 40, Math.PI, 0); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 2; ctx.stroke();
  makara(ctx, 260, 92, 36);
  cisim(ctx, b1, "m1", p.m1, y.tut?.ne === "m1"); cisim(ctx, b2, "m2", p.m2, y.tut?.ne === "m2");
  yaz(ctx, "*m*₁ ↕", b1.x - 14, b1.y + b1.h / 2, { capa: "trailing", renk: TC.soluk });
  yaz(ctx, "↕ *m*₂", b2.x + b2.w + 14, b2.y + b2.h / 2, { renk: TC.soluk });
  if (goster) {
    const uz = sinirla(goster.T * 1.2, 0, 70);
    for (const [b, m, x] of [[b1, p.m1, 206], [b2, p.m2, 314]]) { kuvvetOku(ctx, x, b.y, x, b.y - uz); kuvvetOku(ctx, x, b.y + b.h, x, Math.min(b.y + b.h + sinirla(m * G * 1.2, 0, 70), 364)); }
    etiket(ctx, `*T* = ${nb(goster.T, "N")}`, 450, 130, TC.kuvvet);
    etiket(ctx, `*m*₁·*g* = ${nb(p.m1 * G, "N", 0)}`, 100, 130, TC.kuvvet);
    etiket(ctx, `*m*₂·*g* = ${nb(p.m2 * G, "N", 0)}`, 450, 170, TC.kuvvet);
  }
}
function cizD(ctx, y, g, goster) {
  const p = y.p, { b1, tip, kuyruk } = g;
  taraliBlok(ctx, 431, 44, 40, 310);
  cisim(ctx, b1, "m1", p.m1, y.tut?.ne === "m1");
  yaz(ctx, "Kütle: ↕", 482, 58, { renk: TC.soluk });
  kuvvetOku(ctx, kuyruk[0], kuyruk[1], tip[0], tip[1]);
  if (p.alfa > 0) {
    kalem(ctx, [[kuyruk[0], kuyruk[1]], [kuyruk[0] + 46, kuyruk[1]]], TC.soluk, 1.2, { kesik: [5, 4] });
    ctx.beginPath(); ctx.arc(kuyruk[0], kuyruk[1], 30, -p.alfa * Math.PI / 180, 0); ctx.strokeStyle = TC.konum; ctx.lineWidth = 1.6; ctx.stroke();
  }
  if (y.durumu === "hazir") kulp(ctx, kuyruk[0], kuyruk[1], TC.kuvvet);
  etiket(ctx, `*F* = ${nb(p.F, "N", 0)},  açı ${p.alfa}°`, 16, 66, TC.kuvvet, "leading");
  const cx = b1.x + b1.w / 2;
  kuvvetOku(ctx, cx, b1.y + b1.h, cx, b1.y + b1.h + sinirla(p.m1 * G, 20, 50));
  etiket(ctx, `*m*·*g* = ${nb(p.m1 * G, "N", 0)}`, 482, b1.y + b1.h + 30, TC.kuvvet, "leading");
  if (goster) {
    kuvvetOku(ctx, b1.x + b1.w, b1.y + 18, b1.x + b1.w - sinirla(goster.N, 0, 60), b1.y + 18);
    etiket(ctx, `*N* = ${nb(goster.N, "N")}`, 482, b1.y + 18, TC.kuvvet, "leading");
    if (goster.f > 0.005) {
      const yon = goster.a ? -Math.sign(goster.a) : -Math.sign(p.F * sc(p.alfa)[0] - p.m1 * G), uz = sinirla(goster.f * 1.6, 18, 50); // yon > 0: yukarı
      kuvvetOku(ctx, b1.x + b1.w - 6, b1.y + 40, b1.x + b1.w - 6, b1.y + 40 - yon * uz);
      etiket(ctx, `*f* = ${nb(goster.f, "N")}`, 482, b1.y + 52, TC.kuvvet, "leading");
    }
  }
}

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum);
  if (y.durumu === "kosuyor" && gecen(y) >= surusu(y.tur, y.kosu.a) + (y.kosu.a ? 0 : 0.6)) { y.durumu = "bitti"; durum.ata("son", (durum.deger.son ?? 0) + 1); }
  let t = 0, s = 0;
  if (y.durumu !== "hazir") {
    const son = surusu(y.tur, y.kosu.a);
    t = y.durumu === "bitti" ? son : Math.min(gecen(y), son);
    s = sinirla(y.kosu.a * t * t / 2, -YOL[y.tur], YOL[y.tur]);
  }
  zemin(ctx, w, h, durum.azHareket ? 1 : akici((performance.now() - y.dogdu) / 900));
  const g = yerler(y, s), goster = y.durumu === "hazir" ? null : y.kosu;
  ({ a: cizA, b: cizB, c: cizC, d: cizD })[y.tur](ctx, y, g, goster);
  if (y.tur === "a") yaz(ctx, "Okun ucunu ve kutuları sürükle", 16, 66, { renk: TC.soluk });

  // Üst satır
  if (y.durumu !== "hazir") yaz(ctx, `*t* = ${nb(t, "s")}`, 626, 26, { ag: 700, capa: "trailing", renk: TC.konum });
  let metin = y.tahmin == null ? "Önce tahmin et, sonra bırak" : "Tahminin seçildi: BIRAK", renk = TC.cizgi;
  if (y.uyar && performance.now() - y.uyar < 1500 && y.tahmin == null) { metin = "Önce alttan bir tahmin seç!"; renk = TC.ivme; }
  if (y.durumu === "kosuyor") metin = "";
  if (y.durumu === "bitti") {
    const yon = Math.sign(y.kosu.a), dogru = yon === y.tahmin;
    const ad = SECENEK[y.tur].find((x) => x[1] === yon)?.[0] ?? "Sola";
    metin = `${dogru ? "Doğru tahmin" : "Tahmin tutmadı"}: ${ad.toLocaleLowerCase("tr")}${yon ? `, *a* = ${nb(Math.abs(y.kosu.a), "m/s²")}` : ", *a* = 0"}`;
    renk = dogru ? TC.konum : TC.ivme;
  }
  yaz(ctx, metin, 16, 26, { ag: 700, renk });
  for (const r of dugmeler(y.tur)) dugme(ctx, r, r.ad, { dolu: y.tahmin === r.v, renk: TC.hiz, soluk: y.durumu !== "hazir" && y.tahmin !== r.v });
  dugme(ctx, DUGME, y.durumu === "bitti" ? "BAŞA AL" : "BIRAK", { dolu: y.durumu !== "bitti", soluk: y.durumu === "kosuyor" });
}
