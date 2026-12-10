// Ohm Yasası deneyi (FİZ.10.3.1–FİZ.10.3.3): üreteç, direnç, ampermetre (seri) ve voltmetre (paralel).
// Elektronlar akımla orantılı, yavaş bir hızla sürüklenir (geleneksel akımın tersine). "Ölçümü kaydet" her ölçümü
// V–I grafiğine ekler; noktalar orijinden geçen bir doğru üzerinde dizilir, eğim direnci verir.
// Birebir taşıma: FizikKit/Physics/Circuits.swift (OhmCircuit) ve FizikDers/Views/CircuitSimulations.swift
// (OhmsLawSimulation, OhmCircuitCanvas, MeasurementPlot).
// Web'de ayrım: iPad'de grafik sağ panelde, burada tuvalin sağ kenarında bir kart olarak çizilir.
import { RENK, alfaRenk, yuvarlakDikdortgen, ok, sayiTR, nicelikTR } from "../anim/cizim.js";
import { SemaKalemi, DonguYolu, RENKLER, BOY, etiketYaz } from "./_devre.js";

// ---- Model (OhmCircuit) ----
const V_ARALIK = [0, 12], R_ARALIK = [2, 12], EN_COK_OLCUM = 8;
const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

export const ayarlar = [
  { id: "voltage", ad: "Potansiyel fark *V*", min: 0, max: 12, adim: 1, varsayilan: 6, birim: "V", ondalik: 0 },
  { id: "resistance", ad: "Direnç *R*", min: 2, max: 12, adim: 1, varsayilan: 4, birim: "Ω", ondalik: 0 },
  { id: "kaydet", ad: "Ölçümü kaydet", tur: "dugme" },
  { id: "sil", ad: "Ölçümleri sil", tur: "dugme" },
];
export const zamanli = true;

/** Orijinden geçen doğrunun eğimi (en küçük kareler, Σ V·I / Σ I²); akımı sıfırdan büyük ölçüm yoksa null. */
function olculenDirenc(olcumler) {
  const sumII = olcumler.reduce((s, m) => s + m.akim * m.akim, 0);
  if (!(sumII > 1e-12)) return null;
  return olcumler.reduce((s, m) => s + m.gerilim * m.akim, 0) / sumII;
}

function devre(deger) {
  const v = sinir(deger.voltage, V_ARALIK, 6), r = sinir(deger.resistance, R_ARALIK, 4);
  return { v, r, akim: v / r };
}

/** Ölçüm listesi (Swift @State'in durumu): direnç değişince silinir; düğme sayaçları fark edilince kaydedilir/silinir. */
function olcumleriYurut(durum, c) {
  const y = durum.yerel;
  if (!y.olcumler) { y.olcumler = []; y.direnc = c.r; y.kaydetSay = durum.deger.kaydet ?? 0; y.silSay = durum.deger.sil ?? 0; }
  if (c.r !== y.direnc) { y.olcumler = []; y.direnc = c.r; }
  for (; y.kaydetSay < (durum.deger.kaydet ?? 0); y.kaydetSay++) {
    if (y.olcumler.length < EN_COK_OLCUM && !y.olcumler.some((m) => Math.abs(m.gerilim - c.v) < 1e-9)) {
      y.olcumler.push({ gerilim: c.v, akim: c.akim });
      y.olcumler.sort((a, b) => a.gerilim - b.gerilim);
    }
  }
  if (y.silSay < (durum.deger.sil ?? 0)) { y.silSay = durum.deger.sil; y.olcumler = []; }
  return y.olcumler;
}

export function aciklama(deger) {
  const c = devre(deger);
  return `Üreteç, direnç, ampermetre ve voltmetreden oluşan devre; potansiyel fark ${nicelikTR(c.v, "volt", 0)}, akım ${nicelikTR(c.akim, "amper", 2)}`;
}

