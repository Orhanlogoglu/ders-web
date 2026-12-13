// Transformatör laboratuvarı: sarım sayıları, gerilim ve akım (11. sınıf Elektrik: Transformatörler; program içi). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/transformerLab.js ve aynı çizimi (cizSahne) kullanır.
// İdeal transformatör (kayıpsız çekirdek, dirençsiz teller, tam akı bağlaşımı; gerilim ve akımlar etkin değerlerdir):
//   V₂ = V₁·N₂/N₁;  I₂ = V₂/R (ikincilde yük direnci);  I₁ = I₂·N₂/N₁ (güç korunur: V₁·I₁ = V₂·I₂).
//   Varsayılan (N₁ = 200, N₂ = 400, V₁ = 6 V, R = 60 Ω): V₂ = 12 V, I₂ = 12/60 = 0,2 A, I₁ = 0,2·400/200 = 0,4 A, P = 6·0,4 = 12·0,2 = 2,4 W.
// Kaynak doğru akım (pil) yapılırsa akı değişmez: V₂ = 0, lamba söner (I₁ için ideal model bir şey söylemez: "—").
// Görünüş (Enerji ünitesi stili): katmanlı çekirdek, iki bobin, devre telleri ve düğümler, kaynak gövdesi, ölçer gövdeleri ve lamba
//   3B laboratuvarda (elektrik3d.js; serbest modda durum.lab, Deney modunda deneyin lab'ı); akı okları, kaynak simgesi (~ / pil),
//   ölçer harfleri, lamba ışıması ve teli, okumalar, etiketler ve alt panel 2B. lab yoksa aynı çizim 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, sayiTR, yuvarlakDikdortgen, etiket as etiketHam } from "../anim/cizim.js";
import { etema, R3, kablo as kablo3, cekirdek as cekirdek3, bobin as bobin3, ampul as ampul3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { N1: 200, N2: 400, V1: 6, R: 60 };
/** İkincil gerilim (V). */
export const gerilim2 = (V1, N1, N2) => (V1 * N2) / N1;
/** İkincil akım (A). */
export const akim2 = (V2, R) => V2 / R;
/** Birincil akım (A): I₁ = I₂·N₂/N₁. */
export const akim1 = (I2, N1, N2) => (I2 * N2) / N1;
/** Yükteki güç (W). */
export const guc = (V, I) => V * I;
/** "yükseltici" | "alçaltıcı" | "eşit". */
export const tur = (N1, N2) => (N2 > N1 ? "yükseltici" : N2 < N1 ? "alçaltıcı" : "eşit");
/** Lambanın parlaklığı 0…1 (güce göre doyar): 1 − e^(−P/4). P = 2,4 W → 0,45; 12 W → 0,95. */
export const parlaklik = (P) => 1 - Math.exp(-Math.max(P, 0) / 4);
/** Bir ayar kümesinden tüm nicelikler (doğru akımda ikincil sıfır). */
export function hesapla({ N1, N2, V1, R }, dc = false) {
  const V2 = dc ? 0 : gerilim2(V1, N1, N2), I2 = akim2(V2, R), I1 = dc ? null : akim1(I2, N1, N2);
  return { N1, N2, V1, R, dc, V2, I2, I1, P: guc(V2, I2), oran: N2 / N1, tur: tur(N1, N2) };
}

const sinir = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(d) {
  return { N1: Math.round(sinir(d.N1, 50, 600, 200)), N2: Math.round(sinir(d.N2, 50, 600, 400)), V1: sinir(d.V1, 2, 12, 6), R: sinir(d.R, 10, 100, 60), dc: !!d.dc };
}

export const ayarlar = [
  { id: "N2", ad: "İkincil sarım sayısı *N*₂", min: 50, max: 600, adim: 50, varsayilan: 400, ondalik: 0 },
  { id: "N1", ad: "Birincil sarım sayısı *N*₁", min: 50, max: 600, adim: 50, varsayilan: 200, ondalik: 0 },
  { id: "V1", ad: "Kaynak gerilimi *V*₁", min: 2, max: 12, adim: 1, varsayilan: 6, birim: "V", ondalik: 0 },
  { id: "R", ad: "Yük direnci *R*", min: 10, max: 100, adim: 10, varsayilan: 60, birim: "Ω", ondalik: 0 },
  { id: "dc", ad: "Kaynak: doğru akım (pil)", tur: "anahtar", varsayilan: false },
];
export const zamanli = true;
export const formuller = [
  "*V*₂ / *V*₁ = *N*₂ / *N*₁",
  "*V*₁·*I*₁ = *V*₂·*I*₂  (ideal)",
  "*I*₁ / *I*₂ = *N*₂ / *N*₁",
  "*I*₂ = *V*₂ / *R*",
];

const PERIYOT = 2.4;
function aciSayisi(durum) { return durum.azHareket ? 1 : Math.sin((2 * Math.PI * durum.t) / PERIYOT); }

export function okumalar(deger) {
  const s = kur(deger), h = hesapla(s, s.dc);
  return [
    { ad: "İkincil gerilim *V*₂", deger: sayiTR(h.V2, 1), birim: "V" },
    { ad: "İkincil akım *I*₂", deger: sayiTR(h.I2, 2), birim: "A" },
    { ad: "Birincil akım *I*₁", deger: h.I1 === null ? "—" : sayiTR(h.I1, 2), birim: h.I1 === null ? "" : "A" },
    { ad: "Lambadaki güç *P*", deger: sayiTR(h.P, 1), birim: "W" },
    { ad: "Transformatör", deger: s.dc ? "çalışmaz" : h.tur, birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger), h = hesapla(s, s.dc);
  return `${s.N1} sarımlı birincil ve ${s.N2} sarımlı ikincil bobin; kaynak ${sayiTR(s.V1, 0)} V ${s.dc ? "doğru akım" : "alternatif"}; ikincil gerilim ${sayiTR(h.V2, 1)} V (${s.dc ? "çalışmaz" : h.tur})`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.mor, BAKIR = "#B8703A", INK = etema.yazi, TURUNCU = etema.akim;
const RENK = { yazi: etema.yazi, ikincil: etema.ikincil, kuvvet: etema.kuvvet, dogru: etema.yesil, uyari: etema.akimYazi, vurgu: etema.soguk,
  yuzey: "#FFFFFF", cizgi: etema.kalin, celikUst: "#E3E6E9", celikAlt: "#9AA2AB" };
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const CX0 = 190, CX1 = 430, CY0 = 50, CY1 = 250, KOL = 40, WX0 = CX0 + KOL, WX1 = CX1 - KOL, WY0 = CY0 + KOL, WY1 = CY1 - KOL;
const RAY_U = 78, RAY_A = 222, BOB_U = 80, BOB_A = 220;
const SOLX = 36, SAGX = 606;

function tel(ctx, pts, renk = INK, lw = 3.5) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
function cekirdek(ctx) {
  const yol = () => { ctx.beginPath(); ctx.rect(CX0, CY0, CX1 - CX0, CY1 - CY0); ctx.rect(WX0, WY0, WX1 - WX0, WY1 - WY0); };
  const g = ctx.createLinearGradient(0, CY0, 0, CY1); g.addColorStop(0, RENK.celikUst); g.addColorStop(1, RENK.celikAlt);
  yol(); ctx.fillStyle = g; ctx.fill("evenodd");
  ctx.save(); yol(); ctx.clip("evenodd"); ctx.strokeStyle = "rgba(90,100,112,0.4)"; ctx.lineWidth = 1;
  for (let x = CX0 + 6; x < WX0; x += 6) { ctx.beginPath(); ctx.moveTo(x, CY0); ctx.lineTo(x, CY1); ctx.stroke(); }
  for (let x = WX1 + 6; x < CX1; x += 6) { ctx.beginPath(); ctx.moveTo(x, CY0); ctx.lineTo(x, CY1); ctx.stroke(); }
  for (let x = WX0; x <= WX1; x += 6) { ctx.beginPath(); ctx.moveTo(x, CY0); ctx.lineTo(x, WY0); ctx.moveTo(x, WY1); ctx.lineTo(x, CY1); ctx.stroke(); }
  ctx.restore();
  yol(); ctx.strokeStyle = "#6E7681"; ctx.lineWidth = 2; ctx.stroke();
}
/** Akı okları (saat yönü: sol kolda yukarı, üstte sağa, sağ kolda aşağı, altta sola). s = −1…1 (işaret = yön), sabit = pilde. */
function aki(ctx, s, sabit) {
  const a = sabit ? 1 : 0.25 + 0.75 * Math.abs(s), yon = s >= 0 ? 1 : -1;
  const xs = (CX0 + WX0) / 2, xd = (WX1 + CX1) / 2, yu = (CY0 + WY0) / 2, ya = (WY1 + CY1) / 2;
  const segler = [[xs, ya, xs, yu], [xs, yu, xd, yu], [xd, yu, xd, ya], [xd, ya, xs, ya]];
  ctx.save(); ctx.globalAlpha = a;
  for (const [x0, y0, x1, y1] of segler) {
    const bx = (x1 - x0), by = (y1 - y0), n = Math.hypot(bx, by);
    for (const f of n > 150 ? [0.3, 0.7] : [0.5]) {
      const px = x0 + bx * f, py = y0 + by * f, dx = (bx / n) * yon, dy = (by / n) * yon, b = 11;
      ctx.beginPath(); ctx.moveTo(px + dx * b, py + dy * b); ctx.lineTo(px - dx * b - dy * b * 0.8, py - dy * b + dx * b * 0.8); ctx.lineTo(px - dx * b + dy * b * 0.8, py - dy * b - dx * b * 0.8); ctx.closePath();
      ctx.lineWidth = 3; ctx.strokeStyle = "#FFFFFF"; ctx.stroke(); ctx.fillStyle = MOR; ctx.fill();
    }
  }
  ctx.restore();
}
/** Bobin: n sarım, BOB_U…BOB_A aralığına eşit dağılır (çok sarım = sıkışık). xl..xr kolun kenarları; dis: uç tellerinin x'i. */
function bobin(ctx, xl, xr, n, dis, rayU, rayA, boyutlu) {
  if (boyutlu) return;
  const pitch = (BOB_A - BOB_U) / n, y = (i) => BOB_U + (i + 0.5) * pitch;
  const lw = Math.max(2, Math.min(5.5, pitch * 0.5));
  const x0 = xl - 6, x1 = xr + 6, egim = Math.min(6, pitch * 0.35);
  // uç telleri (dış taraf)
  tel(ctx, [[dis, rayU], [dis, y(0) + egim], [x0, y(0) + egim]], INK, 3);
  tel(ctx, [[dis, rayA], [dis, y(n - 1) - egim], [x0, y(n - 1) - egim]], INK, 3);
  for (let i = 0; i < n; i++) {
    const yy = y(i);
    ctx.beginPath(); ctx.moveTo(x0, yy + egim); ctx.lineTo(x1, yy - egim); ctx.lineWidth = lw + 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, yy + egim); ctx.lineTo(x1, yy - egim); ctx.lineWidth = lw; ctx.strokeStyle = BAKIR; ctx.stroke();
  }
}
function olcer(ctx, x, y, harf, vurgu, boyutlu) {
  ctx.beginPath(); ctx.arc(x, y, boyutlu ? 18 : 22, 0, 7);
  if (boyutlu) { ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); if (vurgu) { ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.lineWidth = 3.5; ctx.strokeStyle = RENK.vurgu; ctx.stroke(); } }
  else { ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = vurgu ? 3.5 : 2.5; ctx.strokeStyle = vurgu ? RENK.vurgu : INK; ctx.stroke(); }
  zenginYazi(ctx, harf, x, y + 1, { boyut: 20, kalin: true, hiza: "center", taban: "middle" });
}
function kaynak(ctx, x, y, dc, boyutlu) {
  ctx.beginPath(); ctx.arc(x, y, boyutlu ? 21 : 26, 0, 7); ctx.fillStyle = boyutlu ? "rgba(255,255,255,0.94)" : "#FFFFFF"; ctx.fill();
  if (!boyutlu) { ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.lineWidth = 3.5; ctx.strokeStyle = INK;
  if (dc) {
    ctx.beginPath(); ctx.moveTo(x - 12, y - 10); ctx.lineTo(x + 12, y - 10); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 6, y + 2); ctx.lineTo(x + 6, y + 2); ctx.stroke();
    yazi(ctx, "+", x + 15, y - 12, { boyut: 20, kalin: true, taban: "middle", renk: RENK.kuvvet });
  } else {
    ctx.beginPath(); for (let k = 0; k <= 24; k++) { const px = x - 16 + (32 * k) / 24, py = y - Math.sin((k / 24) * 2 * Math.PI) * 9; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
  }
}
/** asama: "isik" yalnızca ışıma (3B'den önce), "tel" yalnızca lamba teli (3B camın üstünde), yoksa tümü (2B). */
function lamba(ctx, x, y, b, asama) {
  if (b > 0.02 && asama !== "tel") {
    const g = ctx.createRadialGradient(x, y, 8, x, y, 30 + 24 * b); g.addColorStop(0, `rgba(255,214,64,${0.75 * b})`); g.addColorStop(1, "rgba(255,214,64,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 30 + 24 * b, 0, 7); ctx.fill();
  }
  if (asama === "isik") return;
  if (asama === "tel") {
    ctx.beginPath(); ctx.moveTo(x - 10, y + 15); ctx.lineTo(x - 6, y - 2); ctx.lineTo(x - 2, y + 7); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x + 6, y + 7); ctx.lineTo(x + 10, y + 15);
    ctx.lineWidth = 2.5; ctx.strokeStyle = b > 0.02 ? "#B85C00" : "#7B8490"; ctx.stroke();
    return;
  }
  ctx.beginPath(); ctx.arc(x, y, 27, 0, 7);
  ctx.fillStyle = b > 0.02 ? `rgb(${255},${Math.round(244 - 30 * b)},${Math.round(200 - 140 * b)})` : "#F2F4F6"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 10, y + 15); ctx.lineTo(x - 6, y - 2); ctx.lineTo(x - 2, y + 7); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x + 6, y + 7); ctx.lineTo(x + 10, y + 15);
  ctx.lineWidth = 2.5; ctx.strokeStyle = b > 0.02 ? "#B85C00" : "#7B8490"; ctx.stroke();
  ctx.fillStyle = "#9AA2AB"; ctx.fillRect(x - 12, y + 26, 24, 16); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x - 12, y + 26, 24, 16);
}

