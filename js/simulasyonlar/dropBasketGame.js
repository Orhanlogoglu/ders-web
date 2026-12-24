// Serbest düşme oyunu (11. sınıf, Serbest Düşme; web'e özel, 2026-12-23). Bölüm 1–2: top istenen sürede yere varmalı; öğrenci
// yüksekliği (1) ya da ilk hızı (2) hesaplayıp sürükler. Bölüm 3–5 "sepete düşür": sepetli araba sabit hızla balkonun altına gelir.
// Öğrenci düşme süresini hesaplar ve bayrağı sürükler: araba bayrağa gelince top bırakılır (ya da atılır). Tutmazsa yeni sayılar gelir.
// "Serbest" bölümü eski freeFall simülasyonunun ayarlarını taşır: yükseklik, ilk hız, kütle, gök cismi; hız–zaman grafiği eş zamanlı.
import { TC, tebesirCiz, tebesir, zemin, kalem, ok, top, etiket, yaz, ustYaz, saydam, alfaRenk, sinirla, akici, olcuDusey, ipucuYeri } from "../anim/teknikCizim.js";
import { taraliBlok } from "./targetShotGame.js";
import { oyunKur, dene, yildizlar, oyunKartlari, dugme, icinde } from "./oyunOrtak.js";

const NS = "\u202f", say = (v, b = 2) => String(+v.toFixed(b) || 0).replace(".", ",").replace("-", "−"), nb = (v, birim, b = 2) => say(v, b) + NS + birim;
export const PAY = 1; // sepetin yarı genişliği (m)
export const CISIM = [{ ad: "Dünya", de: "Dünya'da", g: 10 }, { ad: "Ay", de: "Ay'da", g: 1.6 }, { ad: "Mars", de: "Mars'ta", g: 3.7 }];

// ---------- Fizik (çizimden bağımsız) ---------- v0: aşağı + (m/s); h: sepetten yükseklik (m)
export const sure = (s) => (-s.v0 + Math.sqrt(s.v0 * s.v0 + 2 * s.g * s.h)) / s.g;
export const yukseklik = (s, t) => s.h - s.v0 * t - s.g * t * t / 2;
export const hiz = (s, t) => s.v0 + s.g * t;
export const tepe = (s) => s.h + (s.v0 < 0 ? s.v0 * s.v0 / (2 * s.g) : 0);
/** Arabanın bayraktan balkonun altına kadar alması gereken yol. */
export const uzaklik = (s) => s.u * sure(s);

