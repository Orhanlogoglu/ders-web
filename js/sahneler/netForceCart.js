// `netForceCart` sahnesi (11. sınıf, Newton'ın Hareket Yasaları): sürtünmesiz rayda üç araba; 2 s sabit hız, 2 s net kuvvet.
// Swift: FizikKit/.../Animations/NetForceCart.swift (model) + FizikDers/.../Views/Animations/NetForceCartView.swift (çizim).
// Görsel stil: mavi teknik çizim (anim/teknikCizim.js, 2026-12-23); model, evreler ve sayılar değişmedi.
import { nicelikTR } from "../anim/cizim.js";
import { TC, zemin, kalem, ok as tcOk, taraliBlok, kutu, alfaRenk, tebesir, tebesirCiz } from "../anim/teknikCizim.js";
// Yazı tebeşir dokulu: renk desene çevrilir.
const yaz = (c, metin, x, y, sec = {}) => duzYaz(c, metin, x, y, { ...sec, renk: tebesir(c, sec.renk ?? TC.cizgi, "yazi") });
const okCiz = (c, x0, y0, x1, y1, { renk = TC.kuvvet, kalinlik = 4 } = {}) => tcOk(c, x0, y0, x1, y1, renk, kalinlik * 0.8);
import { pencere, yumusat, yaz as duzYaz, olc, arabaUstu, grupCiz } from "./_kuvvet.js";

// ---------- Model (NetForceCart.swift) ----------
const V0 = 2, ARALIK = 1, SABIT_SURE = 2, ITME_SURESI = 2, KUVVET_GIRIS = 0.5, SERIT_GIRIS = 0.5, OK_SONME = 0.3;
const kosuSuresi = SABIT_SURE + ITME_SURESI;
function arabaYap(kutle, kuvvet) { return { kutle, kuvvet, ivme: kutle > 0 ? kuvvet / kutle : 0 }; }
const arabalar = [arabaYap(1, 1), arabaYap(1, 2), arabaYap(2, 1)];
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), kosuSuresi) : 0);
const itmeGecen = (t) => Math.max(kisit(t) - SABIT_SURE, 0);
const netKuvvet = (a, t) => (kisit(t) >= SABIT_SURE ? a.kuvvet : 0);
const hiz = (a, t) => V0 + a.ivme * itmeGecen(t);
const konum = (a, t) => { const x = kisit(t), p = itmeGecen(t); return V0 * x + 0.5 * a.ivme * p * p; };
const sonKonum = (a) => konum(a, kosuSuresi), sonHiz = (a) => hiz(a, kosuSuresi);
const izZamanlari = Array.from({ length: Math.floor(kosuSuresi / ARALIK + 1e-9) + 1 }, (_, i) => i * ARALIK);

const faz = { setup: 1.5, coast: SABIT_SURE, force: KUVVET_GIRIS + ITME_SURESI, doubleForce: SERIT_GIRIS + kosuSuresi, doubleMass: SERIT_GIRIS + kosuSuresi };
const gecenSure = (kare, ad) => kare.ilerleme(ad) * faz[ad];

function serit(a, gorunum, kosuyor, zaman, gecis) {
  const t = kisit(zaman);
  const izler = kosuyor ? izZamanlari.filter((x) => x <= t + 1e-9).map((x) => ({ zaman: x, konum: konum(a, x), hiz: hiz(a, x) })) : [];
  return { araba: a, gorunum, kosuyor, zaman: t, konum: konum(a, t), hiz: hiz(a, t), net: netKuvvet(a, t), ivme: netKuvvet(a, t) > 0 ? a.ivme : 0,
    kuvvetOklari: pencere(gecis, 0.5, 1), sifirYazisi: gorunum * (1 - pencere(gecis, 0, 0.5)), izler };
}

function durum(kare) {
  const kurulum = pencere(kare.ilerleme("setup"), 0, 0.6);
  const ustKosuyor = kare.basladi("coast"), fg = gecenSure(kare, "force");
  const ustZaman = kare.basladi("force") ? SABIT_SURE + Math.min(Math.max(fg - KUVVET_GIRIS, 0), ITME_SURESI) : kare.ilerleme("coast") * SABIT_SURE;
  const ustGecis = kare.basladi("force") ? pencere(fg, 0, KUVVET_GIRIS * 0.8) : 0;
  const ust = serit(arabalar[0], kurulum, ustKosuyor, ustZaman, ustGecis);
  const tekrar = (a, ad) => {
    if (!kare.basladi(ad)) return serit(a, 0, false, 0, 0);
    const e = gecenSure(kare, ad), z = Math.min(Math.max(e - SERIT_GIRIS, 0), kosuSuresi);
    return serit(a, pencere(e, 0, SERIT_GIRIS * 0.8), e >= SERIT_GIRIS - 1e-9, z, pencere(z, SABIT_SURE, SABIT_SURE + OK_SONME));
  };
  return { not: kurulum, seritler: [ust, tekrar(arabalar[1], "doubleForce"), tekrar(arabalar[2], "doubleMass")] };
}

