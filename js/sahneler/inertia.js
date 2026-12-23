// `inertia` sahnesi (11. sınıf, Newton'ın Hareket Yasaları): eylemsizlik, 1. yasa. Üstten üç şerit: hava masası (0,5 kg), pürüzlü yüzey, 1 kg'lık disk.
// Swift: FizikKit/.../Animations/Inertia.swift (model) + FizikDers/.../Views/Animations/InertiaView.swift (çizim).
// Görsel stil: mavi teknik çizim (anim/teknikCizim.js, 2026-12-23); model, evreler ve sayılar değişmedi.
import { nicelikTR, sayiTR } from "../anim/cizim.js";
import { TC, zemin, kalem, ok as tcOk, taraliBlok, alfaRenk, tebesir, tebesirCiz } from "../anim/teknikCizim.js";
// Yazı tebeşir dokulu: renk desene çevrilir.
const yaz = (c, metin, x, y, sec = {}) => duzYaz(c, metin, x, y, { ...sec, renk: tebesir(c, sec.renk ?? TC.cizgi, "yazi") });
const okCiz = (c, x0, y0, x1, y1, { renk = TC.kuvvet, kalinlik = 4 } = {}) => tcOk(c, x0, y0, x1, y1, renk, kalinlik * 0.8);
import { hex, pencere, yumusat, yaz as duzYaz, olc, daire, grupCiz } from "./_kuvvet.js";

// ---------- Model (Inertia.swift) ----------
const HAFIF = 0.5, AGIR = 1.0, ITME_KUVVETI = 1.0, ITME_SURESI = 0.5, SURTUNME = 0.5, KAYMA_SURESI = 2.0, ARALIK = 0.5, GIRIS = 0.5, BEKLEME = 0.3, GERI_CEKME = 0.15;
const SURTUNME_PENCERESI = { bas: 0.1, son: 0.25 };
const hareketSuresi = ITME_SURESI + KAYMA_SURESI, hareketEvresi = GIRIS + hareketSuresi + BEKLEME;
function seritYap(faz, kutle, surtunme) {
  const ivme = ITME_KUVVETI / kutle, hiz = ivme * ITME_SURESI, yavaslama = surtunme / kutle;
  return { faz, kutle, surtunme, puruzlu: surtunme > 0, itmeIvmesi: ivme, birakmaHizi: hiz, birakmaYeri: 0.5 * ivme * ITME_SURESI * ITME_SURESI,
    yavaslama, durmaGecikmesi: yavaslama > 0 ? hiz / yavaslama : Infinity };
}
const seritler = [seritYap("glide", HAFIF, 0), seritYap("rough", HAFIF, SURTUNME), seritYap("mass", AGIR, 0)];
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), hareketSuresi) : 0);
function konum(s, zaman) {
  const t = kisit(zaman);
  if (t <= ITME_SURESI) return 0.5 * s.itmeIvmesi * t * t;
  const tau = Math.min(t - ITME_SURESI, s.durmaGecikmesi);
  return s.birakmaYeri + s.birakmaHizi * tau - 0.5 * s.yavaslama * tau * tau;
}
function hiz(s, zaman) {
  const t = kisit(zaman);
  if (t <= ITME_SURESI) return s.itmeIvmesi * t;
  const tau = Math.min(t - ITME_SURESI, s.durmaGecikmesi);
  return Math.max(s.birakmaHizi - s.yavaslama * tau, 0);
}
function netKuvvet(s, zaman) {
  const t = kisit(zaman);
  if (t < ITME_SURESI - 1e-12) return ITME_KUVVETI;
  if (s.puruzlu && t - ITME_SURESI < s.durmaGecikmesi - 1e-12) return -s.surtunme;
  return 0;
}
function izZamanlari(s, zaman) {
  const t = kisit(zaman);
  if (!(t >= ITME_SURESI - 1e-12)) return [];
  const sonuc = [];
  for (let k = 0; ; k++) {
    const tau = k * ARALIK;
    if (!(ITME_SURESI + tau <= t + 1e-9 && tau <= s.durmaGecikmesi + 1e-9)) break;
    sonuc.push(ITME_SURESI + tau);
  }
  return sonuc;
}
function piston(s, zaman) {
  const t = kisit(zaman);
  if (t <= ITME_SURESI) return konum(s, t);
  return s.birakmaYeri * Math.max(0, 1 - (t - ITME_SURESI) / GERI_CEKME);
}