// ---------- Bölümler ----------
const d = (h, v0, u, c = 0) => ({ h, v0, u, c, g: CISIM[c].g });
export const BOLUMLER = [
  { ad: "Yükseklik", tur: "h", sayilar: [d(20, 0, 0), d(11.25, 0, 0), d(5, 0, 0), d(20, 0, 0, 1), d(16.65, 0, 0, 2)], gorev: (s) => `Top ${nb(sure(s), "s")}'de yere varsın: yüksekliği sen ayarla.`,
    ipucu: (s) => ["Top bırakılıyor: *v*₀ = 0", "*h* = ½·*g*·*t*²", `*h* = ½·${say(s.g)}·${say(sure(s))}²`], cozum: (s) => `*h* = ½·${say(s.g)}·${say(sure(s))}² = ${nb(s.h, "m")}` },
  { ad: "İlk hız", tur: "v", sayilar: [d(20, 15, 0), d(15, -10, 0), d(18.75, 5, 0), d(10, -5, 0), d(15, 10, 0)], gorev: (s) => `Top ${nb(sure(s), "s")}'de yere varsın: oku yukarı ya da aşağı çek.`,
    ipucu: (s) => [`Bırakılsaydı: *t* = ${nb(Math.sqrt(2 * s.h / s.g), "s")}`, "*h* = *v*₀·*t* + ½·*g*·*t*²  (aşağı +)", `${say(s.h)} = *v*₀·${say(sure(s))} + ${say(5 * sure(s) ** 2)}`],
    cozum: (s) => `*v*₀ = (${say(s.h)} − ${say(5 * sure(s) ** 2)}) / ${say(sure(s))} = ${say(s.v0)}: ${nb(Math.abs(s.v0), "m/s")} ${s.v0 > 0 ? "aşağı" : "yukarı"}` },
  { ad: "Sepet: bırak", gorev: "Araba bayrağa gelince top bırakılır. Bayrağı sürükle.", sayilar: [d(20, 0, 12), d(5, 0, 15), d(20, 0, 8), d(11.25, 0, 14)],
    ipucu: (s) => [`${say(s.h)} = ½·10·*t*²`, "Araba bu sürede ne kadar yol alır?", "uzaklık = *v* (araba)·*t*"] },
  { ad: "Sepet: at", gorev: "Top bu kez bir ilk hızla atılıyor. Bayrak nerede olmalı?", sayilar: [d(15, 10, 14), d(15, -10, 8), d(18.75, 5, 12), d(10, -5, 11), d(20, 15, 18), d(6.25, -10, 10)],
    ipucu: (s) => [`Aşağı + : *v*₀ = ${say(s.v0)}${NS}m/s`, `${say(s.h)} = ${say(s.v0)}·*t* + 5·*t*²`, "uzaklık = *v* (araba)·*t*"] },
  { ad: "Ay ve Mars", gorev: "Burada *g* farklı! Bayrağı ona göre koy.", sayilar: [d(20, 0, 4, 1), d(7.4, 0, 11, 2), d(12.8, 0, 6, 1), d(16.65, 0, 8, 2)],
    ipucu: (s) => [`${CISIM[s.c].de} *g* = ${nb(s.g, "m/s²")}`, `${say(s.h)} = ½·${say(s.g)}·*t*²`, "uzaklık = *v* (araba)·*t*"] },
  { ad: "Serbest" },
];
const SERBEST = 5, SON = 4;
const cozum = (s) => `*t* = ${nb(sure(s), "s")},  uzaklık = ${say(s.u)}·${say(sure(s))} = ${nb(uzaklik(s), "m")}`;
const oyunda = (g) => g.bolum !== SERBEST;
export const ayarlar = [
  { id: "bolum", ad: "Bölüm", tur: "secim", secenekler: BOLUMLER.map((b, i) => `${i + 1} ${b.ad}`), varsayilan: 0 },
  { id: "ipucu", ad: "İpucu", tur: "dugme", gorunurmu: oyunda },
  { id: "h", ad: "Yükseklik *h*", min: 5, max: 80, adim: 5, varsayilan: 20, birim: "m", ondalik: 0, gorunurmu: (g) => !oyunda(g) },
  { id: "v0", ad: "İlk hız *v*₀ (yukarı +)", min: -20, max: 20, adim: 5, varsayilan: 0, birim: "m/s", ondalik: 0, gorunurmu: (g) => !oyunda(g) },
  { id: "m", ad: "Kütle *m*", min: 0.5, max: 5, adim: 0.5, varsayilan: 1, birim: "kg", ondalik: 1, gorunurmu: (g) => !oyunda(g) },
  { id: "cisim", ad: "Gök cismi", tur: "secim", secenekler: CISIM.map((c) => c.ad), varsayilan: 0, gorunurmu: (g) => !oyunda(g) },
];
export const formuller = ["*h* = *v*₀·*t* + ½·*g*·*t*²", "araba: *x* = *v*·*t*"];
export const aciklama = (g) => (oyunda(g) ? `Serbest düşme oyunu, ${BOLUMLER[g.bolum]?.ad ?? ""} bölümü: topu, oku ya da bayrağı sürükleyin, sonra turuncu düğmesine basın.`
  : "Serbest düşme: yüksekliği, ilk hızı, kütleyi ve gök cismini seçin, sonra Bırak düğmesine basın.");

