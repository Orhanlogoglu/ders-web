// Eğik düzleme atış (11. sınıf, İki Boyutta Sabit İvmeli Hareket; ek bilgi). Yalnızca web. Deney: deney/deneyler/inclineProjectileLab.js
// Eksenler düzlem boyunca (s) ve düzleme dik (n). İki eksende de ivme sabittir: a_s = ±g·sin α, a_n = −g·cos α.
// Düzleme dönüş n = 0: t = 2·u_n / (g·cos α); s = u_s·t + ½·a_s·t².
//   0 tepeden yatay atış : u_s = v·cos α, u_n = v·sin α,  a_s = +g·sin α (s aşağı doğru) → t = 2v·tan α / g
//   1 alttan yukarı atış : u_s = v·cos(θ−α), u_n = v·sin(θ−α), a_s = −g·sin α (s yukarı doğru); θ yatayla açı
//   2 düzleme dik atış   : u_s = 0, u_n = v, a_s = +g·sin α
//   3 bırakılan topun esnek sekmesi: çarpma hızı v = g·t_KL = √(2gh); u_s = v·sin α, u_n = v·cos α → t_LM = 2v/g = 2·t_KL (α'dan bağımsız)
import { G, sinD, cosD, sy, nb, kosuZamani, acilisOrani, sinir, TC, zemin, ok, etiket, yaz, saydam, alfaRenk, egri, cizgi, halka, cisim, tarali, kart, aciklamaYazisi } from "./atisOrtak.js";

export const DURUMLAR = ["tepeden yatay", "alttan yukarı", "düzleme dik", "esnek sekme"];
export const ARALIK = { egim: [20, 53], v: [5, 15], aci: [25, 80], h: [0.5, 5] };

export function kur(d) {
  const k = {
    durum: [1, 2, 3].includes(d.durum) ? d.durum : 0,
    egim: sinir(d.egim, ARALIK.egim, 37), v: sinir(d.v, ARALIK.v, 10), aci: sinir(d.aci, ARALIK.aci, 53), h: sinir(d.h, ARALIK.h, 1.8), eksen: d.eksen === 0 ? 0 : 1,
  };
  const S = sinD(k.egim), C = cosD(k.egim);
  k.S = S; k.C = C; k.yon = k.durum === 1 ? 1 : -1;            // düzlem sağa doğru yükselir (+1) ya da alçalır (−1)
  k.theta = Math.max(k.aci, k.egim + 5);                       // yukarı atışta açı düzlemden en az 5° büyük
  if (k.durum === 1) { k.v0 = k.v; k.vx = k.v * cosD(k.theta); k.vy = k.v * sinD(k.theta); k.us = k.vx * C + k.vy * S; k.un = k.vy * C - k.vx * S; } // yatay–düşey bileşenlerden: sin 37°, 53° yuvarlamasıyla tutarlı
  else if (k.durum === 2) { k.v0 = k.v; k.us = 0; k.un = k.v; k.vx = k.v * S; k.vy = k.v * C; }
  else if (k.durum === 3) {
    k.t1 = Math.sqrt((2 * k.h) / G); k.v0 = G * k.t1;
    k.us = k.v0 * S; k.un = k.v0 * C;
    k.vx = k.v0 * 2 * S * C; k.vy = k.v0 * (C * C - S * S);    // yansıyan hız: düşeyle 2α
  } else { k.v0 = k.v; k.us = k.v * C; k.un = k.v * S; k.vx = k.v; k.vy = 0; }
  k.as = k.durum === 1 ? -G * S : G * S; k.an = -G * C;
  k.T = (2 * k.un) / (G * C);
  k.s = k.us * k.T + (k.as / 2) * k.T * k.T;
  k.nMax = (k.un * k.un) / (2 * G * C);
  /** Çarpma noktasına göre konum (m): x sağa, y yukarı. */
  k.x = (t) => k.vx * t; k.y = (t) => k.vy * t - (G / 2) * t * t;
  return k;
}

export const secili = { durum: 0 };

export const zamanli = true;
export const ayarlar = [
  { id: "durum", ad: "Durum", tur: "secim", secenekler: DURUMLAR, varsayilan: 0 },
  { id: "egim", ad: "Düzlemin eğim açısı α", min: 20, max: 53, adim: 1, varsayilan: 37, birim: "°", ondalik: 0 },
  { id: "v", ad: "İlk hız *v*₀", min: 5, max: 15, adim: 1, varsayilan: 10, birim: "m/s", ondalik: 0, gorunurmu: (d) => d.durum !== 3 },
  { id: "aci", ad: "Atış açısı (yatayla) *θ*", min: 25, max: 80, adim: 1, varsayilan: 53, birim: "°", ondalik: 0, gorunurmu: (d) => d.durum === 1 },
  { id: "h", ad: "K'nin L'den yüksekliği *h*", min: 0.5, max: 5, adim: 0.1, varsayilan: 1.8, birim: "m", ondalik: 1, gorunurmu: (d) => d.durum === 3 },
  { id: "eksen", ad: "Eksenler", tur: "secim", secenekler: ["yatay–düşey", "düzlem boyunca–dik"], varsayilan: 1 },
];
export const formuller = [
  "Boyunca *a* = *g*·sin α;  dik *a* = *g*·cos α",
  "*t* = 2·*u*⊥ / (*g*·cos α);  *s* = *u*∥·*t* ± ½·*g*·sin α·*t*²",
  "Esnek sekme: *t*LM = 2·*t*KL (α'dan bağımsız)",
];

