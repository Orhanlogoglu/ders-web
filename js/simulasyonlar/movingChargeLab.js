// Düzgün manyetik alanda hareketli yüklü parçacık (Lorentz kuvveti). PROGRAM DIŞI (Maarif 2026'da yok; ÖSYM'de sık sorulur). Yalnızca web.
// Serbest mod burada; Deney modu deney/deneyler/movingChargeLab.js ve aynı çizimi kullanır.
// Fizik: alan sayfaya girer (⊗), parçacık alana dik v hızıyla girer. F = q·v·B merkezcildir:
//   q·v·B = m·v²/r → r = m·v/(q·B); T = 2π·m/(q·B) (v'ye bağlı değil). Artı yük saat yönünün tersine, eksi yük saat yönünde döner.
//   Kuvvet hıza dik olduğundan iş yapmaz: sürat ve kinetik enerji sabit.
// Gerçek sayılar (SI): q = 1,6·10⁻¹⁹ C, proton kütlesi m_p = 1,67·10⁻²⁷ kg; kütle proton kütlesinin katı olarak seçilir (1–4: proton,
//   döteron, ...). Örnek: proton, v = 4·10⁶ m/s, B = 0,2 T → r = 0,209 m, T = 3,28·10⁻⁷ s.
// Çizim: yörünge yarıçapı r ile ORANTILI çizilir (260 px/m, sabit ölçek); sığmayan yörünge alan sınırında kırpılır ("alana sığmıyor").
//   Animasyon süresi: bir tur = 4 s × (T / T₀), T₀ = proton, 0,2 T için dönme periyodu: yani T yalnızca B ve m ile değişir, v ile değişmez.
// Görünüş (Enerji ünitesi stili): parçacık gölgeli 3B küre (elektrik3d.js; serbest modda durum.lab); yörünge, ⊗ ızgarası, oklar,
//   etiketler ve panel 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { zenginYazi, yaziGenisligi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen, ok } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler; SI) ----
export const Q = 1.6e-19, MP = 1.67e-27;                      // C, kg
export const ARALIK = { v: [1, 10], B: [0.05, 0.5], m: [1, 4] };
export const VARSAYILAN = { v: 4, B: 0.2, m: 1 };
/** Yarıçap r = m·v/(q·B) (m): m proton kütlesi katı, v 10⁶ m/s, B T. */
export const yaricap = (m, v, B) => (m * MP * v * 1e6) / (Q * B);
/** Periyot T = 2π·m/(q·B) (s); v'den bağımsız. */
export const periyot = (m, B) => (2 * Math.PI * m * MP) / (Q * B);
/** Merkezcil kuvvet F = q·v·B (N). */
export const kuvvet = (v, B) => Q * v * 1e6 * B;
/** Kinetik enerji (J): ½·m·v². */
export const kinetik = (m, v) => 0.5 * m * MP * (v * 1e6) ** 2;
export const T0 = periyot(1, 0.2);                            // animasyon ölçeği için başvuru periyot

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
export function kur(d) {
  const s = { v: sinir(d.v, ARALIK.v, VARSAYILAN.v), B: sinir(d.B, ARALIK.B, VARSAYILAN.B), m: sinir(d.m, ARALIK.m, VARSAYILAN.m), isaret: d.isaret === 1 ? -1 : 1 };
  s.r = yaricap(s.m, s.v, s.B); s.T = periyot(s.m, s.B); s.F = kuvvet(s.v, s.B); s.Ek = kinetik(s.m, s.v);
  return s;
}

const UST = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
/** 3,28·10⁻⁷ biçimi: katsayı (ondalık virgül) ve 10'un üssü. */
export function bilimsel(x, ondalik = 2) {
  if (!(x > 0) || !Number.isFinite(x)) return "0";
  let us = Math.floor(Math.log10(x)), k = x / 10 ** us;
  if (+k.toFixed(ondalik) >= 10) { k /= 10; us += 1; }
  return `${sayiTR(k, ondalik)}·10${String(us).split("").map((c) => UST[c]).join("")}`;
}
/** Yarıçap metni: ≥ 1 cm ise m, değilse mm. */
export function yaricapMetni(r) { return r >= 0.01 ? nicelikTR(r, "m", 3) : nicelikTR(r * 1e3, "mm", 3); }

