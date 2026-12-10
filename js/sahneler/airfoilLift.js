// `airfoilLift` sahnesi (9. sınıf Akışkanlar, "Bernoulli İlkesi": uçak kanadı, taşıma kuvveti).
// Swift: FizikKit/.../Animations/AirfoilLift.swift (model) + FizikDers/.../Views/Animations/AirfoilLiftView.swift (çizim).
// Tasarım uzayı 585×360, kanat merkezine göre, y yukarı. Evreler: approach, speeds, pressures, lift, deflection.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model (AirfoilLift.swift) ----------
const GENISLIK = 585, YUKSEKLIK = 360, MERKEZ = { x: 292.5, y: 180 }, X_MIN = -288, X_MAX = 288;
const SURELER = [3.5, 3.5, 4, 4.5, 4];
const UST = "ust", ALT = "alt";

const KANAT = (() => {
  const kord = 220, hucum = 5 * Math.PI / 180, kalinlik = 0.15, kamburluk = 0.045, ornek = 80;
  const don = (x, y) => ({ x: x * Math.cos(hucum) + y * Math.sin(hucum), y: -x * Math.sin(hucum) + y * Math.cos(hucum) });
  const ham = (xi, ust) => {
    const t = 5 * kalinlik * kord * (0.2969 * Math.sqrt(xi) - 0.126 * xi - 0.3516 * xi * xi + 0.2843 * xi * xi * xi - 0.1015 * xi * xi * xi * xi);
    const orta = 2 * xi - 1, c = kamburluk * kord * (1 - orta * orta), x = (xi - 0.5) * kord;
    return don(x, c + (ust ? t : -t));
  };
  const istasyon = Array.from({ length: ornek + 1 }, (_, i) => 0.5 * (1 - Math.cos(Math.PI * i / ornek)));
  const ustNokta = istasyon.map((xi) => ham(xi, true)), altNokta = istasyon.map((xi) => ham(xi, false));
  const cerceve = [...ustNokta, ...altNokta.slice().reverse().slice(1)];
  const yuzey = (taraf, x) => {
    const pts = taraf === UST ? ustNokta : altNokta;
    let en = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!((a.x - x) * (b.x - x) <= 0) || a.x === b.x) continue;
      const y = a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x);
      en = en === null ? y : (taraf === UST ? Math.max(en, y) : Math.min(en, y));
    }
    return en;
  };
  const normal = (taraf, x) => {
    const h = 2, y0 = yuzey(taraf, x - h) ?? yuzey(taraf, x) ?? 0, y1 = yuzey(taraf, x + h) ?? yuzey(taraf, x) ?? 0;
    const egim = (y1 - y0) / (2 * h), uz = Math.sqrt(1 + egim * egim), isaret = taraf === UST ? 1 : -1;
    return { x: -egim / uz * isaret, y: isaret / uz };
  };
  return { ustNokta, altNokta, cerceve, yuzey, normal };
})();

const SERIT_UZAK = [30, 50, 70], UZAK_HIZ = 50, DARALMA = 0.5, GENISLEME = 0.2, ZARF_GENISLIGI = 130;
const zarf = (x) => Math.exp(-(x / ZARF_GENISLIGI) * (x / ZARF_GENISLIGI));
function aralik(taraf, x) { const b = zarf(x) * zarf(x); return taraf === UST ? 1 - DARALMA * b : 1 + GENISLEME * b; }
const hizOrani = (taraf, x) => 1 / aralik(taraf, x);
function zarfYuksekligi(taraf) {
  let en = 0; const pts = taraf === UST ? KANAT.ustNokta : KANAT.altNokta;
  for (const p of pts) en = Math.max(en, ((taraf === UST ? p.y : -p.y) + 4) / zarf(p.x));
  return en;
}
const UST_ZARF = zarfYuksekligi(UST), ALT_ZARF = zarfYuksekligi(ALT);
const ASAGI_ITME = 24;
function iz(x) { const u = Math.min(Math.max((x - 100) / (X_MAX - 100), 0), 1); return u * u * (3 - 2 * u); }
function seritY(taraf, serit, x, sapma) {
  const uzak = SERIT_UZAK[serit], kayma = -ASAGI_ITME * sapma * iz(x);
  return taraf === UST ? UST_ZARF * zarf(x) + uzak * aralik(UST, x) + kayma : -(ALT_ZARF * zarf(x) + uzak * aralik(ALT, x)) + kayma;
}

