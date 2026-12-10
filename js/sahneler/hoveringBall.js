// `hoveringBall` sahnesi (9. sınıf Akışkanlar, "Bernoulli İlkesi": havada asılı top).
// Swift: FizikKit/.../Animations/HoveringBall.swift (model) + FizikDers/.../Views/Animations/HoveringBallView.swift (çizim).
// Uzunluk birimi topun yarıçapı R (çizimde 15 px · ölçek u). Evreler: setup, speed, tilt, restore.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model (HoveringBall.swift) ----------
const GOVDE_UZUNLUGU = 3.7, AKIM_UZUNLUGU = 16.5, AKIM_AGIZ_YARI = 1.5, AKIM_AYRIM = 0.18;
const akimYariGenislik = (d) => AKIM_AGIZ_YARI + AKIM_AYRIM * d;
const BIRAKMA_UZAKLIGI = 14, ASILI_UZAKLIK = 8, HIZLI_ASILI_UZAKLIK = 10.5;
const EN_COK_EGIM = 20 * Math.PI / 180, KAYMA = 3, HIZLI_KATSAYI = 1.6;
const AGIRLIK_OKU = 1.8, AKIS_ETIKET_UZAKLIGI = 16.2, KUCUK_BASINC = 0.25, BUYUK_BASINC = 1.0;
const BIRAKMA_SONUM = 0.45, BIRAKMA_OMEGA = 4.5, BIRAKMA_ZAMANI = 1.4;
const DONUS_SONUM = 0.5, DONUS_OMEGA = 5.0, DONUS_ZAMANI = 1.5, KAYMA_SURESI = 0.8;
const SURAT_RAMPA = 1.0, SURAT_GECIKME = 0.5;
const SERITLER = [-0.75, -0.375, 0, 0.375, 0.75], SERIT_CIZGI = 4;
const CIZGI_HIZI = 9.0, CIZGI_UZUNLUGU = 1.6, SURUKLENME_HIZI = 1.4, SURUKLENME_UZUNLUGU = 0.5;
const DIS_SERITLER = [-2.2, -1.6, 1.6, 2.2], DIS_NOKTA = 3, DIS_MENZIL = AKIM_UZUNLUGU + 2;
const SURELER = [4.5, 3.5, 4, 5];

function sonumlu(tau, bas, hedef, zeta, omega) {
  if (!(tau > 0)) return bas;
  const wd = omega * Math.sqrt(1 - zeta * zeta), sonum = Math.exp(-zeta * omega * tau);
  return hedef + (bas - hedef) * sonum * (Math.cos(wd * tau) + zeta * omega / wd * Math.sin(wd * tau));
}
const kurulumUzakligi = (t) => sonumlu(t - BIRAKMA_ZAMANI, BIRAKMA_UZAKLIGI, ASILI_UZAKLIK, BIRAKMA_SONUM, BIRAKMA_OMEGA);
function suratUzakligi(t) {
  const bas = kurulumUzakligi(SURELER[0]), delta = HIZLI_ASILI_UZAKLIK - bas, tau = SURAT_GECIKME;
  if (!(t > 0)) return bas;
  if (t <= SURAT_RAMPA) return bas + delta / SURAT_RAMPA * (t - tau * (1 - Math.exp(-t / tau)));
  const rampada = bas + delta / SURAT_RAMPA * (SURAT_RAMPA - tau * (1 - Math.exp(-SURAT_RAMPA / tau)));
  return HIZLI_ASILI_UZAKLIK + (rampada - HIZLI_ASILI_UZAKLIK) * Math.exp(-(t - SURAT_RAMPA) / tau);
}
const sonUzaklik = () => suratUzakligi(SURELER[1]);
function geriYukleOfseti(t) {
  if (t < DONUS_ZAMANI) { const n = Math.min(Math.max(t / KAYMA_SURESI, 0), 1); return KAYMA * n * n * (3 - 2 * n); }
  return sonumlu(t - DONUS_ZAMANI, KAYMA, 0, DONUS_SONUM, DONUS_OMEGA);
}
function isaret(kayma, hiz, menzil, saat) {
  let boyunca = (kayma + hiz * saat / menzil) % 1;
  if (boyunca < 0) boyunca += 1;
  const kenar = 0.1, sonuk = Math.min(Math.min(boyunca / kenar, (1 - boyunca) / kenar), 1);
  return { uzaklik: boyunca * menzil, sonuk: Math.max(sonuk, 0) };
}
const cizgi = (serit, sira, saat) => isaret(sira / SERIT_CIZGI + 0.13 * serit, CIZGI_HIZI, AKIM_UZUNLUGU, saat);
const suruklenme = (serit, sira, saat) => isaret(sira / DIS_NOKTA + 0.21 * serit, SURUKLENME_HIZI, DIS_MENZIL, saat);
const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);