export const ayarlar = [
  { id: "v", ad: "Hız *v* (×10⁶ m/s)", min: 1, max: 10, adim: 0.5, varsayilan: 4, birim: "×10⁶ m/s", ondalik: 1 },
  { id: "B", ad: "Manyetik alan *B*", min: 0.05, max: 0.5, adim: 0.05, varsayilan: 0.2, birim: "T", ondalik: 2 },
  { id: "m", ad: "Kütle *m* (proton kütlesi katı)", min: 1, max: 4, adim: 1, varsayilan: 1, birim: "×mₚ", ondalik: 0 },
  { id: "isaret", ad: "Yükün işareti", tur: "secim", secenekler: ["artı (+)", "eksi (−)"], varsayilan: 0 },
];
export const zamanli = true;
export const formuller = [
  "*F* = *q*·*v*·*B* (*v* ⟂ *B*)",
  "*q*·*v*·*B* = *m*·*v*²/*r*  →  *r* = *m*·*v* / (*q*·*B*)",
  "*T* = 2π*m* / (*q*·*B*): *v*'ye bağlı değil",
  "*q* = 1,6·10⁻¹⁹ C; proton: *m*ₚ = 1,67·10⁻²⁷ kg",
  "Kuvvet hıza dik: iş yapmaz, sürat sabit.",
];

