// Yay sarkacı (FİZ.10.4.1): tavana asılı yay ve cisim; yay sertliği, kütle ve genlik kaydırıcıları, periyot ölçülür (formül gösterilmez).
// Birebir taşıma: FizikKit/Physics/Oscillation.swift (SpringPendulum, model) ve
// FizikDers/Views/WaveSimulations.swift (SpringPendulumSimulation + SpringPendulumCanvas, serbest mod).
// Deney modu web'de yok. Swift'te kaydırıcı oynatmayı durdurup sarkacı başa alır; web'de ayar değişince sarkaç başa
// alınır, oynatma sürer (durdurma motorda yok).
import { RENK, nicelikTR, sayiTR, zenginYazi, alfaRenk } from "../anim/cizim.js";

// ---- Model (SpringPendulum) ----
const SERTLIK = { min: 20, max: 80, varsayilan: 40 };
const KUTLE = { min: 0.2, max: 1, varsayilan: 0.5 };
const GENLIK = { min: 0.02, max: 0.1, varsayilan: 0.06 };   // m (kaydırıcı cm gösterir)
const G = 10;
const DOGAL_BOY = 0.25;   // m (yalnızca çizim)

export const ayarlar = [
  { id: "stiffness", ad: "Yay sertliği *k*", min: SERTLIK.min, max: SERTLIK.max, adim: 10, varsayilan: SERTLIK.varsayilan, birim: "N/m", ondalik: 0 },
  { id: "mass", ad: "Kütle *m*", min: KUTLE.min, max: KUTLE.max, adim: 0.1, varsayilan: KUTLE.varsayilan, birim: "kg", ondalik: 1 },
  // Swift kaydırıcısı cm (2–10, adım 1); slayt `start` değeri metredir (0,06): değer metre, gösterim cm.
  { id: "amplitude", ad: "Genlik *A*", min: GENLIK.min, max: GENLIK.max, adim: 0.01, varsayilan: GENLIK.varsayilan, birim: "cm", ondalik: 0, carpan: 100 },
];
export const zamanli = true;

const sinirla = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

function yay(deger) {
  const k = sinirla(deger.stiffness, SERTLIK.min, SERTLIK.max, SERTLIK.varsayilan);
  const m = sinirla(deger.mass, KUTLE.min, KUTLE.max, KUTLE.varsayilan);
  const A = sinirla(deger.amplitude, GENLIK.min, GENLIK.max, GENLIK.varsayilan);
  const periyot = 2 * Math.PI * Math.sqrt(m / k);
  return {
    k, m, A, periyot,
    denge: m * G / k,   // dengedeki uzama
    yerDegistirme: (t) => A * Math.cos(2 * Math.PI * Math.max(Number.isFinite(t) ? t : 0, 0) / periyot),
    salinim: (t) => Math.floor(t / periyot + 1e-9),
  };
}

// ---- Zaman: bir ayar değişince ve Sıfırla'da sarkaç başa alınır ----
let basi = 0, sonImza = null;
function yerelZaman(deger, t) {
  const imza = ayarlar.map((a) => deger[a.id]).join("|");
  if (imza !== sonImza) { sonImza = imza; basi = t; }
  if (t < basi) basi = t;
  return t - basi;
}
export function sifirla() { basi = 0; sonImza = null; }

export function okumalar(deger, t) {
  const s = yay(deger), z = yerelZaman(deger, t);
  return [
    { ad: "*T*", deger: sayiTR(s.periyot, 2), birim: "s" },
    { ad: "Salınım", deger: String(s.salinim(z)), birim: "" },
    { ad: "*t*", deger: sayiTR(z, 1), birim: "s" },
  ];
}

export function aciklama(deger) {
  return `Yay sarkacı: periyot ${nicelikTR(yay(deger).periyot, "s", 2)}`;
}

// ---- Çizim (SpringPendulumCanvas) ----
export function ciz(ctx, w, h, durum) {
  const s = yay(durum.deger);
  const z = yerelZaman(durum.deger, durum.t);
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, yayRenk = RENK.kuvvet, blokRenk = RENK.hareketKuvvet, yuzey = RENK.yuzey;

  // En uzun durum: doğal boy + en büyük uzama (1 kg, 20 N/m) + en büyük genlik.
  const enUzun = DOGAL_BOY + KUTLE.max * G / SERTLIK.min + GENLIK.max;
  const ust = 28;
  const kutleOrani = (s.m - KUTLE.min) / (KUTLE.max - KUTLE.min);
  const blokY = 44 + 28 * kutleOrani, blokG = 70 + 50 * kutleOrani;
  const olcek = Math.max((h - ust - 72 - 16) / enUzun, 10);
  const cx = w / 2;

  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";

  // Tavan.
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx - 90, ust); ctx.lineTo(cx + 90, ust); ctx.stroke();
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = cx - 84; x < cx + 90; x += 16) { ctx.moveTo(x, ust); ctx.lineTo(x + 12, ust - 12); }
  ctx.stroke();

  const dengeUcu = ust + (DOGAL_BOY + s.denge) * olcek;
  const genlik = s.A * olcek;
  const uc = dengeUcu + s.yerDegistirme(z) * olcek;

  // Denge konumu (kesik) ve genliğin uçları (noktalı), bloğun ortası hizasında.
  const dengeOrta = dengeUcu + blokY / 2;
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([10, 6]);
  ctx.beginPath(); ctx.moveTo(cx - 150, dengeOrta); ctx.lineTo(cx + 150, dengeOrta); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = "20px system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = yumusak;
  ctx.fillText("denge", cx + 158, dengeOrta);
  ctx.strokeStyle = alfaRenk(yumusak, 0.7); ctx.lineWidth = 2; ctx.setLineDash([2, 6]);
  ctx.beginPath();
  for (const isaret of [-1, 1]) { ctx.moveTo(cx - 120, dengeOrta + isaret * genlik); ctx.lineTo(cx + 120, dengeOrta + isaret * genlik); }
  ctx.stroke();
  ctx.setLineDash([]);

  // Yay: kısa düz uçlar arasında zikzak.
  const uc12 = 12, sarim = 12;
  const aralik = Math.max(uc - ust - 2 * uc12, 10);
  ctx.strokeStyle = yayRenk; ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(cx, ust); ctx.lineTo(cx, ust + uc12);
  for (let i = 1; i <= 2 * sarim; i++) {
    const y = ust + uc12 + aralik * i / (2 * sarim);
    const x = i === 2 * sarim ? cx : cx + (i % 2 === 1 ? 18 : -18);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(cx, uc);
  ctx.stroke();
  ctx.lineJoin = "miter";

  // Blok.
  const bx = cx - blokG / 2;
  ctx.beginPath(); ctx.roundRect(bx, uc, blokG, blokY, 8);
  ctx.fillStyle = blokRenk; ctx.fill();
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  zenginYazi(ctx, "*m*", cx, uc + blokY / 2, { boyut: 24, renk: yuzey, hiza: "center", taban: "middle" });
  ctx.restore();
}

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;
