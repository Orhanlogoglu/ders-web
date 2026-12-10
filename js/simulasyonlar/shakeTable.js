// Sarsma masası (FİZ.10.4.6–10.4.7): doğal frekansları farklı üç model bina; masanın frekansı bir binanınkine eşit olunca o bina
// en büyük genlikle salınır (rezonans). Sağda genlik–frekans eğrileri.
// Birebir taşıma: FizikKit/Physics/Resonance.swift (ShakeTable, model: 0,5 ms alt adımlı sönümlü salınıcılar, izolatör, zarf) ve
// FizikDers/Views/WaveSimulations.swift (ShakeTableSimulation + ShakeTableCanvas + ResonanceCurves).
// Swift'te oynatma kapalı başlar ve Sıfırla durdurur; web'de motor oynatmayla başlar (durdurma Sıfırla'da yok).
import { RENK, sayiTR, zenginYazi, alfaRenk } from "../anim/cizim.js";

// ---- Model (ShakeTable) ----
const BINALAR = [
  { id: "A", kat: 3, f0: 3 },
  { id: "B", kat: 6, f0: 1.5 },
  { id: "C", kat: 12, f0: 0.75 },
];
const FREKANS = { min: 0.5, max: 4, varsayilan: 1 };
const MASA_GENLIGI = 0.01;       // U (m)
const SONUM = 0.05;              // ζ
const IZOLATOR_F = 0.25, IZOLATOR_SONUM = 0.15;
const RAMPA = 0.4, ZARF_BEKLE = 1.5, ZARF_SURE = 1, ALT_ADIM = 0.0005;
const IKI_PI = 2 * Math.PI;

const sinirla = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

function yeniMasa(frekans, izolator) {
  return {
    frekans, izolator, sarsiyor: true, t: 0, faz: 0, surucu: 0,
    tabanYer: 0, tabanHiz: 0,
    yer: BINALAR.map(() => 0), hiz: BINALAR.map(() => 0),
    zarf: BINALAR.map(() => 0), zarfYas: BINALAR.map(() => 0),
  };
}
const omega = (m) => IKI_PI * m.frekans;
const genlikSimdi = (m) => MASA_GENLIGI * m.surucu;
const masaYer = (m) => genlikSimdi(m) * Math.sin(m.faz);
const masaHiz = (m) => genlikSimdi(m) * omega(m) * Math.cos(m.faz);
const tabanKaymasi = (m) => (m.izolator ? m.tabanYer : masaYer(m));

function ilerlet(m, h) {
  const hedef = m.sarsiyor ? 1 : 0;
  m.surucu += (hedef - m.surucu) * Math.min(h / RAMPA * 3, 1);
  m.faz = (m.faz + omega(m) * h) % IKI_PI;
  const yerIvme = -genlikSimdi(m) * omega(m) * omega(m) * Math.sin(m.faz);
  let tabanIvme;
  if (m.izolator) {
    const wi = IKI_PI * IZOLATOR_F;
    tabanIvme = -wi * wi * (m.tabanYer - masaYer(m)) - 2 * IZOLATOR_SONUM * wi * (m.tabanHiz - masaHiz(m));
    m.tabanHiz += tabanIvme * h;
    m.tabanYer += m.tabanHiz * h;
  } else {
    tabanIvme = yerIvme;
  }
  BINALAR.forEach((b, i) => {
    const w0 = IKI_PI * b.f0;
    const a = -w0 * w0 * m.yer[i] - 2 * SONUM * w0 * m.hiz[i] - tabanIvme;
    m.hiz[i] += a * h;
    m.yer[i] += m.hiz[i] * h;
  });
}

function adimAt(m, dtHam) {
  if (!(Number.isFinite(dtHam) && dtHam > 0)) return;
  const dt = Math.min(dtHam, 0.1);
  let kalan = dt;
  while (kalan > 1e-12) { const h = Math.min(ALT_ADIM, kalan); ilerlet(m, h); kalan -= h; }
  m.t += dt;
  const sonme = Math.exp(-dt / ZARF_SURE);
  for (let i = 0; i < BINALAR.length; i++) {
    const x = Math.abs(m.yer[i]);
    if (x >= m.zarf[i] * 0.995) { m.zarf[i] = Math.max(m.zarf[i], x); m.zarfYas[i] = 0; }
    else {
      m.zarfYas[i] += dt;
      if (m.zarfYas[i] > ZARF_BEKLE) m.zarf[i] = Math.max(x, m.zarf[i] * sonme);
    }
  }
}

