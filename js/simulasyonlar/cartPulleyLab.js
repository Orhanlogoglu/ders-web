// "Araba ve kanca" deneyi (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23).
// Diskler ve bloklar sürüklenip arabaya / kancaya konur; önce tahmin, sonra BIRAK. Teknik çizim stili.
import { TC, zemin, kalem, ok, etiket, yaz, saydam, alfaRenk, sinirla, akici, taraliBlok, kutu, dugme, icinde } from "../anim/teknikCizim.js";
import { sayiTR } from "../anim/cizim.js";

// ---------- Fizik (çizimden bağımsız) ----------
export const G = 10, YOL = 0.6, ARABA = 400, BLOK = 500; // g
/** M: araba + üstündeki yükler (g), m: kancadaki disk kütlesi (g). İvme m/s²; ip ve makara kütlesiz, sürtünme yok. */
export const ivme = (M, m) => (M + m > 0 ? m * G / (M + m) : 0);
export const kuvvet = (m) => m / 1000 * G;
export const gerilme = (M, m) => M / 1000 * ivme(M, m);
export const sure = (a) => (a > 0 ? Math.sqrt(2 * YOL / a) : 0);
export const konum = (a, t) => Math.min(a * t * t / 2, YOL);

const NS = "\u202f";
const nb = (v, b, o = 2) => sayiTR(v, o) + NS + b;
const toplam = (l) => l.reduce((a, b) => a + b, 0);

export const ayarlar = [
  { id: "tahmin", ad: "Tahminim *a*", min: 0, max: 6, adim: 0.1, varsayilan: 0, birim: "m/s²", ondalik: 1 },
  { id: "grafik", ad: "Grafik", tur: "secim", secenekler: ["*v*–*t*", "*a*–*F*", "*a*–1/*M*"], varsayilan: 0 },
  { id: "sil", ad: "Ölçümleri sil", tur: "dugme" },
];
export const formuller = ["*F* = *m*ₖ·*g*", "*a* = *m*ₖ·*g* / (*M* + *m*ₖ)", "*x* = ½·*a*·*t*²"];
export const aciklama = () => "Araba ve kanca deneyi: ağırlık disklerini kancaya, kütle bloklarını arabaya sürükleyin, sonra Bırak düğmesine basın.";

// ---------- Yerleşim (640×420) ----------
const PX = 320, RAY = 145, X0 = 30, AG = 110, MAKARA = { x: 404, y: 128, r: 12 }, IP_Y = 116, IPX = MAKARA.x + MAKARA.r;
const KANCA_Y = 150, DUGME = { x: 520, y: 12, w: 108, h: 42 };
const RAF = [
  { tur: 50, x: 552, y: 108 }, { tur: 100, x: 552, y: 178 }, { tur: "blok", x: 552, y: 256 },
];
const diskBoy = (g) => (g === 50 ? 9 : 14);
const GR = { x: 16, y: 184, w: 360, h: 226 };

function hazirla(durum) {
  const y = durum.yerel;
  if (!y.kanca) Object.assign(y, { kanca: [100], disk: [], blok: 0, olcumler: [], izler: [], durumu: "hazir", t0: 0, tut: null, dogdu: performance.now(), sil: durum.deger.sil ?? 0 });
  if ((durum.deger.sil ?? 0) !== y.sil) { y.sil = durum.deger.sil ?? 0; y.olcumler = []; y.izler = []; }
  return y;
}
const kutleler = (y) => { const M = ARABA + BLOK * y.blok + toplam(y.disk), m = toplam(y.kanca); return { M, m, a: ivme(M, m) }; };
const gecen = (y) => (performance.now() - y.t0) / 1000;
const arabaX = (s) => X0 + s * PX;

// Arabadaki öğelerin yerleri (çizim ve tutma ortak)
function arabaOgeleri(y, x) {
  const l = [];
  for (let i = 0; i < y.blok; i++) l.push({ tur: "blok", x: x + 8 + (i % 2) * 48, y: RAY - 42 - 20 * (Math.floor(i / 2) + 1), w: 46, h: 20 });
  let alt = RAY - 42 - 20 * Math.ceil(y.blok / 2);
  y.disk.forEach((g, i) => { alt -= diskBoy(g); l.push({ tur: g, sira: i, x: x + 35, y: alt, w: 40, h: diskBoy(g) }); });
  return l;
}
function kancaOgeleri(y, ky) {
  let ust = ky + 12;
  return y.kanca.map((g, i) => { const o = { tur: g, sira: i, x: IPX - 21, y: ust, w: 42, h: diskBoy(g) }; ust += diskBoy(g); return o; });
}