/** 3B: çekirdek, bobinler (uç telleriyle), dış devre telleri ve düğümler, kaynak ve ölçer gövdeleri, lamba. */
function cisimler3(l3, g, xo1, xo2, ls, ll) {
  const tel3 = (pts) => kablo3(l3, pts, { r: 1.9 });
  tel3([[xo1, RAY_U], [SOLX, RAY_U], [SOLX, RAY_A], [xo1, RAY_A]]);
  tel3([[xo2, RAY_U], [SAGX, RAY_U], [SAGX, RAY_A], [xo2, RAY_A]]);
  tel3([[ls, RAY_U], [ls, RAY_A]]); tel3([[ll, RAY_U], [ll, RAY_A]]);
  for (const [x, y] of [[ls, RAY_U], [ls, RAY_A], [ll, RAY_U], [ll, RAY_A]]) l3.top(x, y, 0, 4.2, R3.koyu, 1, .5);
  cekirdek3(l3, CX0, CY0, CX1, CY1, KOL, KOL, { derinlik: 46, kat: 6 });
  for (const [xl, xr, N, dis] of [[CX0, WX0, g.N1, xo1], [WX1, CX1, g.N2, xo2]]) {
    const n = Math.max(1, Math.round(N / 50)), pitch = (BOB_A - BOB_U) / n, y0 = BOB_U + pitch / 2, y1 = BOB_A - pitch / 2;
    const cx = (xl + xr) / 2, r = (xr - xl) / 2 + 5, dx = dis < cx ? xl - 5 : xr + 5;
    bobin3(l3, cx, (BOB_U + BOB_A) / 2, { eksen: "y", n, aralik: pitch, r, rz: 28, tel: Math.max(1.6, Math.min(3.6, pitch * 0.3)) });
    tel3([[dis, RAY_U], [dis, y0], [dx, y0]]); tel3([[dis, RAY_A], [dis, y1], [dx, y1]]);
  }
  l3.sil(ls, 150, 0, 26, 12, R3.beyaz, 1, .3).rotation.x = Math.PI / 2;
  for (const [x, y] of [[SOLX, 150], [145, RAY_U], [SAGX, 150], [495, RAY_U]]) l3.sil(x, y, 0, 22, 10, R3.beyaz, 1, .3).rotation.x = Math.PI / 2;
  ampul3(l3, ll, 146, { r: 27, parlak: g.b, duy: true });
}