// ---------- Durum ----------
const Y0 = 336, YER = 354, PX = 13, XB = 470, BASLA = 14, XS = 250, VPX = 4, DUGME = { x: 510, y: 14, w: 116, h: 42 };
const ex = (uz) => XB - uz * PX; // balkonun altından sola doğru uzaklık
const arttir = (durum) => durum.ata("son", (durum.deger.son ?? 0) + 1);
function kur(y) {
  const b = BOLUMLER[y.bolum], s = b.sayilar[y.sira % b.sayilar.length];
  // s: doğru düzenek; k: ekrandaki düzenek (öğrencinin seçimiyle)
  Object.assign(y, { tur: b, s, k: { ...s, ...(b.tur === "h" ? { h: 8 } : b.tur === "v" ? { v0: 0 } : {}) }, hedef: sure(s), bayrak: 6, asama: "hazir", mesaj: typeof b.gorev === "function" ? b.gorev(s) : b.gorev, renk: TC.cizgi });
}
function hazirla(durum) {
  const g = durum.deger, y = durum.yerel, imza = oyunda(g) ? "" : [g.h, g.v0, g.m, g.cisim].join("|"), o = oyunKur(y, g.bolum + "/" + imza, durum);
  if (!o.yeni) return y;
  if (y.bolum !== g.bolum) y.dogdu = performance.now();
  y.bolum = g.bolum; y.sira = 0;
  if (oyunda(g)) kur(y);
  else Object.assign(y, { tur: BOLUMLER[SERBEST], s: { h: g.h ?? 20, v0: -(g.v0 ?? 0), m: g.m ?? 1, c: g.cisim ?? 0, g: CISIM[g.cisim ?? 0].g, u: 0 }, asama: "hazir", mesaj: "Süreyi önce sen hesapla, sonra topu bırak.", renk: TC.cizgi });
  return y;
}
/** Arabanın kalkıştan bayrağa varma süresi. */
const varis = (y) => (y.s.u ? ((ex(y.bayrak) - BASLA - 30) / PX) / y.s.u : 0);
const tuttu = (y) => (y.tur.tur === "h" ? Math.abs(y.k.h - y.s.h) <= 0.3 : y.tur.tur === "v" ? Math.abs(y.k.v0 - y.s.v0) <= 0.5 : Math.abs(y.bayrak - uzaklik(y.s)) <= PAY + 1e-9);
function bitir(durum, y) {
  y.asama = "bitti"; y.vardi = performance.now();
  if (y.bolum === SERBEST) { y.mesaj = y.s.v0 ? "Kütleyi değiştir: süre değişir mi?" : `*h* = ½·*g*·*t*²: ${say(y.s.h)} = ½·${say(y.s.g)}·${say(sure(y.s))}²`; y.renk = TC.konum; }
  else { const iyi = tuttu(y); dene(y.oyun, iyi); y.mesaj = (y.tur.cozum ?? cozum)(y.s); y.renk = iyi ? TC.konum : TC.ivme; }
  arttir(durum);
}
function bas(durum, y) {
  if (y.asama === "ucus") return;
  if (y.asama === "hazir" || y.bolum === SERBEST) { y.asama = "ucus"; y.t0 = performance.now() - (durum.azHareket ? 1e6 : 0); y.mesaj = ""; arttir(durum); return; }
  if (!y.oyun.bitti) { y.sira++; y.oyun.ipucuBas = durum.deger.ipucu ?? 0; kur(y); arttir(durum); }
  else if (y.bolum < SON) durum.ata("bolum", y.bolum + 1);
  else { y.oyun = null; arttir(durum); }
}
export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum);
  if (tur === "bas") {
    if (icinde(DUGME, px, py, 8)) { bas(durum, y); return; }
    y.tutuyor = y.asama === "hazir" && y.bolum !== SERBEST;
  }
  if (!y.tutuyor) return;
  if (tur === "birak") { y.tutuyor = false; return; }
  if (y.tur.tur === "h") { y.k.h = Math.min(Math.max(Math.round((Y0 - 9 - py) / PX * 4) / 4, 2), 21); return; }
  if (y.tur.tur === "v") { y.k.v0 = Math.min(Math.max(Math.round((py - (Y0 - 9 - y.k.h * PX)) / VPX), -20), 20); return; }
  y.bayrak = Math.min(Math.max(Math.round((XB - px) / PX * 2) / 2, 2), 30);
}
export function okumalar(g, t, durum) {
  if (!durum?.yerel) return [];
  const y = hazirla(durum), s = y.s, bitti = y.asama === "bitti";
  if (y.bolum === SERBEST) return [{ ad: "Düşme süresi *t*", deger: bitti ? say(sure(s)) : "?", birim: "s" }, { ad: "Yere çarpma hızı *v*", deger: bitti ? say(hiz(s, sure(s))) : "?", birim: "m/s" }, { ad: "En büyük yükseklik", deger: bitti ? say(tepe(s)) : "?", birim: "m" }];
  if (y.tur.tur) return [{ ad: "İstenen süre", deger: say(y.hedef), birim: "s" }, { ad: "*g*", deger: say(s.g), birim: "m/s²" }, { ad: "Senin süren", deger: bitti ? say(sure(y.k)) : "?", birim: "s" }];
  return [{ ad: "Araba hızı *v*", deger: say(s.u), birim: "m/s" }, { ad: "İlk hız *v*₀", deger: s.v0 ? `${say(Math.abs(s.v0))}${NS}m/s ${s.v0 > 0 ? "aşağı" : "yukarı"}` : "0", birim: "" },
    { ad: "*g*", deger: say(s.g), birim: "m/s²" }, { ad: "Süre *t*", deger: bitti ? say(sure(s)) : "?", birim: "s" }, { ad: "Uzaklık", deger: bitti ? say(uzaklik(s)) : "?", birim: "m" }];
}

