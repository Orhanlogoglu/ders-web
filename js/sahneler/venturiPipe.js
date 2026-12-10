// `venturiPipe` sahnesi (9. sınıf Akışkanlar, "Bernoulli İlkesi": geniş-dar-geniş boru, üç tüp, süreklilik ve Bernoulli).
// Swift: FizikKit/.../Animations/VenturiPipe.swift (model) + FizikDers/.../Views/Animations/VenturiPipeView.swift (çizim).
// Uzunluk birimi R = geniş bölümün yarıçapı (çizimde 32 px · ölçek u). Evreler: rest, flow, narrow, recover, faster.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model (VenturiPipe.swift) ----------
const BORU_UZUNLUGU = 17.0, DARALMA_BASI = 5.8, DAR_BASI = 7.6, DAR_SONU = 9.5, GENISLEME_SONU = 11.3;
const GENIS_YARICAP = 1.0, DAR_YARICAP = Math.sqrt(0.5);
const TUP_X = [2.8, 8.55, 14.0], VANA_X = 16.0;
const SURELER = [2.5, 4, 4.5, 4, 5];

function yumusak(t) { const u = Math.min(Math.max(t, 0), 1); return u * u * (3 - 2 * u); }
function yaricap(x) {
  const asagi = yumusak((x - DARALMA_BASI) / (DAR_BASI - DARALMA_BASI)), yukari = yumusak((x - DAR_SONU) / (GENISLEME_SONU - DAR_SONU));
  return GENIS_YARICAP + (DAR_YARICAP - GENIS_YARICAP) * (asagi - yukari);
}
const alan = (x) => { const r = yaricap(x); return r * r; };

// Birikimli hacim tablosu (yamuk kuralı)
const ADIM_SAYISI = 1700;
const HACIM_TABLOSU = (() => {
  const t = [0], dx = BORU_UZUNLUGU / ADIM_SAYISI;
  for (let i = 1; i <= ADIM_SAYISI; i++) t.push(t[i - 1] + 0.5 * (alan((i - 1) * dx) + alan(i * dx)) * dx);
  return t;
})();
const TOPLAM_HACIM = HACIM_TABLOSU[ADIM_SAYISI];
function konumHacimden(v) {
  const k = Math.min(Math.max(v, 0), TOPLAM_HACIM);
  let lo = 0, hi = ADIM_SAYISI;
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (HACIM_TABLOSU[mid] <= k) lo = mid; else hi = mid; }
  const aralik = HACIM_TABLOSU[hi] - HACIM_TABLOSU[lo], f = aralik > 0 ? (k - HACIM_TABLOSU[lo]) / aralik : 0;
  return (lo + f) * BORU_UZUNLUGU / ADIM_SAYISI;
}
const hizOrani = (x) => alan(0) / alan(x);

const AKIS_HIZI = 2.4, HIZLI_KATSAYI = 1.5, ALCALMA_KATSAYISI = 0.08;
function darAlcalma(f) {
  const v1 = 1, v2 = hizOrani((DAR_BASI + DAR_SONU) / 2);
  return ALCALMA_KATSAYISI * (v2 * v2 - v1 * v1) * f * f;
}
const SERITLER = [-0.6, 0, 0.6], SERIT_CIZGI = 5, CIZGI_HACMI = 0.8;
function cizgi(serit, sira, saat) {
  const kayma = sira / SERIT_CIZGI + 0.17 * serit;
  let boyunca = (kayma + AKIS_HIZI * saat / TOPLAM_HACIM) % 1;
  if (boyunca < 0) boyunca += 1;
  const kenar = 0.08, sonuk = Math.min(Math.min(boyunca / kenar, (1 - boyunca) / kenar), 1);
  return { hacim: boyunca * TOPLAM_HACIM, sonuk: Math.max(sonuk, 0) };
}
const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);

