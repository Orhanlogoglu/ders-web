// Atışın üç özel durumu (11. sınıf, İki Boyutta Sabit İvmeli Hareket; ek bilgi). Yalnızca web. Deney: deney/deneyler/projectileSpecialLab.js
//   durum 0 — en uzağa atış: R = v²·sin 2θ / g, en büyük θ = 45°.
//   durum 1 — tümler açılar: α ve 90° − α aynı menzile düşer; süre ve tepe yüksekliği farklıdır.
//   durum 2 — karşılaşma: atış doğrultusu üzerindeki noktadan (d, d·tan θ) aynı anda serbest bırakılan cisim ile o noktaya atılan cisim.
//             Atılanın atış doğrultusundan düşey sapması da bırakılanın düşüşü de ½·g·t²; t = d/(v·cos θ) anında aynı noktadadırlar.
import { G, sinD, cosD, sy, nb, atis, kosuZamani, acilisOrani, sinir, sinirla, TC, zemin, kalem, ok, etiket, yaz, saydam, alfaRenk, olcuYatay, egri, cizgi, halka, cisim, tarali, firlatici, yerCizgisi, kart, aciklamaYazisi, guzelAdim } from "./atisOrtak.js";

// ---- Model (saf işlevler) ----
/** Yerden atışın menzili (m). */
export const menzil = (v, aci) => (2 * v * v * sinD(aci) * cosD(aci)) / G;
export function karsilasma(v, aci, d) {
  const s = sinD(aci), c = cosD(aci), h = (d * s) / c, t = d / (v * c), y = h - (G / 2) * t * t;
  const tHedef = Math.sqrt((2 * h) / G), tTop = (2 * v * s) / G;
  return { h, t, y, karsi: y >= -1e-9, tHedef, tTop, vEnAz: d / (c * tHedef), son: y >= -1e-9 ? t : Math.max(tHedef, tTop), R: menzil(v, aci) };
}

export const ARALIK = { v: [6, 20], aci: [10, 80], nisan: [20, 60], d: [4, 20] };
export function kur(d) {
  const k = {
    durum: d.durum === 1 || d.durum === 2 ? d.durum : 0,
    v: sinir(d.v, ARALIK.v, 20), aci: sinir(d.aci, ARALIK.aci, 37), nisan: sinir(d.nisan, ARALIK.nisan, 37), d: sinir(d.d, ARALIK.d, 16),
  };
  if (k.durum === 2) { k.k = karsilasma(k.v, k.nisan, k.d); k.T = k.k.son; }
  else {
    k.a = atis(k.v, k.aci); k.T = k.a.T;
    if (k.durum === 1) { k.b = atis(k.v, 90 - k.aci); k.T = Math.max(k.a.T, k.b.T); }
  }
  return k;
}

/** Deney modunun açılışta seçeceği durum (serbest modda en son gösterilen). */
export const secili = { durum: 0 };

const DURUMLAR = ["En uzağa atış", "Tümler açılar", "Karşılaşma"];
export const zamanli = true;
export const ayarlar = [
  { id: "durum", ad: "Özel durum", tur: "secim", secenekler: DURUMLAR, varsayilan: 0 },
  { id: "v", ad: "İlk hız *v*₀", min: 6, max: 20, adim: 1, varsayilan: 20, birim: "m/s", ondalik: 0 },
  { id: "aci", ad: "Atış açısı α", min: 10, max: 80, adim: 1, varsayilan: 30, birim: "°", ondalik: 0, gorunurmu: (d) => d.durum !== 2 },
  { id: "nisan", ad: "Atış açısı *θ*", min: 20, max: 60, adim: 1, varsayilan: 37, birim: "°", ondalik: 0, gorunurmu: (d) => d.durum === 2 },
  { id: "d", ad: "Hedefin yatay uzaklığı *d*", min: 4, max: 20, adim: 1, varsayilan: 16, birim: "m", ondalik: 0, gorunurmu: (d) => d.durum === 2 },
];
export const formuller = [
  "Menzil (yerden yere): *R* = *v*₀²·sin 2*θ* / *g*;  en büyük 45°",
  "sin 2α = sin 2(90° − α) → α ve 90° − α aynı menzil",
  "Atış doğrultusundan düşey sapma: ½·*g*·*t*²",
  "Karşılaşma: *t* = *d* / (*v*₀·cos *θ*)",
];

