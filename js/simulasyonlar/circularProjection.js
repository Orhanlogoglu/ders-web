// Düzgün çembersel hareketin izdüşümü (12.2.1.1–12.2.1.3): çemberde dönen nokta ve yatay çap üzerindeki izdüşümü (basit harmonik hareket);
// konum–zaman grafiği hareketle birlikte çizilir; "Hız ve ivme" açıkken izdüşümün hız (mavi) ve ivme (turuncu) okları görünür.
// Birebir taşıma: FizikKit/Physics/Oscillation.swift (CircularProjection, model) ve
// FizikDers/Views/OscillationSimulations.swift (CircularProjectionSimulation + ProjectionCanvas) + MotionSimulation.swift (LiveMotionGraph).
// Swift'te oynatma kapalı başlar, 2 periyot sonra durur ve oynat düğmesi bitmiş hareketi başa alır; web'de motor oynatmayla başlar,
// hareket 2 periyotta son durumda kalır (Sıfırla ile yeniden). Periyot kaydırıcısı hareketi başa alır.
import { RENK, ok, sayiTR, yazi, zenginYazi, yuvarlakDikdortgen, nicelikTR } from "../anim/cizim.js";

const GENLIK = 0.2;        // A (m): çemberin yarıçapı
const TUR = 2;             // gösterilen periyot sayısı

export const ayarlar = [
  { id: "period", ad: "Periyot *T*", min: 2, max: 8, adim: 1, varsayilan: 4, birim: "s", ondalik: 0 },
  { id: "showsVectors", ad: "Hız ve ivme", tur: "anahtar", varsayilan: true },
];
export const zamanli = true;

// ---- Model (CircularProjection) ----
function model(deger) {
  const T = Number.isFinite(deger.period) && deger.period > 0 ? Math.min(Math.max(deger.period, 2), 8) : 4;
  const w = 2 * Math.PI / T, sure = T * TUR;
  const sik = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), sure) : 0);
  const aci = (t) => w * sik(t);
  const konum = (t) => GENLIK * Math.cos(aci(t));
  return {
    T, w, sure, aci, konum,
    hiz: (t) => -w * GENLIK * Math.sin(aci(t)),
    ivme: (t) => -w * w * konum(t),
    enBuyukHiz: w * GENLIK, enBuyukIvme: w * w * GENLIK,
    ornekler: (t, n = 120) => { const son = sik(t); return Array.from({ length: n + 1 }, (_, i) => { const ti = son * i / n; return [ti, konum(ti)]; }); },
  };
}

// ---- Zaman: periyot değişince ve Sıfırla'da hareket başa alınır; 2 periyotta durur ----
let basi = 0, sonT = null;
function yerelZaman(deger, t) {
  if (deger.period !== sonT) { sonT = deger.period; basi = t; }
  if (t < basi) basi = t;
  return Math.min(t - basi, model(deger).sure);
}
export function sifirla() { basi = 0; sonT = null; }

export function okumalar(deger, t) {
  const m = model(deger), z = yerelZaman(deger, t);
  return [
    { ad: "*t*", deger: sayiTR(z, 1), birim: "s" },
    { ad: "*x*", deger: sayiTR(m.konum(z), 2), birim: "m" },
    { ad: "*v*", deger: sayiTR(m.hiz(z), 2), birim: "m/s" },
    { ad: "*a*", deger: sayiTR(m.ivme(z), 2), birim: "m/s²" },
  ];
}

export function aciklama(deger) {
  return `Çemberde dönen nokta ve yatay çap üzerindeki izdüşümü, periyot ${nicelikTR(model(deger).T, "s", 0)}`;
}