export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Yörüngenin yarıçapı *r*", deger: yaricapMetni(s.r).replace(/ \S+$/, ""), birim: s.r >= 0.01 ? "m" : "mm" },
    { ad: "Dönme periyodu *T*", deger: bilimsel(s.T, 2), birim: "s" },
    { ad: "Kuvvet *F* = *q*·*v*·*B*", deger: bilimsel(s.F, 2), birim: "N" },
    { ad: "Dönüş yönü", deger: s.isaret > 0 ? "saat yönünün tersi" : "saat yönü", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Sayfaya giren ${nicelikTR(s.B, "T", 2)} alanda ${s.isaret > 0 ? "artı" : "eksi"} yüklü, ${sayiTR(s.m, 0)} proton kütleli parçacık ${sayiTR(s.v, 1)}·10⁶ m/s hızla çembersel yörünge çiziyor; yarıçap ${yaricapMetni(s.r)}, periyot ${bilimsel(s.T, 2)} s`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney, HIZ = etema.hiz, KUV = etema.kuvvet, INK = etema.yazi, SOLUK = etema.ikincil;
const BX0 = 14, BX1 = 468, BY0 = 52, BY1 = 410, CX = 241, CY = 231, OLCEK = 260;   // px/m
const PI = Math.PI;

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}

/**
 * g: { v, B, m, isaret (±1), r, T, fi (dönülen açı), iz (yörüngenin ne kadarı çizili: 0…1, varsayılan 1), ana: { r, T } metinleri, vurgu,
 *     lab (3B; yoksa 2B) }
 */
export function cizSahne(ctx, w, h, g) {
  const s = g.isaret, rpx = g.r * OLCEK, fi = g.fi ?? 0;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  // alan bölgesi (kırpma) ve ⊗ ızgarası; sık ızgara B ile artar
  yuvarlakDikdortgen(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 12); ctx.fillStyle = "rgba(122,63,181,0.06)"; ctx.fill();
  ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.save(); yuvarlakDikdortgen(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 12); ctx.clip();
  const n = Math.round(4 + 14 * (g.B - 0.05) / 0.45), dx = (BX1 - BX0) / (n + 1), dy = (BY1 - BY0) / (Math.round(n * 0.8) + 1);
  for (let i = 1; i <= n; i++) for (let j = 1; j <= Math.round(n * 0.8); j++) {
    const x = BX0 + i * dx, y = BY0 + j * dy; ctx.strokeStyle = alfaRenk(MOR, 0.45); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 3.3, y - 3.3); ctx.lineTo(x + 3.3, y + 3.3); ctx.moveTo(x - 3.3, y + 3.3); ctx.lineTo(x + 3.3, y - 3.3); ctx.stroke();
  }
  // yörünge: başlangıç S (merkezden s·r uzakta), ilk hız +x
  const Sx = CX, Sy = CY + s * rpx;
  const konum = (a) => [Sx + rpx * Math.sin(a), Sy - s * rpx * (1 - Math.cos(a))];
  const izA = (g.iz ?? 1) * 2 * PI;
  ctx.strokeStyle = alfaRenk(s > 0 ? KIRMIZI : MAVI, 0.6); ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
  ctx.beginPath(); const adim = Math.max(6, Math.ceil(izA / 0.06));
  for (let k = 0; k <= adim; k++) { const [x, y] = konum((izA * k) / adim); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.setLineDash([]);
  // parçacık, hız ve kuvvet okları
  const [px, py] = konum(fi), hx = Math.cos(fi), hy = -s * Math.sin(fi), fx = -Math.sin(fi), fy = -s * Math.cos(fi);
  const hizUz = 46 + 3 * g.v, kuvUz = 30 + 3 * g.v * g.B * 4;
  ok(ctx, px, py, px + hx * hizUz, py + hy * hizUz, { renk: HIZ, kalinlik: 5 });
  ok(ctx, px, py, px + fx * kuvUz, py + fy * kuvUz, { renk: KUV, kalinlik: 5 });
  zenginYazi(ctx, "*v*", px + hx * (hizUz + 14) - 5, py + hy * (hizUz + 14), { kalin: true, renk: HIZ, taban: "middle" });
  zenginYazi(ctx, "*F*", px + fx * (kuvUz + 14) - 5, py + fy * (kuvUz + 14), { kalin: true, renk: KUV, taban: "middle" });
  // parçacık: 3B küre (alan bölgesinin kırpması 3B katmana da uygulanır); yoksa 2B daire
  if (!g.lab?.ciz(ctx, l => l.top(px, py, 6, 11, s > 0 ? R3.kuzey : R3.guney, 1, .7))) {
    ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.fillStyle = s > 0 ? KIRMIZI : MAVI; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
  }
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(px - 5, py); ctx.lineTo(px + 5, py); if (s > 0) { ctx.moveTo(px, py - 5); ctx.lineTo(px, py + 5); } ctx.stroke();
  ctx.restore();
  // etiketler
  etik(ctx, "*B* ⊗  " + nicelikTR(g.B, "T", 2), 108, BY0 - 20 + 2, { renk: MOR });
  // ölçek çubuğu: 20 cm
  const sb = 0.2 * OLCEK, sx = BX0 + 14, sy = BY1 - 18;
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sb, sy); ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6); ctx.moveTo(sx + sb, sy - 6); ctx.lineTo(sx + sb, sy + 6); ctx.stroke();
  etik(ctx, "20 cm", sx + sb + 44, sy);
  if (rpx > 172) etik(ctx, "yörünge alana sığmıyor", CX, BY0 + 18, { renk: etema.akimYazi });

  // sağ panel: ölçülen yörünge
  const gx = 484, gw = 146;
  yuvarlakDikdortgen(ctx, gx, 8, gw, 404, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, "Yörünge", gx + gw / 2, 36, { boyut: 22, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  const ana = g.ana ?? { r: yaricapMetni(g.r), T: bilimsel(g.T, 2) + " s" };
  zenginYazi(ctx, "Yarıçap *r*", gx + gw / 2, 80, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, ana.r, gx + gw / 2, 114, { boyut: 24, kalin: true, renk: g.anaRenk ?? KIRMIZI, hiza: "center", taban: "middle" });
  zenginYazi(ctx, "Periyot *T*", gx + gw / 2, 170, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, ana.T, gx + gw / 2, 204, { boyut: 22, kalin: true, renk: g.anaRenk ?? KIRMIZI, hiza: "center", taban: "middle" });
  zenginYazi(ctx, s > 0 ? "artı yük" : "eksi yük", gx + gw / 2, 262, { boyut: 20, kalin: true, renk: s > 0 ? KIRMIZI : MAVI, hiza: "center", taban: "middle" });
  zenginYazi(ctx, s > 0 ? "saat yönünün" : "saat yönünde", gx + gw / 2, 290, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, s > 0 ? "tersine döner" : "döner", gx + gw / 2, 316, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, "*m* = " + sayiTR(g.m, 0) + " *m*ₚ", gx + gw / 2, 366, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const fi = durum.azHareket ? 0.62 * 2 * PI : (2 * PI * durum.t) / (4 * (s.T / T0));
  cizSahne(ctx, w, h, { ...s, fi, lab: durum.lab });
}