const PARCA_SAYISI = 7, POZLAMA = 0.35, TABLO_ADIMI = 2;
function gecisTablosu(taraf) {
  const t = [0]; let x = X_MIN;
  while (x < X_MAX - 1e-9) { const orta = x + TABLO_ADIMI / 2; t.push(t[t.length - 1] + TABLO_ADIMI / (UZAK_HIZ * hizOrani(taraf, orta))); x += TABLO_ADIMI; }
  return t;
}
const GECIS = { [UST]: gecisTablosu(UST), [ALT]: gecisTablosu(ALT) };
const gecisSuresi = (taraf) => GECIS[taraf][GECIS[taraf].length - 1];
function konum(taraf, zaman) {
  const tablo = GECIS[taraf], t = Math.min(Math.max(zaman, 0), tablo[tablo.length - 1]);
  let lo = 0, hi = tablo.length - 1;
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (tablo[mid] <= t) lo = mid; else hi = mid; }
  const aralikT = tablo[hi] - tablo[lo], f = aralikT > 0 ? (t - tablo[lo]) / aralikT : 0;
  return X_MIN + (lo + f) * TABLO_ADIMI;
}
function parca(taraf, serit, sira, saat) {
  const toplam = gecisSuresi(taraf), faz = sira / PARCA_SAYISI + 0.31 * serit + (taraf === ALT ? 0.13 : 0);
  let u = (faz + saat / toplam) % 1; if (u < 0) u += 1;
  const simdi = u * toplam, bas = konum(taraf, simdi), kuyruk = konum(taraf, simdi - POZLAMA), kenar = 30;
  return { kuyruk, bas, sonuk: Math.max(Math.min(Math.min((bas - X_MIN) / kenar, (X_MAX - bas) / kenar), 1), 0) };
}

const YUKSEK_BASINC = 1.0, DUSUK_BASINC = 0.45, OK_BIRIMI = 46, OK_ARALIGI = 3, OK_X = [-85, -50, 50, 85], KUVVET_UZUNLUGU = 100;
const okUzunlugu = (b) => OK_BIRIMI * b;
function basincOku(taraf, x, seviye) {
  const yuzey = KANAT.yuzey(taraf, x) ?? 0, n = KANAT.normal(taraf, x);
  const uc = { x: x + n.x * OK_ARALIGI, y: yuzey + n.y * OK_ARALIGI };
  const uz = okUzunlugu(taraf === UST ? DUSUK_BASINC : YUKSEK_BASINC) * seviye;
  return { kuyruk: { x: uc.x + n.x * uz, y: uc.y + n.y * uz }, uc };
}

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** AirfoilLift.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = gercekZaman(kare), sn = (ad, i) => kare.ilerleme(ad) * SURELER[i];
  const ap = sn("approach", 0), sp = sn("speeds", 1), pr = sn("pressures", 2), lf = sn("lift", 3), df = sn("deflection", 4);
  return {
    zaman, saat: ortam ?? zaman,
    kanat: pencere(ap, 0, 0.9), seritler: pencere(ap, 0.6, 1.8), hizEtiketleri: pencere(sp, 0.3, 1.3),
    basincOklari: pencere(pr, 0.3, 1.8), basincEtiketleri: pencere(pr, 1.8, 2.6),
    agirlik: pencere(lf, 0, 0.8), tasima: pencere(lf, 0.6, 2.6), denge: pencere(lf, 3.0, 3.8),
    sapma: pencere(df, 0, 2.2), sapmaOku: pencere(df, 1.8, 2.8),
  };
}

// ---------- Çizim (AirfoilLiftView.swift) ----------
const R = {
  mürekkep: "#2A313B", kanat: "#D5DCE6", kanatGolge: "#AEB9C8", gok: "#EAF3FA", kagit: "#FBFAF4",
  labUst: "#F5F6F7", labAlt: "#E7E9EC", vurgu: RENK.vurgu, kuvvet: RENK.kuvvet,
};
const OK_KALINLIGI = 4, AKIS_KALINLIGI = 3, SATIR = 24; // SwiftUI 20 pt kalın satır yüksekliği ≈ 24