// ---- Eksen (GraphLayout.axis) ----
function eksen(alt, ust, bolme = 4, adimIstenen = null) {
  const lo = Math.min(0, Number.isFinite(alt) ? alt : 0);
  let hi = Math.max(0, Number.isFinite(ust) ? ust : 0);
  if (hi - lo < 1e-12) hi = lo + 1;
  const ham = (hi - lo) / Math.max(1, bolme);
  const buyukluk = 10 ** Math.floor(Math.log10(ham));
  const otomatik = [1, 2, 2.5, 5, 10].map((k) => k * buyukluk).find((k) => k >= ham - 1e-12) ?? 10 * buyukluk;
  const adim = adimIstenen > 0 && (hi - lo) / adimIstenen <= 12 ? adimIstenen : otomatik;
  const ilk = Math.floor(lo / adim), son = Math.ceil(hi / adim);
  const temiz = (x) => +x.toPrecision(12);
  const isaretler = [];
  for (let k = ilk; k <= son + 1e-9; k++) isaretler.push(temiz(k * adim));
  return { isaretler, alan: [ilk < 0 ? temiz(ilk * adim - adim / 2) : 0, temiz(son * adim + adim / 2)] };
}
/** MeasurementPlot.digits: bölme yazısındaki ondalık basamak. */
const basamak = (t) => (Math.abs(t - Math.round(t)) < 1e-9 ? 0 : Math.abs(t * 10 - Math.round(t * 10)) < 1e-9 ? 1 : 2);

