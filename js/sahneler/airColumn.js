// `airColumn` sahnesi (9. sınıf Akışkanlar, "Açık Hava Basıncı"): dağ, deniz, hava parçacıkları ve hava sütunları.
// Swift: FizikKit/.../Animations/AirColumn.swift (model) + FizikDers/.../Views/Animations/AirColumnView.swift (çizim).
// Birebir taşıma: sahne genişliği 1 birimdir; `L.p(x, y)` sahne birimini piksele çevirir.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, sinirla } from "../anim/cizim.js";

// ---------- Model (AirColumn.swift) ----------
const ATMOSFER_TEPESI = 0.62, OLCEK_YUKSEKLIGI = 0.3, SUTUN_YARI_GENISLIK = 0.065, DENIZ_OKU = 0.30, KATMAN_SAYISI = 4;
const ARAZI = [[0, 0], [0.22, 0], [0.42, 0.07], [0.60, 0.17], [0.76, 0.27], [0.86, 0.31], [1.0, 0.20]];
const KIYI_X = 0.22;
const NOKTALAR = [{ ad: "Deniz", x: 0.10 }, { ad: "Yamaç", x: 0.56 }, { ad: "Tepe", x: 0.86 }]; // sea, slope, peak
const DENIZ = 0, YAMAC = 1, TEPE = 2;

function arazi(x) {
  x = sinirla(x);
  for (let i = 1; i < ARAZI.length; i++) {
    if (x <= ARAZI[i][0]) {
      const [ax, ay] = ARAZI[i - 1], [bx, by] = ARAZI[i];
      return ay + (by - ay) * (x - ax) / (bx - ax);
    }
  }
  return ARAZI[ARAZI.length - 1][1];
}
for (const n of NOKTALAR) n.yukseklik = arazi(n.x);

function havaKesri(alt, ust) {
  const h = OLCEK_YUKSEKLIGI, toplam = 1 - Math.exp(-ATMOSFER_TEPESI / h);
  const a = sinirla(alt, 0, ATMOSFER_TEPESI), b = sinirla(ust, 0, ATMOSFER_TEPESI);
  return (Math.exp(-a / h) - Math.exp(-b / h)) / toplam;
}
const sutunKesri = (i) => havaKesri(NOKTALAR[i].yukseklik, ATMOSFER_TEPESI);
const okUzunlugu = (i) => DENIZ_OKU * sutunKesri(i);
function katmanAraligi(i) { const t = ATMOSFER_TEPESI / KATMAN_SAYISI; return { alt: i * t, ust: (i + 1) * t }; }
const katmanOkUzunlugu = (i) => { const r = katmanAraligi(i); return DENIZ_OKU * havaKesri(r.alt, r.ust); };

// Parçacıklar
const PARCACIK_SUTUN = 22, PARCACIK_SIRA = 12, PARCACIK_YARICAP = 0.0042, SALINIM_X = 0.0035, SALINIM_Y_PAYI = 0.1;

function yukseklikKesirde(u) {
  const h = OLCEK_YUKSEKLIGI, toplam = 1 - Math.exp(-ATMOSFER_TEPESI / h);
  return -h * Math.log(1 - sinirla(u) * toplam);
}

// SplitMix64 (tohum 0xA1C0): Swift ile aynı dizi (BigInt, 64 bit sarmalı).
function splitMix64(tohum) {
  const M = (1n << 64n) - 1n;
  let durum = BigInt(tohum);
  const sonraki = () => {
    durum = (durum + 0x9E3779B97F4A7C15n) & M;
    let z = durum;
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M;
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M;
    return z ^ (z >> 31n);
  };
  return { birim: () => Number(sonraki() >> 11n) / 9007199254740992 }; // 2^53
}

