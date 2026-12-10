// Ders logoları: SubjectLogos.swift ve Drawing.swift'teki Canvas çizimlerinin Canvas 2B karşılığı (aynı sayılar).
// Hepsi 0…1 birim kareye çizilir; kare, tuvalin kısa kenarıdır. Hareket: "Hareketi Azalt" açıksa durağan.
import { PALET } from "./tema.js";

const MAVI = PALET.vurgu, TURUNCU = PALET.uyari, YESIL = PALET.dogru, KIRMIZI = PALET.kuvvet, MUREKKEP = PALET.metin, GRI = PALET.genel;
const aci = (d) => (d * Math.PI) / 180;
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};
const disk = (c, x, y, r, renk) => { c.fillStyle = renk; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill(); };

// ── Atom (Theme.Logo) ───────────────────────────────────────────
const ATOM = {
  donme: [90, 30, 150], rx: 368 / 1024, ry: 138 / 1024, cizgi: 30 / 1024, elektronR: 46 / 1024, bosluk: 16 / 1024,
  dinlenme: [200, -35, 65], cekirdekR: 34 / 1024, aralik: 1.62, cekirdekBosluk: (2.9 * 34) / 1024,
  parlamaR: 0.32, parlamaOfset: [-0.30, -0.32], parlamaOpaklik: 0.35, periyot: 16,
};
function yorungeNoktasi(i, parametre) {
  const t = aci(parametre), a = aci(ATOM.donme[i]);
  const x = ATOM.rx * Math.cos(t), y = ATOM.ry * Math.sin(t);
  return [0.5 + x * Math.cos(a) - y * Math.sin(a), 0.5 + x * Math.sin(a) + y * Math.cos(a)];
}
function cekirdek() {
  const d = ATOM.aralik * ATOM.cekirdekR;
  const halka = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = aci(60 * k + 30);
    return { m: [0.5 + d * Math.cos(a), 0.5 + d * Math.sin(a)], proton: k % 2 === 1 };
  });
  return [halka[0], halka[2], halka[4], halka[1], halka[3], halka[5], { m: [0.5, 0.5], proton: true }];
}
function atomCiz(c, S, zaman, katman) {
  const tur = zaman == null ? 0 : (zaman % ATOM.periyot) / ATOM.periyot;
  const p = (xy) => [xy[0] * S, xy[1] * S];
  const elektronlar = ATOM.dinlenme.map((d, i) => yorungeNoktasi(i, d + tur * 360));
  // Yörüngeler ayrı katmanda: elektronların ve çekirdeğin çevresi silinir, zemin görünür.
  const k = katman(), kc = k.getContext("2d");
  kc.setTransform(1, 0, 0, 1, 0, 0);
  kc.clearRect(0, 0, k.width, k.height);
  kc.scale(k.width / S, k.height / S);
  kc.strokeStyle = MUREKKEP; kc.lineWidth = ATOM.cizgi * S;
  for (const d of ATOM.donme) {
    kc.beginPath(); kc.ellipse(S / 2, S / 2, ATOM.rx * S, ATOM.ry * S, aci(d), 0, 2 * Math.PI); kc.stroke();
  }
  kc.globalCompositeOperation = "destination-out";
  for (const e of elektronlar) { const [x, y] = p(e); disk(kc, x, y, (ATOM.elektronR + ATOM.bosluk) * S, "#000"); }
  disk(kc, S / 2, S / 2, ATOM.cekirdekBosluk * S, "#000");
  kc.globalCompositeOperation = "source-over";
  c.drawImage(k, 0, 0, S, S);
  const r = ATOM.cekirdekR * S;
  for (const n of cekirdek()) {
    const [x, y] = p(n.m);
    disk(c, x, y, r, n.proton ? KIRMIZI : GRI);
    disk(c, x + ATOM.parlamaOfset[0] * r, y + ATOM.parlamaOfset[1] * r, ATOM.parlamaR * r, `rgba(255,255,255,${ATOM.parlamaOpaklik})`);
  }
  [MAVI, TURUNCU, YESIL].forEach((renk, i) => { const [x, y] = p(elektronlar[i]); disk(c, x, y, ATOM.elektronR * S, renk); });
}