function durum(kare) {
  const kurulum = kare.ilerleme("setup");
  const sl = seritler.map((s, k) => {
    const gecen = kare.ilerleme(s.faz) * hareketEvresi;
    const zaman = kare.basladi(s.faz) ? kisit(gecen - GIRIS) : 0;
    const itiyor = kare.basladi(s.faz) && zaman < ITME_SURESI - 1e-12;
    const kayiyor = zaman > ITME_SURESI && zaman - ITME_SURESI < s.durmaGecikmesi - 1e-9;
    return {
      seri: s, gorunum: pencere(kurulum, 0.15 * k, 0.15 * k + 0.4), zaman, konum: konum(s, zaman), hiz: hiz(s, zaman),
      net: kare.basladi(s.faz) ? netKuvvet(s, zaman) : 0,
      itmeOku: itiyor ? pencere(gecen, 0, GIRIS * 0.8) : 0,
      surtunmeOku: s.puruzlu && kayiyor ? pencere(zaman - ITME_SURESI, SURTUNME_PENCERESI.bas, SURTUNME_PENCERESI.son) : 0,
      piston: piston(s, zaman),
      izler: izZamanlari(s, zaman).map((t) => ({ zaman: t, konum: konum(s, t), hiz: hiz(s, t) })),
    };
  });
  return { seritler: sl, not: pencere(kurulum, 0.6, 1) };
}

// ---------- Çizim (InertiaView.swift) ----------
const C = { hiz: TC.hiz, kuvvet: TC.kuvvet, ink: TC.cizgi, ikincil: TC.soluk, hale: TC.kart, izOpak: 0.45 };
const KENAR = 10, DIKEY_KENAR = 4, SERIT_IC = 5, SATIR_ARA = 3, IZ_ARA = 4, IZ_YUK = 7, IZ_YARI = 4.5, OK_YARI_YUK = 2.6 * 4 + 2.5;
const YAZI_ARA = 6, KUVVET_KAYMA = 2, OK_ZAMANI = 0.3, KUVVET_OLCEK = 0.3, IZ_KALINLIK = 3, MIN_YAZI_HIZ = 0.05;
const DISK_ORAN = 0.1, MIN_DISK = 15, MAX_DISK = 21, GOVDE_EN = 14, GOVDE_YARI_YUK = 15, CUBUK_MIN = 8, UC_EN = 5, UC_YARI_YUK = 11;
const SAG_PAY = 6, MIN_ARA = 2, MAKS_ARA = 30, DELIK_ARALIK = 0.1, DELIK_YARICAP = 1.3, TANE_ALAN = 60;
const satir = 24;
const DAR = " ";

