// `circularPuck` sahnesi (11. sınıf, Düzgün Çembersel Hareket): hava masasında iple pime bağlı disk, üstten görünüş.
// Swift: FizikKit/.../Animations/CircularPuck.swift (model) + FizikDers/.../Views/Animations/CircularPuckView.swift (çizim).
// Birebir taşıma: stroboskop görüntüleri, Δv üçgeni, merkezcil ivme/kuvvet okları, ip kopması; *aₘ* yazısının yer seçimi dahil.
import { RENK, ok, kesikli, sayiTR } from "../anim/cizim.js";
import { R, hex, pencere, sirali, yumusat, yaz, olc, daire, bulanik, yon, oteleme, karisNokta, okSekli, dikGrad } from "./_kuvvet.js";

// ---------- Model (CircularPuck.swift) ----------
const KUTLE = 0.5, YARICAP = 0.4, SURAT = 1.2, GORUNTU_SAYISI = 8, OYNATMA = 0.5, KOPMA_GORUNTUSU = 6, DUZ_ARALIK = 2, BIRAKMA_BEKLEME = 0.5;
const DELTA_CIFTI = { ilk: 7, ikinci: 8 };
const acisalHiz = SURAT / YARICAP, periyot = 2 * Math.PI * YARICAP / SURAT;
const merkezciIvme = SURAT * SURAT / YARICAP, merkezciKuvvet = KUTLE * merkezciIvme;
const aralik = periyot / GORUNTU_SAYISI, adimYol = SURAT * aralik;
const kopmaAni = periyot + KOPMA_GORUNTUSU * aralik, bitisAni = kopmaAni + DUZ_ARALIK * aralik;
const birakmaSuresi = (bitisAni - periyot) / OYNATMA + BIRAKMA_BEKLEME;
const deltaOrtaAci = (2 * Math.PI * DELTA_CIFTI.ilk / GORUNTU_SAYISI + 2 * Math.PI * DELTA_CIFTI.ikinci / GORUNTU_SAYISI) / 2;

const aciGoruntu = (i) => 2 * Math.PI * i / GORUNTU_SAYISI;
const kisitliZaman = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), bitisAni) : 0);
function konum(zaman) {
  const t = kisitliZaman(zaman);
  if (t <= kopmaAni) { const a = acisalHiz * t; return { x: YARICAP * Math.cos(a), y: YARICAP * Math.sin(a) }; }
  const a = acisalHiz * kopmaAni, d = SURAT * (t - kopmaAni);
  return { x: YARICAP * Math.cos(a) - d * Math.sin(a), y: YARICAP * Math.sin(a) + d * Math.cos(a) };
}
function hiz(zaman) {
  const a = acisalHiz * Math.min(kisitliZaman(zaman), kopmaAni);
  return { x: -SURAT * Math.sin(a), y: SURAT * Math.cos(a) };
}
function goruntu(indeks, zaman, cemberde) {
  const p = konum(zaman), v = hiz(zaman);
  return { indeks, zaman, x: p.x, y: p.y, hizX: v.x, hizY: v.y, cemberde };
}