function birakDugmesi(durum, y) {
  if (y.durumu === "kosuyor") return;
  if (y.durumu === "bitti") { y.durumu = "hazir"; return; }
  const k = kutleler(y);
  y.durumu = "kosuyor"; y.kosu = { ...k, tahmin: durum.deger.tahmin ?? 0 };
  y.t0 = performance.now() - (durum.azHareket ? 1e7 : 0);
  if (!(k.a > 0)) { y.durumu = "bitti"; }
  durum.ata("son", (durum.deger.son ?? 0) + 1);
}
function bitir(durum, y) {
  const k = y.kosu;
  y.durumu = "bitti";
  const o = { M: k.M + k.m, F: kuvvet(k.m), a: k.a };
  if (!y.olcumler.some((p) => p.M === o.M && p.F === o.F)) y.olcumler.push(o);
  y.izler.push(k.a); if (y.izler.length > 4) y.izler.shift();
  durum.ata("son", (durum.deger.son ?? 0) + 1);
}

export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum);
  if (tur === "bas") {
    if (icinde(DUGME, px, py, 10)) return birakDugmesi(durum, y);
    if (y.durumu === "kosuyor") return;
    const s = y.durumu === "bitti" && y.kosu.a > 0 ? YOL : 0;
    let tut = null;
    const r = RAF.find((o) => Math.abs(px - o.x) < 46 && Math.abs(py - o.y) < 30);
    if (r) tut = { tur: r.tur };
    if (!tut) {
      const c = arabaOgeleri(y, arabaX(s)).reverse().find((o) => icinde(o, px, py, 4));
      if (c) { if (c.tur === "blok") y.blok--; else y.disk.splice(c.sira, 1); tut = { tur: c.tur }; }
    }
    if (!tut) {
      const c = kancaOgeleri(y, KANCA_Y + s * PX).reverse().find((o) => icinde(o, px, py, 8));
      if (c) { y.kanca.splice(c.sira, 1); tut = { tur: c.tur }; }
    }
    if (!tut) return;
    y.tut = tut; y.durumu = "hazir";
  }
  if (!y.tut) return;
  y.tut.x = px; y.tut.y = py;
  if (tur !== "birak") return;
  const g = y.tut.tur;
  if (px > 385 && px < 468 && py > 110) { if (g !== "blok" && y.kanca.length < 4) y.kanca.push(g); }
  else if (px < 360 && py < 175) {
    if (g === "blok") { if (y.blok < 3) y.blok++; } else if (y.disk.length < 4) y.disk.push(g);
  }
  y.tut = null;
}

export function okumalar(d, t, durum) {
  if (!durum) return [];
  const y = hazirla(durum);
  const k = y.durumu === "hazir" ? kutleler(y) : y.kosu, bitti = y.durumu === "bitti";
  return [
    { ad: "Sistem *M* + *m*ₖ", deger: sayiTR((k.M + k.m) / 1000, 2), birim: "kg" },
    { ad: "Çeken kuvvet *F*", deger: sayiTR(kuvvet(k.m), 1), birim: "N" },
    { ad: "İvme *a*", deger: bitti ? sayiTR(k.a, 2) : "?", birim: "m/s²" },
    { ad: "İp gerilmesi *T*", deger: bitti ? sayiTR(k.M / 1000 * k.a, 2) : "?", birim: "N" },
    { ad: "Süre *t* (0,6 m)", deger: bitti && k.a > 0 ? sayiTR(sure(k.a), 2) : "–", birim: "s" },
  ];
}

// ---------- Çizim ----------
function disk(ctx, x, y, g, w = 42) {
  kutu(ctx, x - w / 2, y, w, diskBoy(g), { r: 3, renk: TC.konum, dolgu: alfaRenk(TC.konum, g === 100 ? 0.35 : 0.18), kal: 1.6 });
}
const blok = (ctx, x, y) => kutu(ctx, x, y, 46, 20, { r: 3, dolgu: alfaRenk(TC.cizgi, 0.35), kal: 1.6 });