function uzay(x, y, g, h) {
  const s = Math.max(Math.min(g / GENISLIK, h / YUKSEKLIK), 0.1), ox = x + g / 2 - GENISLIK * s / 2, oy = y + h / 2 - YUKSEKLIK * s / 2;
  return { s, p: (a, b) => [ox + (MERKEZ.x + a) * s, oy + (MERKEZ.y - b) * s] };
}
function okU(ctx, U, a, b, renk) { const [x0, y0] = U.p(a.x, a.y), [x1, y1] = U.p(b.x, b.y); ok(ctx, x0, y0, x1, y1, { renk, kalinlik: OK_KALINLIGI }); }
function kutu(ctx, metin, [x, y], kenar) {
  const g = yaziGenisligi(ctx, metin, 20, true) + 14, yy = SATIR + 6;
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
  yazi(ctx, metin, x, y, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}

function seritleriCiz(ctx, U, d) {
  const t = yumusat(d.seritler);
  if (!(t > 0.003)) return;
  for (const taraf of [UST, ALT]) for (let serit = 0; serit < SERIT_UZAK.length; serit++) {
    const nokta = (x) => U.p(x, seritY(taraf, serit, x, yumusat(d.sapma)));
    ctx.beginPath(); let x = X_MIN; ctx.moveTo(...nokta(x));
    while (x < X_MAX) { x += 6; ctx.lineTo(...nokta(Math.min(x, X_MAX))); }
    ctx.strokeStyle = alfaRenk(R.vurgu, 0.28 * t); ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    for (let sira = 0; sira < PARCA_SAYISI; sira++) {
      const m = parca(taraf, serit, sira, d.saat);
      if (!(m.sonuk > 0.003) || !(m.bas - m.kuyruk > 0.5)) continue;
      const parcalar = Math.max(Math.trunc((m.bas - m.kuyruk) / 6), 2);
      ctx.beginPath();
      for (let i = 0; i <= parcalar; i++) { const q = nokta(m.kuyruk + (m.bas - m.kuyruk) * i / parcalar); i === 0 ? ctx.moveTo(...q) : ctx.lineTo(...q); }
      ctx.strokeStyle = alfaRenk(R.vurgu, 0.95 * m.sonuk * t); ctx.lineWidth = AKIS_KALINLIGI * Math.max(U.s, 0.8); ctx.stroke();
    }
  }
}

function kanatCiz(ctx, U, d) {
  const t = yumusat(d.kanat);
  if (!(t > 0.003)) return;
  ctx.save(); ctx.globalAlpha = t;
  ctx.beginPath(); KANAT.cerceve.forEach((q, i) => i === 0 ? ctx.moveTo(...U.p(q.x, q.y)) : ctx.lineTo(...U.p(q.x, q.y))); ctx.closePath();
  const a = U.p(0, 30), b = U.p(0, -20), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
  g.addColorStop(0, R.kanat); g.addColorStop(1, R.kanatGolge);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 3.5 * Math.max(U.s, 0.8); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();
}

function basincCiz(ctx, U, d) {
  const seviye = yumusat(d.basincOklari);
  if (seviye > 0.003) for (const taraf of [UST, ALT]) for (const x of OK_X) {
    const a = basincOku(taraf, x, seviye); okU(ctx, U, a.kuyruk, a.uc, R.kuvvet);
  }
  const et = yumusat(d.basincEtiketleri);
  if (et > 0.003) {
    ctx.save(); ctx.globalAlpha = et;
    kutu(ctx, "basınç küçük", U.p(-122, 110), R.kuvvet); kutu(ctx, "basınç büyük", U.p(-122, -120), R.kuvvet);
    ctx.restore();
  }
}

function kuvvetleriCiz(ctx, U, d) {
  const agirlik = yumusat(d.agirlik), tasima = yumusat(d.tasima), uz = KUVVET_UZUNLUGU;
  if (agirlik > 0.003) {
    okU(ctx, U, { x: 0, y: 0 }, { x: 0, y: -uz * agirlik }, R.kuvvet);
    ctx.save(); ctx.globalAlpha = agirlik; kutu(ctx, "ağırlık", U.p(62, -uz - 8), R.kuvvet); ctx.restore();
  }
  if (tasima > 0.003) {
    okU(ctx, U, { x: 0, y: 0 }, { x: 0, y: uz * tasima }, R.kuvvet);
    ctx.save(); ctx.globalAlpha = tasima; kutu(ctx, "taşıma", U.p(62, uz + 8), R.kuvvet); ctx.restore();
  }
  const denge = yumusat(d.denge);
  if (denge > 0.003) { ctx.save(); ctx.globalAlpha = denge; kutu(ctx, "taşıma = ağırlık", U.p(0, 152), R.kuvvet); ctx.restore(); }
}

function suratlariCiz(ctx, U, d) {
  const t = yumusat(d.hizEtiketleri);
  if (!(t > 0.003)) return;
  ctx.save(); ctx.globalAlpha = t;
  const birim = 34, hizli = birim * hizOrani(UST, 0), yavas = birim * hizOrani(ALT, 0), hizliY = 110, yavasY = -155;
  okU(ctx, U, { x: 120, y: hizliY }, { x: 120 + hizli, y: hizliY }, R.vurgu);
  okU(ctx, U, { x: 120, y: yavasY }, { x: 120 + yavas, y: yavasY }, R.vurgu);
  kutu(ctx, "hızlı", U.p(232, hizliY), R.vurgu); kutu(ctx, "yavaş", U.p(232, yavasY), R.vurgu);
  ctx.restore();
}

function sapmaCiz(ctx, U, d) {
  const t = yumusat(d.sapmaOku);
  if (!(t > 0.003)) return;
  okU(ctx, U, { x: 140, y: 22 }, { x: 140, y: 22 - 48 * t }, R.vurgu);
  ctx.save(); ctx.globalAlpha = t; kutu(ctx, "hava aşağı", U.p(225, -26), R.vurgu); ctx.restore();
}

function efsaneCiz(ctx, w, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const font = `500 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.font = font;
  const m1 = "ok boyu: basınç", m2 = "uzun, sık çizgi: hızlı hava", isaret = 30, bosluk = 8, arasi = 24;
  const w1 = ctx.measureText(m1).width, w2 = ctx.measureText(m2).width;
  let x = (w - (isaret + bosluk + w1 + arasi + isaret + bosluk + w2)) / 2;
  ok(ctx, x, y, x + isaret, y, { renk: R.kuvvet, kalinlik: OK_KALINLIGI });
  x += isaret + bosluk;
  ctx.font = font; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m1, x, y);
  x += w1 + arasi;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + isaret, y); ctx.strokeStyle = R.vurgu; ctx.lineWidth = AKIS_KALINLIGI + 1; ctx.lineCap = "round"; ctx.stroke();
  x += isaret + bosluk;
  ctx.font = font; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m2, x, y);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const kenar = 6, efsaneH = SATIR + 8;
  const kx = kenar, ky = kenar, kg = w - 2 * kenar, kh = h - efsaneH - 2 * kenar;
  // Kâğıt kart (gölgeli)
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, kx, ky, kg, kh, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
  ctx.save();
  yuvarlakDikdortgen(ctx, kx, ky, kg, kh, 12); ctx.clip();
  const U = uzay(kx, ky, kg, kh);
  yuvarlakDikdortgen(ctx, kx, ky, kg, kh, 12); ctx.fillStyle = dikeyGrad(ctx, ky, ky + kh, R.gok, R.kagit); ctx.fill();
  seritleriCiz(ctx, U, d); kanatCiz(ctx, U, d); basincCiz(ctx, U, d); kuvvetleriCiz(ctx, U, d); suratlariCiz(ctx, U, d); sapmaCiz(ctx, U, d);
  ctx.restore();
  efsaneCiz(ctx, w, h - 4 - SATIR / 2, yumusat(d.kanat));
  ctx.restore();
}

// Sınama için (konsol): AirfoilLiftTests ile karşılaştırılır.
export const model = { KANAT, aralik, hizOrani, UST_ZARF, ALT_ZARF, gecisSuresi, konum, parca, seritY, basincOku, durum, UST, ALT, PARCA_SAYISI, X_MIN, X_MAX, SERIT_UZAK, OK_ARALIGI, okUzunlugu };