/** Kalıcı durumda binanın çatı genliği (m). */
function kalici(b, f, izolator) {
  const w = IKI_PI * f, w0 = IKI_PI * b.f0;
  const taban = MASA_GENLIGI * (izolator ? izolatorGecirgenligi(f) : 1);
  const payda = Math.sqrt((w0 * w0 - w * w) * (w0 * w0 - w * w) + (2 * SONUM * w0 * w) * (2 * SONUM * w0 * w));
  return taban * w * w / payda;
}
function izolatorGecirgenligi(f) {
  const r = f / IZOLATOR_F, ikiZr = 2 * IZOLATOR_SONUM * r;
  return Math.sqrt((1 + ikiZr * ikiZr) / ((1 - r * r) * (1 - r * r) + ikiZr * ikiZr));
}

// ---- Ayarlar ----
export const ayarlar = [
  { id: "frequency", ad: "Masanın frekansı *f*", min: FREKANS.min, max: FREKANS.max, adim: 0.25, varsayilan: FREKANS.varsayilan, birim: "Hz", ondalik: 2 },
  { id: "shaking", ad: "Sarsıntı", tur: "anahtar", varsayilan: true },
  { id: "isolator", ad: "İzolatör", tur: "anahtar", varsayilan: false },
];
export const zamanli = true;

export function aciklama(deger) {
  return `Sarsma masasında üç bina, masanın frekansı ${sayiTR(deger.frequency, 2)} hertz`;
}

/** Motor saatinden modeli ilerletir (SimulationClock: 1/20 s'lik parçalar); ayarlar modele işlenir. */
function guncelle(durum) {
  const y = durum.yerel, d = durum.deger;
  if (!y.masa) { y.masa = yeniMasa(sinirla(d.frequency, FREKANS.min, FREKANS.max, FREKANS.varsayilan), !!d.isolator); y.sonT = 0; }
  const m = y.masa;
  if (durum.t < y.sonT - 1e-9) { const f = m.frekans; Object.assign(m, yeniMasa(f, m.izolator), { sarsiyor: m.sarsiyor }); }   // Sıfırla
  m.frekans = sinirla(d.frequency, FREKANS.min, FREKANS.max, m.frekans);
  m.sarsiyor = !!d.shaking;
  const izolator = !!d.isolator;
  if (izolator !== m.izolator) { m.izolator = izolator; m.tabanYer = masaYer(m); m.tabanHiz = masaHiz(m); }
  let dt = durum.t - y.sonT;
  y.sonT = durum.t;
  while (dt > 1e-9) { const parca = Math.min(dt, 0.05); adimAt(m, parca); dt -= parca; }
  return m;
}

// ---- Çizim ----
const BINA_RENK = [RENK.vurgu, RENK.dalgalar, RENK.uyari];
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";

function yaz(ctx, metin, x, y, renk, { kalin = false, italik = false, hiza = "center", taban = "middle", rakam = false } = {}) {
  ctx.font = `${italik ? "italic " : ""}${kalin ? "bold " : ""}20px ${YAZI}`;
  ctx.fontVariantNumeric = rakam ? "tabular-nums" : "normal";
  ctx.textAlign = hiza; ctx.textBaseline = taban; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}
const kesik = (v) => {   // WaveFormat.trimmed
  const yakin = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  return sayiTR(v, yakin(v) ? 0 : yakin(v * 10) ? 1 : 2) + " Hz";
};

export function ciz(ctx, w, h, durum) {
  const m = guncelle(durum);
  const egriG = 270, bosluk = 12;
  const binaG = w - egriG - bosluk;
  ctx.save();
  binalariCiz(ctx, binaG, h, m);
  ctx.translate(binaG + bosluk, 0);
  egrileriCiz(ctx, egriG, h, m);
  ctx.restore();
}