// ---------- Çizim ----------
function araba(ctx, x, vurgu) {
  const g = PAY * PX;
  ctx.beginPath(); ctx.rect(x - 28, Y0, 56, 9); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2);
  for (const k of [-17, 17]) { ctx.beginPath(); ctx.arc(x + k, YER - 5, 5, 0, 7); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8); }
  ctx.beginPath(); ctx.moveTo(x - g, Y0 - 24); ctx.lineTo(x - g + 3, Y0); ctx.lineTo(x + g - 3, Y0); ctx.lineTo(x + g, Y0 - 24); ctx.closePath();
  ctx.fillStyle = alfaRenk(TC.konum, vurgu ? 0.4 : 0.16); ctx.fill(); tebesirCiz(ctx, TC.konum, 2.2);
}
function bayrak(ctx, x, tut) {
  kalem(ctx, [[x, YER], [x, YER - 74]], TC.konum, 2.6);
  ctx.beginPath(); ctx.moveTo(x, YER - 74); ctx.lineTo(x - 26, YER - 64); ctx.lineTo(x, YER - 54); ctx.closePath(); ctx.fillStyle = tebesir(ctx, alfaRenk(TC.konum, tut ? 0.9 : 0.6), "yazi"); ctx.fill(); tebesirCiz(ctx, TC.konum, 1.6);
}
/** Top, silik yörünge, 0,5 s'lik izler, hız ve ivme okları. k: 1 m kaç px. */
function topCiz(ctx, s, t, x, k, taban, ucuyor, iz) {
  const Y = (z) => taban - z * k, T = sure(s), ust = Y(tepe(s));
  kalem(ctx, [[x, ust], [x, Y(0)]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] });
  if (t > 0) {
    const tc = s.v0 < 0 ? -s.v0 / s.g : 0;
    kalem(ctx, [[x, t > tc ? ust : Y(yukseklik(s, t))], [x, Math.max(Y(s.h), Y(yukseklik(s, t)))]], alfaRenk(TC.cizgi, 0.6), 2);
    for (let u = 0; u < t - 0.03; u += iz) saydam(ctx, 0.7, () => top(ctx, x, Y(yukseklik(s, u)), 6, 0));
  }
  const yy = Y(yukseklik(s, t)), v = hiz(s, t);
  if (Math.abs(v) > 0.05 && t < T) ok(ctx, x - 20, yy, x - 20, yy + v * 2.4, TC.hiz, 3.2);
  if (ucuyor) { ok(ctx, x + 20, yy - 14, x + 20, yy + 16, TC.ivme, 2.8); }
  top(ctx, x, yy, 8.5, 1);
}

