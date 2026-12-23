// Hareket eden araçtan fırlatma (11. sınıf, İki Boyutta Sabit İvmeli Hareket). Yalnızca web.
// Topun yere göre ilk hızı: yatay u + v·cos θ, düşey v·sin θ (v ve θ araca göre). Top el yüksekliğine T = 2·v·sin θ / g sonra döner.
// Araç atıştan sonra: sabit hızlı; hızlanan (u·t + ½·a·t²) ya da yavaşlayan (u·t − ½·a·t², durunca durur, geri gitmez).
// Δ = topun yatay konumu − aracın konumu (atan el). Δ > 0: elin önüne (araç ilerleme yönü), Δ < 0: arkasına.
import { tebesir, sinD, cosD, sy, nb, kosuZamani, acilisOrani, sinir, G, TC, zemin, ok, etiket, saydam, alfaRenk, olcuYatay, egri, cizgi, halka, cisim, yerCizgisi, aciklamaYazisi, guzelAdim } from "./atisOrtak.js";

export const ARALIK = { u: [0, 8], v: [1, 10], aci: [20, 160], ivme: [0.5, 4] };
/** Aracın atıştan t sonraki konumu (m). tur 0 sabit, 1 hızlanan, 2 yavaşlayan. */
export function aracKonumu(u, ivme, tur, t) {
  if (tur === 1) return u * t + (ivme / 2) * t * t;
  if (tur === 2) { const s = Math.min(t, u / ivme); return u * s - (ivme / 2) * s * s; }
  return u * t;
}
export const aracHizi = (u, ivme, tur, t) => (tur === 1 ? u + ivme * t : tur === 2 ? Math.max(0, u - ivme * t) : u);
export function kur(d) {
  const k = {
    u: sinir(d.u, ARALIK.u, 4), v: sinir(d.v, ARALIK.v, 5), aci: sinir(d.aci, ARALIK.aci, 90), ivme: sinir(d.ivme, ARALIK.ivme, 2),
    arac: d.arac === 1 || d.arac === 2 ? d.arac : 0, goz: d.goz === 1 ? 1 : 0,
  };
  k.vx = k.u + k.v * cosD(k.aci); k.vy = k.v * sinD(k.aci);
  k.T = (2 * k.vy) / G; k.H = (k.vy * k.vy) / (2 * G);
  k.topX = k.vx * k.T; k.aracX = aracKonumu(k.u, k.ivme, k.arac, k.T); k.delta = k.topX - k.aracX;
  if (Math.abs(k.delta) < 1e-9) k.delta = 0;
  return k;
}
const nereye = (d) => (d === 0 ? "ele geri döner" : `elin ${nb(Math.abs(d), "m")} ${d > 0 ? "önüne" : "arkasına"} düşer`);

export const zamanli = true;
export const ayarlar = [
  { id: "u", ad: "Aracın hızı *u*", min: 0, max: 8, adim: 1, varsayilan: 4, birim: "m/s", ondalik: 0 },
  { id: "v", ad: "Atış hızı (araca göre) *v*", min: 1, max: 10, adim: 1, varsayilan: 5, birim: "m/s", ondalik: 0 },
  { id: "aci", ad: "Atış açısı (araca göre) *θ*", min: 20, max: 160, adim: 1, varsayilan: 90, birim: "°", ondalik: 0 },
  { id: "arac", ad: "Atıştan sonra araç", tur: "secim", secenekler: ["sabit hızlı", "hızlanan", "yavaşlayan"], varsayilan: 0 },
  { id: "ivme", ad: "Aracın ivmesi *a*", min: 0.5, max: 4, adim: 0.5, varsayilan: 2, birim: "m/s²", ondalik: 1, gorunurmu: (d) => d.arac !== 0 },
  { id: "goz", ad: "Gözlemci", tur: "secim", secenekler: ["yerdeki", "araçtaki"], varsayilan: 0 },
];
export const formuller = [
  "*v*ₓ = *u* + *v*·cos *θ*;  *t* = 2·*v*·sin *θ* / *g*",
  "Δ*x* = *v*ₓ·*t* − *x*araç (ele göre iniş yeri)",
  "Örnek (Ali): *t* = 1 s; top da Ali de 4 m gider: ele döner",
];