let _tane = [];
function taneler(sayi) {
  if (_tane.length >= sayi * 2) return _tane;
  const M = (1n << 64n) - 1n;
  let tohum = 0x9E3779B97F4A7C15n;
  const dizi = [];
  for (let i = 0; i < sayi * 2; i++) {
    tohum = (tohum * 6364136223846793005n + 1442695040888963407n) & M;
    dizi.push(Number(tohum >> 11n) / 9007199254740992);
  }
  _tane = dizi;
  return dizi;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  zemin(ctx, w, h);
  const sol = KENAR, sag = w - KENAR;
  const sonGen = olc(ctx, nicelikTR(seritler[0].birakmaHizi, "m/s", 1)).g;
  const bitisM = seritler[0].birakmaYeri + KAYMA_SURESI * seritler[0].birakmaHizi;
  let disk = 18, orijin = 0, olcek = 1;
  for (let i = 0; i < 3; i++) {
    orijin = sol + GOVDE_EN + CUBUK_MIN + UC_EN + disk;
    olcek = Math.max((sag - SAG_PAY - YAZI_ARA - sonGen - orijin) / (bitisM + OK_ZAMANI), 1);
    disk = Math.min(Math.max(DISK_ORAN * olcek, MIN_DISK), MAX_DISK);
  }
  const ekranX = (m) => orijin + m * olcek;

  const seritYuk = SERIT_IC + 2 * OK_YARI_YUK + SATIR_ARA + 2 * disk + IZ_ARA + IZ_YUK + SERIT_IC;
  const sayi = seritler.length;
  const kullanilan = satir + sayi * (satir + seritYuk);
  const bos = h - 2 * DIKEY_KENAR - kullanilan;
  const ara = Math.min(Math.max(bos / (sayi + 1), MIN_ARA), MAKS_ARA);
  const ust = DIKEY_KENAR + Math.max((bos - (sayi + 1) * ara) / 2, 0);

  const notGos = yumusat(d.not);
  yaz(ctx, "İzler " + nicelikTR(ARALIK, "s", 1) + " arayla", sol, ust + satir / 2, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [0, 0.5], opaklik: notGos, alt: false });
  let y = ust + satir;
  d.seritler.forEach((ln, index) => {
    y += ara;
    const baslikY = y + satir / 2;
    const serit = { x: sol, y: y + satir, g: sag - sol, h: seritYuk };
    y = serit.y + serit.h;
    const gorunum = yumusat(ln.gorunum);
    if (!(gorunum > 0)) return;
    const okY = serit.y + SERIT_IC + OK_YARI_YUK;
    const diskY = okY + OK_YARI_YUK + SATIR_ARA + disk;
    const izUst = diskY + disk + IZ_ARA;
    const cizSerit = (c) => seritCiz(c, ln, index, { serit, baslikY, okY, diskY, izUst, sol, sag, disk, orijin, olcek, ekranX });
    if (gorunum < 1) grupCiz(ctx, 0, 0, w, h, gorunum, 0, cizSerit);
    else cizSerit(ctx);
  });
}

function seritCiz(c, ln, index, L) {
  const { serit, baslikY, okY, diskY, izUst, sol, sag, disk, orijin, olcek, ekranX } = L;
  masa(c, serit, orijin, DELIK_ARALIK * olcek);
  if (ln.seri.puruzlu) puruzlu(c, serit, ekranX(ln.seri.birakmaYeri));

  const ad = (ln.seri.puruzlu ? "Pürüzlü yüzey, " : "Hava masası, ") + nicelikTR(ln.seri.kutle, "kg", 1);
  yaz(c, ad, sol + 2, baslikY, { kalin: false, agirlik: 500, renk: C.ink, bag: [0, 0.5], alt: false });
  const kuvvetMetni = ln.net > 1e-9 ? "*F*ₙₑₜ = " + nicelikTR(ITME_KUVVETI, "N", 1) : ln.net < -1e-9 ? "*F*ₙₑₜ = " + nicelikTR(SURTUNME, "N", 1) : "*F*ₙₑₜ = 0";
  yaz(c, kuvvetMetni, sag - 2, baslikY, { renk: C.kuvvet, bag: [1, 0.5], alt: false });

  // Fırlatıcı
  firlatici(c, sol + 2, ekranX(ln.piston) - disk, diskY);

  // İzler
  for (const iz of ln.izler) {
    const x = ekranX(iz.konum);
    c.beginPath(); c.moveTo(x, izUst); c.lineTo(x + IZ_YARI, izUst + IZ_YUK); c.lineTo(x - IZ_YARI, izUst + IZ_YUK); c.closePath();
    c.fillStyle = C.ikincil; c.fill();
    c.save(); c.globalAlpha = C.izOpak;
    okCiz(c, x, okY, x + iz.hiz * OK_ZAMANI * olcek, okY, { renk: C.hiz, kalinlik: IZ_KALINLIK, hale: false });
    c.restore();
  }

  // Disk
  const x = ekranX(ln.konum);
  diskCiz(c, x, diskY, disk, ln.seri.kutle > HAFIF);

  // Canlı hız oku ve değeri
  if (ln.hiz > 1e-9) {
    const uc = x + ln.hiz * OK_ZAMANI * olcek;
    okCiz(c, x, okY, uc, okY, { renk: C.hiz });
    if (ln.hiz >= MIN_YAZI_HIZ) {
      const metin = nicelikTR(ln.hiz, "m/s", 1), o = olc(c, metin);
      const ox = Math.max(uc, x) + YAZI_ARA;
      c.beginPath(); c.roundRect(ox - 3, okY - o.y / 2, o.g + 6, o.y, 5); c.fillStyle = hex(C.hale, 0.85); c.fill();
      yaz(c, metin, ox, okY, { renk: C.hiz, bag: [0, 0.5] });
    }
  }

  // Kuvvet okları
  const itme = yumusat(ln.itmeOku);
  if (itme > 0) {
    const bas = x + disk + KUVVET_KAYMA;
    okCiz(c, bas, diskY, bas + ITME_KUVVETI * KUVVET_OLCEK * olcek * itme, diskY, { renk: C.kuvvet });
  }
  const surt = yumusat(ln.surtunmeOku);
  if (surt > 0) {
    c.save(); c.globalAlpha = surt;
    const bas = x - disk - KUVVET_KAYMA;
    okCiz(c, bas, diskY, bas - ln.seri.surtunme * KUVVET_OLCEK * olcek, diskY, { renk: C.kuvvet });
    c.restore();
  }
}