/** Bölüm 1–2: istenen sürede yere varma. */
function sureCiz(ctx, w, durum, y, simdi, az) {
  const k = y.k, T = sure(k), taban = Y0 - 9, bitti0 = y.asama === "bitti", hTuru = y.tur.tur === "h";
  let t = y.asama === "ucus" ? (simdi - y.t0) / 1000 : 0;
  if (y.asama === "ucus" && t >= T) bitir(durum, y);
  const bitti = y.asama === "bitti", hazir = y.asama === "hazir", iyi = bitti && tuttu(y); if (bitti || bitti0) t = T;
  kalem(ctx, [[12, Y0], [w - 12, Y0]], TC.cizgi, 2); for (let x = 20; x < w - 12; x += 11) kalem(ctx, [[x, Y0], [x - 7, Y0 + 8]], alfaRenk(TC.cizgi, 0.6), 1);
  const by = taban - k.h * PX, nefes = az || !hazir ? 0 : 1.5 * Math.sin(simdi / 350);
  taraliBlok(ctx, 14, by + 9, 90, Y0 - by - 9); ctx.beginPath(); ctx.rect(104, by + 9, XS - 14 - 104, 7); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2);
  olcuDusey(ctx, 165, by + 17, Y0, TC.konum); etiket(ctx, nb(k.h, "m"), 165, (by + Y0) / 2 + 12, TC.konum);
  topCiz(ctx, k, t, XS, PX, taban, y.asama === "ucus", 0.5);
  if (hazir) ipucuYeri(ctx, XS + (hTuru ? 14 : 0), by + (hTuru ? 0 : k.v0 * VPX));
  if (hazir && hTuru) for (const q of [-1, 1]) ok(ctx, XS + 24, by + q * (6 + nefes), XS + 24, by + q * (28 + nefes), TC.konum, 2.4);
  if (hazir && !hTuru) {
    const uy = by + k.v0 * VPX; if (k.v0) ok(ctx, XS, by, XS, uy, TC.hiz, 4);
    ctx.beginPath(); ctx.arc(XS, uy, 13 + nefes, 0, 7); ctx.fillStyle = alfaRenk(TC.hiz, 0.22); ctx.fill(); tebesirCiz(ctx, TC.hiz, 1.6);
    etiket(ctx, k.v0 ? `${nb(Math.abs(k.v0), "m/s")} ${k.v0 > 0 ? "aşağı" : "yukarı"}` : "*v*₀ = 0", XS + 24, uy, TC.hiz, "leading");
  }
  // Kronometre: istenen süre yayı ve ibre
  const cx = 500, cy = 236, R = 56, tur = Math.max(y.hedef, T) * 1.25, aci = (q) => -Math.PI / 2 + 2 * Math.PI * q / tur;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = alfaRenk(TC.kart, 0.8); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.4);
  const [hx, hy] = [Math.cos(aci(y.hedef)), Math.sin(aci(y.hedef))]; kalem(ctx, [[cx + hx * (R - 14), cy + hy * (R - 14)], [cx + hx * (R + 8), cy + hy * (R + 8)]], TC.konum, 4);
  if (t > 0) { ctx.beginPath(); ctx.arc(cx, cy, R - 7, aci(0), aci(t)); tebesirCiz(ctx, !bitti ? TC.hiz : iyi ? TC.konum : TC.ivme, 5); }
  yaz(ctx, nb(t, "s", 2), cx, cy + 1, { ag: 700, boyut: 24, renk: TC.cizgi, capa: "center" });
  yaz(ctx, `istenen ${nb(y.hedef, "s")}`, cx, cy + R + 26, { ag: 700, renk: TC.konum, capa: "center" });
  if (y.s.c) etiket(ctx, `${CISIM[y.s.c].ad}: *g* = ${nb(y.s.g, "m/s²")}`, cx, 88, TC.ivme);
  yildizlar(ctx, y.oyun, 32, 33, 13);
  if (bitti) ustYaz(ctx, iyi ? "Tam zamanında!" : `${nb(Math.abs(T - y.hedef), "s")} ${T > y.hedef ? "geç" : "erken"} vardı`, 130, 33, { ag: 700, boyut: 24, renk: iyi ? TC.konum : TC.ivme, kart: { iyi, cozum: y.mesaj, yildiz: y.oyun.yildiz, dugme: !iyi ? "Tekrar dene" : y.bolum < SON ? "Devam et" : "Yeni sayılar", bas: () => bas(durum, y) } });
  dugme(ctx, DUGME, !bitti ? "BIRAK" : !y.oyun.bitti ? "TEKRAR" : "SONRAKİ", { dolu: true, renk: y.oyun.bitti ? TC.konum : TC.ivme, soluk: y.asama === "ucus" });
  if (hazir) oyunKartlari(ctx, y.oyun, { ipucu: y.tur.ipucu(y.s) }, durum, 286, 66, 340);
}