const PARCACIKLAR = (() => {
  const g = splitMix64(0xA1C0), sonuc = [];
  for (let sira = 0; sira < PARCACIK_SIRA; sira++) {
    const y0 = yukseklikKesirde(sira / PARCACIK_SIRA), y1 = yukseklikKesirde((sira + 1) / PARCACIK_SIRA);
    for (let sutun = 0; sutun < PARCACIK_SUTUN; sutun++) {
      const jx = 0.25 + 0.5 * g.birim(), jy = 0.25 + 0.5 * g.birim();
      const ox = 0.7 + 0.6 * g.birim(), oy = 0.7 + 0.6 * g.birim();
      const px = 2 * Math.PI * g.birim(), py = 2 * Math.PI * g.birim();
      const x = (sutun + jx) / PARCACIK_SUTUN, y = y0 + (y1 - y0) * jy;
      if (y < arazi(x) + 0.012) continue; // dağın içinde ya da yüzeyine bitişik
      sonuc.push({ x, y, sira: (sira + jy) / PARCACIK_SIRA, salinimY: SALINIM_Y_PAYI * (y1 - y0),
        omegaX: 2.6 * ox, omegaY: 2.2 * oy, fazX: px, fazY: py });
    }
  }
  return sonuc;
})();

function konum(p, ortam) {
  if (ortam == null) return [p.x, p.y];
  return [p.x + SALINIM_X * Math.sin(p.omegaX * ortam + p.fazX), p.y + p.salinimY * Math.sin(p.omegaY * ortam + p.fazY)];
}
const pencere = (ilerleme, bas, son) => son > bas ? sinirla((ilerleme - bas) / (son - bas)) : (ilerleme >= son ? 1 : 0);
const parcacikOpakligi = (p, aciliş) => pencere(aciliş, 0.7 * p.sira, 0.7 * p.sira + 0.3);

/** AirColumn.state(frame, ambient:) */
function durum(kare, ortam) {
  const reveal = kare.ilerleme("particles"), sea = kare.ilerleme("sea"), peak = kare.ilerleme("peak"), layers = kare.ilerleme("layers");
  const bigFade = 1 - pencere(layers, 0, 0.3);
  return {
    parcacikAcilis: reveal,
    sutun: [pencere(sea, 0, 0.55), pencere(peak, 0, 0.3), pencere(peak, 0.5, 0.8)],
    ok: [pencere(sea, 0.45, 1), pencere(peak, 0.2, 0.5), pencere(peak, 0.7, 1)],
    denizOkOpakligi: bigFade,
    denizNotu: pencere(sea, 0.8, 1) * bigFade,
    tepeNotu: pencere(peak, 0.9, 1),
    ayiricilar: pencere(layers, 0, 0.4),
    katmanOk: [0, 1, 2, 3].map((i) => pencere(layers, 0.25 + 0.15 * i, 0.5 + 0.15 * i)),
    katmanNotu: pencere(layers, 0.85, 1),
    yogunlukNotu: pencere(reveal, 0.6, 0.9) * (1 - pencere(sea, 0, 0.3)),
    ortam,
  };
}

// ---------- Çizim (AirColumnView.swift) ----------
const R = {
  mürekkep: "#2A313B", gokUst: "#E8F1F9", gokAlt: "#FAFCFE", suUst: "#D3E8FB", suAlt: "#A9D0F2", suCizgi: "#1F3A6E",
  toprakUst: "#CDC3A6", toprakAlt: "#B0A586", toprakKenar: "#6F6549",
  hava: "#4A6C8F", sutunDolgu: "#2F6FB5", sutunKenar: "#2F5F9E", ust: "#7F95AA",
  kagit: "#FBFAF4", hale: "#FFFFFF", kuvvet: RENK.kuvvet,
};
const YER_BANDI = 44, UST_BOSLUK = 8;

function hexAlfa(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}

function yerlesim(w, h) {
  const kullanilabilir = h - YER_BANDI - UST_BOSLUK;
  const olcek = Math.max(Math.min(w, kullanilabilir / ATMOSFER_TEPESI), 1);
  const originX = (w - olcek) / 2, tabanY = h - YER_BANDI;
  return { w, h, olcek, tabanY, p: (x, y) => [originX + x * olcek, tabanY - y * olcek] };
}

// ArrowGeometry + drawVector (haleli ok); uç üçgeni: Theme.Metrics.arrowHeadLength 4,5 / arrowHeadHalfWidth 2,6
function haleliOk(ctx, [x0, y0], [x1, y1], renk, hale, kalinlik) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001);
  if (uz <= kalinlik * 2) return;
  const ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  const uc = () => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari); ctx.closePath(); };
  const govde = (c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by); ctx.stroke(); };
  govde(hale, kalinlik + 5); ctx.fillStyle = hale; uc(); ctx.fill();
  uc(); ctx.strokeStyle = hale; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
  govde(renk, kalinlik); ctx.fillStyle = renk; uc(); ctx.fill();
}