export function okumalar(deger) {
  const k = kur(deger);
  secili.durum = k.durum;
  if (k.durum === 0) return [
    { ad: "Menzil *R*", deger: sy(k.a.R), birim: "m" },
    { ad: "Uçuş süresi", deger: sy(k.a.T), birim: "s" },
    { ad: "En büyük yükseklik", deger: sy(k.a.H), birim: "m" },
    { ad: "Bu hızla en büyük menzil (45°)", deger: sy(menzil(k.v, 45)), birim: "m" },
  ];
  if (k.durum === 1) return [
    { ad: `α = ${k.aci}°: süre; yükseklik`, deger: `${nb(k.a.T, "s")}; ${nb(k.a.H, "m")}`, birim: "" },
    { ad: `β = ${90 - k.aci}°: süre; yükseklik`, deger: `${nb(k.b.T, "s")}; ${nb(k.b.H, "m")}`, birim: "" },
    { ad: "Ortak menzil", deger: sy(k.a.R), birim: "m" },
  ];
  const c = k.k;
  return [
    { ad: "Hedefin yüksekliği *d*·tan *θ*", deger: sy(c.h), birim: "m" },
    { ad: "Karşılaşma", deger: c.karsi ? "var" : "yok (önce yere iner)", birim: "" },
    { ad: c.karsi ? "Karşılaşma anı" : "Hedefin yere iniş süresi", deger: sy(c.karsi ? c.t : c.tHedef), birim: "s" },
    { ad: c.karsi ? "Karşılaşma yüksekliği" : "Karşılaşma için en az hız", deger: sy(c.karsi ? c.y : c.vEnAz), birim: c.karsi ? "m" : "m/s" },
  ];
}
export function aciklama(deger) {
  const k = kur(deger);
  if (k.durum === 0) return `${nb(k.v, "m/s")} hızla ${k.aci}° açıyla atılan cisim ${nb(k.a.R, "m")} uzağa düşer; en büyük menzil 45 derecededir`;
  if (k.durum === 1) return `${k.aci}° ve ${90 - k.aci}° ile aynı hızla atılan iki cisim ${nb(k.a.R, "m")} uzakta aynı noktaya düşer; süreleri ${nb(k.a.T, "s")} ve ${nb(k.b.T, "s")}`;
  return k.k.karsi ? `Atış doğrultusundaki noktadan aynı anda bırakılan cisimle atılan cisim ${nb(k.k.t, "s")} sonra ${nb(k.k.y, "m")} yükseklikte karşılaşır` : `Hız küçük: cisimler karşılaşmadan yere iner; en az ${nb(k.k.vEnAz, "m/s", 1)} gerekir`;
}

// ---- Çizim (teknik çizim stili, 2B) ----
const X0 = 46, Y0 = 356, OLCEK = 14;          // durum 0 ve 1: 14 px = 1 m
const P = (x, y) => [X0 + x * OLCEK, Y0 - y * OLCEK];