/** CircularPuck.state(frame, start:) */
function durum(kare) {
  const birakiyor = kare.basladi("release");
  const birakmaGecen = kare.ilerleme("release") * birakmaSuresi;
  const zaman = birakiyor ? Math.min(periyot + birakmaGecen * OYNATMA, bitisAni) : periyot * kare.ilerleme("orbit");
  const bagli = !birakiyor || zaman < kopmaAni - 1e-9;
  const goruntuler = [];
  if (kare.basladi("orbit")) {
    for (let k = 0; k < GORUNTU_SAYISI; k++) if (k * aralik <= zaman + 1e-9) goruntuler.push(goruntu(k, k * aralik, true));
    if (birakiyor) for (let j = 1; j <= DUZ_ARALIK; j++) if (kopmaAni + j * aralik <= zaman + 1e-9) goruntuler.push(goruntu(GORUNTU_SAYISI + j - 1, kopmaAni + j * aralik, false));
  }
  const kurulum = kare.ilerleme("setup"), delta = kare.ilerleme("deltaV"), merkezci = kare.ilerleme("centripetal");
  let durak;
  if (birakiyor) durak = 1 - pencere(birakmaGecen, 0, 0.2);
  else if (kare.basladi("deltaV")) durak = pencere(delta, 0, 0.06);
  else durak = 0;
  const ivmeler = [];
  for (let k = 0; k < GORUNTU_SAYISI; k++) {
    if (k === 0) {
      const uzak = birakiyor ? (zaman - periyot) / aralik : 0;
      ivmeler.push(merkezci >= 1 ? pencere(uzak, 0.35, 0.75) : 0);
    } else ivmeler.push(sirali(merkezci, k - 1, GORUNTU_SAYISI - 1, 0.35, 0.08, 0.5));
  }
  const yaziSoner = pencere(birakmaGecen, 0, 0.3);
  const ivmeYazisi = bagli ? pencere(merkezci, 0.5, 0.62) * (1 - yaziSoner) : pencere((zaman - kopmaAni) / OYNATMA, 0.2, 0.6);
  const simdi = konum(zaman), v = hiz(zaman);
  return {
    zaman, x: simdi.x, y: simdi.y, hizX: v.x, hizY: v.y, bagli,
    gorunum: pencere(kurulum, 0, 0.3), yaricapYazisi: pencere(kurulum, 0.3, 0.55), hizOku: pencere(kurulum, 0.55, 0.85),
    hizYazisi: pencere(kurulum, 0.8, 1), notlar: pencere(kurulum, 0.75, 1), durak, goruntuler,
    vurgu: pencere(delta, 0.02, 0.14), tasima: pencere(delta, 0.14, 0.4), kopyaYazilari: pencere(delta, 0.32, 0.44),
    fark: pencere(delta, 0.46, 0.62), farkYazisi: pencere(delta, 0.58, 0.68), aktarim: pencere(delta, 0.68, 0.86),
    yaricapCizgisi: pencere(delta, 0.84, 0.98), aktarimSoner: pencere(merkezci, 0, 0.12),
    ivmeler, ivmeYazisi, kuvvet: bagli ? pencere(merkezci, 0.62, 0.82) : 0, kuvvetYazisi: pencere(merkezci, 0.78, 0.92),
    teget: pencere(birakmaGecen, 0, 0.6), yazilarSoner: yaziSoner, birakmaGecen,
  };
}

// ---------- Çizim (CircularPuckView.swift) ----------
const C = {
  hiz: RENK.vurgu, ivme: RENK.uyari, kuvvet: RENK.kuvvet, ink: R.ink, ikincil: R.ikincilYazi,
  masaUst: "#F1F3F5", masaAlt: "#E3E7EB", delik: "#B9C1C9", kenar: "#D9DDE2",
  diskIsik: "#5A636E", topuzKenar: "#5C646E", pimDelik: "#4A525C", ip: "#5B5248", hub: "#8D959E", rayKenar: "#7D858F",
  arabaUst: "#4C545E", arabaAlt: "#262B31", arabaKenar: "#15181C", celikUst: "#E3E6E9", celikAlt: "#9AA2AB",
};
const INSET = 8, RIM = 7, MASA_KOSE = 4, KENAR_PAYI = 0.06;
const DISK_ORAN = 0.045, MIN_DISK = 11, MAX_DISK = 20, PIM_ORAN = 0.016, MIN_PIM = 5;
const OK_ZAMANI = 0.18, IVME_OLCEGI = 0.036, KUVVET_OLCEGI = 0.09, SOLUK = 0.45;
const DELIK_ARALIGI = 0.1, DELIK_YARICAP = 1.3;
const BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, YAZI_BOSLUK = 6, MERKEZ_DX = 16, MERKEZ_DY = 14;
const HALKA_BOSLUK = 5, HALKA_KALINLIK = 2, MUREKKEP = 0.8;
const IVME_SIRASI = [4, 3, 5, 2, 6, 1, 7];
const YORUNGE_YARI = 0.7, IP_YARI = 0.8, GEVSEK_EGRI = 5;
const UCGEN_SAG = 40, UCGEN_BOSLUK = 10, TEGET_ONCE = 0.1, GEVSEK_UZUNLUK = 0.12;
const DURUM_YUKSELT = 4, CUBUK_EN = 4.5, CUBUK_ARA = 4, DURAK_YAZI_ARA = 8;
const GOVDE_YARI = 4 / 2 + HALE_PAYI;