function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** VenturiPipe.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = gercekZaman(kare);
  const rT = kare.ilerleme("rest") * SURELER[0], fT = kare.ilerleme("flow") * SURELER[1], nT = kare.ilerleme("narrow") * SURELER[2];
  const cT = kare.ilerleme("recover") * SURELER[3], hT = kare.ilerleme("faster") * SURELER[4];
  const katsayi = 1 + (HIZLI_KATSAYI - 1) * pencere(hT, 0.4, 3.0);
  const dusus = darAlcalma(katsayi) * pencere(nT, 0, 2.5);
  const tabanEtiket = pencere(fT, 2.2, 3.0);
  let etiket = tabanEtiket;
  if (kare.basladi("faster")) etiket = hT < 3.0 ? tabanEtiket * (1 - pencere(hT, 0, 0.4)) : pencere(hT, 3.0, 3.5);
  const darOran = hizOrani((DAR_BASI + DAR_SONU) / 2);
  return {
    zaman, saat: ortam ?? zaman,
    boru: pencere(rT, 0, 0.8), su: pencere(rT, 0.7, 1.8), cizgiler: pencere(fT, 0, 1.0),
    akisKatsayisi: katsayi, vana: pencere(hT, 0, 1.2),
    hizOklari: pencere(fT, 1.8, 2.8), genisHiz: katsayi, darHiz: darOran * katsayi,
    hizYazilari: etiket, hizliSayilar: hT >= 3.0,
    seviye: [1, 1 - dusus, 1],
    basincOklari: pencere(nT, 0, 0.8), kucukEtiket: pencere(nT, 2.6, 3.4), buyukEtiket: pencere(cT, 0.8, 1.6), seviyeCizgisi: pencere(cT, 0.3, 1.0),
  };
}

// ---------- Çizim (VenturiPipeView.swift) ----------
const R = {
  mürekkep: "#2A313B", suUst: "#D3E8FB", suAlt: "#A9D0F2", yuzey: "#1F3A6E", vana: "#B23A30",
  labUst: "#F5F6F7", labAlt: "#E7E9EC", celikAlt: "#9AA2AB", rayKenar: "#7D858F", poyra: "#8D959E", kagit: "#FBFAF4",
  vurgu: RENK.vurgu, kuvvet: RENK.kuvvet,
};

function yerlesim(w, h) {
  const u = Math.max(Math.min(w / 585, h / 395), 0.1), r = 32 * u;
  const originX = 20 * u + Math.max(w - 585 * u, 0) / 2, merkezY = 235 * u;
  const tupUstu = 52 * u, durgunYuzey = 100 * u, seviyeOlcegi = 120 * u, tupYariGenislik = 11 * u;
  return {
    w, h, u, r, originX, merkezY, tupUstu, tupYariGenislik,
    x: (m) => originX + m * r,
    duvarUst: (m) => merkezY - yaricap(m) * r,
    duvarAlt: (m) => merkezY + yaricap(m) * r,
    yuzeyY: (seviye) => durgunYuzey + (1 - seviye) * seviyeOlcegi,
  };
}