function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** HoveringBall.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = gercekZaman(kare);
  const kurT = kare.ilerleme("setup") * SURELER[0], hizT = kare.ilerleme("speed") * SURELER[1];
  const egimP = kare.ilerleme("tilt"), geriT = kare.ilerleme("restore") * SURELER[3];
  let uzaklik = kurulumUzakligi(kurT);
  if (kare.basladi("speed")) uzaklik = suratUzakligi(hizT);
  if (kare.basladi("tilt")) uzaklik = sonUzaklik();
  const ofset = geriYukleOfseti(geriT);
  const m = Math.min(Math.max(ofset / KAYMA, -1), 1);
  return {
    zaman, saat: ortam ?? zaman,
    makine: pencere(kurT, 0, 0.5), akim: pencere(kurT, 0.3, 1.0), top: pencere(kurT, 0.7, 1.1),
    egim: EN_COK_EGIM * Math.sin(Math.PI * egimP), uzaklik, ofset,
    suratKatsayisi: 1 + (HIZLI_KATSAYI - 1) * pencere(hizT, 0, SURAT_RAMPA),
    suratOku: pencere(kurT, 1.0, 1.6), agirliklar: pencere(kurT, 3.2, 3.8),
    akisEtiketleri: pencere(geriT, 0, 0.5), basinc: pencere(geriT, 0.6, 1.3),
    solBasinc: KUCUK_BASINC + (BUYUK_BASINC - KUCUK_BASINC) * Math.max(-m, 0),
    sagBasinc: KUCUK_BASINC + (BUYUK_BASINC - KUCUK_BASINC) * Math.max(m, 0),
    basincEtiketleri: pencere(geriT, 1.0, 1.5) * Math.min(Math.max((Math.abs(m) - 0.25) / 0.5, 0), 1),
  };
}
/** Topun merkezi (menteşeye göre, R; x sağa, y yukarı). */
function topMerkezi(d) {
  const boyunca = GOVDE_UZUNLUGU + d.uzaklik, s = Math.sin(d.egim), c = Math.cos(d.egim);
  return [boyunca * s + d.ofset * c, boyunca * c - d.ofset * s];
}

// ---------- Çizim (HoveringBallView.swift) ----------
const R = {
  mürekkep: "#2A313B", hava: "#4A6C8F", top: "#F08A24", tezgahUst: "#CFC5A8", tezgahAlt: "#B0A586", tezgahKenar: "#6F6549",
  labUst: "#F5F6F7", labAlt: "#E7E9EC", celikUst: "#E3E6E9", celikAlt: "#9AA2AB", rayKenar: "#7D858F",
  arabaUst: "#4C545E", arabaAlt: "#262B31", arabaKapak: "#B23A30", arabaKenar: "#15181C", poyra: "#8D959E", kagit: "#FBFAF4",
  vurgu: RENK.vurgu, kuvvet: RENK.kuvvet,
};