export function okumalar(deger) {
  const k = kur(deger);
  secili.durum = k.durum;
  return [
    { ad: "Hız: boyunca *u*∥; dik *u*⊥", deger: `${sy(k.us)}; ${sy(k.un)}`, birim: "m/s" },
    { ad: k.durum === 3 ? "Süre: K–L; L–M" : "Düzleme dönüş süresi", deger: k.durum === 3 ? `${sy(k.t1)}; ${sy(k.T)}` : sy(k.T), birim: "s" },
    { ad: k.durum === 3 ? "LM uzaklığı" : "Düzlem boyunca uzaklık", deger: sy(k.s), birim: "m" },
  ];
}
export function aciklama(deger) {
  const k = kur(deger);
  return `Eğim açısı ${k.egim}° olan düzlem, ${DURUMLAR[k.durum]}: cisim ${nb(k.T, "s")} sonra düzlemde ${nb(k.s, "m")} uzakta yere değer`;
}

/** g: model + { tau, alfa, acilis }. */
export function cizSahne(ctx, w, h, g) {
  const t = g.tau, m = g.yon, tan = g.S / g.C, { alfa = 1, acilis = 1 } = g;
  const sx = g.s * g.C, sy_ = m * g.s * g.S;                     // çarpma noktası (dünya)
  const pts = [[0, 0], [sx, sy_]];
  for (let i = 1; i < 40; i++) pts.push([g.x((g.T * i) / 40), g.y((g.T * i) / 40)]);
  if (g.durum === 3) pts.push([0, g.h]);
  let x0 = Math.min(...pts.map((p) => p[0])), x1 = Math.max(...pts.map((p) => p[0]));
  const pay = 0.1 * (x1 - x0 || 1);
  x0 -= pay; x1 += pay;
  const alt = Math.min(...pts.map((p) => p[1]), m * tan * x0, m * tan * x1), ust = Math.max(...pts.map((p) => p[1]));
  const olcek = Math.min(560 / (x1 - x0), 270 / (ust - alt));
  const ox = 320 - ((x0 + x1) / 2) * olcek, oy = 366 + alt * olcek;
  const Q = (x, y) => [ox + x * olcek, oy - y * olcek];
  ctx.save();
  zemin(ctx, w, h, acilis);
  // eğik düzlem (taranmış üçgen kama)
  const [ax, ay] = Q(x0, m * tan * x0), [bx, by] = Q(x1, m * tan * x1), taban = Math.max(ay, by);   // düzlemin alt ucu: taban yatay
  const kose = m > 0 ? [bx, taban] : [ax, taban];
  tarali(ctx, [[ax, ay], [bx, by], kose]);
  cizgi(ctx, ax, ay, bx, by, TC.cizgi, 3, null, acilis);
  // α açısı (düzlemin alt ucunda)
  {
    const [kx, ky] = m > 0 ? [ax, ay] : [bx, by], a0 = m > 0 ? -g.egim : 180, a1 = m > 0 ? 0 : 180 + g.egim;
    cizgi(ctx, kx, ky, kx + (m > 0 ? 70 : -70), ky, TC.cizgi, 1.3, [4, 4]);
    halka(ctx, kx, ky, 46, TC.konum, 2, (a0 * Math.PI) / 180, (a1 * Math.PI) / 180);
    etiket(ctx, `α = ${g.egim}°`, kx + (m > 0 ? 54 : -54), ky - 15, TC.konum, m > 0 ? "leading" : "trailing");
  }
  const P = (s) => Q(g.x(s), g.y(s));
  if (g.durum === 3) cizgi(ctx, ...Q(0, g.h), ...Q(0, 0), TC.cizgi, 1.8, [6, 5], acilis);
  egri(ctx, P, 0, g.T, alfaRenk(TC.konum, 0.55), { kalin: 1.5, kesik: [6, 6], oran: acilis });
  const tKac = g.durum === 3 ? Math.max(0, t - g.t1) : t;
  const bas = g.durum === 3 && t < g.t1;
  saydam(ctx, alfa, () => {
    egri(ctx, P, 0, tKac, TC.konum, { kalin: 3.5 });
    // eşit zaman aralıklı izler (sekmede t_KL/3: K–L 3, L–M 6 aralık)
    const dt = g.durum === 3 ? g.t1 / 3 : g.T / 6;
    for (let i = 0; i * dt <= t + 1e-9; i++) {
      const s = i * dt;
      if (g.durum === 3 && s - g.t1 > g.T + 1e-9) break;
      halka(ctx, ...(g.durum === 3 && s < g.t1 ? Q(0, g.h - (G / 2) * s * s) : P(g.durum === 3 ? s - g.t1 : s)), 3.5, TC.cizgi, 1.5);
    }
  });
  const [sx0, sy0] = Q(0, 0), [mx, my] = Q(sx, sy_);
  halka(ctx, sx0, sy0, 4, TC.cizgi, 2); halka(ctx, mx, my, 4, TC.cizgi, 2);
  if (g.durum === 3) {
    const [kx, ky] = Q(0, g.h); halka(ctx, kx, ky, 4, TC.cizgi, 2);
    etiket(ctx, "K", kx - 16, ky, TC.cizgi, "trailing"); etiket(ctx, "L", sx0 - 16, sy0 - 6, TC.cizgi, "trailing"); etiket(ctx, "M", mx + 6, my - 22, TC.cizgi, "leading");
  } else {
    etiket(ctx, "K", sx0 - 16, sy0 - 12, TC.cizgi, "trailing"); etiket(ctx, "L", mx + (g.durum === 1 ? -8 : 6), my - 22, TC.cizgi, g.durum === 1 ? "trailing" : "leading");
  }
  // başlangıçta eksenler, ilk hız ve bileşenleri
  const donuk = g.eksen === 1;
  const es = donuk ? [g.C, m * g.S] : [1, 0], en = donuk ? [-m * g.S, g.C] : [0, 1];      // birim vektörler (dünya)
  const ekranda = (v, L) => [sx0 + v[0] * L, sy0 - v[1] * L];
  for (const e of [es, en]) { cizgi(ctx, ...ekranda(e, -20), ...ekranda(e, 92), TC.cizgi, 1.3, [7, 4], acilis); saydam(ctx, acilis, () => ok(ctx, ...ekranda(e, 86), ...ekranda(e, 100), TC.cizgi, 1.6)); }
  if (g.durum !== 3 || t >= g.t1) {
    const k = Math.min(7, 84 / g.v0), v = [g.vx, g.vy];
    for (const e of [es, en]) {
      const bil = v[0] * e[0] + v[1] * e[1];
      if (Math.abs(bil) > 0.2) ok(ctx, sx0, sy0, ...ekranda(e, bil * k), TC.hiz, 2.4);
    }
    ok(ctx, sx0, sy0, sx0 + v[0] * k, sy0 - v[1] * k, TC.hiz, 4);
  }
  // top
  const konum = bas ? Q(0, g.h - (G / 2) * t * t) : P(Math.min(tKac, g.T));
  saydam(ctx, alfa, () => cisim(ctx, konum[0], konum[1]));
  // ivmenin bileşenleri
  {
    const gx = m > 0 ? 10 : 426, gy = 70;
    kart(ctx, gx, gy, 204, donuk ? 132 : 108);
    const cx = gx + (m > 0 ? 80 : 124), cy = gy + 34, L = 62;
    ok(ctx, cx, cy, cx, cy + L, TC.ivme, 3.6);
    yaz(ctx, "*g*", cx + (m > 0 ? 9 : -9), cy + L - 6, { ag: 700, renk: TC.ivme, capa: m > 0 ? "leading" : "trailing" });
    if (donuk) for (const b of [[-m * g.S * g.S, -g.S * g.C], [m * g.S * g.C, -g.C * g.C]]) ok(ctx, cx, cy, cx + b[0] * L, cy - b[1] * L, TC.ivme, 2.2);   // boyunca ve dik bileşen
    yaz(ctx, donuk ? "ivme bileşenleri" : "ivme: yalnız *g*", gx + 102, gy + 16, { ag: 700, renk: TC.cizgi, capa: "center" });
    if (donuk) yaz(ctx, "*g* sin α, *g* cos α", gx + 102, gy + 116, { ag: 700, renk: TC.ivme, capa: "center" });
  }
  etiket(ctx, g.durum === 3 ? `*t*KL = ${nb(g.t1, "s")},  *t*LM = ${nb(g.T, "s")}` : `*v*₀ = ${nb(g.v, "m/s")}${g.durum === 1 ? `,  *θ* = ${g.theta}°` : ""}`, 16, 28, TC.hiz, "leading");
  etiket(ctx, `*t* = ${nb(t, "s")}`, 624, 28, TC.cizgi, "trailing");
  etiket(ctx, `${g.durum === 3 ? "LM" : "KL"} = ${nb(g.s, "m")}${g.durum === 3 ? "" : `,  süre ${nb(g.T, "s")}`}`, 16, 56, TC.konum, "leading");
  aciklamaYazisi(ctx, ["Yatay atış: düzleme dik hız *v*₀·sin α ile başlar.", "Dik doğrultuda: yukarı atış gibi gidip döner.",
    "Boyunca ilk hız sıfır: *s* = ½·*g*·sin α·*t*².", "Dik hız *v*·cos α, dik ivme *g*·cos α: *t*LM = 2·*t*KL."][g.durum]);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const k = kur(durum.deger);
  secili.durum = k.durum;
  cizSahne(ctx, w, h, { ...k, ...kosuZamani(durum, k.T + (k.durum === 3 ? k.t1 : 0)), acilis: acilisOrani(durum) });
}
