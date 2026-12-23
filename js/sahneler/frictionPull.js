// `frictionPull` sahnesi (11. sınıf, Sürtünme Kuvveti): dinamometreyle çekilen 3 kg'lık tahta blok + sürtünme–uygulanan kuvvet grafiği.
// Swift: FizikKit/.../Animations/FrictionPull.swift (model) + FizikDers/.../Views/Animations/FrictionPullView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import {
  pencere, olc, satirYuksekligi, katman, katmanCarp, grup, harita, yumusat, alfaRenk, yuvarlakDikdortgen,
} from "./_dusme.js";
import {
  TC, TCR as R, tebesir, tebesirCiz, yaz, zemin, acilisOrani, pano, disk as daire, taraliBlok, kutu, kalem as kalemTC, ok as okTC,
} from "../anim/teknikCizim.js";

// ---------- Model (FrictionPull.swift) ----------
const KUTLE = 3, G = 10, MU_S = 0.5, MU_K = 0.3, SON_KUVVET = 25;
const NORMAL = KUTLE * G, EN_BUYUK_STATIK = MU_S * NORMAL, KINETIK = MU_K * NORMAL;
const ARTIS = 10, OYNATMA = 0.25, CEKME_SONU = 10, KAYMA_SONU = 17.5, KAYMA_GIRIS = 0.5;
const BLOK_BOYU = 0.24, BLOK_YUKSEKLIGI = 0.14;
const KAYMA_ZAMANI = EN_BUYUK_STATIK / ARTIS, BITIS = SON_KUVVET / ARTIS, KAYMA_SURESI = BITIS - KAYMA_ZAMANI;
const sik = (v, a, b) => (Number.isFinite(v) ? Math.min(Math.max(v, a), b) : a);
const uygulanan = (t) => ARTIS * sik(t, 0, BITIS);
const surtunme = (f, kayiyor) => (kayiyor ? KINETIK : sik(f, 0, EN_BUYUK_STATIK));
const ILK_IVME = (EN_BUYUK_STATIK - KINETIK) / KUTLE, SARSINTI = ARTIS / KUTLE;
const ivme = (s) => (uygulanan(KAYMA_ZAMANI + sik(s, 0, KAYMA_SURESI)) - KINETIK) / KUTLE;
const hiz = (s) => { const t = sik(s, 0, KAYMA_SURESI); return ILK_IVME * t + SARSINTI * t * t / 2; };
const konum = (s) => { const t = sik(s, 0, KAYMA_SURESI); return ILK_IVME * t * t / 2 + SARSINTI * t * t * t / 6; };

function durum(kare) {
  const gecen = (ad) => kare.ilerleme(ad) * (kare.fazlar.find((f) => f.name === ad)?.duration ?? 0);
  const belirme = pencere(kare.ilerleme("setup"), 0, 0.6);
  const kaymaHareketi = Math.min(Math.max(gecen("slip") - KAYMA_GIRIS, 0) * OYNATMA, (KAYMA_SONU - EN_BUYUK_STATIK) / ARTIS);
  const zaman = kare.ilerleme("pull") * CEKME_SONU / ARTIS + kare.ilerleme("limit") * (EN_BUYUK_STATIK - CEKME_SONU) / ARTIS
    + kaymaHareketi + kare.ilerleme("slide") * (SON_KUVVET - KAYMA_SONU) / ARTIS;
  const kuvvet = uygulanan(zaman);
  const kayiyor = kare.basladi("slip");
  const dusus = kayiyor ? pencere(gecen("slip"), 0, KAYMA_GIRIS) : 0;
  const gosterilen = kayiyor ? EN_BUYUK_STATIK - (EN_BUYUK_STATIK - KINETIK) * dusus : surtunme(kuvvet, false);
  const kaymaZamani = kayiyor ? sik(zaman - KAYMA_ZAMANI, 0, KAYMA_SURESI) : 0;
  const graf = [[0, 0]];
  if (kayiyor) {
    graf.push([EN_BUYUK_STATIK, EN_BUYUK_STATIK]); graf.push([EN_BUYUK_STATIK, gosterilen]);
    if (kuvvet > EN_BUYUK_STATIK + 1e-9) graf.push([kuvvet, KINETIK]);
  } else if (kuvvet > 0) graf.push([kuvvet, gosterilen]);
  return {
    belirme, zaman, kuvvet, kayiyor, surtunme: gosterilen, dusus, kaymaZamani, konum: konum(kaymaZamani),
    statikYazi: pencere(gecen("pull"), 1.5, 2.3), kinetikYazi: pencere(gecen("slide"), 0, 0.8),
    normalSatir: belirme, statikSatir: pencere(gecen("limit"), 0, 0.6), kinetikSatir: dusus, graf,
  };
}