function disk(ctx, cx, cy, r, soluk, opaklik) {
  if (!(opaklik > 0.001)) return;
  ctx.save();
  ctx.globalAlpha = opaklik;
  if (soluk) {
    daire(ctx, cx, cy, r); ctx.fillStyle = C.masaUst; ctx.fill();
    ctx.globalAlpha = opaklik * SOLUK;
  } else {
    bulanik(ctx, 2.2, `rgba(0,0,0,${0.24 * opaklik})`, () => { daire(ctx, cx + 2.5, cy + 3, r * 1.08); ctx.fill(); });
  }
  const g = ctx.createRadialGradient(cx - 0.16 * r, cy - 0.24 * r, 0, cx - 0.16 * r, cy - 0.24 * r, 1.4 * r);
  g.addColorStop(0, C.diskIsik); g.addColorStop(0.7, C.arabaUst); g.addColorStop(1, C.arabaAlt);
  daire(ctx, cx, cy, r); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = C.arabaKenar; ctx.lineWidth = 1; ctx.stroke();
  daire(ctx, cx, cy, r * 0.78); ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 1.2; ctx.stroke();
  const topuz = Math.max(r * 0.2, 2.4);
  daire(ctx, cx, cy, topuz); ctx.fillStyle = celik(ctx, cx, cy, topuz); ctx.fill();
  ctx.strokeStyle = C.topuzKenar; ctx.lineWidth = 0.6; ctx.stroke();
  ctx.restore();
}

function celik(ctx, cx, cy, r) {
  const g = ctx.createRadialGradient(cx - 0.2 * r, cy - 0.3 * r, 0, cx - 0.2 * r, cy - 0.3 * r, 1.4 * r);
  g.addColorStop(0, C.celikUst); g.addColorStop(1, C.celikAlt);
  return g;
}

function pim(ctx, cx, cy, r, opaklik) {
  if (!(opaklik > 0.001)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  daire(ctx, cx, cy, r); ctx.fillStyle = celik(ctx, cx, cy, r); ctx.fill();
  ctx.strokeStyle = C.topuzKenar; ctx.lineWidth = 1; ctx.stroke();
  daire(ctx, cx, cy, r * 0.35); ctx.fillStyle = C.pimDelik; ctx.fill();
  ctx.restore();
}

// ---- Yazı yer seçimi: kutu ile çizimler arası uzaklıklar ----
const kutu = (x, y, g, h) => ({ minX: x, minY: y, maxX: x + g, maxY: y + h, midX: x + g / 2, midY: y + h / 2 });
function kutuNokta(b, p) { return Math.hypot(Math.max(b.minX - p[0], 0, p[0] - b.maxX), Math.max(b.minY - p[1], 0, p[1] - b.maxY)); }
function dogruNokta(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
  if (!(l2 > 1e-12)) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.min(Math.max(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2, 0), 1);
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
function dogruKutuyaDeger(b, a, c) {
  let alt = 0, ust = 1;
  const dx = c[0] - a[0], dy = c[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - b.minX], [dx, b.maxX - a[0]], [-dy, a[1] - b.minY], [dy, b.maxY - a[1]]]) {
    if (Math.abs(p) < 1e-12) { if (q < 0) return false; continue; }
    const t = q / p;
    if (p < 0) { if (t > ust) return false; alt = Math.max(alt, t); } else { if (t < alt) return false; ust = Math.min(ust, t); }
  }
  return true;
}
function kutuDogru(b, a, c) {
  if (dogruKutuyaDeger(b, a, c)) return 0;
  let s = Math.min(kutuNokta(b, a), kutuNokta(b, c));
  for (const k of [[b.minX, b.minY], [b.maxX, b.minY], [b.maxX, b.maxY], [b.minX, b.maxY]]) s = Math.min(s, dogruNokta(k, a, c));
  return s;
}
function kutuUcgen(b, u) {
  const p = [b.midX, b.midY];
  const cap = (o, a, c) => (a[0] - o[0]) * (c[1] - o[1]) - (a[1] - o[1]) * (c[0] - o[0]);
  const d1 = cap(u[0], u[1], p), d2 = cap(u[1], u[2], p), d3 = cap(u[2], u[0], p);
  if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) return 0;
  return Math.min(kutuDogru(b, u[0], u[1]), kutuDogru(b, u[1], u[2]), kutuDogru(b, u[2], u[0]));
}
function kutuHalka(b, c, r) {
  const yakin = kutuNokta(b, c);
  const uzak = Math.max(Math.hypot(b.minX - c[0], b.minY - c[1]), Math.hypot(b.maxX - c[0], b.minY - c[1]), Math.hypot(b.maxX - c[0], b.maxY - c[1]), Math.hypot(b.minX - c[0], b.maxY - c[1]));
  if (yakin > r) return yakin - r;
  if (uzak < r) return r - uzak;
  return 0;
}
const kutuKutu = (a, b) => Math.hypot(Math.max(b.minX - a.maxX, 0, a.minX - b.maxX), Math.max(b.minY - a.maxY, 0, a.minY - b.maxY));