function masa(c, serit, merkezX, delikAdim) {
  c.beginPath(); c.roundRect(serit.x, serit.y, serit.g, serit.h, 4); c.fillStyle = alfaRenk(TC.kart, 0.75); c.fill();
  tebesirCiz(c, alfaRenk(TC.cizgi, 0.6), 1.2);
  if (!(delikAdim > 8)) return;
  c.beginPath();
  let hx = merkezX + delikAdim / 2;
  while (hx - delikAdim > serit.x + 4) hx -= delikAdim;
  for (; hx < serit.x + serit.g - 4; hx += delikAdim)
    for (let hy = serit.y + delikAdim / 2; hy < serit.y + serit.h - 3; hy += delikAdim) { c.moveTo(hx + DELIK_YARICAP, hy); c.arc(hx, hy, DELIK_YARICAP, 0, Math.PI * 2); }
  c.fillStyle = alfaRenk(TC.cizgi, 0.3); c.fill();
}

function puruzlu(c, serit, baslangicX) {
  const a = { x: baslangicX, y: serit.y + 1, g: Math.max(serit.x + serit.g - 1 - baslangicX, 0), h: serit.h - 2 };
  if (!(a.g > 0)) return;
  taraliBlok(c, a.x, a.y, a.g, a.h, false);
  kalem(c, [[baslangicX, serit.y], [baslangicX, serit.y + serit.h]], TC.konum, 1.6);
}

function firlatici(c, sol, ucSag, merkezY) {
  const govde = { x: sol, y: merkezY - GOVDE_YARI_YUK, g: GOVDE_EN, h: 2 * GOVDE_YARI_YUK };
  const ucSol = Math.max(ucSag - UC_EN, govde.x + govde.g + 1);
  kalem(c, [[govde.x + govde.g, merkezY], [ucSol, merkezY]], TC.cizgi, 3);
  c.fillStyle = TC.alt;
  c.beginPath(); c.roundRect(govde.x, govde.y, govde.g, govde.h, 2); c.fill(); tebesirCiz(c, TC.cizgi, 1.6);
  c.beginPath(); c.roundRect(ucSol, merkezY - UC_YARI_YUK, UC_EN, 2 * UC_YARI_YUK, 1.5); c.fill(); tebesirCiz(c, TC.cizgi, 1.6);
}

function diskCiz(c, cx, cy, r, agir) {
  daire(c, cx, cy, r); c.fillStyle = TC.alt; c.fill(); c.fillStyle = alfaRenk(TC.cizgi, 0.2); c.fill();
  tebesirCiz(c, TC.cizgi, 2);
  daire(c, cx, cy, r * 0.78); tebesirCiz(c, alfaRenk(TC.cizgi, 0.4), 1);
  if (agir) { daire(c, cx, cy, r * 0.62); c.fillStyle = tebesir(c, TC.konum, "yazi"); c.fill(); }
  daire(c, cx, cy, Math.max(r * 0.2, 2.4)); c.fillStyle = TC.cisim; c.fill();
}

export const model = { seritler, konum, hiz, netKuvvet, izZamanlari, hareketEvresi, durum };