// ---------- Çizim (FrictionPullView.swift) ----------
const P = {
  kuvvet: TC.kuvvet, surtunme: TC.surtunme, mürekkep: TC.cizgi, ikincil: TC.soluk, hale: TC.alt,
  yay: TC.cizgi, metal: TC.cizgi, ip: TC.konum, ibre: TC.ivme,
};
const AG = { deger: 700, satir: 600, not: 500, eksen: 600 };
const KENAR = 12, KART_PAY = 8, KART_EN_AZ = 0.44, KART_EN_COK = 0.54, SUTUN_ARA = 16, KART_ARA = 8;
const ARACI_OLCEK = 1.15, BLOK_TABAN = 100, MASA_YUZ = 5, MASA_ON = 14, MASA_ARA = 22;
const OK_OLCEK = 4.4, YAY_UZAMA = 2.5, OLCEK_MAKS = 30, OK_YARI_YUK = 2.6 * 4 + 2.5, ETIKET_ARA = 6, KAMERA = 44;
const KART_YAN = 17, KART_UST = 4, KART_ALT = 12, TIK_ARA = 8, EKSEN_TASMA = 12;
const KUVVET_ARALIK = [0, 26], SURTUNME_ARALIK = [0, 16.5], GRAFIK_KALINLIK = 4.5, NOKTA = 6.5;

const cizgi = (ctx, nk, renk, kal) => kalemTC(ctx, nk, renk, kal);
const ok = (ctx, x0, y0, x1, y1, { renk }) => okTC(ctx, x0, y0, x1, y1, renk, 3.4);
const cizik = (ctx, renk, kal) => tebesirCiz(ctx, renk, kal);

const nt = (v) => nicelikTR(v, "N", 1);
const YAVAS = "×¼ yavaş", KUTLE_YAZI = nicelikTR(KUTLE, "kg", 1);
const SATIRLAR = [
  "*N* = *m*·*g* = " + nt(NORMAL),
  "*k*ₛ·*N* = " + sayiTR(MU_S, 2) + " · " + nt(NORMAL) + " = " + nt(EN_BUYUK_STATIK),
  "*k*ₖ·*N* = " + sayiTR(MU_K, 2) + " · " + nt(NORMAL) + " = " + nt(KINETIK),
];
const KISA_SATIRLAR = ["*N* = " + nt(NORMAL), "*k*ₛ·*N* = " + nt(EN_BUYUK_STATIK), "*k*ₖ·*N* = " + nt(KINETIK)];
const kuvvetYazisi = (f) => "*F* = " + nt(Math.min(Math.max(Math.round(f), 0), SON_KUVVET));
const statikYazisi = (f) => "*f*ₛ = " + nt(Math.min(Math.max(Math.round(f), 0), EN_BUYUK_STATIK));
const KINETIK_YAZI = "*f*ₖ = " + nt(KINETIK);
const adimli = (bas, son, adim) => { const l = []; for (let v = bas; v <= son + 1e-9; v += adim) l.push(v); return l; };
const KUVVET_TIKLERI = adimli(5, SON_KUVVET, 5).map((v) => ({ v, metin: sayiTR(v, 0) }));
const SURTUNME_TIKLERI = adimli(3, EN_BUYUK_STATIK, 3).map((v) => ({ v, metin: sayiTR(v, 0) }));