// ── Matematik ───────────────────────────────────────────────────
function matematikCiz(c, S, zaman) {
  const P = (x, y) => [x * S, y * S];
  const cizgi = (kalinlik, renk, uc = "round") => { c.lineWidth = kalinlik * S; c.strokeStyle = renk; c.lineCap = uc; c.lineJoin = "round"; c.setLineDash([]); };
  // Eksenler ve ok uçları
  cizgi(0.028, MUREKKEP);
  c.beginPath();
  c.moveTo(...P(0.06, 0.5)); c.lineTo(...P(0.97, 0.5));
  c.moveTo(...P(0.22, 0.94)); c.lineTo(...P(0.22, 0.06));
  c.moveTo(...P(0.91, 0.45)); c.lineTo(...P(0.97, 0.5)); c.lineTo(...P(0.91, 0.55));
  c.moveTo(...P(0.16, 0.13)); c.lineTo(...P(0.22, 0.06)); c.lineTo(...P(0.28, 0.13));
  c.stroke();
  // Parabol (turuncu)
  cizgi(0.034, rgba(TURUNCU, 0.9));
  c.beginPath();
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, w = 2 * u - 1;
    const [x, y] = P(0.22 + 0.62 * u, 0.5 - 0.36 * (1 - w * w));
    i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.stroke();
  // Sinüs (mavi), bir periyot
  const sinus = (u) => P(0.22 + 0.62 * u, 0.5 - 0.30 * Math.sin(2 * Math.PI * u));
  cizgi(0.042, MAVI);
  c.beginPath();
  for (let i = 0; i <= 60; i++) { const [x, y] = sinus(i / 60); i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  // Yürüyen nokta ve eksene iz düşümü
  const u = ((zaman ?? 0) / 7) % 1;
  const nokta = sinus(u), ayak = P(0.22 + 0.62 * u, 0.5);
  cizgi(0.016, rgba(MUREKKEP, 0.45));
  c.setLineDash([0.03 * S, 0.03 * S]);
  c.beginPath(); c.moveTo(...nokta); c.lineTo(...ayak); c.stroke();
  c.setLineDash([]);
  disk(c, nokta[0], nokta[1], 0.055 * S, YESIL);
  disk(c, ayak[0], ayak[1], 0.032 * S, MUREKKEP);
}

// ── Kimya ───────────────────────────────────────────────────────
const KABARCIK = [
  { x: 0.36, hiz: 0.11, faz: 0.0, r: 0.050 }, { x: 0.52, hiz: 0.15, faz: 0.37, r: 0.036 },
  { x: 0.64, hiz: 0.09, faz: 0.71, r: 0.046 }, { x: 0.46, hiz: 0.13, faz: 0.55, r: 0.028 },
  { x: 0.58, hiz: 0.17, faz: 0.12, r: 0.030 },
];
function kimyaCiz(c, S, zaman) {
  const z = zaman ?? 0;
  const P = (x, y) => [x * S, y * S];
  const renkler = [MAVI, TURUNCU, YESIL, KIRMIZI];
  const erlen = () => {
    c.beginPath();
    c.moveTo(...P(0.38, 0.12)); c.lineTo(...P(0.38, 0.40)); c.lineTo(...P(0.14, 0.80));
    c.quadraticCurveTo(...P(0.10, 0.90), ...P(0.22, 0.90));
    c.lineTo(...P(0.78, 0.90));
    c.quadraticCurveTo(...P(0.90, 0.90), ...P(0.86, 0.80));
    c.lineTo(...P(0.62, 0.40)); c.lineTo(...P(0.62, 0.12));
  };
  const cizgi = 0.04 * S;
  // Sıvı: erlenin içine kırpılır; yüzeyi yavaşça dalgalanır.
  c.save();
  erlen(); c.clip();
  c.beginPath();
  const seviye = 0.62;
  c.moveTo(...P(0, 1)); c.lineTo(...P(0, seviye));
  for (let i = 0; i <= 40; i++) { const x = i / 40; c.lineTo(...P(x, seviye + 0.018 * Math.sin(x * 14 + z * 2.2))); }
  c.lineTo(...P(1, 1)); c.closePath();
  c.fillStyle = rgba(renkler[0], 0.32); c.fill();
  KABARCIK.forEach((b, i) => {
    const t = (z * b.hiz + b.faz) % 1;
    const y = 0.86 - 0.28 * t, x = b.x + 0.02 * Math.sin(t * 9 + b.faz * 6);
    const [cx, cy] = P(x, y);
    disk(c, cx, cy, b.r * S, rgba(renkler[(i + 1) % renkler.length], 0.95 - 0.55 * t));
  });
  c.restore();
  c.lineWidth = cizgi; c.strokeStyle = MUREKKEP; c.lineCap = "round"; c.lineJoin = "round";
  erlen(); c.stroke();
  c.beginPath(); c.moveTo(...P(0.32, 0.12)); c.lineTo(...P(0.68, 0.12)); c.stroke();
}

// ── Biyoloji ────────────────────────────────────────────────────
function biyolojiCiz(c, S, zaman) {
  const P = (x, y) => [x * S, y * S];
  const faz = (zaman ?? 0) * 0.9, genlik = 0.22;
  const kolAci = (y) => ((y - 0.14) / 0.72) * 2 * Math.PI * 1.25 + faz;
  const xs = (y, s) => 0.5 + genlik * Math.sin(kolAci(y) + s * Math.PI);
  const derinlik = (y, s) => Math.cos(kolAci(y) + s * Math.PI);
  const iplikler = [MAVI, KIRMIZI], basamak = [YESIL, TURUNCU];
  const parcalar = (on) => {
    for (let s = 0; s < 2; s++) {
      const adim = 80;
      for (let i = 0; i < adim; i++) {
        const y0 = 0.14 + (0.72 * i) / adim, y1 = 0.14 + (0.72 * (i + 1)) / adim;
        const d = derinlik((y0 + y1) / 2, s);
        if ((d >= 0) !== on) continue;
        c.beginPath(); c.moveTo(...P(xs(y0, s), y0)); c.lineTo(...P(xs(y1, s), y1));
        c.lineWidth = (0.034 + 0.020 * d) * S; c.lineCap = "round";
        c.strokeStyle = rgba(iplikler[s], on ? 1 : 0.55); c.stroke();
      }
    }
  };
  parcalar(false);
  const sayi = 9;
  for (let k = 0; k < sayi; k++) {
    const y = 0.18 + (0.64 * k) / (sayi - 1);
    const a = P(xs(y, 0), y), b = P(xs(y, 1), y);
    c.beginPath(); c.moveTo(...a); c.lineTo(...b);
    c.lineWidth = 0.018 * S; c.lineCap = "round"; c.strokeStyle = rgba(MUREKKEP, 0.55); c.stroke();
    const orta = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yayilim = Math.abs(b[0] - a[0]);
    basamak.forEach((renk, i) => disk(c, orta[0] + (i === 0 ? -0.18 : 0.18) * yayilim, orta[1], 0.022 * S, rgba(renk, 0.9)));
  }
  parcalar(true);
}

const CIZICILER = { fizik: atomCiz, matematik: matematikCiz, kimya: kimyaCiz, biyoloji: biyolojiCiz };

// ── Zamanlayıcı: bütün logolar tek rAF döngüsünde (en çok 30 kare/sn) ──
const etkin = new Set();
let dongu = 0, sonKare = 0;
const azHareket = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function boya(l, zaman) {
  const tuval = l.tuval, kutu = tuval.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const boy = Math.max(1, Math.round(Math.min(kutu.width, kutu.height)));
  if (tuval.width !== Math.round(boy * dpr)) { tuval.width = tuval.height = Math.round(boy * dpr); }
  const c = tuval.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, tuval.width, tuval.height);
  c.scale(tuval.width / boy, tuval.height / boy);
  const katman = () => {
    l.katman ??= document.createElement("canvas");
    if (l.katman.width !== tuval.width) l.katman.width = l.katman.height = tuval.width;
    return l.katman;
  };
  l.ciz(c, boy, zaman, katman);
}

function kare(simdi) {
  dongu = 0;
  for (const l of [...etkin]) if (!l.tuval.isConnected) etkin.delete(l);
  if (!etkin.size) return;
  if (simdi - sonKare >= 1000 / 30 - 1 && !document.hidden) {
    sonKare = simdi;
    const zaman = Date.now() / 1000;
    for (const l of etkin) boya(l, zaman);
  }
  dongu = requestAnimationFrame(kare);
}

/** `tuval` (canvas) içine dersin logosunu çizer ve (hareket açıksa) canlandırır. */
export function logoBaglan(tuval, ders) {
  const ciz = CIZICILER[ders];
  if (!ciz) return;
  const l = { tuval, ciz: (c, S, z, katman) => ciz(c, S, z, katman) };
  boya(l, azHareket() ? null : Date.now() / 1000);
  if (azHareket()) { requestAnimationFrame(() => boya(l, null)); return; }
  etkin.add(l);
  if (!dongu) dongu = requestAnimationFrame(kare);
}

/** Sayfadaki bütün `canvas[data-logo]` öğelerini bağlar. */
export function logolariBaglan(kok = document) {
  kok.querySelectorAll("canvas[data-logo]").forEach((t) => logoBaglan(t, t.dataset.logo));
}