function yerlesim(w, h) {
  const u = Math.max(Math.min(w / 585, h / 395), 0.1), r = 15 * u, tezgahUstu = h - 16 * u;
  const mentese = [w * 0.38, tezgahUstu - 9 * u];
  const eksen = (e) => [Math.sin(e), -Math.cos(e)], dik = (e) => [Math.cos(e), Math.sin(e)];
  const nokta = (egim, d, yan) => {
    const a = eksen(egim), n = dik(egim), boyunca = (GOVDE_UZUNLUGU + d) * r, y = yan * r;
    return [mentese[0] + a[0] * boyunca + n[0] * y, mentese[1] + a[1] * boyunca + n[1] * y];
  };
  return { w, h, u, r, tezgahUstu, mentese, nokta };
}

function topNoktasi(L, d) { const c = topMerkezi(d); return [L.mentese[0] + c[0] * L.r, L.mentese[1] - c[1] * L.r]; }

/** Etiket kutusu: (x, y) kutunun sol (leading) ya da sağ kenarının ortası; kutu genişliği = metin + 14, yükseklik = satır + 6. */
function kutu(ctx, metin, x, y, solda, boyut, kenar, kalinlikEk = 0) {
  const g = yaziGenisligi(ctx, metin, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 6 + kalinlikEk;
  const x0 = solda ? x : x - g;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
  yazi(ctx, metin, x0 + g / 2, y, { boyut, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}

function tezgahCiz(ctx, L) {
  ctx.fillStyle = dikeyGrad(ctx, L.tezgahUstu, L.h, R.tezgahUst, R.tezgahAlt);
  ctx.fillRect(0, L.tezgahUstu, L.w, L.h - L.tezgahUstu);
  ctx.beginPath(); ctx.moveTo(0, L.tezgahUstu); ctx.lineTo(L.w, L.tezgahUstu);
  ctx.strokeStyle = R.tezgahKenar; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
}

function makineCiz(ctx, L, d) {
  const gor = yumusat(d.makine);
  if (!(gor > 0.003)) return;
  const r = L.r;
  ctx.save(); ctx.globalAlpha = gor;
  // Sehpa ve menteşe (dönmez)
  const tx = L.mentese[0] - 1.6 * r, ty = L.mentese[1], tw = 3.2 * r, th = L.tezgahUstu - L.mentese[1];
  yuvarlakDikdortgen(ctx, tx, ty, tw, th, 2); ctx.fillStyle = R.celikAlt; ctx.fill();
  yuvarlakDikdortgen(ctx, tx, ty, tw, th, 2); ctx.strokeStyle = R.rayKenar; ctx.lineWidth = 2; ctx.stroke();
  // Makine: menteşe çevresinde döner
  ctx.translate(L.mentese[0], L.mentese[1]); ctx.rotate(d.egim);
  const boy = GOVDE_UZUNLUGU * r;
  ctx.beginPath(); ctx.moveTo(-1.45 * r, -2.7 * r); ctx.lineTo(-1.45 * r, -1.5 * r); ctx.lineTo(-3.2 * r, 0.1 * r); ctx.lineTo(-3.2 * r, -0.5 * r); ctx.closePath();
  ctx.fillStyle = R.arabaAlt; ctx.fill();
  ctx.strokeStyle = R.arabaKenar; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  const g = ctx.createLinearGradient(-1.5 * r, 0, 1.5 * r, 0); g.addColorStop(0, R.arabaUst); g.addColorStop(1, R.arabaAlt);
  yuvarlakDikdortgen(ctx, -1.5 * r, -boy, 3 * r, boy, 5); ctx.fillStyle = g; ctx.fill();
  yuvarlakDikdortgen(ctx, -1.5 * r, -boy, 3 * r, boy, 5); ctx.strokeStyle = R.arabaKenar; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = R.arabaKapak; ctx.fillRect(-1.5 * r, -1.2 * r, 3 * r, 0.5 * r); // renkli şerit
  yuvarlakDikdortgen(ctx, -1.65 * r, -boy - 0.05 * r, 3.3 * r, 0.45 * r, 3); ctx.fillStyle = R.celikUst; ctx.fill();
  yuvarlakDikdortgen(ctx, -1.65 * r, -boy - 0.05 * r, 3.3 * r, 0.45 * r, 3); ctx.strokeStyle = R.rayKenar; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 0.5 * r, 0, Math.PI * 2); ctx.fillStyle = R.poyra; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 0.5 * r, 0, Math.PI * 2); ctx.strokeStyle = R.arabaKenar; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function akimCiz(ctx, L, d, akim) {
  if (!(akim > 0.003)) return;
  const menzil = AKIM_UZUNLUGU * akim, adim = 24;
  ctx.save();
  const bant = () => {
    ctx.beginPath();
    for (let i = 0; i <= adim; i++) { const dd = menzil * i / adim, p = L.nokta(d.egim, dd, -akimYariGenislik(dd)); i === 0 ? ctx.moveTo(...p) : ctx.lineTo(...p); }
    for (let i = adim; i >= 0; i--) { const dd = menzil * i / adim; ctx.lineTo(...L.nokta(d.egim, dd, akimYariGenislik(dd))); }
    ctx.closePath();
  };
  const bas = L.nokta(d.egim, 0, 0), son = L.nokta(d.egim, AKIM_UZUNLUGU, 0);
  const g = ctx.createLinearGradient(bas[0], bas[1], son[0], son[1]);
  g.addColorStop(0, alfaRenk(R.vurgu, 0.22)); g.addColorStop(1, alfaRenk(R.vurgu, 0.07));
  bant(); ctx.fillStyle = g; ctx.fill();
  for (const isr of [-1, 1]) {
    ctx.beginPath();
    for (let i = 0; i <= adim; i++) { const dd = menzil * i / adim, p = L.nokta(d.egim, dd, isr * akimYariGenislik(dd)); i === 0 ? ctx.moveTo(...p) : ctx.lineTo(...p); }
    ctx.strokeStyle = alfaRenk(R.vurgu, 0.45); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.setLineDash([]);
  }
  // Dışarıdaki yavaş noktalar
  DIS_SERITLER.forEach((serit, si) => {
    for (let sira = 0; sira < DIS_NOKTA; sira++) {
      const m = suruklenme(si, sira, d.saat);
      if (!(m.sonuk > 0.003) || !(m.uzaklik < menzil + 1)) continue;
      const son2 = m.uzaklik + SURUKLENME_UZUNLUGU;
      ctx.beginPath(); ctx.moveTo(...L.nokta(d.egim, m.uzaklik, serit * akimYariGenislik(m.uzaklik)));
      ctx.lineTo(...L.nokta(d.egim, son2, serit * akimYariGenislik(son2)));
      ctx.strokeStyle = alfaRenk(R.hava, 0.75 * m.sonuk * akim); ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.stroke();
    }
  });
  // Akımdaki hızlı çizgiler
  const uzunluk = CIZGI_UZUNLUGU * d.suratKatsayisi;
  SERITLER.forEach((serit, si) => {
    for (let sira = 0; sira < SERIT_CIZGI; sira++) {
      const m = cizgi(si, sira, d.saat), son2 = Math.min(m.uzaklik + uzunluk, menzil);
      if (!(m.sonuk > 0.003) || !(son2 > m.uzaklik)) continue;
      ctx.beginPath(); ctx.moveTo(...L.nokta(d.egim, m.uzaklik, serit * akimYariGenislik(m.uzaklik)));
      ctx.lineTo(...L.nokta(d.egim, son2, serit * akimYariGenislik(son2)));
      ctx.strokeStyle = alfaRenk(R.vurgu, 0.9 * m.sonuk); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
    }
  });
  ctx.restore();
}

function suratGostergesiCiz(ctx, L, d) {
  const gor = yumusat(d.suratOku);
  if (!(gor > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gor;
  const x = 40 * L.u, tabanY = L.mentese[1] - 24 * L.u, ucY = tabanY - 60 * L.u * d.suratKatsayisi;
  ok(ctx, x, tabanY, x, ucY, { renk: R.vurgu, kalinlik: 6 });
  yazi(ctx, "sürat", x, tabanY + 14 * L.u, { boyut: 20, kalin: true, renk: R.vurgu, hiza: "center", taban: "middle" });
  ctx.restore();
}

function topCiz(ctx, L, d) {
  const gor = yumusat(d.top);
  if (!(gor > 0.003)) return;
  const [cx, cy] = topNoktasi(L, d), r = L.r;
  ctx.save(); ctx.globalAlpha = gor;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = R.top; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = alfaRenk(R.mürekkep, 0.8); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function agirliklariCiz(ctx, L, d) {
  const t = yumusat(d.agirliklar);
  if (!(t > 0.003)) return;
  const [cx, cy] = topNoktasi(L, d), uz = AGIRLIK_OKU * L.r * t;
  for (const [yukari, ad] of [[false, "G"], [true, "F"]]) {
    const isr = yukari ? -1 : 1;
    ok(ctx, cx, cy + isr * L.r, cx, cy + isr * (L.r + uz), { renk: R.kuvvet, kalinlik: 5 });
    ctx.save(); ctx.globalAlpha = t;
    kutu(ctx, ad, cx - 12, cy + isr * (L.r + uz), false, 24, R.kuvvet, 5); // simge: 24 pt ağır
    ctx.restore();
  }
}

function basincCiz(ctx, L, d) {
  const gor = yumusat(d.basinc);
  if (!(gor > 0.003)) return;
  const [cx, cy] = topNoktasi(L, d), enUzun = 60 * L.u;
  const solU = enUzun * d.solBasinc * gor, sagU = enUzun * d.sagBasinc * gor;
  const solKuyruk = cx - L.r - solU, sagKuyruk = cx + L.r + sagU;
  ok(ctx, solKuyruk, cy, cx - L.r, cy, { renk: R.kuvvet, kalinlik: 5 });
  ok(ctx, sagKuyruk, cy, cx + L.r, cy, { renk: R.kuvvet, kalinlik: 5 });
  const et = yumusat(d.basincEtiketleri);
  if (!(et > 0.003)) return;
  ctx.save(); ctx.globalAlpha = et;
  const icSolda = d.ofset >= 0, ic = "basınç küçük", dis = "basınç büyük";
  kutu(ctx, icSolda ? ic : dis, solKuyruk - 6, cy, false, 20, R.kuvvet);
  kutu(ctx, icSolda ? dis : ic, sagKuyruk + 6, cy, true, 20, R.kuvvet);
  ctx.restore();
}

function akisEtiketleriCiz(ctx, L, d) {
  const t = yumusat(d.akisEtiketleri);
  if (!(t > 0.003)) return;
  ctx.save(); ctx.globalAlpha = t;
  const dd = AKIS_ETIKET_UZAKLIGI, w = akimYariGenislik(dd);
  const ic = L.nokta(d.egim, dd, 0), dis = L.nokta(d.egim, dd, w + 0.9);
  kutu(ctx, "hızlı", ic[0] - 30, ic[1], true, 20, R.vurgu);
  kutu(ctx, "yavaş", dis[0], dis[1], true, 20, R.hava);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  tezgahCiz(ctx, L);
  akimCiz(ctx, L, d, yumusat(d.akim));
  makineCiz(ctx, L, d);
  suratGostergesiCiz(ctx, L, d);
  topCiz(ctx, L, d);
  agirliklariCiz(ctx, L, d);
  basincCiz(ctx, L, d);
  akisEtiketleriCiz(ctx, L, d);
  ctx.restore();
}

// Sınama için (konsol): HoveringBallTests ile karşılaştırılır.
export const model = { kurulumUzakligi, suratUzakligi, sonUzaklik, geriYukleOfseti, cizgi, suruklenme, durum, topMerkezi };