function masa(ctx, y, w, yuz, on, tikler, olcek) {
  taraliBlok(ctx, 8, y, w - 16, yuz + on, false);
  cizgi(ctx, [[8, y], [w - 8, y]], TC.cizgi, 2);
  cizgi(ctx, [[8, y + yuz + on], [w - 8, y + yuz + on]], TC.cizgi, 1.2);
  ctx.beginPath();
  for (const t of tikler) if (t.x > 8 && t.x < w - 8) { ctx.moveTo(t.x, y + 1); ctx.lineTo(t.x, y + (t.major ? 11 : 6) * olcek); }
  cizik(ctx, alfaRenk(TC.cizgi, 0.8), 1.2);
}

/** Blok + kancalı vida; gözün merkezini döndürür. */
function ahsapBlok(ctx, r, kancaY, s) {
  kutu(ctx, r.x, r.y, r.w, r.h, { r: 3, renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.18) });
  for (const pay of [0.3, 0.52, 0.74]) { // ahşap damarı
    const y = r.y + r.h * pay;
    kalemTC(ctx, Array.from({ length: 9 }, (_, k) => [r.x + 6 + (r.w - 12) * k / 8, y + 1.4 * s * Math.sin(pay * 9 + k * 0.8)]), alfaRenk(TC.konum, 0.45), 1);
  }
  const gozR = 4 * s, goz = [r.x + r.w + 4 * s + gozR, kancaY];
  cizgi(ctx, [[r.x + r.w, kancaY], [r.x + r.w + 4 * s, kancaY]], P.metal, 2.2);
  ctx.beginPath(); ctx.arc(goz[0], goz[1], gozR, 0, Math.PI * 2); cizik(ctx, P.metal, 1.8);
  return goz;
}

function dinamometre(ctx, goz, kuvvet, d, uzama, r, ipSonu) {
  const y = goz[1], f = Math.min(Math.max(kuvvet, 0), OLCEK_MAKS);
  const kancaX = goz[0] + 1 * d, acik = 10 * d, kapak = 7 * d, olcekUz = OLCEK_MAKS * uzama;
  const tupUz = kapak + 6 * d + olcekUz + 4 * d + 22 * d + kapak, cubukUz = acik + kapak + 6 * d + olcekUz;
  const tupSol = kancaX + acik + uzama * f, tupSag = tupSol + tupUz, ibreX = kancaX + cubukUz, sifirX = tupSol + cubukUz - acik;

  // Kanca ve çubuk
  ctx.beginPath(); ctx.moveTo(kancaX + 5 * d, y); ctx.lineTo(goz[0] + 2 * d, y);
  ctx.quadraticCurveTo(goz[0] - 3 * d, y, goz[0] - 3 * d, y + 4 * d);
  ctx.lineCap = "round"; cizik(ctx, P.metal, 1.8);
  cizgi(ctx, [[kancaX + 4 * d, y], [ibreX, y]], P.metal, 1.8);
  // Saydam tüp
  yuvarlakDikdortgen(ctx, tupSol, y - r, tupUz, 2 * r, 3 * d);
  ctx.fillStyle = alfaRenk(TC.kart, 0.92); ctx.fill(); cizik(ctx, TC.cizgi, 1.6);
  // Yay: ibreden sağ kapağa, 9 sarım
  const yayBas = ibreX, yaySon = tupSag - kapak, tur = 9, genlik = r - 3 * d;
  ctx.beginPath(); ctx.moveTo(yayBas, y);
  for (let i = 1; i <= 2 * tur; i++) {
    const x = yayBas + (yaySon - yayBas) * i / (2 * tur), dy = i === 2 * tur ? 0 : (i % 2 === 1 ? genlik : -genlik);
    ctx.lineTo(x, y + dy);
  }
  ctx.lineJoin = "round"; ctx.lineCap = "butt"; cizik(ctx, alfaRenk(P.yay, 0.75), 1.3);
  // Ölçek
  ctx.beginPath();
  for (let n = 0; n <= OLCEK_MAKS; n++) if (n % 5 !== 0) { const x = sifirX - n * uzama; ctx.moveTo(x, y - r + 0.5); ctx.lineTo(x, y - r + 0.45 * r); }
  ctx.strokeStyle = TC.konum; ctx.lineWidth = 0.7; ctx.stroke();
  ctx.beginPath();
  for (let n = 0; n <= OLCEK_MAKS; n += 5) { const x = sifirX - n * uzama; ctx.moveTo(x, y - r + 0.5); ctx.lineTo(x, y - r + 0.9 * r); }
  ctx.strokeStyle = TC.konum; ctx.lineWidth = 1.1; ctx.stroke();
  // İbre
  yuvarlakDikdortgen(ctx, ibreX - 1.6 * d, y - r + 1, 3.2 * d, 2 * r - 2, 1); ctx.fillStyle = tebesir(ctx, P.ibre, "yazi"); ctx.fill();
  // Kapaklar
  for (const x of [tupSol, tupSag - kapak]) kutu(ctx, x, y - r - 1, kapak, 2 * r + 2, { r: 2, dolgu: alfaRenk(TC.cizgi, 0.45), kal: 1.4 });
  // Halka ve ip
  const halkaR = 4.5 * d, halkaX = tupSag + 6 * d;
  cizgi(ctx, [[tupSag, y], [halkaX - halkaR, y]], P.metal, 1.8);
  ctx.beginPath(); ctx.arc(halkaX, y, halkaR, 0, Math.PI * 2); cizik(ctx, P.metal, 1.8);
  const gevsek = 1 - Math.min(Math.max(kuvvet / 0.6, 0), 1), ipBas = halkaX + halkaR;
  if (ipSonu > ipBas) {
    ctx.beginPath(); ctx.moveTo(ipBas, y); ctx.quadraticCurveTo((ipBas + ipSonu) / 2, y + 2 * 10 * d * gevsek, ipSonu, y);
    ctx.lineCap = "round"; cizik(ctx, P.ip, 1.6);
  }
}

