// Basit sarkaç (12.2.1.4–12.2.1.5; 10. sınıfta FİZ.10.4.1): uzunluk, kütle ve genlik kaydırıcıları; periyot yalnızca uzunluğa bağlıdır.
// Birebir taşıma: FizikKit/Physics/Oscillation.swift (SimplePendulum, model) ve
// FizikDers/Views/OscillationSimulations.swift (PendulumSimulation + PendulumCanvas, serbest mod).
// Deney modu web'de yok. Swift'te kaydırıcı oynarken oynatmayı durdurur ve sarkacı başa alır;
// web'de ayar değişince sarkaç başa alınır (durdurma motorda yok), oynatma sürer.
import { RENK, nicelikTR, sayiTR, zenginYazi, alfaRenk } from "../anim/cizim.js";

// ---- Model (SimplePendulum) ----
const UZUNLUK = { min: 0.25, max: 2.5, varsayilan: 1 };
const KUTLE = { min: 0.1, max: 1, varsayilan: 0.5 };
const GENLIK = { min: 2, max: 10, varsayilan: 8 };
const G = 10;   // m/s²

export const ayarlar = [
  { id: "length", ad: "İp uzunluğu *L*", min: UZUNLUK.min, max: UZUNLUK.max, adim: 0.25, varsayilan: UZUNLUK.varsayilan, birim: "m", ondalik: 2 },
  { id: "mass", ad: "Kütle *m*", min: KUTLE.min, max: KUTLE.max, adim: 0.1, varsayilan: KUTLE.varsayilan, birim: "kg", ondalik: 1 },
  { id: "amplitude", ad: "Genlik *θ*₀", min: GENLIK.min, max: GENLIK.max, adim: 1, varsayilan: GENLIK.varsayilan, birim: "°", ondalik: 0 },
];
export const zamanli = true;

const sinirla = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

/** Ayarlardan sarkaç (init + clamp). */
function sarkac(deger) {
  const uzunluk = sinirla(deger.length, UZUNLUK.min, UZUNLUK.max, UZUNLUK.varsayilan);
  const kutle = sinirla(deger.mass, KUTLE.min, KUTLE.max, KUTLE.varsayilan);
  const genlik = sinirla(deger.amplitude, GENLIK.min, GENLIK.max, GENLIK.varsayilan);
  const periyot = 2 * Math.PI * Math.sqrt(uzunluk / G);
  const aci = (t) => genlik * Math.PI / 180 * Math.cos(2 * Math.PI * Math.max(Number.isFinite(t) ? t : 0, 0) / periyot);
  const salinim = (t) => Math.floor(t / periyot + 1e-9);
  return { uzunluk, kutle, genlik, periyot, aci, salinim };
}

// ---- Zaman: bir ayar değişince ve Sıfırla'da sarkaç başa alınır (Swift: setLength/… → reset) ----
let basi = 0, sonImza = null;
function yerelZaman(deger, t) {
  const imza = ayarlar.map((a) => deger[a.id]).join("|");
  if (imza !== sonImza) { sonImza = imza; basi = t; }
  if (t < basi) basi = t;   // Sıfırla
  return t - basi;
}
export function sifirla() { basi = 0; sonImza = null; }

export function okumalar(deger, t) {
  const s = sarkac(deger), z = yerelZaman(deger, t);
  return [
    { ad: "*T*", deger: sayiTR(s.periyot, 2), birim: "s" },
    { ad: "Salınım", deger: String(s.salinim(z)), birim: "" },
    { ad: "*t*", deger: sayiTR(z, 1), birim: "s" },
  ];
}

export function aciklama(deger) {
  const s = sarkac(deger);
  return `Basit sarkaç: uzunluk ${nicelikTR(s.uzunluk, "m", 2)}, periyot ${nicelikTR(s.periyot, "s", 2)}`;
}

// ---- Çizim (PendulumCanvas) ----
export function ciz(ctx, w, h, durum) {
  const s = sarkac(durum.deger);
  const z = yerelZaman(durum.deger, durum.t);
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, yuzey = RENK.yuzey, topRenk = RENK.hareketKuvvet;

  const mx = w / 2, my = 28;   // asma noktası
  const enBuyukTop = 30;
  const olcek = (h - my - enBuyukTop - 16) / UZUNLUK.max;
  const uzunluk = s.uzunluk * olcek;
  const topYaricap = 14 + 16 * ((s.kutle - KUTLE.min) / (KUTLE.max - KUTLE.min));

  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";

  // Tavan.
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(mx - 90, my); ctx.lineTo(mx + 90, my); ctx.stroke();
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = mx - 84; x < mx + 90; x += 16) { ctx.moveTo(x, my); ctx.lineTo(x + 12, my - 12); }
  ctx.stroke();

  // Denge çizgisi ve genlik yayı.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my + uzunluk + topYaricap + 8); ctx.stroke();
  const teta0 = s.genlik * Math.PI / 180;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const teta = -teta0 + 2 * teta0 * i / 24;
    const x = mx + uzunluk * Math.sin(teta), y = my + uzunluk * Math.cos(teta);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // İp ve top.
  const aci = s.aci(z);
  const bx = mx + uzunluk * Math.sin(aci), by = my + uzunluk * Math.cos(aci);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(bx, by); ctx.stroke();
  ctx.fillStyle = mürekkep;
  ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = topRenk;
  ctx.beginPath(); ctx.arc(bx, by, topYaricap, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = alfaRenk(yuzey, 0.6);
  ctx.beginPath();
  ctx.ellipse(bx - topYaricap * 0.45 + topYaricap * 0.25, by - topYaricap * 0.55 + topYaricap * 0.2, topYaricap * 0.25, topYaricap * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Uzunluk etiketi ipin ortasında, ipin solunda (sağa hizalı).
  zenginYazi(ctx, "*L*", (mx + bx) / 2 - 14, (my + by) / 2, { boyut: 24, renk: yumusak, hiza: "right", taban: "middle" });
  ctx.restore();
}

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;
