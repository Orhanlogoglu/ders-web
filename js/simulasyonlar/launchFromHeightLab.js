// Yüksekten açılı (yatay, yukarı ya da aşağı eğik) fırlatma (11. sınıf, İki Boyutta Sabit İvmeli Hareket). Yalnızca web.
// Düşeyde (yukarı +): y = h + v₀·sin θ·t − ½·g·t²; yere değme y = 0. Yatayda x = v₀·cos θ·t. θ < 0: aşağı eğik atış.
import { G, sy, nb, atis, kosuZamani, acilisOrani, sinir, TC, zemin, ok, etiket, saydam, alfaRenk, olcuDusey, olcuYatay, egri, cizgi, cisim, tarali, yerCizgisi, aciklamaYazisi, guzelAdim } from "./atisOrtak.js";

export const ARALIK = { h: [1, 20], v: [2, 20], aci: [-60, 75] };
export function kur(d) {
  const k = { h: sinir(d.h, ARALIK.h, 8), v: sinir(d.v, ARALIK.v, 10), aci: sinir(d.aci, ARALIK.aci, 37) };
  return { ...k, a: atis(k.v, k.aci, k.h) };
}

export const zamanli = true;
export const ayarlar = [
  { id: "h", ad: "Atış yüksekliği *h*", min: 1, max: 20, adim: 0.5, varsayilan: 8, birim: "m", ondalik: 1 },
  { id: "v", ad: "İlk hız *v*₀", min: 2, max: 20, adim: 1, varsayilan: 10, birim: "m/s", ondalik: 0 },
  { id: "aci", ad: "Atış açısı *θ* (− aşağı)", min: -60, max: 75, adim: 1, varsayilan: 37, birim: "°", ondalik: 0 },
];
export const formuller = [
  "*v*ₓ = *v*₀·cos *θ*,  *v*₀ᵧ = *v*₀·sin *θ*",
  "Yukarı +:  −*h* = *v*₀ᵧ·*t* − 5·*t*²",
  "*x* = *v*ₓ·*t*;  *H* = *h* + *v*₀ᵧ²/(2*g*)",
  "Yere çarpma: *v* = √(*v*₀² + 2*g*·*h*)",
  "Örnek (teras, 8 m, 10 m/s, 37°): *v*ₓ = 8, *v*₀ᵧ = 6 m/s",
  "−8 = 6·*t* − 5·*t*² → *t* = 2 s; *x* = 8·2 = 16 m",
];

export function okumalar(deger) {
  const { a } = kur(deger);
  return [
    { ad: "Yatay bileşen *v*ₓ", deger: sy(a.vx), birim: "m/s" },
    { ad: "İlk düşey bileşen *v*₀ᵧ", deger: sy(a.vy), birim: "m/s" },
    { ad: "Uçuş süresi", deger: sy(a.T), birim: "s" },
    { ad: "Yatay uzaklık", deger: sy(a.R), birim: "m" },
    { ad: "En büyük yükseklik (yerden)", deger: sy(a.H), birim: "m" },
    { ad: "Yere çarpma hızı", deger: sy(a.vSon), birim: "m/s" },
  ];
}
export function aciklama(deger) {
  const k = kur(deger);
  return `${nb(k.h, "m")} yükseklikten ${nb(k.v, "m/s")} hızla ${k.aci}° açıyla atılan top ${nb(k.a.T, "s")} sonra ${nb(k.a.R, "m")} ötede yere değer`;
}