function kareliIzgara(ctx, m) {
  const r = m.rect, yol = new Path2D();
  for (let n = 5; n <= Math.floor(KUVVET_ARALIK[1]); n += 5) { yol.moveTo(m.sx(n), r.y); yol.lineTo(m.sx(n), r.y + r.h); }
  for (let n = 3; n <= Math.floor(SURTUNME_ARALIK[1]); n += 3) { yol.moveTo(r.x, m.sy(n)); yol.lineTo(r.x + r.w, m.sy(n)); }
  ctx.save(); ctx.strokeStyle = alfaRenk(TC.cizgi, 0.22); ctx.lineWidth = 1; ctx.stroke(yol); ctx.restore();
}

function eksenler(ctx, m) {
  const r = m.rect, [ox, oy] = m.p(0, 0);
  okTC(ctx, ox, oy, r.x + r.w + EKSEN_TASMA, oy, P.mürekkep, 2.2);
  okTC(ctx, ox, oy, ox, r.y - EKSEN_TASMA, P.mürekkep, 2.2);
  for (const t of KUVVET_TIKLERI) yaz(ctx, t.metin, m.sx(t.v), oy + 6, { ag: AG.not, renk: P.ikincil, capa: "top" });
  for (const t of SURTUNME_TIKLERI) yaz(ctx, t.metin, ox - TIK_ARA, m.sy(t.v), { ag: AG.not, renk: P.ikincil, capa: "trailing" });
  yaz(ctx, "0", ox - TIK_ARA, oy + 6, { ag: AG.not, renk: P.ikincil, capa: "topTrailing" });
  yaz(ctx, "*f* (N)", ox + 10, r.y - KART_UST, { ag: AG.eksen, renk: P.mürekkep, capa: "bottomLeading" });
  yaz(ctx, "*F* (N)", r.x + r.w + 6, oy - 6, { ag: AG.eksen, renk: P.mürekkep, capa: "bottomTrailing" });
}