// ---------- Çizim (NetForceCartView.swift) ----------
const C = { hiz: TC.hiz, ivme: TC.ivme, kuvvet: TC.kuvvet, ink: TC.cizgi, ikincil: TC.soluk, izOpak: 0.45 };
const KENAR = 12, DIKEY_KENAR = 6, OK_ZAMANI = 0.45, IVME_OLCEK = 1.2, KUVVET_OLCEK = 0.9;
const YAZI_ARA = 6, KUTLE_ARA = 7, KUVVET_KAYMA = 1, TAMPON = 11, TAMPON_ARA = 4, RAY_YUK = 15, EK_TOPUZ = 2.6;
const OK_YARI_YUK = 2.6 * 4 + 2.5, ARABA_ARA = 8, SATIR_ARA = 28, IZ_ARA = 3, IZ_YUK = 7, IZ_YARI = 5, IZ_KALINLIK = 3, MIN_SERIT_ARA = 2, MAKS_SERIT_ARA = 40, PARLAMA = 0.35;
const ARABA_BOY = 74, GOVDE = 15, satir = 24;

function satirlar(rayUst, ekKutle) {
  const ustY = arabaUstu(rayUst, 1, ekKutle) - (ekKutle ? EK_TOPUZ : 0);
  const hizY = ustY - ARABA_ARA - OK_YARI_YUK;
  return { govde: arabaUstu(rayUst) + GOVDE / 2, hiz: hizY, ivme: hizY - SATIR_ARA };
}

function ray(c, x0, x1, y, { tikX = [], buyukTikX = [] } = {}) {
  kalem(c, [[x0, y], [x1, y]], TC.cizgi, 2.2); kalem(c, [[x0, y + RAY_YUK], [x1, y + RAY_YUK]], alfaRenk(TC.cizgi, 0.45), 1);
  for (const [l, boy] of [[tikX, 7], [buyukTikX, 12]]) for (const x of l) if (x > x0 && x < x1) kalem(c, [[x, y], [x, y + boy]], TC.soluk, 1.2);
  for (const x of [x0, x1 - 7]) taraliBlok(c, x, y - 12, 7, 12 + RAY_YUK);
}