// ---- Eksen düzeni (GraphLayout.axis) ----
const temiz = (v) => Math.round(v * 1e9) / 1e9;
function eksen(alt, ust, adimIstenen) {
  const lo = Math.min(0, alt), hi = Math.max(0, ust);
  const ham = (hi - lo) / 4, buyukluk = Math.pow(10, Math.floor(Math.log10(ham)));
  const otomatik = [1, 2, 2.5, 5, 10].map((k) => k * buyukluk).find((a) => a >= ham - 1e-12) ?? 10 * buyukluk;
  const adim = adimIstenen > 0 && (hi - lo) / adimIstenen <= 12 ? adimIstenen : otomatik;
  const ilk = Math.floor(lo / adim), son = Math.ceil(hi / adim);
  const isaretler = [];
  for (let i = ilk; i <= son + 1e-9; i++) isaretler.push(temiz(i * adim));
  return { isaretler, alan: [ilk < 0 ? temiz(ilk * adim - adim / 2) : 0, temiz(son * adim + adim / 2)] };
}

// ---- Çizim ----
const ARALIK = 24;   // Theme.Spacing.m

export function ciz(ctx, w, h, durum) {
  const m = model(durum.deger), z = yerelZaman(durum.deger, durum.t);
  const vektorler = durum.deger.showsVectors !== false && durum.deger.showsVectors !== 0;
  const kolon = (w - ARALIK) / 2;
  ctx.save();
  izdusumCiz(ctx, kolon, h, m, z, vektorler);
  ctx.translate(kolon + ARALIK, 0);
  grafikCiz(ctx, kolon, h, m, z);
  ctx.restore();
}

function izdusumCiz(ctx, w, h, m, z, vektorler) {
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, vurgu = RENK.vurgu, hizRenk = RENK.hiz, ivmeRenk = RENK.uyari, nokta = RENK.hareketKuvvet;
  const yaricap = Math.max(Math.min(w / 2 - 70, h / 2 - 44), 20);
  const cx = w / 2, cy = h / 2 - 8;
  const aci = m.aci(z);
  const px = cx + yaricap * Math.cos(aci), py = cy - yaricap * Math.sin(aci);
  const golgeX = px, golgeY = cy;

  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  // Çember ve yatay çap.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy, yaricap, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx - yaricap - 24, cy); ctx.lineTo(cx + yaricap + 24, cy); ctx.stroke();
  for (const [x, etiket] of [[-yaricap, "−A"], [0, "O"], [yaricap, "+A"]]) {
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + x, cy - 8); ctx.lineTo(cx + x, cy + 8); ctx.stroke();
    yazi(ctx, etiket, cx + x, cy + 12, { boyut: 20, renk: yumusak, hiza: "center", taban: "top", italik: true });
  }

  // Yarıçap ve dönen noktadan çapa inen kesik çizgi.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
  ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(golgeX, golgeY); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = nokta; ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = vurgu; ctx.beginPath(); ctx.arc(golgeX, golgeY, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();

  if (vektorler) {
    const enUzun = yaricap * 0.7;
    const vUz = enUzun * (m.hiz(z) / m.enBuyukHiz), aUz = enUzun * (m.ivme(z) / m.enBuyukIvme);
    const vektor = (bx, by, uz, ad, renk) => {
      if (Math.abs(uz) < 6) return;
      const ex = bx + uz;
      ok(ctx, bx, by, ex, by, { renk, kalinlik: 4 });
      const yon = uz > 0 ? 1 : -1;
      yazi(ctx, ad, ex + yon * 8, by, { boyut: 24, kalin: true, renk, hiza: yon > 0 ? "left" : "right", taban: "middle" });
    };
    vektor(golgeX, golgeY - 34, vUz, "v", hizRenk);
    vektor(golgeX, golgeY + 50, aUz, "a", ivmeRenk);
  }
  ctx.restore();
}