function okKenar(ok_, alt, ust) { // ArrowShape.sideClearance
  const govdeSonu = ok_.uzunluk - ok_.basUzunluk, lo = Math.max(alt, 0), hi = Math.min(ust, ok_.uzunluk);
  if (!(hi > govdeSonu && hi >= lo && ok_.basUzunluk > 0)) return GOVDE_YARI;
  const boyunca = Math.max(lo, govdeSonu);
  return Math.max(GOVDE_YARI, ok_.basYari * (1 - (boyunca - govdeSonu) / ok_.basUzunluk) + HALE_PAYI);
}

function engelCakisma(e, b, bosluk) {
  let top = 0;
  for (const r of e.halkalar) top += Math.max(0, bosluk + r.yari - kutuHalka(b, r.merkez, r.yaricap));
  for (const d of e.diskler) top += Math.max(0, bosluk + d.yaricap - kutuNokta(b, d.merkez));
  for (const l of e.cizgiler) top += Math.max(0, bosluk + l.yari - kutuDogru(b, l.a, l.b));
  for (const o of e.oklar) {
    top += Math.max(0, bosluk + GOVDE_YARI - kutuDogru(b, o.bas, o.taban));
    top += Math.max(0, bosluk + HALE_PAYI - kutuUcgen(b, o.bas3));
  }
  for (const o of e.kutular) top += Math.max(0, bosluk - kutuKutu(b, o));
  return top;
}

function adayYerler(o, geri, boyut) {
  const d = o.yon, uz = o.uzunluk;
  const kapsam = (n) => Math.abs(n[0]) * boyut.g / 2 + Math.abs(n[1]) * boyut.y / 2;
  const boyuncaYari = kapsam(d);
  const alongs = [0.5 * uz, ...[0, 0.25, 0.5, 0.75, 1].map((f) => boyuncaYari + f * uz), uz - boyuncaYari];
  const sonuc = [];
  for (const n of [geri, [-geri[0], -geri[1]]]) {
    const yanYari = kapsam(n);
    for (const m of alongs) {
      const disari = okKenar(o, m - boyuncaYari, m + boyuncaYari) + YAZI_BOSLUK + yanYari;
      sonuc.push([o.bas[0] + d[0] * m + n[0] * disari, o.bas[1] + d[1] * m + n[1] * disari]);
    }
  }
  sonuc.push(oteleme(o.uc, d, HALE_PAYI + YAZI_BOSLUK + boyuncaYari));
  return sonuc;
}