export function okumalar(deger) {
  const k = kur(deger);
  return [
    { ad: "Yere göre ilk hız (yatay; düşey)", deger: `${sy(k.vx)}; ${sy(k.vy)}`, birim: "m/s" },
    { ad: "Havada kalma süresi", deger: sy(k.T), birim: "s" },
    { ad: "Yatay yol: top; araç", deger: `${sy(k.topX)}; ${sy(k.aracX)}`, birim: "m" },
  ];
}
export function aciklama(deger) {
  const k = kur(deger);
  return `${["Sabit hızlı", "Hızlanan", "Yavaşlayan"][k.arac]} araçtan atılan top ${nb(k.T, "s")} sonra ${nereye(k.delta)}; ${k.goz ? "araçtaki" : "yerdeki"} gözlemcinin gördüğü yol çiziliyor`;
}

const Y0 = 352, EL = 1.2;                         // yer (px), el yüksekliği (m)
/** Kaykay ve yüzsüz insan silueti, beyaz teknik çizgiyle. ax: el hizası (px), m: px/m, yol: tekerleğin döndüğü mesafe (m). */
function arac_(ctx, ax, m, el, yol) {
  const bx = ax - 0.27 * m, kalca = Y0 - 0.85 * m, omuz = Y0 - 1.35 * m;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const govde = [[[bx - 0.13 * m, Y0 - 0.27 * m], [bx, kalca], [bx + 0.13 * m, Y0 - 0.27 * m]], [[bx, kalca], [bx + 0.02 * m, omuz]], [[bx + 0.02 * m, omuz + 0.04 * m], [ax - 0.04 * m, el]]];
  for (const [renk, kal] of [[TC.cizgi, Math.max(5, 0.11 * m)], [TC.kart, Math.max(2, 0.11 * m - 4)]]) {
    ctx.strokeStyle = tebesir(ctx, renk); ctx.lineWidth = kal;
    for (const n of govde) { ctx.beginPath(); n.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  }
  ctx.fillStyle = TC.kart; ctx.strokeStyle = tebesir(ctx, TC.cizgi); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx + 0.03 * m, omuz - 0.2 * m, 0.13 * m, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillRect(ax - 0.625 * m, Y0 - 0.27 * m, 1.25 * m, 0.09 * m); ctx.strokeRect(ax - 0.625 * m, Y0 - 0.27 * m, 1.25 * m, 0.09 * m);
  const r = 0.09 * m, don = yol / 0.09;
  for (const s of [-0.42, 0.42]) {
    const x = ax + s * m, y = Y0 - r;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    for (const a of [don, don + Math.PI / 2]) { ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.stroke();
  }
  ctx.restore();
}

/** g: model + { tau, alfa, acilis }. */
export function cizSahne(ctx, w, h, g) {
  const t = g.tau, { alfa = 1, acilis = 1 } = g, arac = (s) => aracKonumu(g.u, g.ivme, g.arac, s);
  // gözlemcinin çerçevesi: yerde → konumlar olduğu gibi; araçta → araç sabit
  const kay = (s) => (g.goz ? arac(s) : 0);
  const topX = (s) => g.vx * s - kay(s), aracX = (s) => arac(s) - kay(s), topY = (s) => EL + g.vy * s - (G / 2) * s * s;
  let xmin = 0, xmax = 0;
  for (let i = 0; i <= 40; i++) { const s = (g.T * i) / 40; xmin = Math.min(xmin, topX(s), aracX(s)); xmax = Math.max(xmax, topX(s), aracX(s)); }
  xmin -= 1; xmax += 1;
  const olcek = Math.min(580 / (xmax - xmin), 262 / (EL + Math.max(g.H, 0.9) + 0.3), 105);
  const x0 = 320 - ((xmin + xmax) / 2) * olcek;
  const Q = (x, y) => [x0 + x * olcek, Y0 - y * olcek];
  ctx.save();
  zemin(ctx, w, h, acilis);
  // yer: araçtaki gözlemci için yer geriye kayar
  yerCizgisi(ctx, Y0, () => 0, -1, { oran: acilis });
  const ad = guzelAdim(62 / olcek);
  for (let m = Math.ceil((-x0 / olcek + kay(t)) / ad) * ad; ; m += ad) {
    const px = x0 + (m - kay(t)) * olcek;
    if (px > 628 * acilis) break;
    if (px < 14) continue;
    cizgi(ctx, px, Y0 - 6, px, Y0 + 8, TC.cizgi, 2);
    if (px > 34 && px < 606) etiket(ctx, nb(m, "m"), px, Y0 + 20, TC.soluk, "center", 500);
  }
  egri(ctx, (s) => Q(topX(s), topY(s)), 0, g.T, alfaRenk(TC.konum, 0.55), { kalin: 1.5, kesik: [5, 6], oran: acilis });
  const [ax] = Q(aracX(t), 0), m = olcek, el = Q(aracX(t), EL)[1];
  saydam(ctx, alfa, () => {
    egri(ctx, (s) => Q(topX(s), topY(s)), 0, t, TC.konum, { kalin: 3.5 });
    for (let i = 0; i <= 8; i++) {                // eşit aralıklı anlarda topun ve elin konumu
      const s = (g.T * i) / 8; if (s > t + 1e-9) break;
      halka(ctx, ...Q(topX(s), topY(s)), 3.5, TC.cizgi, 1.5);
      halka(ctx, Q(aracX(s), 0)[0], Y0 - 4, 3, TC.hiz, 2);
    }
    arac_(ctx, ax, m, el, arac(t));
    const [bx, by] = Q(topX(t), topY(t));
    cisim(ctx, bx, by, { r: 9 });
    if (t >= g.T - 1e-9 && g.delta !== 0) olcuYatay(ctx, el - 22, Q(aracX(g.T), 0)[0], bx, TC.konum, 1, 9);
    // ilk hız oku (atış noktasında) ve aracın hız oku
    const [sx, sY] = Q(topX(0), EL), k = 9, ux = g.goz ? g.v * cosD(g.aci) : g.vx;
    if (t < 0.25 * g.T || t >= g.T - 1e-9) ok(ctx, sx, sY, sx + ux * k, sY - g.vy * k, TC.hiz, 3.4);
  });
  const hiz = aracHizi(g.u, g.ivme, g.arac, t);
  if (!g.goz && hiz > 0.05) saydam(ctx, alfa, () => ok(ctx, ax + 0.66 * m, Y0 - 0.22 * m, Math.min(628, ax + 0.66 * m + 9 * Math.min(hiz, 10)), Y0 - 0.22 * m, TC.hiz, 3.4));
  etiket(ctx, `Gözlemci: ${g.goz ? "araçtaki" : "yerdeki"}`, 16, 28, TC.cizgi, "leading");
  etiket(ctx, `araç ${["sabit hızlı", "hızlanıyor", "yavaşlıyor"][g.arac]}: ${nb(hiz, "m/s", 1)}`, 16, 56, TC.hiz, "leading");
  etiket(ctx, `*t* = ${nb(t, "s")}`, 624, 28, TC.cizgi, "trailing");
  etiket(ctx, `top ${nereye(g.delta)}`, 624, 56, TC.konum, "trailing");
  aciklamaYazisi(ctx, g.goz ? (g.arac ? "İvmeli araçtan bakınca yol simetrik görünmez." : "Araçtaki, topu duruyormuş gibi atmış görür.")
    : "Top, atıldığı andaki yatay hızını korur.");
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const k = kur(durum.deger);
  cizSahne(ctx, w, h, { ...k, ...kosuZamani(durum, k.T), acilis: acilisOrani(durum) });
}