function bolgeYazilari(ctx, m, d) {
  const sy = satirYuksekligi(), bas = m.rect.h / (SURTUNME_ARALIK[1] - SURTUNME_ARALIK[0]), bosluk = 8;
  const s = yumusat(d.statikYazi);
  if (s > 0) katman(ctx, s, () => {
    const seviye = 3, sol = seviye + (sy / 2 + bosluk) / bas;
    yaz(ctx, "statik", m.sx(sol), m.sy(seviye), { ag: AG.deger, renk: P.surtunme, capa: "leading" });
  });
  const k = yumusat(d.kinetikYazi);
  if (k > 0) katman(ctx, k, () => {
    const orta = (EN_BUYUK_STATIK + SON_KUVVET) / 2;
    yaz(ctx, "kinetik", m.sx(orta), m.sy(KINETIK) + GRAFIK_KALINLIK / 2 + bosluk, { ag: AG.deger, renk: P.surtunme, capa: "top" });
  });
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare), belirme = yumusat(d.belirme), sy = satirYuksekligi();
  const u = Math.min(Math.max(Math.min(w / 585, h / 395), 0.9), 1.6), aracOlcek = ARACI_OLCEK * u;

  zemin(ctx, w, h, acilisOrani(kare));

  // Düzenek ölçüleri
  const blokGen = BLOK_TABAN * aracOlcek, blokYuk = blokGen * (BLOK_YUKSEKLIGI / BLOK_BOYU), metreBasi = blokGen / BLOK_BOYU;
  const yuz = MASA_YUZ * u, on = MASA_ON * u, masaY = h - MASA_ARA * u - on - yuz;
  const kancaY = masaY - blokYuk / 2, tupR = 10 * aracOlcek, okOlcek = OK_OLCEK * u, uzama = YAY_UZAMA * u;
  const kuvvetY = kancaY - tupR - OK_YARI_YUK - 3 * u, surtunmeY = masaY - 10 * u;
  const surtunmeEtiketY = surtunmeY - OK_YARI_YUK - 4 - sy / 2, kutleY = masaY - blokYuk - 6 - sy / 2, kamera = KAMERA * u;

  const surtunmeEtiketGen = Math.max(olc(ctx, statikYazisi(EN_BUYUK_STATIK), AG.deger), olc(ctx, KINETIK_YAZI, AG.deger));
  const durX = KENAR + Math.max(surtunmeEtiketGen + ETIKET_ARA, EN_BUYUK_STATIK * okOlcek + 4) + 8;
  const yol = d.konum * metreBasi, oteleme = yol > 0 ? kamera * (1 - Math.exp(-yol / kamera)) : 0, kayma = yol - oteleme;
  const blok = { x: durX + oteleme, y: masaY - blokYuk, w: blokGen, h: blokYuk };

  // Kart ve bilgi sütunu
  const satirGen = Math.max(...SATIRLAR.map((s) => olc(ctx, s, AG.satir)));
  const kartGen = Math.min(Math.max(w - KENAR - satirGen - SUTUN_ARA - KART_PAY, w * KART_EN_AZ), w * KART_EN_COK);
  const kartSol = w - KART_PAY - kartGen;
  const satirlar = kartSol - SUTUN_ARA - KENAR >= satirGen ? SATIRLAR : KISA_SATIRLAR;
  const kutleGen = olc(ctx, KUTLE_YAZI, AG.deger);
  let kartAlt = kuvvetY - sy / 2 - KART_ARA;
  if (durX + kamera + blokGen / 2 + kutleGen / 2 > kartSol) kartAlt = Math.min(kartAlt, kutleY - sy / 2 - KART_ARA);
  const kart = { x: kartSol, y: KART_PAY, w: kartGen, h: Math.max(kartAlt - KART_PAY, 80) };

  // Grafik
  pano(ctx, kart.x, kart.y, kart.w, kart.h);
  const tikGen = Math.max(...SURTUNME_TIKLERI.map((t) => olc(ctx, t.metin, AG.not)));
  const sol = kart.x + KART_YAN + tikGen + TIK_ARA, sag = kart.x + kart.w - KART_YAN - EKSEN_TASMA;
  const ust = kart.y + KART_UST + sy + KART_UST + 4, alt = kart.y + kart.h - KART_ALT - sy - 6;
  const plot = { x: sol, y: ust, w: Math.max(sag - sol, 40), h: Math.max(alt - ust, 40) };
  const m = harita(plot, KUVVET_ARALIK[0], KUVVET_ARALIK[1], SURTUNME_ARALIK[0], SURTUNME_ARALIK[1]);
  kareliIzgara(ctx, m);
  katman(ctx, belirme, () => eksenler(ctx, m));
  bolgeYazilari(ctx, m, d);
  if (d.graf.length > 1) cizgi(ctx, d.graf.map(([f, s]) => m.p(f, s)), P.surtunme, GRAFIK_KALINLIK);
  if (belirme > 0) {
    const son = d.graf[d.graf.length - 1], [cx, cy] = m.p(son[0], son[1]);
    katman(ctx, belirme, () => { daire(ctx, cx, cy, NOKTA + 2, P.hale); daire(ctx, cx, cy, NOKTA, P.surtunme); });
  }

  // "×¼ yavaş" ve satırlar
  katman(ctx, belirme, () => yaz(ctx, YAVAS, KENAR, KART_PAY + 2, { ag: AG.not, renk: P.ikincil, capa: "topLeading" }));
  const satirAdim = sy + 6, bolgeUst = KART_PAY + 2 + sy + 12, bolgeAlt = Math.min(kutleY, surtunmeEtiketY) - sy / 2 - 12;
  const satirUst = bolgeUst + Math.max((bolgeAlt - bolgeUst - satirlar.length * satirAdim) * 0.45, 0);
  [d.normalSatir, d.statikSatir, d.kinetikSatir].forEach((g, k) => {
    const a = yumusat(g);
    if (!(a > 0)) return;
    katman(ctx, a, () => yaz(ctx, satirlar[k], KENAR, satirUst + k * satirAdim, { ag: AG.satir, renk: k === 0 ? P.mürekkep : P.surtunme, capa: "topLeading" }));
  });

  // Masa
  const aralik = 0.1 * metreBasi, ilk = Math.floor((0 - durX + kayma) / aralik), son = Math.ceil((w - durX + kayma) / aralik);
  const tikler = [];
  for (let n = ilk; n <= Math.max(ilk, son); n++) tikler.push({ x: durX + n * aralik - kayma, major: n % 5 === 0 });
  masa(ctx, masaY, w, yuz, on, tikler, u);

  // Blok, dinamometre, ip
  grup(ctx, belirme, (c) => {
    const goz = ahsapBlok(c, blok, kancaY, aracOlcek);
    dinamometre(c, goz, d.kuvvet, aracOlcek, uzama, tupR, w);
  });

  // Oklar ve yazılar
  const f = d.surtunme, F = d.kuvvet;
  ok(ctx, blok.x, surtunmeY, blok.x - f * okOlcek, surtunmeY, { renk: P.surtunme, kalinlik: 4 });
  ok(ctx, blok.x + blok.w, kuvvetY, blok.x + blok.w + F * okOlcek, kuvvetY, { renk: P.kuvvet, kalinlik: 4 });
  katman(ctx, belirme, () => {
    yaz(ctx, kuvvetYazisi(F), blok.x + blok.w + F * okOlcek + ETIKET_ARA, kuvvetY, { ag: AG.deger, renk: P.kuvvet, capa: "leading" });
    yaz(ctx, KUTLE_YAZI, blok.x + blok.w / 2, kutleY, { ag: AG.deger, renk: P.mürekkep, capa: "center" });
    const x = blok.x - ETIKET_ARA;
    const liste = d.kayiyor
      ? [[statikYazisi(EN_BUYUK_STATIK), 1 - yumusat(Math.min(d.dusus * 2, 1))], [KINETIK_YAZI, yumusat(Math.max(d.dusus * 2 - 1, 0))]]
      : [[statikYazisi(f), 1]];
    for (const [metin, a] of liste) if (a > 0) katmanCarp(ctx, a, () => yaz(ctx, metin, x, surtunmeEtiketY, { ag: AG.deger, renk: P.surtunme, capa: "trailing" }));
  });
}

// Sınama için (konsol)
export const model = { uygulanan, surtunme, ivme, hiz, konum, KINETIK, EN_BUYUK_STATIK, durum };