/** Kart içinde LiveMotionGraph: konum–zaman. */
function grafikCiz(ctx, w, h, m, z) {
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, izgara = RENK.izgara, egri = RENK.vurgu;
  ctx.save();
  // Kart (SlideCardStyle): beyaz yüzey, 1,5 px kenar, 20 px köşe.
  yuvarlakDikdortgen(ctx, 0.75, 0.75, w - 1.5, h - 1.5, 20);
  ctx.fillStyle = RENK.yuzey; ctx.fill();
  ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.translate(0, 8);   // dikeyde 8 px iç boşluk
  const gw = w, gh = h - 16;

  const yEks = eksen(-GENLIK, GENLIK, 0.1), tEks = eksen(0, m.sure, m.T / 2);
  const px = 54, py = 30, pw = Math.max(gw - 54 - 12, 10), ph = Math.max(gh - 30 - 28, 10);
  const sx = (t) => px + pw * (t - tEks.alan[0]) / (tEks.alan[1] - tEks.alan[0]);
  const sy = (v) => py + ph - ph * (v - yEks.alan[0]) / (yEks.alan[1] - yEks.alan[0]);
  const sifirY = sy(0), kokenX = sx(0);

  ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  ctx.strokeStyle = izgara; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
  ctx.beginPath();
  for (const t of tEks.isaretler) if (t !== 0) { ctx.moveTo(sx(t), py); ctx.lineTo(sx(t), py + ph); }
  for (const v of yEks.isaretler) if (v !== 0) { ctx.moveTo(px, sy(v)); ctx.lineTo(px + pw, sy(v)); }
  ctx.stroke(); ctx.setLineDash([]);

  ok(ctx, px, sifirY, px + pw, sifirY, { renk: mürekkep, kalinlik: 2.5, hale: false });
  ok(ctx, kokenX, py + ph, kokenX, py, { renk: mürekkep, kalinlik: 2.5, hale: false });

  for (const t of tEks.isaretler) if (t !== 0) yazi(ctx, sayiTR(t, 1), sx(t), sifirY + 3, { renk: yumusak, hiza: "center", taban: "top" });
  // y sayıları: önce uç değerler, sonra 0, sonra ara değerler; her biri öncekilerden en az 26 px uzakta.
  const sifirKenarda = Math.abs(sifirY - py) < 3 || Math.abs(sifirY - (py + ph)) < 3;
  const sifirMerkez = sifirKenarda ? sifirY : sifirY + 15;
  const adaylar = [Math.max(...yEks.isaretler), Math.min(...yEks.isaretler), 0];
  for (const v of yEks.isaretler) if (!adaylar.includes(v)) adaylar.push(v);
  const gosterilen = [];
  for (const v of adaylar) {
    const cy = v === 0 ? sifirMerkez : sy(v);
    if (gosterilen.some((g) => Math.abs(g.y - cy) < 26)) continue;
    gosterilen.push({ v, y: cy });
  }
  for (const g of gosterilen) {
    if (g.v === 0) yazi(ctx, "0", kokenX - 14, sifirKenarda ? sifirY : sifirY + 3, { renk: yumusak, hiza: "right", taban: sifirKenarda ? "middle" : "top" });
    else yazi(ctx, sayiTR(g.v, 2), kokenX - 6, g.y, { renk: yumusak, hiza: "right", taban: "middle" });
  }

  const nokta = m.ornekler(z);
  ctx.strokeStyle = egri; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath();
  nokta.forEach(([t, v], i) => { if (i === 0) ctx.moveTo(sx(t), sy(v)); else ctx.lineTo(sx(t), sy(v)); });
  ctx.stroke();
  const son = nokta[nokta.length - 1];
  ctx.fillStyle = egri; ctx.beginPath(); ctx.arc(sx(son[0]), sy(son[1]), 7, 0, Math.PI * 2); ctx.fill();

  zenginYazi(ctx, "*x* (m)", kokenX + 10, py - 2, { renk: mürekkep, hiza: "left", taban: "bottom" });
  zenginYazi(ctx, "*t* (s)", px + pw, sifirY - 5, { renk: mürekkep, hiza: "right", taban: "bottom" });
  ctx.restore();
}