function oyunCiz(ctx, w, durum, y, simdi, az) {
  const s = y.s, T = sure(s), tv = varis(y);
  let t = y.asama === "ucus" ? (simdi - y.t0) / 1000 : 0;
  if (y.asama === "ucus" && t >= tv + T) bitir(durum, y);
  if (y.asama === "bitti") t = tv + T;
  const bitti = y.asama === "bitti", iyi = bitti && tuttu(y), hazir = y.asama === "hazir", dusen = Math.min(Math.max(t - tv, 0), T);
  // Yol ve ölçek: balkonun altı 0
  kalem(ctx, [[12, YER], [w - 12, YER]], TC.cizgi, 2);
  for (let x = 0; x <= 30; x += 5) { kalem(ctx, [[ex(x), YER], [ex(x), YER + (x % 10 ? 5 : 8)]], TC.cizgi, 1.4); if (x % 10 === 0 && (x === 0 || Math.abs(x - y.bayrak) > 4.5) && !(bitti && !iyi && Math.abs(x - uzaklik(s)) < 4.5)) yaz(ctx, x ? nb(x, "m") : "0", ex(x), YER + 20, { renk: TC.soluk, capa: "center" }); }
  // Bina ve balkon
  const by = Y0 - s.h * PX;
  taraliBlok(ctx, 540, Math.max(by - 34, 66), 84, YER - Math.max(by - 34, 66)); ctx.beginPath(); ctx.rect(XB + 12, by + 9, 540 - XB - 12, 7); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2);
  olcuDusey(ctx, XB + 42, by + 18, Y0, TC.konum); etiket(ctx, nb(s.h, "m"), XB + 42, (by + Y0) / 2 + 24, TC.konum);
  // Bayrak ve araba
  const bx = ex(y.bayrak), nefes = az || !hazir ? 0 : 1.5 * Math.sin(simdi / 350);
  bayrak(ctx, bx, y.tutuyor || (t > 0 && t >= tv));
  if (hazir) ipucuYeri(ctx, bx + 24, YER - 54);
  if (hazir) for (const k of [-1, 1]) ok(ctx, bx + (k < 0 ? -34 : 8), YER - 88 - nefes, bx + (k < 0 ? -54 : 28), YER - 88 - nefes, alfaRenk(TC.konum, 0.75), 2);
  etiket(ctx, nb(y.bayrak, "m"), bx, YER + 20, TC.konum);
  if (bitti && !iyi) { const X = ex(uzaklik(s)); kalem(ctx, [[X, YER], [X, YER - 60]], TC.ivme, 2.4, { kesik: [5, 4] }); if (Math.abs(uzaklik(s) - y.bayrak) > 4.5) etiket(ctx, nb(uzaklik(s), "m"), X, YER + 20, TC.ivme); }
  const ax = BASLA + 30 + s.u * t * PX;
  topCiz(ctx, s, dusen, XB, PX, Y0 - 9, t > tv && !bitti, 0.5);
  araba(ctx, ax, iyi);
  if (!bitti) { ok(ctx, ax + 32, Y0 + 3, ax + 32 + Math.min(s.u * 3.4, 62), Y0 + 3, TC.hiz, 3); if (hazir) etiket(ctx, nb(s.u, "m/s"), ax + 4, Y0 - 44, TC.hiz); }
  if (hazir && s.v0) etiket(ctx, nb(Math.abs(s.v0), "m/s"), XB - 32, by + (s.v0 > 0 ? 16 : -16), TC.hiz, "trailing");
  if (s.c && hazir) etiket(ctx, `${CISIM[s.c].ad}: *g* = ${nb(s.g, "m/s²")}`, 24, 76, TC.ivme, "leading");
  if (iyi && !az) { const u = (simdi - y.vardi) / 900; if (u < 1) for (const k of [0, 0.25, 0.5]) { const q = sinirla(u * 1.5 - k); if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(XB, Y0 - 10, 60 * q, 0, 7); tebesirCiz(ctx, alfaRenk(TC.konum, 1 - q), 3); } } }
  // Üst satır
  yildizlar(ctx, y.oyun, 32, 33, 13);
  if (y.asama === "ucus") ustYaz(ctx, t < tv ? "Araba geliyor" : `*t* = ${nb(dusen, "s", 1)}`, 130, 33, { ag: 700, renk: TC.cizgi });
  if (bitti) ustYaz(ctx, iyi ? "Tam sepete!" : `Araba ${nb(Math.abs(y.bayrak - uzaklik(s)), "m")} ${y.bayrak > uzaklik(s) ? "geride" : "ileride"} kaldı`, 130, 33, { ag: 700, boyut: 24, renk: iyi ? TC.konum : TC.ivme, kart: { iyi, cozum: y.mesaj, yildiz: y.oyun.yildiz, dugme: !iyi ? "Tekrar dene" : y.bolum < SON ? "Devam et" : "Yeni sayılar", bas: () => bas(durum, y) } });
  dugme(ctx, DUGME, hazir || y.asama === "ucus" ? "BAŞLAT" : !y.oyun.bitti ? "TEKRAR" : y.bolum < SON ? "SONRAKİ" : "YENİ", { dolu: true, renk: y.oyun.bitti ? TC.konum : TC.ivme, soluk: y.asama === "ucus" });
  if (hazir) oyunKartlari(ctx, y.oyun, { ipucu: y.tur.ipucu(s) }, durum, 24, s.c ? 98 : 66, 330);
}