function binalariCiz(ctx, w, h, m) {
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil;
  const zeminOlcek = 1500, catiOlcek = 500;   // masa 1 cm → 15 px, çatı kayması 10 cm → 50 px
  const olcerY = h - 16, etiketY = h - 34, masaY = h - 96, masaH = 18;
  const izolatorH = m.izolator ? 18 : 0;
  const enCokKat = Math.max(...BINALAR.map((b) => b.kat));
  const katH = Math.max(Math.min(20, (masaY - izolatorH - 70) / enCokKat), 6);
  const masaKayma = masaYer(m) * zeminOlcek, tabanKayma = tabanKaymasi(m) * zeminOlcek;
  const yuva = (w - 40) / BINALAR.length;
  const genislik = Math.min(92, yuva * 0.5);

  // Sabit zemin ve sarsılan masa.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  ctx.beginPath();
  ctx.moveTo(10, masaY + masaH + 6); ctx.lineTo(w - 10, masaY + masaH + 6);
  for (let x = 14; x < w - 10; x += 18) { ctx.moveTo(x, masaY + masaH + 6); ctx.lineTo(x - 10, masaY + masaH + 16); }
  ctx.stroke();
  ctx.beginPath(); ctx.roundRect(24 + masaKayma, masaY, w - 48, masaH, 4);
  ctx.fillStyle = alfaRenk(yumusak, 0.45); ctx.fill();
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();

  BINALAR.forEach((b, i) => {
    const renk = BINA_RENK[i % BINA_RENK.length];
    const cx = 20 + yuva * (i + 0.5);
    let temelY = masaY;
    if (m.izolator) {
      const tabanY = masaY - izolatorH;
      for (const k of [-1, 1]) {
        const px = cx + k * genislik * 0.28;
        ctx.beginPath();
        ctx.moveTo(px - 11 + masaKayma, masaY); ctx.lineTo(px + 11 + masaKayma, masaY);
        ctx.lineTo(px + 11 + tabanKayma, tabanY); ctx.lineTo(px - 11 + tabanKayma, tabanY);
        ctx.closePath(); ctx.fillStyle = alfaRenk(mürekkep, 0.55); ctx.fill();
      }
      ctx.fillStyle = mürekkep;
      ctx.fillRect(cx - genislik / 2 - 8 + tabanKayma, tabanY - 7, genislik + 16, 7);
      temelY = tabanY - 7;
    }
    const kat = b.kat, kayma = m.yer[i] * catiOlcek;
    const kose = (k, yan) => [cx + yan * genislik / 2 + tabanKaymasi(m) * zeminOlcek + kayma * k / kat, temelY - k * katH];
    ctx.beginPath();
    let p = kose(0, -1); ctx.moveTo(...p);
    ctx.lineTo(...kose(kat, -1)); ctx.lineTo(...kose(kat, 1)); ctx.lineTo(...kose(0, 1)); ctx.closePath();
    ctx.fillStyle = alfaRenk(renk, 0.18); ctx.fill();
    ctx.strokeStyle = renk; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 1; k <= kat; k++) { ctx.moveTo(...kose(k, -1)); ctx.lineTo(...kose(k, 1)); }
    ctx.stroke();
    ctx.lineWidth = 4; ctx.lineJoin = "round";
    ctx.beginPath();
    for (const yan of [-1, 1]) { ctx.moveTo(...kose(0, yan)); for (let k = 1; k <= kat; k++) ctx.lineTo(...kose(k, yan)); }
    ctx.stroke(); ctx.lineJoin = "miter";
    const cati = [cx + tabanKaymasi(m) * zeminOlcek + kayma, temelY - kat * katH];
    yaz(ctx, b.id, cati[0], cati[1] - 8, renk, { kalin: true, taban: "bottom" });

    // Doğal frekans ve genlik çubuğu.
    // Swift "A: f₀ = 3 Hz" yazar; 640 px'lik tuvalde üç etiket yan yana sığmadığından harf (çatıda yazılı) atıldı.
    yaz(ctx, `f₀ = ${kesik(b.f0)}`, cx, etiketY, mürekkep, { taban: "bottom" });
    const cubukG = yuva * 0.7, tamOlcek = MASA_GENLIGI / (2 * SONUM);
    const oran = Math.min(m.zarf[i] / tamOlcek, 1);
    ctx.beginPath(); ctx.roundRect(cx - cubukG / 2, olcerY - 7, cubukG, 14, 7);
    ctx.fillStyle = alfaRenk(yumusak, 0.2); ctx.fill();
    if (oran > 0.005) {
      ctx.beginPath(); ctx.roundRect(cx - cubukG / 2, olcerY - 7, cubukG * oran, 14, Math.min(7, cubukG * oran / 2));
      ctx.fillStyle = renk; ctx.fill();
    }
  });
}