/** g: { N1, N2, V1, dc, faz (−1…1), b (parlaklık 0…1), yazi: {v1, v2, i1, i2}, satirlar: [3 metin], vurgu?, lab? }; lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  const tr = tur(g.N1, g.N2);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  // dış devre telleri
  const xo1 = CX0 - 12, xo2 = CX1 + 12, ls = 104, ll = 548;
  if (g.lab) lamba(ctx, ll, 146, g.b, "isik");
  const boyutlu = g.lab?.ciz(ctx, l3 => cisimler3(l3, g, xo1, xo2, ls, ll));
  if (!boyutlu) {
    tel(ctx, [[xo1, RAY_U], [SOLX, RAY_U], [SOLX, RAY_A], [xo1, RAY_A]]);
    tel(ctx, [[xo2, RAY_U], [SAGX, RAY_U], [SAGX, RAY_A], [xo2, RAY_A]]);
    tel(ctx, [[ls, RAY_U], [ls, RAY_A]]); tel(ctx, [[ll, RAY_U], [ll, RAY_A]]);
    for (const [x, y] of [[ls, RAY_U], [ls, RAY_A], [ll, RAY_U], [ll, RAY_A]]) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fill(); }
    cekirdek(ctx);
  }
  aki(ctx, g.faz, g.dc);
  bobin(ctx, CX0, WX0, Math.max(1, Math.round(g.N1 / 50)), xo1, RAY_U, RAY_A, boyutlu);
  bobin(ctx, WX1, CX1, Math.max(1, Math.round(g.N2 / 50)), xo2, RAY_U, RAY_A, boyutlu);
  // elemanlar
  kaynak(ctx, ls, 150, g.dc, boyutlu);
  olcer(ctx, SOLX, 150, "V₁", false, boyutlu); olcer(ctx, 145, RAY_U, "A₁", false, boyutlu);
  lamba(ctx, ll, 146, g.b, boyutlu ? "tel" : undefined);
  olcer(ctx, SAGX, 150, "V₂", g.vurgu, boyutlu); olcer(ctx, 495, RAY_U, "A₂", g.vurgu, boyutlu);
  // okumalar (ölçerlerin yanında)
  const ok = (m, x, y, renk = RENK.yazi) => yazi(ctx, m, x, y, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk });
  ok(g.yazi.v1, SOLX, 188); ok(g.yazi.i1, 145, 114);
  ok(g.yazi.v2, SAGX - 4, 188, g.vurgu ? RENK.vurgu : RENK.yazi); ok(g.yazi.i2, 495, 114, g.vurgu ? RENK.vurgu : RENK.yazi);
  // sarım sayıları
  etiket(ctx, `N₁ = ${g.N1}`, 210, 270, { sinirW: w, renk: BAKIR });
  etiket(ctx, `N₂ = ${g.N2}`, 410, 270, { sinirW: w, renk: BAKIR });
  // pencere içi etiket
  const kz = g.dc ? "çalışmaz" : tr, kr = g.dc ? RENK.kuvvet : tr === "yükseltici" ? RENK.dogru : tr === "alçaltıcı" ? RENK.uyari : RENK.ikincil;
  yazi(ctx, kz, (WX0 + WX1) / 2, 128, { boyut: 22, kalin: true, hiza: "center", taban: "middle", renk: kr });
  yazi(ctx, g.dc ? "akı değişmez" : tr === "eşit" ? "N₂ = N₁" : tr === "yükseltici" ? "N₂ > N₁" : "N₂ < N₁", (WX0 + WX1) / 2, 162, { boyut: 20, hiza: "center", taban: "middle", renk: RENK.ikincil });
  // alt panel
  yuvarlakDikdortgen(ctx, 8, 292, w - 16, 122, 12); ctx.fillStyle = RENK.yuzey; ctx.fill(); ctx.strokeStyle = g.vurgu ? RENK.vurgu : RENK.cizgi; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  g.satirlar.forEach((m, i) => zenginYazi(ctx, m, w / 2, 316 + i * 36, { boyut: 22, kalin: i === 2, hiza: "center", taban: "middle", renk: i === 2 ? RENK.yazi : MOR }));
  ctx.restore();
}

/** Alt panel satırları (ortak): oranlar kuruluma, güçler verilen metne bağlı. */
export function satirlar(N1, N2, dc, guc1, guc2) {
  const o = sayiTR(N2 / N1, 2);
  if (dc) return [`*V*₂ / *V*₁ = 0  (akı değişmiyor)`, `Doğru akımda ikincilde gerilim doğmaz`, `*V*₂ = 0: lamba yanmaz`];
  return [`*V*₂ / *V*₁ = *N*₂ / *N*₁ = ${o}`, `*I*₁ / *I*₂ = *N*₂ / *N*₁ = ${o}`, `*V*₁·*I*₁ = ${guc1}   *V*₂·*I*₂ = ${guc2}`];
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger), hh = hesapla(s, s.dc);
  const faz = s.dc ? 1 : aciSayisi(durum);
  const gg = sayiTR(hh.P, 1) + " W";
  cizSahne(ctx, w, h, {
    N1: s.N1, N2: s.N2, V1: s.V1, dc: s.dc, faz, b: parlaklik(hh.P),
    yazi: { v1: `${sayiTR(s.V1, 1)} V`, v2: `${sayiTR(hh.V2, 1)} V`, i1: hh.I1 === null ? "—" : `${sayiTR(hh.I1, 2)} A`, i2: `${sayiTR(hh.I2, 2)} A` },
    satirlar: satirlar(s.N1, s.N2, s.dc, gg, gg), lab: durum.lab,
  });
}