const yuvarlakUst = (x, l) => l.find((q) => q >= x - 1e-9) ?? l.at(-1);
function serbestCiz(ctx, w, durum, y, simdi) {
  const s = y.s, T = sure(s), k = 236 / tepe(s), taban = Y0 - 9; // topun merkezi yerden 9 px yukarıda durur
  let t = y.asama === "ucus" ? (simdi - y.t0) / 1000 * Math.max(T / 6, 1) : 0; // uzun düşüşler en çok 6 s'de oynar
  if (y.asama === "ucus" && t >= T) bitir(durum, y);
  if (y.asama === "bitti") t = T;
  t = Math.min(t, T);
  const X = 190, by = taban - s.h * k;
  kalem(ctx, [[12, Y0], [270, Y0]], TC.cizgi, 2); for (let x = 20; x < 270; x += 11) kalem(ctx, [[x, Y0], [x - 7, Y0 + 8]], alfaRenk(TC.cizgi, 0.6), 1);
  taraliBlok(ctx, 14, by + 9, 60, Y0 - by - 9); ctx.beginPath(); ctx.rect(74, by + 9, X - 74 - 14, 6); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8);
  olcuDusey(ctx, 118, by + 17, Y0, TC.konum); etiket(ctx, nb(s.h, "m"), 118, (by + Y0) / 2 + 12, TC.konum);
  topCiz(ctx, s, t, X, k, taban, y.asama === "ucus", yuvarlakUst(T / 12, [0.25, 0.5, 1, 2, 5]));
  yaz(ctx, `*m* = ${nb(s.m, "kg", 1)}`, 24, 33, { ag: 700, renk: TC.cizgi });
  ustYaz(ctx, `*g* = ${nb(s.g, "m/s²")}${y.asama === "hazir" ? "" : `,  *t* = ${nb(t, "s", 2)}`}`, 160, 33, { ag: 700, renk: TC.ivme });
  // Hız–zaman grafiği (yukarı +, ayarla aynı yön)
  const gx = 345, gs = 600, gu = 96, ga = Y0 - 6, tm = yuvarlakUst(T, [1, 2, 4, 5, 8, 10, 20, 30]), vm = yuvarlakUst(Math.max(hiz(s, T), Math.abs(s.v0)), [10, 20, 30, 40, 50]), ust = s.v0 < 0 ? yuvarlakUst(-s.v0, [10, 20, 30, 40, 50]) : 0;
  const px = (a) => gx + (gs - gx) * a / tm, py = (v) => gu + (ga - gu) * (ust - v) / (ust + vm);
  for (const v of [...new Set([ust, 0, -vm / 2, -vm])]) { if (v) kalem(ctx, [[gx, py(v)], [gs, py(v)]], alfaRenk(TC.cizgi, 0.2), 1); yaz(ctx, say(v), gx - 8, py(v), { renk: TC.cizgi, capa: "trailing" }); }
  for (let i = 1; i <= 4; i++) kalem(ctx, [[px(tm * i / 4), gu], [px(tm * i / 4), ga]], alfaRenk(TC.cizgi, 0.2), 1);
  for (const a of [tm / 2, tm]) yaz(ctx, say(a), px(a), py(0) - 15, { renk: TC.soluk, capa: "center" });
  ok(ctx, gx, ga, gx, gu - 14, TC.cizgi, 2); ok(ctx, gx, py(0), gs + 14, py(0), TC.cizgi, 2);
  yaz(ctx, "*v* (m/s)", gx + 12, gu - 16, { ag: 700, renk: TC.hiz }); yaz(ctx, "*t* (s)", gs + 14, py(0) + 18, { ag: 700, renk: TC.cizgi, capa: "trailing" });
  if (t > 0) { kalem(ctx, [[px(0), py(-s.v0)], [px(t), py(-hiz(s, t))]], TC.hiz, 3.2); ctx.beginPath(); ctx.arc(px(t), py(-hiz(s, t)), 6, 0, 7); ctx.fillStyle = tebesir(ctx, TC.cisim, "yazi"); ctx.fill(); }
  dugme(ctx, DUGME, y.asama === "bitti" ? "YENİDEN" : "BIRAK", { dolu: true, renk: TC.ivme, soluk: y.asama === "ucus" });
}

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum), simdi = performance.now(), az = durum.azHareket;
  zemin(ctx, w, h, az ? 1 : akici((simdi - y.dogdu) / 900));
  if (y.bolum === SERBEST) serbestCiz(ctx, w, durum, y, simdi); else if (y.tur.tur) sureCiz(ctx, w, durum, y, simdi, az); else oyunCiz(ctx, w, durum, y, simdi, az);
  if (y.mesaj && !ctx.canvas?.dataset?.kartAcik) yaz(ctx, y.mesaj, w / 2, 400, { ag: 700, renk: y.renk, capa: "center" });
}