const Y0 = 356, X0 = 110;
/** g: model + { tau, alfa, acilis }. */
export function cizSahne(ctx, w, h, g) {
  const { a, h: yuk, v, aci, alfa = 1, acilis = 1 } = g, t = g.tau;
  const olcek = Math.min(480 / Math.max(a.R, 10), 262 / Math.max(a.H, 5));
  const Q = (x, y) => [X0 + x * olcek, Y0 - y * olcek];
  const py = Q(0, yuk)[1];
  ctx.save();
  zemin(ctx, w, h, acilis);
  yerCizgisi(ctx, Y0, (x) => X0 + x * olcek, a.R * 1.1 + 2, { adim: guzelAdim(Math.max(a.R, 10) / 4), oran: acilis });
  tarali(ctx, [[X0 - 64, py], [X0, py], [X0, Y0], [X0 - 64, Y0]]);
  olcuDusey(ctx, X0 - 76, Y0, py, TC.konum, acilis, 9);
  etiket(ctx, `*h* = ${nb(yuk, "m")}`, 14, Math.min(Y0 - 16, (py + Y0) / 2), TC.konum, "leading");
  cizgi(ctx, X0, py, X0 + 130, py, TC.soluk, 1.3, [4, 5], acilis);
  if (a.vy > 0) {
    const [tx, ty] = Q(a.x(a.tTepe), a.H);
    cizgi(ctx, X0, ty, tx + 36, ty, TC.konum, 1.3, [5, 4], acilis);
    if (a.tTepe > 0.15 && tx - X0 > 30) olcuDusey(ctx, tx, Y0, ty, alfaRenk(TC.konum, 0.75), acilis, 6);
    etiket(ctx, `*H* = ${nb(a.H, "m")}`, Math.min(tx + 14, 500), ty - 17, TC.konum, "leading");
  }
  egri(ctx, (s) => Q(a.x(s), a.y(s)), 0, a.T, alfaRenk(TC.konum, 0.55), { kalin: 1.5, kesik: [6, 6], oran: acilis });
  // ilk hız ve bileşenleri (atış noktasında)
  const u = a.vy < 0 ? Math.min(4.5, (Y0 - py - 6) / -a.vy) : 4.5, ox = X0, oy = py, ux = ox + a.vx * u, uy = oy - a.vy * u;
  cizgi(ctx, ux, oy, ux, uy, TC.hiz, 1.2, [3, 4]); cizgi(ctx, ox, uy, ux, uy, TC.hiz, 1.2, [3, 4]);
  saydam(ctx, acilis, () => {
    ok(ctx, ox, oy, ux, oy, TC.hiz, 2.4);
    if (Math.abs(a.vy) > 0.05) ok(ctx, ox, oy, ox, uy, TC.hiz, 2.4);
    ok(ctx, ox, oy, ux, uy, TC.hiz, 4);
  });
  saydam(ctx, alfa, () => {
    egri(ctx, (s) => Q(a.x(s), a.y(s)), 0, t, TC.konum, { kalin: 3.5 });
    if (t >= a.T - 1e-9) olcuYatay(ctx, Y0 - 14, X0, Q(a.R, 0)[0], TC.konum);
    const [bx, by] = Q(a.x(t), a.y(t));
    if (t > 0.05 && t < a.T - 0.05) {
      const k = 2.6, vy = a.vy - G * t;
      ok(ctx, bx, by, bx + a.vx * k, Math.min(396, by - vy * k), TC.hiz, 3.2);
      ok(ctx, bx - 14, by, bx - 14, by + 30, TC.ivme, 2.6);
      etiket(ctx, "*g*", bx - 22, by + 22, TC.ivme, "trailing");
    }
    cisim(ctx, bx, by - (t >= a.T - 1e-9 ? 8 : 0));
  });
  etiket(ctx, `*v*₀ = ${nb(v, "m/s")},  *θ* = ${sy(aci)}°`, 16, 28, TC.hiz, "leading");
  etiket(ctx, `*t* = ${nb(t, "s")}`, 624, 28, TC.cizgi, "trailing");
  etiket(ctx, `uçuş ${nb(a.T, "s")},  yatay ${nb(a.R, "m")}`, 624, 56, TC.konum, "trailing");
  aciklamaYazisi(ctx, `Yatayda hız sabit; düşeyde ivme *g*. Yere çarpma ${nb(a.vSon, "m/s", 1)}.`);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const k = kur(durum.deger);
  cizSahne(ctx, w, h, { ...k, ...kosuZamani(durum, k.a.T), acilis: acilisOrani(durum) });
}