function ivmeYaziMerkezi(boyut, adaylar, engeller, sinir) {
  let enIyi = Infinity, merkez = null;
  for (const a of adaylar) {
    for (const c of adayYerler(a.ok, a.geri, boyut)) {
      const b = kutu(c[0] - boyut.g / 2, c[1] - boyut.y / 2, boyut.g, boyut.y);
      const disarida = Math.max(0, sinir.minX - b.minX) + Math.max(0, b.maxX - sinir.maxX) + Math.max(0, sinir.minY - b.minY) + Math.max(0, b.maxY - sinir.maxY);
      const maliyet = engelCakisma(engeller, b, YAZI_BOSLUK) + 10 * disarida;
      if (maliyet < enIyi - 1e-6) { enIyi = maliyet; merkez = c; }
      if (enIyi <= 1e-6) return merkez;
    }
  }
  return merkez;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  const gorunum = yumusat(d.gorunum);
  const satir = 24;
  const basPayi = BAS_YARI + HALE_PAYI;

  // Ölçek
  const okMetre = SURAT * OK_ZAMANI;
  const ucYaricap = Math.hypot(YARICAP, okMetre), onde = Math.atan2(okMetre, YARICAP);
  const solMenzil = -ucYaricap * Math.cos(0.75 * Math.PI + onde);
  const sagMenzil = DUZ_ARALIK * adimYol + okMetre + KENAR_PAYI;
  const ustMenzil = ucYaricap * Math.sin(0.25 * Math.PI + onde);
  const sx = (w - 2 * INSET - RIM - 2 * basPayi - 4) / (solMenzil + sagMenzil);
  const sy = (h - 2 * INSET - 2 * basPayi) / (2 * ustMenzil);
  const olcek = Math.max(Math.min(sx, sy), 1);
  const kullanilan = INSET + basPayi + 4 + (solMenzil + sagMenzil) * olcek + basPayi + RIM + INSET;
  const artan = Math.max(w - kullanilan, 0);
  const originX = INSET + basPayi + 4 + artan / 2;
  const nokta = (x, y) => [originX + (x + solMenzil) * olcek, h / 2 - y * olcek];
  const uz = (m) => m * olcek;
  const goruntuNokta = (i) => { const a = aciGoruntu(i); return nokta(YARICAP * Math.cos(a), YARICAP * Math.sin(a)); };
  const merkez = nokta(0, 0);
  const yorungeYaricap = uz(YARICAP);
  const diskR = Math.min(Math.max(DISK_ORAN * olcek, MIN_DISK), MAX_DISK);
  const hizUz = uz(okMetre), ivmeUz = uz(merkezciIvme * IVME_OLCEGI), kuvvetUz = uz(merkezciKuvvet * KUVVET_OLCEGI);

  ctx.save();
  // Masa
  ctx.fillStyle = C.kenar; ctx.fillRect(0, 0, w, h);
  const masa = { x: RIM, y: RIM, g: Math.max(w - 2 * RIM, 1), h: Math.max(h - 2 * RIM, 1) };
  const masaYolu = () => { const r = MASA_KOSE; ctx.beginPath(); ctx.roundRect(masa.x, masa.y, masa.g, masa.h, r); };
  masaYolu(); ctx.fillStyle = dikGrad(ctx, masa.y, masa.y + masa.h, C.masaUst, C.masaAlt); ctx.fill();
  masaYolu(); ctx.strokeStyle = C.rayKenar; ctx.lineWidth = 1; ctx.stroke();
  const masaSag = masa.x + masa.g;
  const delikAdim = uz(DELIK_ARALIGI);
  const ic = { minX: masa.x + 4, minY: masa.y + 4, maxX: masa.x + masa.g - 4, maxY: masa.y + masa.h - 4 };
  if (delikAdim > 8 && ic.maxX > ic.minX && ic.maxY > ic.minY) {
    const i0 = Math.floor((ic.minX - merkez[0]) / delikAdim) - 1, i1 = Math.max(Math.ceil((ic.maxX - merkez[0]) / delikAdim), i0);
    const j0 = Math.floor((ic.minY - merkez[1]) / delikAdim) - 1, j1 = Math.max(Math.ceil((ic.maxY - merkez[1]) / delikAdim), j0);
    ctx.beginPath();
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const px = merkez[0] + (i + 0.5) * delikAdim, py = merkez[1] + (j + 0.5) * delikAdim;
      if (px < ic.minX || px > ic.maxX || py < ic.minY || py > ic.maxY) continue;
      ctx.moveTo(px + DELIK_YARICAP, py); ctx.arc(px, py, DELIK_YARICAP, 0, Math.PI * 2);
    }
    ctx.fillStyle = hex(C.delik, 0.9); ctx.fill();
  }

  // Kesik yörünge
  daire(ctx, merkez[0], merkez[1], yorungeYaricap);
  ctx.strokeStyle = hex(C.hub, 0.8 * gorunum); ctx.lineWidth = 1.4; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);

  // Oynatma durumu (sağ üst)
  const notlar = yumusat(d.notlar), durak = yumusat(d.durak);
  const durumSag = w - INSET - RIM, durumUst = INSET + RIM - DURUM_YUKSELT;
  yaz(ctx, "×½ yavaş", durumSag, durumUst, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [1, 0], opaklik: notlar * (1 - durak) });
  if (durak > 0) {
    ctx.save(); ctx.globalAlpha = durak;
    const metin = "an durduruldu", orta = durumUst + satir / 2, cubukH = satir * 0.55;
    const solCubuk = durumSag - olc(ctx, metin).g - DURAK_YAZI_ARA - 2 * CUBUK_EN - CUBUK_ARA;
    for (let i = 0; i < 2; i++) {
      ctx.beginPath(); ctx.roundRect(solCubuk + i * (CUBUK_EN + CUBUK_ARA), orta - cubukH / 2, CUBUK_EN, cubukH, 1.2);
      ctx.fillStyle = C.ink; ctx.fill();
    }
    yaz(ctx, metin, durumSag, orta, { renk: C.ink, bag: [1, 0.5] });
    ctx.restore();
  }
  yaz(ctx, "Görüntüler ⅛ tur arayla", durumSag, durumUst + satir, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [1, 0], opaklik: notlar });

  // Kopma doğrultusu
  const kopmaAcisi = acisalHiz * kopmaAni;
  const kopmaNoktasi = nokta(YARICAP * Math.cos(kopmaAcisi), YARICAP * Math.sin(kopmaAcisi));
  const kv = hiz(kopmaAni), kopmaYon = yon(kv.x, kv.y);
  const teget = yumusat(d.teget);
  if (teget > 0 && kopmaYon[0] > 0.1) {
    const bas = oteleme(kopmaNoktasi, kopmaYon, -uz(TEGET_ONCE));
    const erisim = (masaSag - 6 - bas[0]) / kopmaYon[0];
    const son = oteleme(bas, kopmaYon, erisim * teget);
    ctx.beginPath(); ctx.moveTo(...bas); ctx.lineTo(...son);
    ctx.strokeStyle = hex(C.hiz, 0.7); ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
  }

  // İvme okları (görüntülerin altında)
  for (const g of d.goruntuler) {
    if (!g.cemberde || !(g.indeks < d.ivmeler.length)) continue;
    const gosterilen = yumusat(d.ivmeler[g.indeks]);
    if (!(gosterilen > 0)) continue;
    const c = nokta(g.x, g.y), ice = yon(merkez[0] - c[0], -(merkez[1] - c[1]));
    const u = oteleme(c, ice, ivmeUz * gosterilen);
    ok(ctx, c[0], c[1], u[0], u[1], { renk: C.ivme });
  }

  // İp, ipin kuvveti, pim
  const diskNokta = nokta(d.x, d.y);
  const pimR = Math.max(PIM_ORAN * olcek, MIN_PIM);
  if (d.bagli) {
    ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(...diskNokta);
    ctx.strokeStyle = hex(C.ip, gorunum); ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
    const kuvvet = yumusat(d.kuvvet);
    if (kuvvet > 0) {
      const ice = yon(merkez[0] - diskNokta[0], -(merkez[1] - diskNokta[1]));
      const u = oteleme(diskNokta, ice, kuvvetUz * kuvvet);
      ok(ctx, diskNokta[0], diskNokta[1], u[0], u[1], { renk: C.kuvvet });
    }
  } else {
    const disari = [Math.cos(kopmaAcisi), -Math.sin(kopmaAcisi)], boy = uz(GEVSEK_UZUNLUK);
    const son = oteleme(merkez, disari, boy);
    ctx.beginPath(); ctx.moveTo(...merkez);
    ctx.quadraticCurveTo(merkez[0] + disari[0] * boy / 2 + disari[1] * GEVSEK_EGRI, merkez[1] + disari[1] * boy / 2 - disari[0] * GEVSEK_EGRI, son[0], son[1]);
    ctx.strokeStyle = hex(C.ip, 0.6); ctx.lineWidth = 1.6; ctx.stroke();
  }
  pim(ctx, merkez[0], merkez[1], pimR, gorunum);

  // Görüntüler: teğet hız okları, üstlerinde soluk diskler
  for (const g of d.goruntuler) {
    const c = nokta(g.x, g.y), u = oteleme(c, yon(g.hizX, g.hizY), hizUz);
    ok(ctx, c[0], c[1], u[0], u[1], { renk: C.hiz });
  }
  for (const g of d.goruntuler) { const c = nokta(g.x, g.y); disk(ctx, c[0], c[1], diskR, true, 1); }

  // Δv çiftinin halkaları
  const soner = 1 - yumusat(d.aktarimSoner);
  const ilkGor = goruntuNokta(DELTA_CIFTI.ilk), ikinciGor = goruntuNokta(DELTA_CIFTI.ikinci);
  const vurgu = yumusat(d.vurgu) * soner;
  if (vurgu > 0) for (const p of [ilkGor, ikinciGor]) {
    daire(ctx, p[0], p[1], diskR + HALKA_BOSLUK); ctx.strokeStyle = hex(C.ink, 0.85 * vurgu); ctx.lineWidth = HALKA_KALINLIK; ctx.stroke();
  }

  // Canlı disk ve hız oku
  const hizGosterilen = yumusat(d.hizOku);
  if (hizGosterilen > 0) {
    const ileri = yon(d.hizX, d.hizY), u = oteleme(diskNokta, ileri, hizUz * hizGosterilen);
    ok(ctx, diskNokta[0], diskNokta[1], u[0], u[1], { renk: C.hiz });
  }
  disk(ctx, diskNokta[0], diskNokta[1], diskR, false, gorunum);

  // Yazılar
  const baslangicNokta = goruntuNokta(0), kalan = 1 - yumusat(d.yazilarSoner);
  const hizMetni = "*v* = " + sayiTR(SURAT, 1) + " m/s", kutleMetni = sayiTR(KUTLE, 1) + " kg", yaricapMetni = "*r* = " + sayiTR(YARICAP, 1) + " m";
  const kuvvetMetni = "*F*ₘ = " + sayiTR(merkezciKuvvet, 1) + " N", ivmeMetni = "*a*ₘ = " + sayiTR(merkezciIvme, 1) + " m/s²";
  const hizAt = [baslangicNokta[0] + 2 + YAZI_BOSLUK, baslangicNokta[1] - hizUz / 2];
  const kutleAt = [baslangicNokta[0] + diskR + HALKA_BOSLUK + HALKA_KALINLIK / 2 + YAZI_BOSLUK, baslangicNokta[1]];
  yaz(ctx, hizMetni, hizAt[0], hizAt[1], { renk: C.hiz, bag: [0, 0.5], opaklik: yumusat(d.hizYazisi) });
  yaz(ctx, kutleMetni, kutleAt[0], kutleAt[1], { renk: C.ink, bag: [0, 0.5], opaklik: yumusat(d.yaricapYazisi) * kalan });
  const yaricapAt = [merkez[0] + MERKEZ_DX, merkez[1] - MERKEZ_DY], kuvvetAt = [merkez[0] + MERKEZ_DX, merkez[1] + MERKEZ_DY];
  yaz(ctx, yaricapMetni, yaricapAt[0], yaricapAt[1], { renk: C.ink, bag: [0, 1], opaklik: yumusat(d.yaricapYazisi) * kalan });
  yaz(ctx, kuvvetMetni, kuvvetAt[0], kuvvetAt[1], { renk: C.kuvvet, bag: [0, 0], opaklik: yumusat(d.kuvvetYazisi) * kalan });

  // aₘ: okların yönüne göre seçilen yerde
  const ivmeGosterilen = yumusat(d.ivmeYazisi);
  if (ivmeGosterilen > 0.001) {
    const murekkepKutu = (metin, at, bag) => {
      const o = olc(ctx, metin), pad = o.y * (1 - MUREKKEP) / 2;
      return kutu(at[0] - bag[0] * o.g, at[1] - bag[1] * o.y + pad, o.g, o.y - 2 * pad);
    };
    const e = { halkalar: [], diskler: [], cizgiler: [], oklar: [], kutular: [] };
    e.halkalar.push({ merkez, yaricap: yorungeYaricap, yari: YORUNGE_YARI });
    e.diskler.push({ merkez, yaricap: pimR });
    const iceOklar = [], gerler = [];
    for (let k = 0; k < GORUNTU_SAYISI; k++) {
      const a = aciGoruntu(k), p = goruntuNokta(k);
      const ileri = [-Math.sin(a), -Math.cos(a)], ice = [-Math.cos(a), Math.sin(a)];
      const o = okSekli(p, oteleme(p, ice, ivmeUz));
      e.diskler.push({ merkez: p, yaricap: diskR });
      e.oklar.push(okSekli(p, oteleme(p, ileri, hizUz)), o);
      iceOklar.push(o); gerler.push([-ileri[0], -ileri[1]]);
    }
    const adaylar = IVME_SIRASI.filter((i) => i < iceOklar.length).map((i) => ({ ok: iceOklar[i], geri: gerler[i] }));
    e.cizgiler.push({ a: merkez, b: baslangicNokta, yari: IP_YARI });
    e.oklar.push(okSekli(baslangicNokta, oteleme(baslangicNokta, yon(merkez[0] - baslangicNokta[0], -(merkez[1] - baslangicNokta[1])), kuvvetUz)));
    const disari = [Math.cos(kopmaAcisi), -Math.sin(kopmaAcisi)];
    e.cizgiler.push({ a: merkez, b: oteleme(merkez, disari, uz(GEVSEK_UZUNLUK)), yari: IP_YARI + GEVSEK_EGRI });
    if (kopmaYon[0] > 0.1) {
      const bas = oteleme(kopmaNoktasi, kopmaYon, -uz(TEGET_ONCE));
      const erisim = (masaSag - 6 - bas[0]) / kopmaYon[0];
      e.cizgiler.push({ a: bas, b: oteleme(bas, kopmaYon, erisim), yari: Math.max(diskR, basPayi) });
    }
    e.kutular.push(murekkepKutu(hizMetni, hizAt, [0, 0.5]), murekkepKutu(kutleMetni, kutleAt, [0, 0.5]),
      murekkepKutu(yaricapMetni, yaricapAt, [0, 1]), murekkepKutu(kuvvetMetni, kuvvetAt, [0, 0]));
    const durumGenislik = Math.max(olc(ctx, "×½ yavaş", { kalin: false, agirlik: 500 }).g, olc(ctx, "Görüntüler ⅛ tur arayla", { kalin: false, agirlik: 500 }).g,
      olc(ctx, "an durduruldu").g + DURAK_YAZI_ARA + 2 * CUBUK_EN + CUBUK_ARA);
    const durumIc = satir * (1 - MUREKKEP) / 2;
    e.kutular.push(kutu(durumSag - durumGenislik, durumUst + durumIc, durumGenislik, 2 * satir - 2 * durumIc));
    const o = olc(ctx, ivmeMetni);
    const yer = ivmeYaziMerkezi({ g: o.g, y: o.y * MUREKKEP }, adaylar, e, { minX: masa.x + 2, minY: masa.y + 2, maxX: masa.x + masa.g - 2, maxY: masa.y + masa.h - 2 });
    if (yer) yaz(ctx, ivmeMetni, yer[0], yer[1], { renk: C.ivme, bag: [0.5, 0.5], opaklik: ivmeGosterilen });
  }

  // Δv üçgeni (sağ altta, düz yolun üstünde)
  const v1 = hiz(DELTA_CIFTI.ilk * aralik), v2 = hiz(DELTA_CIFTI.ikinci * aralik);
  const t1 = yon(v1.x, v1.y), t2 = yon(v2.x, v2.y);
  const kuyruk = [w - INSET - RIM - UCGEN_SAG - Math.max(t1[0], 0) * hizUz, kopmaNoktasi[1] - diskR - basPayi - UCGEN_BOSLUK];
  const uc1 = oteleme(kuyruk, t1, hizUz), uc2 = oteleme(kuyruk, t2, hizUz);
  if (soner > 0) {
    ctx.save(); ctx.globalAlpha = soner;
    const tasima = yumusat(d.tasima);
    if (tasima > 0) for (const [kaynak, t] of [[ilkGor, t1], [ikinciGor, t2]]) {
      const o = karisNokta(kaynak, kuyruk, tasima), u = oteleme(o, t, hizUz);
      ok(ctx, o[0], o[1], u[0], u[1], { renk: C.hiz });
    }
    ctx.restore();
    const kopya = yumusat(d.kopyaYazilari) * soner;
    const orta1 = oteleme(kuyruk, t1, hizUz / 2);
    yaz(ctx, "**v**₁", orta1[0] + 10, orta1[1] + 8, { renk: C.hiz, bag: [0, 0], opaklik: kopya });
    yaz(ctx, "**v**₂", kuyruk[0] - 10, kuyruk[1] - hizUz / 2, { renk: C.hiz, bag: [1, 0.5], opaklik: kopya });
    const fark = yumusat(d.fark);
    if (fark > 0) {
      ctx.save(); ctx.globalAlpha = soner;
      const u = karisNokta(uc1, uc2, fark);
      ok(ctx, uc1[0], uc1[1], u[0], u[1], { renk: C.ink });
      ctx.restore();
    }
    const orta = karisNokta(uc1, uc2, 0.5);
    yaz(ctx, "Δ**v**", orta[0] + 12, orta[1] - 10, { renk: C.ink, bag: [0, 1], opaklik: yumusat(d.farkYazisi) * soner });
  }

  // Δv'nin kopyası yay ortasında
  const aktarim = yumusat(d.aktarim);
  if (aktarim > 0 && soner > 0) {
    ctx.save(); ctx.globalAlpha = soner;
    const yay = nokta(YARICAP * Math.cos(deltaOrtaAci), YARICAP * Math.sin(deltaOrtaAci));
    const yaricapCizgisi = yumusat(d.yaricapCizgisi);
    if (yaricapCizgisi > 0) {
      const s = karisNokta(yay, merkez, yaricapCizgisi);
      ctx.beginPath(); ctx.moveTo(...yay); ctx.lineTo(...s);
      ctx.strokeStyle = C.ikincil; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    }
    const o = karisNokta(uc1, yay, aktarim);
    ok(ctx, o[0], o[1], o[0] + uc2[0] - uc1[0], o[1] + uc2[1] - uc1[1], { renk: C.ink });
    ctx.restore();
  }
  ctx.restore();
}

// Sınama için (konsol): CircularPuckTests ile karşılaştırılır.
export const model = { periyot, acisalHiz, merkezciIvme, merkezciKuvvet, aralik, adimYol, kopmaAni, bitisAni, birakmaSuresi, durum, konum, hiz };