/** Araba: gövde 74×15, iki tekerlek; ekKutle: üstte ikinci kütle. Ölçüler _kuvvet.arabaUstu ile aynı. */
function araba(c, cx, y, { ekKutle = false } = {}) {
  if (ekKutle) kutu(c, cx - 27, y - 30, 54, 9, { r: 1.5, renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.3), kal: 1.4 });
  kutu(c, cx - 37, y - 21, 74, 15, { r: 3, kal: 1.8 });
  for (const wx of [-24, 24]) { c.beginPath(); c.arc(cx + wx, y - 5.5, 5.5, 0, 7); c.fillStyle = TC.alt; c.fill(); tebesirCiz(c, TC.cizgi, 1.6); }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  zemin(ctx, w, h);
  const sol = KENAR, sag = w - KENAR, rayIcSag = sag - TAMPON - TAMPON_ARA;
  const yazGen = (m) => olc(ctx, m).g;
  const kutleMetin = arabalar.map((a) => nicelikTR(a.kutle, "kg", 1));
  const kuvvetMetin = arabalar.map((a) => nicelikTR(a.kuvvet, "N", 1));
  const ivmeMetin = arabalar.map((a) => nicelikTR(a.ivme, "m/s²", 2));
  const enGenisHiz = nicelikTR(8.8, "m/s", 1);
  const kutleGen = Math.max(...kutleMetin.map(yazGen));
  const orijin = sol + TAMPON + TAMPON_ARA + kutleGen + KUTLE_ARA + ARABA_BOY / 2;
  const hizGen = yazGen(enGenisHiz), sifirGen = yazGen("*F*ₙₑₜ = 0");
  const terimler = [];
  arabalar.forEach((a, k) => {
    const son = sonKonum(a);
    terimler.push([son + sonHiz(a) * OK_ZAMANI, YAZI_ARA + hizGen, sag]);
    terimler.push([son + a.ivme * IVME_OLCEK, YAZI_ARA + yazGen(ivmeMetin[k]), sag]);
    terimler.push([son + a.kuvvet * KUVVET_OLCEK, ARABA_BOY / 2 + KUVVET_KAYMA + YAZI_ARA + yazGen(kuvvetMetin[k]), rayIcSag]);
    terimler.push([konum(a, SABIT_SURE + OK_SONME), ARABA_BOY / 2 + YAZI_ARA + sifirGen, rayIcSag]);
  });
  const olcek = Math.max(Math.min(...terimler.map(([k, c, s]) => (s - orijin - c) / k)), 1);
  const ekranX = (m) => orijin + m * olcek;

  const metreSayisi = Math.max(Math.floor((sag - orijin) / olcek), 0);
  const metreler = Array.from({ length: metreSayisi + 1 }, (_, i) => i);
  const tikX = metreler.filter((m) => m % 5 !== 0).map(ekranX), buyukTikX = metreler.filter((m) => m % 5 === 0).map(ekranX);

  // Düşey yerleşim
  const yazYuk = satir, notYuk = satir;
  const ekler = arabalar.map((a) => a.kutle > arabalar[0].kutle);
  const ustler = ekler.map((e) => -(satirlar(0, e).ivme - Math.max(OK_YARI_YUK, yazYuk / 2)));
  const alt = RAY_YUK + IZ_ARA + IZ_YUK, adet = ustler.length;
  const kullanilan = notYuk + ustler.reduce((a, b) => a + b, 0) + adet * alt;
  const bos = h - 2 * DIKEY_KENAR - kullanilan;
  const seritAra = Math.min(Math.max(bos / adet, MIN_SERIT_ARA), MAKS_SERIT_ARA);
  const ust = DIKEY_KENAR + Math.max((bos - adet * seritAra) / 2, 0);
  const rayUstleri = [];
  let y = ust + notYuk;
  for (const u of ustler) { y += seritAra + u; rayUstleri.push(y); y += alt; }

  // Notlar
  const notGos = yumusat(d.not);
  if (notGos > 0) {
    const notY = ust + notYuk / 2, n1 = "İzler " + nicelikTR(ARALIK, "s", 0) + " arayla", n2 = "Sürtünmesiz ray";
    yaz(ctx, n1, sol, notY, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [0, 0.5], opaklik: notGos });
    if (sol + olc(ctx, n1, { kalin: false, agirlik: 500 }).g + 16 + olc(ctx, n2, { kalin: false, agirlik: 500 }).g <= sag)
      yaz(ctx, n2, sag, notY, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [1, 0.5], opaklik: notGos });
  }

  // Şeritler
  d.seritler.forEach((ln, index) => {
    const gor = yumusat(ln.gorunum);
    if (!(gor > 0)) return;
    const rayUst = rayUstleri[index], ek = ekler[index], sr = satirlar(rayUst, ek), a = ln.araba;
    const cx = ekranX(ln.konum), on = cx + ARABA_BOY / 2;
    const katman = (c) => {
      ray(c, sol, sag, rayUst, { tikX, buyukTikX });
      const izUst = rayUst + RAY_YUK + IZ_ARA;
      for (const iz of ln.izler) {
        const yas = ln.zaman - iz.zaman;
        if (!(yas > 1e-6)) continue;
        const x = ekranX(iz.konum);
        c.beginPath(); c.moveTo(x, izUst); c.lineTo(x + IZ_YARI, izUst + IZ_YUK); c.lineTo(x - IZ_YARI, izUst + IZ_YUK); c.closePath();
        c.fillStyle = C.ikincil; c.fill();
        const parla = Math.max(0, 1 - yas / PARLAMA);
        c.save(); c.globalAlpha = C.izOpak + (1 - C.izOpak) * parla;
        okCiz(c, x, sr.hiz, x + iz.hiz * OK_ZAMANI * olcek, sr.hiz, { renk: C.hiz, kalinlik: IZ_KALINLIK, hale: false });
        c.restore();
      }
      araba(c, cx, rayUst, { ekKutle: ek });
      yaz(c, kutleMetin[index], cx - ARABA_BOY / 2 - KUTLE_ARA, sr.govde, { renk: C.ink, bag: [1, 0.5] });
      const hizUc = cx + ln.hiz * OK_ZAMANI * olcek;
      okCiz(c, cx, sr.hiz, hizUc, sr.hiz, { renk: C.hiz });
      yaz(c, nicelikTR(ln.hiz, "m/s", 1), hizUc + YAZI_ARA, sr.hiz, { renk: C.hiz, bag: [0, 0.5] });
    };
    if (gor < 1) grupCiz(ctx, 0, 0, w, h, gor, 0, katman); else katman(ctx);

    const sifir = yumusat(ln.sifirYazisi);
    if (sifir > 0) yaz(ctx, "*F*ₙₑₜ = 0", on + YAZI_ARA, sr.govde, { renk: C.kuvvet, bag: [0, 0.5], opaklik: sifir });
    const oklar = yumusat(ln.kuvvetOklari);
    if (oklar > 0) {
      const katman2 = (c) => {
        const ivmeUc = cx + a.ivme * IVME_OLCEK * olcek;
        okCiz(c, cx, sr.ivme, ivmeUc, sr.ivme, { renk: C.ivme });
        yaz(c, ivmeMetin[index], ivmeUc + YAZI_ARA, sr.ivme, { renk: C.ivme, bag: [0, 0.5] });
        const bas = on + KUVVET_KAYMA, uc = bas + a.kuvvet * KUVVET_OLCEK * olcek;
        okCiz(c, bas, sr.govde, uc, sr.govde, { renk: C.kuvvet });
        yaz(c, kuvvetMetin[index], uc + YAZI_ARA, sr.govde, { renk: C.kuvvet, bag: [0, 0.5] });
      };
      if (oklar < 1) grupCiz(ctx, 0, 0, w, h, oklar, 0, katman2); else katman2(ctx);
    }
  });
}

export const model = { arabalar, konum, hiz, netKuvvet, kosuSuresi, durum };