function araba(ctx, y, x, s) {
  kutu(ctx, x, RAY - 42, AG, 26);
  for (const cx of [x + 22, x + AG - 22]) {
    ctx.beginPath(); ctx.arc(cx, RAY - 10, 9, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 2; ctx.stroke();
    const a = s * PX / 9;
    kalem(ctx, [[cx - 9 * Math.cos(a), RAY - 10 - 9 * Math.sin(a)], [cx + 9 * Math.cos(a), RAY - 10 + 9 * Math.sin(a)]], TC.soluk, 1.2);
  }
  for (const o of arabaOgeleri(y, x)) o.tur === "blok" ? blok(ctx, o.x, o.y) : disk(ctx, o.x + 20, o.y, o.tur, 40);
}

function eksen(ctx, g, xMax, yMax, xAd, yAd, xTik, yTik, renk) {
  const x0 = g.x + 40, x1 = g.x + g.w - 22, y0 = g.y + g.h - 30, y1 = g.y + 46;
  const px = (v) => x0 + (x1 - x0) * v / xMax, py = (v) => y0 + (y1 - y0) * v / yMax;
  for (const v of yTik) { kalem(ctx, [[x0, py(v)], [x1, py(v)]], alfaRenk(TC.cizgi, 0.18), 1); yaz(ctx, sayiTR(v, 1), x0 - 8, py(v), { capa: "trailing", renk: TC.cizgi }); }
  for (const v of xTik) { kalem(ctx, [[px(v), y0], [px(v), y1]], alfaRenk(TC.cizgi, 0.18), 1); yaz(ctx, sayiTR(v, 1), px(v), y0 + 17, { capa: "center", renk: TC.soluk }); }
  ok(ctx, x0, y0, x0, y1 - 10, TC.cizgi, 2); ok(ctx, x0, y0, x1 + 14, y0, TC.cizgi, 2);
  yaz(ctx, yAd, x0 + 10, y1 - 8, { ag: 700, renk });
  yaz(ctx, xAd, x1 + 12, y0 - 16, { ag: 700, renk: TC.cizgi, capa: "trailing" });
  return { px, py };
}

function grafik(ctx, durum, y, t) {
  const tur = durum.deger.grafik ?? 0, g = GR;
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fillRect(g.x, g.y, g.w, g.h);
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.45); ctx.lineWidth = 1; ctx.strokeRect(g.x, g.y, g.w, g.h);
  const k = y.durumu === "hazir" ? kutleler(y) : y.kosu;
  if (tur === 0) {
    const { px, py } = eksen(ctx, g, 2.5, 3, "*t* (s)", "*v* (m/s)", [0.5, 1, 1.5, 2], [1, 2, 3], TC.hiz);
    const cizgi = (a, t1, renk, kal) => kalem(ctx, [[px(0), py(0)], [px(Math.min(t1, 2.5)), py(Math.min(a * t1, 3))]], renk, kal);
    y.izler.forEach((a) => cizgi(a, Math.min(sure(a), 2.5), alfaRenk(TC.cizgi, 0.3), 1.6));
    if (y.durumu !== "hazir" && k.a > 0) {
      cizgi(k.a, t, TC.hiz, 3.4);
      const u = Math.min(t, 2.5); ctx.beginPath(); ctx.arc(px(u), py(Math.min(k.a * u, 3)), 6, 0, 7); ctx.fillStyle = TC.cisim; ctx.fill();
    }
    return;
  }
  const birOrtak = tur === 1;
  const Msis = k.M + k.m, F = kuvvet(k.m);
  const nok = y.olcumler.filter((p) => birOrtak ? p.M === Msis : p.F === F);
  const { px, py } = birOrtak ? eksen(ctx, g, 4, 6, "*F* (N)", "*a* (m/s²)", [1, 2, 3, 4], [2, 4, 6], TC.ivme)
    : eksen(ctx, g, 2.5, 6, "1/*M* (1/kg)", "*a* (m/s²)", [0.5, 1, 1.5], [2, 4, 6], TC.ivme);
  const nx = (p) => birOrtak ? p.F : 1000 / p.M;
  yaz(ctx, birOrtak ? `*M* = ${nb(Msis / 1000, "kg")}` : `*F* = ${nb(F, "N")}`, g.x + g.w - 10, g.y + 18, { ag: 700, renk: TC.konum, capa: "trailing" });
  if (nok.length > 1) { const u = nok.reduce((a, b) => (nx(b) > nx(a) ? b : a)); kalem(ctx, [[px(0), py(0)], [px(nx(u)), py(u.a)]], alfaRenk(TC.ivme, 0.8), 2, { kesik: [7, 5] }); }
  for (const p of nok) { ctx.beginPath(); ctx.arc(px(nx(p)), py(p.a), 6, 0, 7); ctx.fillStyle = TC.ivme; ctx.fill(); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 1.5; ctx.stroke(); }
  if (!nok.length) yaz(ctx, "Ölçüm için BIRAK", g.x + g.w / 2 + 16, g.y + 110, { capa: "center", renk: TC.soluk });
}

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum);
  if (y.durumu === "kosuyor" && gecen(y) >= sure(y.kosu.a)) bitir(durum, y);
  const k = y.durumu === "hazir" ? kutleler(y) : y.kosu;
  const t = y.durumu === "hazir" ? 0 : y.durumu === "bitti" ? sure(k.a) : gecen(y);
  const s = y.durumu === "hazir" ? 0 : konum(k.a, t);
  zemin(ctx, w, h, durum.azHareket ? 1 : akici((performance.now() - y.dogdu) / 900));

  // Ray, makara, ip, kanca
  kalem(ctx, [[16, RAY], [392, RAY]], TC.cizgi, 2.4);
  for (let m = 0; m <= 0.6001; m += 0.1) kalem(ctx, [[arabaX(m) + AG, RAY], [arabaX(m) + AG, RAY + (Math.round(m * 10) % 3 ? 5 : 10)]], TC.soluk, 1.3);
  taraliBlok(ctx, arabaX(YOL) + AG, RAY - 16, 8, 16);
  kalem(ctx, [[388, RAY], [MAKARA.x, MAKARA.y]], TC.cizgi, 3);
  const x = arabaX(s), ky = KANCA_Y + s * PX;
  kalem(ctx, [[x + AG, IP_Y], [MAKARA.x, IP_Y]], TC.cizgi, 1.6);
  kalem(ctx, [[IPX, MAKARA.y], [IPX, ky]], TC.cizgi, 1.6);
  ctx.beginPath(); ctx.arc(MAKARA.x, MAKARA.y, MAKARA.r, 0, 7); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 2.4; ctx.stroke();
  araba(ctx, y, x, s);
  kalem(ctx, [[IPX, ky], [IPX, ky + 12]], TC.cizgi, 2.4);
  kalem(ctx, [[IPX - 20, ky + 12], [IPX + 20, ky + 12]], TC.cizgi, 2.4);
  for (const o of kancaOgeleri(y, ky)) disk(ctx, IPX, o.y, o.tur);
  if (y.kanca.length === 0) yaz(ctx, "kanca boş", IPX + 6, ky + 30, { capa: "center", renk: TC.soluk });

  // Raf
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.5); ctx.lineWidth = 1.2; ctx.strokeRect(478, 66, 150, 232);
  yaz(ctx, "Sürükle", 553, 82, { capa: "center", renk: TC.soluk });
  disk(ctx, 552, 103, 50); yaz(ctx, `50${NS}g`, 552, 134, { capa: "center", renk: TC.cizgi });
  disk(ctx, 552, 171, 100); yaz(ctx, `100${NS}g`, 552, 204, { capa: "center", renk: TC.cizgi });
  blok(ctx, 529, 246); yaz(ctx, `500${NS}g blok`, 552, 284, { capa: "center", renk: TC.cizgi });
  yaz(ctx, `Araba: 400${NS}g`, 553, 322, { capa: "center", renk: TC.soluk });
  yaz(ctx, `*g* = 10${NS}m/s²`, 553, 350, { capa: "center", renk: TC.soluk });

  grafik(ctx, durum, y, t);
  if (y.durumu !== "hazir" && k.a > 0) ok(ctx, x + AG / 2 - 20, RAY + 16, x + AG / 2 - 20 + Math.max(k.a * t * 26, 0), RAY + 16, TC.hiz, 3);

  // Üst satır
  yaz(ctx, `*t* = ${sayiTR(t, 2)}${NS}s`, 18, 26, { ag: 700, boyut: 24, renk: TC.konum });
  const metin = y.durumu === "hazir" ? (k.m > 0 ? "*a* = ? Hesapla, sonra bırak" : "Kancaya disk sürükle")
    : y.durumu === "kosuyor" ? "" : !(k.a > 0) ? "Yük yok: araba durur, *a* = 0"
    : k.tahmin > 0 ? (Math.abs(k.tahmin - k.a) < 0.06 ? `Tahmin doğru: *a* = ${nb(k.a, "m/s²")}` : `Tahmin ${sayiTR(k.tahmin, 1)}; sonuç ${nb(k.a, "m/s²")}`)
      : `*a* = ${nb(k.a, "m/s²")}`;
  yaz(ctx, metin, 326, 26, { capa: "center", renk: y.durumu === "bitti" ? TC.konum : TC.cizgi });
  dugme(ctx, DUGME, y.durumu === "bitti" ? "BAŞA AL" : "BIRAK", { dolu: y.durumu !== "bitti", soluk: y.durumu === "kosuyor" });

  if (y.tut?.x != null) y.tut.tur === "blok" ? blok(ctx, y.tut.x - 23, y.tut.y - 10) : disk(ctx, y.tut.x, y.tut.y - 7, y.tut.tur);
}