function cizEnUzak(ctx, g) {
  const { a, v, aci, acilis, alfa } = g, t = g.tau;
  yerCizgisi(ctx, Y0, (x) => X0 + x * OLCEK, 40, { x0: 10, oran: acilis });
  for (const iz of g.izler ?? []) {
    if (iz.v === v && iz.aci === aci) continue;
    const e = atis(iz.v, iz.aci);
    egri(ctx, (s) => P(e.x(s), e.y(s)), 0, e.T, alfaRenk(TC.soluk, 0.4), { kalin: 2 });
  }
  egri(ctx, (s) => P(a.x(s), a.y(s)), 0, a.T, alfaRenk(TC.konum, 0.55), { kalin: 1.5, kesik: [6, 6], oran: acilis });
  halka(ctx, X0, Y0, 34, TC.cizgi, 1.5, (-aci * Math.PI) / 180, 0);
  firlatici(ctx, X0, Y0, [aci]);
  saydam(ctx, alfa, () => {
    egri(ctx, (s) => P(a.x(s), a.y(s)), 0, t, TC.konum, { kalin: 3.5 });
    if (t >= a.T - 1e-9) olcuYatay(ctx, Y0 - 14, X0, P(a.R, 0)[0], TC.konum);
    const [bx, by] = P(a.x(t), a.y(t));
    if (t < a.T - 1e-9) ok(ctx, bx, by, bx + a.vx * 2.4, Math.min(Y0, by - (a.vy - G * t) * 2.4), TC.hiz, 3);
    cisim(ctx, bx, by);
  });
  etiket(ctx, `α = ${aci}°,  *v*₀ = ${nb(v, "m/s")}`, 16, 28, TC.hiz, "leading");
  etiket(ctx, `menzil *R* = ${nb(a.R, "m")}`, 16, 56, TC.konum, "leading");
  // menzil–açı grafiği
  const gx = 374, gy = 10, gw = 256, gh = 142, tepe = menzil(v, 45);
  kart(ctx, gx, gy, gw, gh);
  yaz(ctx, "menzil–açı", gx + 8, gy + 17, { ag: 700, renk: TC.cizgi });
  const x0 = gx + 18, x1 = gx + gw - 22, y0 = gy + gh - 28, y1 = gy + 42;
  const Q = (th, r) => [x0 + ((x1 - x0) * th) / 90, y0 - ((y0 - y1) * r) / tepe];
  ok(ctx, x0, y0, x0 + (x1 - x0 + 14) * acilis, y0, TC.cizgi, 1.8);
  cizgi(ctx, ...Q(45, 0), ...Q(45, tepe), TC.cizgi, 1.3, [5, 4]);
  egri(ctx, (th) => Q(th, menzil(v, th)), 0, 90, TC.konum, { kalin: 3, oran: acilis });
  for (const iz of g.izler ?? []) if (iz.v === v) { const [px, py] = Q(iz.aci, menzil(v, iz.aci)); halka(ctx, px, py, 3, TC.soluk, 2); }
  cisim(ctx, ...Q(aci, a.R), { r: 5, renk: TC.konum });
  yaz(ctx, `45°: ${nb(tepe, "m")}`, gx + gw - 8, gy + 17, { ag: 700, renk: TC.konum, capa: "trailing" });
  yaz(ctx, "0°", x0, y0 + 15, { renk: TC.soluk, capa: "center" });
  yaz(ctx, "45°", (x0 + x1) / 2, y0 + 15, { renk: TC.soluk, capa: "center" });
  yaz(ctx, "90°", x1, y0 + 15, { renk: TC.soluk, capa: "center" });
  aciklamaYazisi(ctx, "En büyük menzil 45°'de: sin 2*θ* = 1 olur.");
}

function cizTumler(ctx, g) {
  const { a, b, aci, v, acilis, alfa } = g, t = g.tau;
  yerCizgisi(ctx, Y0, (x) => X0 + x * OLCEK, 40, { x0: 10, oran: acilis });
  const liste = [[a, TC.konum], [b, TC.cizgi]];
  for (const [e, renk] of liste) egri(ctx, (s) => P(e.x(s), e.y(s)), 0, e.T, alfaRenk(renk, 0.55), { kalin: 1.5, kesik: [5, 6], oran: acilis });
  firlatici(ctx, X0, Y0, [aci, 90 - aci]);
  saydam(ctx, alfa, () => {
    for (const [e, renk] of liste) egri(ctx, (s) => P(e.x(s), e.y(s)), 0, Math.min(t, e.T), renk, { kalin: 3.5 });
    if (t >= Math.max(a.T, b.T) - 1e-9) olcuYatay(ctx, Y0 - 16, X0, P(a.R, 0)[0], TC.konum);
    for (const [e, renk] of liste) { const s = Math.min(t, e.T); cisim(ctx, ...P(e.x(s), e.y(s)), { renk }); }
  });
  etiket(ctx, `α = ${aci}°:  *t* = ${nb(a.T, "s")},  *H* = ${nb(a.H, "m")}`, 16, 28, TC.konum, "leading");
  etiket(ctx, `β = ${90 - aci}°:  *t* = ${nb(b.T, "s")},  *H* = ${nb(b.H, "m")}`, 16, 56, TC.cizgi, "leading");
  etiket(ctx, `*v*₀ = ${nb(v, "m/s")}`, 624, 28, TC.hiz, "trailing");
  etiket(ctx, `ortak menzil ${nb(a.R, "m")}`, 624, 56, TC.konum, "trailing");
  aciklamaYazisi(ctx, aci === 45 ? "α = β = 45°: iki yol çakışır." : "α + β = 90°: menzil aynı, süre ve yükseklik farklı.");
}