function egrileriCiz(ctx, w, h, m) {
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, izgara = RENK.izgara;
  const x0 = 58, y0 = 40, pw = Math.max(w - 58 - 18, 10), ph = Math.max(h - 40 - 56, 10);
  const yMax = 12;
  const sx = (f) => x0 + pw * f / 4.2, sy = (a) => y0 + ph - ph * a / yMax;

  yaz(ctx, "Genlik–frekans", x0, 8, mürekkep, { kalin: true, hiza: "left", taban: "top" });
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  ctx.strokeStyle = izgara; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
  ctx.beginPath();
  for (let f = 1; f <= 4; f++) { ctx.moveTo(sx(f), y0); ctx.lineTo(sx(f), y0 + ph); }
  for (let a = 4; a <= yMax; a += 4) { ctx.moveTo(x0, sy(a)); ctx.lineTo(x0 + pw, sy(a)); }
  ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + ph); ctx.lineTo(x0 + pw, y0 + ph); ctx.stroke();
  for (let f = 0; f <= 4; f++) yaz(ctx, String(f), sx(f), y0 + ph + 6, yumusak, { taban: "top", rakam: true });
  for (let a = 0; a <= yMax; a += 4) yaz(ctx, sayiTR(a, 0), x0 - 8, sy(a), yumusak, { hiza: "right", rakam: true });
  yaz(ctx, "f (Hz)", x0 + pw, y0 + ph + 30, yumusak, { italik: true, hiza: "right", taban: "top" });
  yaz(ctx, "cm", x0 - 8, y0 - 6, yumusak, { hiza: "right", taban: "bottom" });

  const egri = (b, izolator) => {
    ctx.beginPath();
    let k = 0;
    for (let f = FREKANS.min; f <= FREKANS.max + 1e-9; f += 0.01, k++) {
      const a = Math.min(kalici(b, f, izolator) * 100, yMax);
      if (k === 0) ctx.moveTo(sx(f), sy(a)); else ctx.lineTo(sx(f), sy(a));
    }
  };
  ctx.save();
  ctx.beginPath(); ctx.rect(x0 - 2, y0 - 2, pw + 4, ph + 4); ctx.clip();
  BINALAR.forEach((b, i) => {
    const renk = BINA_RENK[i % BINA_RENK.length];
    if (m.izolator) { egri(b, false); ctx.strokeStyle = alfaRenk(renk, 0.35); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]); }
    egri(b, m.izolator); ctx.strokeStyle = renk; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineJoin = "miter";
  });
  ctx.restore();
  BINALAR.forEach((b, i) => {
    const tepe = Math.min(kalici(b, b.f0, false) * 100, yMax);
    yaz(ctx, b.id, sx(b.f0) + 10, sy(tepe) - 4, BINA_RENK[i % BINA_RENK.length], { kalin: true, hiza: "left", taban: "bottom" });
  });

  // Şimdiki frekans.
  const x = sx(m.frekans);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + ph); ctx.stroke(); ctx.setLineDash([]);
  BINALAR.forEach((b, i) => {
    const a = Math.min(kalici(b, m.frekans, m.izolator) * 100, yMax);
    ctx.beginPath(); ctx.arc(x, sy(a), 7, 0, Math.PI * 2);
    ctx.fillStyle = BINA_RENK[i % BINA_RENK.length]; ctx.fill();
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 1.5; ctx.stroke();
  });
}

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;