function kutu(ctx, metin, x, y, kenar) {
  const g = yaziGenisligi(ctx, metin, 20, true) + 14, yy = 24 + 6;
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
  yazi(ctx, metin, x, y, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}

function suGradyani(ctx, L) { return dikeyGrad(ctx, L.tupUstu, L.merkezY + L.r, R.suUst, R.suAlt); }

function boruKonturu(ctx, L) {
  const adim = 120;
  ctx.beginPath();
  for (let i = 0; i <= adim; i++) { const m = BORU_UZUNLUGU * i / adim; i === 0 ? ctx.moveTo(L.x(m), L.duvarUst(m)) : ctx.lineTo(L.x(m), L.duvarUst(m)); }
  for (let i = adim; i >= 0; i--) { const m = BORU_UZUNLUGU * i / adim; ctx.lineTo(L.x(m), L.duvarAlt(m)); }
  ctx.closePath();
}

function suCiz(ctx, L, d, su) {
  if (!(su > 0.003)) return;
  ctx.save(); ctx.globalAlpha = su;
  boruKonturu(ctx, L); ctx.fillStyle = suGradyani(ctx, L); ctx.fill();
  d.seviye.forEach((seviye, k) => {
    const m = TUP_X[k], ust = L.yuzeyY(seviye), cizilen = L.duvarUst(m) - (L.duvarUst(m) - ust) * su;
    const x0 = L.x(m) - L.tupYariGenislik, gen = 2 * L.tupYariGenislik;
    ctx.fillStyle = suGradyani(ctx, L); ctx.fillRect(x0, cizilen, gen, L.duvarUst(m) + 2 - cizilen);
    ctx.beginPath(); ctx.moveTo(x0, cizilen); ctx.lineTo(x0 + gen, cizilen);
    ctx.strokeStyle = R.yuzey; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  });
  ctx.restore();
}

function cizgileriCiz(ctx, L, d) {
  const gor = yumusat(d.cizgiler);
  if (!(gor > 0.003)) return;
  const uzunluk = CIZGI_HACMI * d.akisKatsayisi;
  SERITLER.forEach((serit, si) => {
    for (let sira = 0; sira < SERIT_CIZGI; sira++) {
      const m = cizgi(si, sira, d.saat), son = Math.min(m.hacim + uzunluk, TOPLAM_HACIM);
      if (!(m.sonuk > 0.003) || !(son > m.hacim)) continue;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const v = m.hacim + (son - m.hacim) * i / 6, x = konumHacimden(v);
        const px = L.x(x), py = L.merkezY + serit * yaricap(x) * L.r;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.strokeStyle = alfaRenk(R.vurgu, 0.9 * m.sonuk * gor); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
  });
}

function duvarlariCiz(ctx, L) {
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
  const bosluk = L.tupYariGenislik / L.r;
  const kenarlar = [0, ...TUP_X.flatMap((t) => [t - bosluk, t + bosluk]), BORU_UZUNLUGU];
  ctx.beginPath();
  for (let p = 0; p < kenarlar.length; p += 2) {
    const lo = kenarlar[p], hi = kenarlar[p + 1];
    for (let i = 0; i <= 40; i++) { const m = lo + (hi - lo) * i / 40; i === 0 ? ctx.moveTo(L.x(m), L.duvarUst(m)) : ctx.lineTo(L.x(m), L.duvarUst(m)); }
  }
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const m = BORU_UZUNLUGU * i / 120; i === 0 ? ctx.moveTo(L.x(m), L.duvarAlt(m)) : ctx.lineTo(L.x(m), L.duvarAlt(m)); }
  ctx.stroke();
  // Uç halkaları
  for (const m of [0, BORU_UZUNLUGU]) {
    ctx.beginPath(); ctx.moveTo(L.x(m), L.duvarUst(m) - 5 * L.u); ctx.lineTo(L.x(m), L.duvarAlt(m) + 5 * L.u);
    ctx.lineWidth = 5; ctx.stroke();
  }
  // Tüpler
  ctx.lineWidth = 4;
  for (const m of TUP_X) for (const yan of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(L.x(m) + yan * L.tupYariGenislik, L.tupUstu); ctx.lineTo(L.x(m) + yan * L.tupYariGenislik, L.duvarUst(m)); ctx.stroke();
  }
}

function seviyeCizgisiCiz(ctx, L, d) {
  const t = yumusat(d.seviyeCizgisi);
  if (!(t > 0.003)) return;
  const y = L.yuzeyY(d.seviye[0]), bas = L.x(TUP_X[0]) + L.tupYariGenislik + 6;
  const son = bas + (L.x(TUP_X[2]) - L.tupYariGenislik - 6 - bas) * t;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(bas, y); ctx.lineTo(son, y);
  ctx.strokeStyle = alfaRenk(R.yuzey, 0.8); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.setLineDash([8, 7]); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}

function vanaCiz(ctx, L, d) {
  const cx = L.x(VANA_X), ust = L.duvarUst(VANA_X), u = L.u;
  yuvarlakDikdortgen(ctx, cx - 13 * u, ust - 22 * u, 26 * u, 22 * u, 3); ctx.fillStyle = R.celikAlt; ctx.fill();
  yuvarlakDikdortgen(ctx, cx - 13 * u, ust - 22 * u, 26 * u, 22 * u, 3); ctx.strokeStyle = R.rayKenar; ctx.lineWidth = 2.5; ctx.stroke();
  const aci = (55 - 35 * d.vana) * Math.PI / 180, px = cx, py = ust - 22 * u, uz = 36 * u;
  const ux = px + Math.cos(aci) * uz, uy = py - Math.sin(aci) * uz;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ux, uy); ctx.strokeStyle = R.vana; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
  ctx.fillStyle = R.vana; ctx.beginPath(); ctx.arc(ux, uy, 5 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = R.poyra; ctx.beginPath(); ctx.arc(px, py, 3.5 * u, 0, Math.PI * 2); ctx.fill();
  yazi(ctx, "vana", cx, ust - 84 * u, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}

function basincOklariCiz(ctx, L, d) {
  const gor = yumusat(d.basincOklari);
  if (!(gor > 0.003)) return;
  d.seviye.forEach((seviye, k) => {
    const m = TUP_X[k], uz = 0.3 * (L.merkezY - L.yuzeyY(seviye)) * gor, x = L.x(m), y = L.duvarAlt(m) + 4;
    ok(ctx, x, y, x, y + uz, { renk: R.kuvvet, kalinlik: 5 });
  });
}

function hizlariCiz(ctx, L, d) {
  const gor = yumusat(d.hizOklari);
  if (!(gor > 0.003)) return;
  const birim = 44 * L.u * gor, y = 335 * L.u;
  [d.genisHiz, d.darHiz, d.genisHiz].forEach((hiz, k) => {
    const cx = L.x(TUP_X[k]), uz = birim * hiz;
    ok(ctx, cx - uz / 2, y, cx + uz / 2, y, { renk: R.vurgu, kalinlik: 6 });
  });
  const et = yumusat(d.hizYazilari);
  if (!(et > 0.003)) return;
  ctx.save(); ctx.globalAlpha = et * gor;
  const metinler = d.hizliSayilar ? ["1,5 birim", "3 birim", "1,5 birim"] : ["1 birim", "2 birim", "1 birim"];
  metinler.forEach((m, k) => kutu(ctx, m, L.x(TUP_X[k]), 372 * L.u, R.vurgu));
  ctx.restore();
}

function etiketleriCiz(ctx, L, d) {
  for (const [deger, metin, k] of [[d.kucukEtiket, "basınç küçük", 1], [d.buyukEtiket, "basınç büyük", 2]]) {
    const t = yumusat(deger);
    if (!(t > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = t;
    kutu(ctx, metin, L.x(TUP_X[k]), 28 * L.u, R.kuvvet);
    ctx.restore();
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alanBilgi) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const boru = yumusat(d.boru);
  if (boru > 0.003) {
    ctx.save(); ctx.globalAlpha = boru; // katman: boru belirmesi
    suCiz(ctx, L, d, yumusat(d.su));
    ctx.restore();
    cizgileriCiz(ctx, L, d);
    ctx.save(); ctx.globalAlpha = boru; duvarlariCiz(ctx, L); ctx.restore();
    seviyeCizgisiCiz(ctx, L, d);
    ctx.save(); ctx.globalAlpha = boru; vanaCiz(ctx, L, d); ctx.restore();
    basincOklariCiz(ctx, L, d);
    hizlariCiz(ctx, L, d);
    etiketleriCiz(ctx, L, d);
  }
  ctx.restore();
}

// Sınama için (konsol): model sayıları VenturiPipeTests ile karşılaştırılır.
export const model = { yaricap, alan, TOPLAM_HACIM, konumHacimden, hizOrani, darAlcalma, cizgi, durum };