function cizKarsilasma(ctx, g) {
  const { k: c, v, nisan, d, acilis, alfa } = g, t = g.tau, a = atis(v, nisan);
  const olcek = Math.min(490 / d, 262 / c.h), x0 = 50;
  const Q = (x, y) => [x0 + x * olcek, Y0 - y * olcek];
  yerCizgisi(ctx, Y0, (x) => x0 + x * olcek, d, { adim: guzelAdim(d / 5), x0: guzelAdim(d / 5), oran: acilis });
  const tSon = c.karsi ? c.t : a.T;                                      // topun yolu
  cizgi(ctx, ...Q(0, 0), ...Q(d, c.h), TC.cizgi, 1.8, [9, 6], acilis);   // atış doğrultusu
  cizgi(ctx, ...Q(d, c.h), ...Q(d, 0), TC.soluk, 1.3, [3, 5], acilis);
  egri(ctx, (s) => Q(a.x(s), a.y(s)), 0, Math.min(a.T, c.t), alfaRenk(TC.konum, 0.55), { kalin: 1.5, kesik: [5, 5], oran: acilis });
  const tm = Math.min(t, tSon), th = Math.min(t, c.karsi ? c.t : c.tHedef);
  const [mx, my] = Q(a.x(tm), Math.max(0, a.y(tm))), [hx, hy] = Q(d, c.h - (G / 2) * th * th);
  // atış doğrultusundan parabole düşey ölçüler: eşit aralıklı anlarda ½·g·t²
  const n = 4, adimT = tSon / n;
  for (let i = 1; i <= n; i++) {
    const s = i * adimT, x = a.x(s);
    if (x > d + 1e-9) break;
    saydam(ctx, sinirla((acilis - 0.15 * i) / 0.4), () => ok(ctx, ...Q(x, (x * c.h) / d), ...Q(x, Math.max(0, a.y(s))), TC.ivme, 2.2));
  }
  {
    const s = 3 * adimT, x = Math.min(a.x(s), d), [px, py] = Q(x, ((x * c.h) / d + Math.max(0, a.y(s))) / 2);
    etiket(ctx, "½·*g*·*t*²", px + 9, py, TC.ivme, "leading");
  }
  firlatici(ctx, x0, Y0, [nisan]);
  const [tx, ty] = Q(d, c.h);
  tarali(ctx, [[tx - 17, ty - 20], [tx + 17, ty - 20], [tx + 17, ty - 11], [tx - 17, ty - 11]], { aralik: 7, alfa: 0.7 });
  saydam(ctx, alfa, () => {
    egri(ctx, (s) => Q(a.x(s), a.y(s)), 0, tm, TC.konum, { kalin: 3.5 });
    if (t < c.T - 1e-9 && tm < tSon) ok(ctx, mx, my, mx + a.vx * 2.4, my - (a.vy - G * tm) * 2.4, TC.hiz, 3);
    cisim(ctx, mx, my, { renk: TC.konum });
    cisim(ctx, hx, hy);
    if (c.karsi && t >= c.t - 1e-9) halka(ctx, mx, my, 17, TC.konum, 3);
  });
  etiket(ctx, "*υ* = 0", tx + 24, ty - 4, TC.hiz, "leading");
  etiket(ctx, `*v*₀ = ${nb(v, "m/s")},  *θ* = ${nisan}°,  *d* = ${nb(d, "m")}`, 16, 28, TC.hiz, "leading");
  if (c.karsi) {
    etiket(ctx, `*t* = ${nb(c.t, "s")} anında, yükseklik ${nb(c.y, "m")}`, 16, 56, TC.konum, "leading");
    aciklamaYazisi(ctx, "İkisi de doğrudan ½·*g*·*t*² kadar aşağıdadır: karşılaşırlar.");
  } else {
    etiket(ctx, `Karşılaşmaz: en az *v*₀ ≈ ${nb(c.vEnAz, "m/s", 1)} gerekir`, 16, 56, TC.ivme, "leading");
    aciklamaYazisi(ctx, "Cisimler karşılaşamadan yere iner.", TC.ivme);
  }
}

/** g: model + { tau, alfa, acilis, izler }. */
export function cizSahne(ctx, w, h, g) {
  const o = { alfa: 1, acilis: 1, ...g };
  ctx.save();
  zemin(ctx, w, h, o.acilis);
  if (o.durum === 0) cizEnUzak(ctx, o); else if (o.durum === 1) cizTumler(ctx, o); else cizKarsilasma(ctx, o);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const k = kur(durum.deger), z = kosuZamani(durum, k.T);
  secili.durum = k.durum;
  // tamamlanan atışların izi (yalnız "en uzağa atış")
  const y = durum.yerel;
  y.izler ??= [];
  if (k.durum === 0 && z.tau >= k.T - 1e-9 && !y.izler.some((i) => i.v === k.v && i.aci === k.aci)) y.izler = [...y.izler, { v: k.v, aci: k.aci }].slice(-6);
  cizSahne(ctx, w, h, { ...k, ...z, acilis: acilisOrani(durum), izler: y.izler });
}