// ---- Çizim ----
export function ciz(ctx, w, h, durum) {
  const c = devre(durum.deger);
  const olcumler = olcumleriYurut(durum, c);
  const y = durum.yerel;
  // Elektronlar akımla orantılı sürüklenir (SimulationClock: faz += dt·0,035·I).
  const dt = y.sonT == null ? 0 : durum.t - y.sonT;
  y.sonT = durum.t;
  y.faz = (((y.faz ?? 0) + (dt > 0 ? dt * 0.035 * c.akim : 0)) % 1 + 1) % 1;

  const kalem = new SemaKalemi(ctx);
  const { ink, soft, accent, warning } = RENKLER;
  const P = (x, yy) => ({ x, y: yy });

  // Devre bölgesi (sol), grafik kartı (sağ). iPad'de devre sağ panelden ayrı; burada tuval ikiye bölünür.
  const sol = 64, ust = 46, sag = 250, alt = h - 46;
  const ortaY = (ust + alt) / 2, ortaX = (sol + sag) / 2;

  // Elektronlar: tel boyunca, geleneksel akımın tersine (− uçtan çıkar).
  const dongu = new DonguYolu([P(sol, ust), P(sag, ust), P(sag, alt), P(sol, alt)]);
  const adet = 26;
  ctx.fillStyle = alfaRenk(soft, 0.75);
  for (let i = 0; i < adet; i++) {
    const p = dongu.nokta(i / adet - y.faz);
    ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  kalem.pil(P(sol, alt), P(sol, ust), { artiB: true });
  kalem.tel([P(sol, ust), P(ortaX - 60, ust)]);
  kalem.olcer("A", P(ortaX - 60, ust), P(ortaX + 60, ust));
  kalem.tel([P(ortaX + 60, ust), P(sag, ust)]);
  kalem.direnc(P(sag, ust), P(sag, alt), { renk: warning });
  kalem.tel([P(sag, alt), P(sol, alt)]);
  // Voltmetre direncin iki ucuna paralel.
  const vx = sag + 66, vUst = ortaY - 80, vAlt = ortaY + 80;
  kalem.tel([P(sag, vUst), P(vx, vUst)]);
  kalem.olcer("V", P(vx, vUst), P(vx, vAlt));
  kalem.tel([P(vx, vAlt), P(sag, vAlt)]);
  kalem.nokta(P(sag, vUst)); kalem.nokta(P(sag, vAlt));

  // Ölçü aletlerinin göstergeleri.
  kalem.yazi(nicelikTR(c.akim, "A", 2), P(ortaX, ust + 34), { dikey: "ust", kalin: true, renk: accent });
  kalem.yazi(nicelikTR(c.v, "V", 1), P(vx + 32, ortaY), { hiza: "sol", kalin: true });
  kalem.yazi("*R* = " + nicelikTR(c.r, "Ω", 0), P(sag - 22, ortaY), { hiza: "sag", renk: warning });

  if (c.akim > 0) {
    kalem.akimOku(P(ortaX + 120, ust - 18), 1, 0, accent);
    kalem.yazi("*I*", P(ortaX + 150, ust - 18), { hiza: "sol", renk: accent });
    kalem.yazi("e⁻", P(ortaX, alt + 26), { renk: soft });
    kalem.akimOku(P(ortaX + 50, alt + 26), 1, 0, soft);
  }

  grafik(ctx, 420, 8, w - 420 - 4, h - 16, c, olcumler);
}

/** Kaydedilen ölçümlerin V–I grafiği (MeasurementPlot); (kx, ky, kw, kh) kartın dış çerçevesi. */
function grafik(ctx, kx, ky, kw, kh, c, olcumler) {
  const { ink, soft, accent, warning, grid } = RENKLER;
  // Kart: yüzey dolgusu + ince kenar.
  ctx.save();
  yuvarlakDikdortgen(ctx, kx + 0.5, ky + 0.5, kw - 1, kh - 1, 14);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.rect(kx, ky, kw, kh); ctx.clip();
  ctx.translate(kx, ky);

  const enBuyukAkim = V_ARALIK[1] / c.r;
  const akimEkseni = eksen(0, enBuyukAkim, 3), gerilimEkseni = eksen(0, V_ARALIK[1], 4, 4);
  const p = { x: 40, y: 80, w: Math.max(kw - 40 - 16, 10), h: Math.max(kh - 80 - 40, 10) };
  const sx = (a) => p.x + p.w * ((a - akimEkseni.alan[0]) / (akimEkseni.alan[1] - akimEkseni.alan[0]));
  const sy = (v) => p.y + p.h - p.h * ((v - gerilimEkseni.alan[0]) / (gerilimEkseni.alan[1] - gerilimEkseni.alan[0]));

  ctx.strokeStyle = grid; ctx.lineWidth = 1; ctx.setLineDash([5, 5]); ctx.beginPath();
  for (const t of akimEkseni.isaretler) if (t !== 0) { ctx.moveTo(sx(t), p.y); ctx.lineTo(sx(t), p.y + p.h); }
  for (const v of gerilimEkseni.isaretler) if (v !== 0) { ctx.moveTo(p.x, sy(v)); ctx.lineTo(p.x + p.w, sy(v)); }
  ctx.stroke(); ctx.setLineDash([]);
  const o = { x: sx(0), y: sy(0) };
  ok(ctx, o.x, o.y, p.x + p.w + 8, o.y, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, o.x, o.y, o.x, p.y - 8, { renk: ink, kalinlik: 2.5, hale: false });
  for (const t of akimEkseni.isaretler) if (t !== 0) etiketYaz(ctx, sayiTR(t, basamak(t)), sx(t), o.y + 6, { boyut: BOY.minimum, renk: soft, dikey: "ust" });
  for (const v of gerilimEkseni.isaretler) if (v !== 0) etiketYaz(ctx, sayiTR(v, 0), o.x - 8, sy(v), { boyut: BOY.minimum, renk: soft, hiza: "sag" });
  etiketYaz(ctx, "*V* (V)", o.x + 10, p.y - 8, { boyut: BOY.minimum, renk: ink, hiza: "sol", dikey: "alt" });
  etiketYaz(ctx, "*I* (A)", p.x + p.w + 8, o.y - 10, { boyut: BOY.minimum, renk: ink, hiza: "sag", dikey: "alt" });

  const egim = olculenDirenc(olcumler);
  if (egim != null && olcumler.length >= 2) {
    const son = Math.min(enBuyukAkim, V_ARALIK[1] / egim);
    ctx.save(); ctx.strokeStyle = warning; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(sx(son), sy(son * egim)); ctx.stroke(); ctx.restore();
    etiketYaz(ctx, "Eğim = *R* ≈ " + nicelikTR(egim, "Ω", 1), 10, 8, { boyut: BOY.minimum, kalin: true, renk: warning, hiza: "sol", dikey: "ust" });
  } else {
    etiketYaz(ctx, "Farklı *V* değerlerinde\nölçüm kaydedin.", 10, 8, { boyut: BOY.minimum, renk: soft, hiza: "sol", dikey: "ust" });
  }
  ctx.fillStyle = accent;
  for (const m of olcumler) { ctx.beginPath(); ctx.arc(sx(m.akim), sy(m.gerilim), 7, 0, Math.PI * 2); ctx.fill(); }
  // Şu anki ölçüm (kaydedilmemiş): halka.
  ctx.strokeStyle = accent; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx(c.akim), sy(c.v), 9, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