function agirlikOku(ctx, L, x, kuyrukY, uzunluk, buyume, opaklik, kalinlik) {
  if (!(buyume > 0) || !(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const kuyruk = L.p(x, kuyrukY), uc = [kuyruk[0], kuyruk[1] + uzunluk * yumusat(buyume) * L.olcek];
  haleliOk(ctx, kuyruk, uc, R.kuvvet, R.hale, kalinlik);
  ctx.restore();
}

function etiketKutusu(ctx, L, metin, merkez, opaklik) {
  if (!(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(opaklik);
  const g = yaziGenisligi(ctx, metin, 20, true) + 16, yy = 24 + 6; // SwiftUI 20 pt kalın satır yüksekliği ≈ 24
  const x = Math.min(Math.max(merkez[0], 4 + g / 2), L.w - 4 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, merkez[1] - yy / 2, g, yy, 8);
  ctx.fillStyle = hexAlfa(R.kagit, 0.94); ctx.fill();
  ctx.strokeStyle = hexAlfa(R.ust, 0.7); ctx.lineWidth = 1; ctx.stroke();
  yazi(ctx, metin, x, merkez[1], { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
  ctx.restore();
}

function zeminCiz(ctx, L) {
  const alt = L.h;
  // Deniz
  const kiyiX = L.p(KIYI_X, 0)[0];
  ctx.fillStyle = dikeyGrad(ctx, L.tabanY, alt, R.suUst, R.suAlt);
  ctx.fillRect(0, L.tabanY, kiyiX, alt - L.tabanY);
  // Dağ
  const sonY = L.p(1, arazi(1))[1];
  ctx.beginPath(); ctx.moveTo(kiyiX, alt);
  for (const [kx, ky] of ARAZI) if (kx >= KIYI_X) { const [px, py] = L.p(kx, ky); ctx.lineTo(px, py); }
  ctx.lineTo(L.w, sonY); ctx.lineTo(L.w, alt); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, L.tabanY - 0.31 * L.olcek, alt, R.toprakUst, R.toprakAlt); ctx.fill();
  // Kenar ve deniz yüzeyi
  ctx.beginPath(); let ilk = true;
  for (const [kx, ky] of ARAZI) if (kx >= KIYI_X) { const [px, py] = L.p(kx, ky); if (ilk) { ctx.moveTo(px, py); ilk = false; } else ctx.lineTo(px, py); }
  ctx.lineTo(L.w, sonY);
  ctx.strokeStyle = R.toprakKenar; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(...L.p(0, 0)); ctx.lineTo(...L.p(KIYI_X, 0));
  ctx.strokeStyle = R.suCizgi; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
}

function sutunlariCiz(ctx, L, d) {
  NOKTALAR.forEach((n, i) => {
    const buyume = yumusat(d.sutun[i]);
    if (!(buyume > 0)) return;
    const ust = n.yukseklik + buyume * (ATMOSFER_TEPESI - n.yukseklik);
    const sol = L.p(n.x - SUTUN_YARI_GENISLIK, 0)[0], ustY = L.p(0, ust)[1];
    const gen = 2 * SUTUN_YARI_GENISLIK * L.olcek, yuk = (ust - n.yukseklik) * L.olcek;
    ctx.fillStyle = hexAlfa(R.sutunDolgu, 0.12); ctx.fillRect(sol, ustY, gen, yuk);
    ctx.beginPath(); ctx.moveTo(sol, ustY + yuk); ctx.lineTo(sol, ustY); ctx.lineTo(sol + gen, ustY); ctx.lineTo(sol + gen, ustY + yuk);
    ctx.strokeStyle = hexAlfa(R.sutunKenar, 0.85); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.setLineDash([8, 5]); ctx.stroke(); ctx.setLineDash([]);
  });
}

function parcaciklariCiz(ctx, L, d) {
  const r = PARCACIK_YARICAP * L.olcek;
  for (const p of PARCACIKLAR) {
    const a = parcacikOpakligi(p, d.parcacikAcilis);
    if (!(a > 0)) continue;
    const [px, py] = konum(p, d.ortam), [cx, cy] = L.p(px, py);
    ctx.fillStyle = hexAlfa(R.hava, 0.9 * a);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
}

function katmanCizgileriniCiz(ctx, L, d) {
  const buyume = yumusat(d.ayiricilar);
  if (!(buyume > 0)) return;
  const x = NOKTALAR[DENIZ].x;
  for (let i = 1; i < KATMAN_SAYISI; i++) {
    const y = katmanAraligi(i).alt;
    ctx.beginPath(); ctx.moveTo(...L.p(x - SUTUN_YARI_GENISLIK, y));
    ctx.lineTo(...L.p(x - SUTUN_YARI_GENISLIK + 2 * SUTUN_YARI_GENISLIK * buyume, y));
    ctx.strokeStyle = R.sutunKenar; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  }
}

function oklariCiz(ctx, L, d) {
  const bosluk = 11 / L.olcek;
  NOKTALAR.forEach((n, i) => {
    agirlikOku(ctx, L, n.x, n.yukseklik + okUzunlugu(i), okUzunlugu(i) - bosluk, d.ok[i], i === DENIZ ? d.denizOkOpakligi : 1, 5);
  });
  for (let i = 0; i < KATMAN_SAYISI; i++) {
    agirlikOku(ctx, L, NOKTALAR[DENIZ].x, katmanAraligi(i).ust - 6 / L.olcek, katmanOkUzunlugu(i), d.katmanOk[i], 1, 5);
  }
}

function isaretleriCiz(ctx, L) {
  for (const n of NOKTALAR) {
    const [cx, cy] = L.p(n.x, n.yukseklik);
    ctx.fillStyle = R.hale; ctx.beginPath(); ctx.arc(cx, cy, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = R.mürekkep; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    etiketKutusu(ctx, L, n.ad, [cx, cy + 24], 1);
  }
}

function notlariCiz(ctx, L, d) {
  const ortaX = 0.31;
  etiketKutusu(ctx, L, "yoğun", L.p(ortaX, 0.09), d.yogunlukNotu);
  etiketKutusu(ctx, L, "seyrek", L.p(ortaX, 0.56), d.yogunlukNotu);
  etiketKutusu(ctx, L, "Basınç büyük", L.p(NOKTALAR[DENIZ].x, NOKTALAR[DENIZ].yukseklik + okUzunlugu(DENIZ) + 0.07), d.denizNotu);
  etiketKutusu(ctx, L, "Basınç küçük", L.p(NOKTALAR[TEPE].x, NOKTALAR[TEPE].yukseklik + okUzunlugu(TEPE) + 0.07), d.tepeNotu);
  const sag = NOKTALAR[DENIZ].x + SUTUN_YARI_GENISLIK;
  const alt = katmanAraligi(0), ust = katmanAraligi(KATMAN_SAYISI - 1);
  etiketKutusu(ctx, L, "en ağır", L.p(sag + 0.1, (alt.alt + alt.ust) / 2), d.katmanNotu);
  etiketKutusu(ctx, L, "en hafif", L.p(sag + 0.1, (ust.alt + ust.ust) / 2), d.katmanNotu);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, L.tabanY, R.gokUst, R.gokAlt);
  ctx.fillRect(0, 0, w, h);
  // Atmosferin üst sınırı
  ctx.beginPath(); ctx.moveTo(...L.p(0, ATMOSFER_TEPESI)); ctx.lineTo(...L.p(1, ATMOSFER_TEPESI));
  ctx.strokeStyle = R.ust; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]); ctx.lineCap = "butt"; ctx.stroke(); ctx.setLineDash([]);
  sutunlariCiz(ctx, L, d);
  parcaciklariCiz(ctx, L, d);
  zeminCiz(ctx, L);
  katmanCizgileriniCiz(ctx, L, d);
  oklariCiz(ctx, L, d);
  isaretleriCiz(ctx, L);
  notlariCiz(ctx, L, d);
  ctx.restore();
}

// Sınama için (konsol): model sayıları AirColumnTests ile karşılaştırılır.
export const model = { arazi, havaKesri, sutunKesri, okUzunlugu, katmanOkUzunlugu, PARCACIKLAR, durum };
