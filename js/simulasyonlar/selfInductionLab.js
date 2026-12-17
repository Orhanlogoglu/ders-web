// Öz indüksiyon emk'sı: bobinin kendi üzerinde oluşan ters emk (11. sınıf, İndüksiyon akımı; PROGRAM DIŞI). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/selfInductionLab.js ve aynı çizimi kullanır.
// Düzenek: pil + anahtar + reosta + (öz indüksiyon katsayısı L olan) bobin + ampul, hepsi seri. Ampulün direnci 4 Ω, pilin iç direnci yok sayılır.
// Fizik (yalnızca ε = L·|ΔI/Δt| düzeyi; RL eğrisi türetilmez): akım değişince bobinin kendi akısı değişir, bobinde DEĞİŞİME KARŞI KOYAN emk oluşur:
//   ε_öz = −L·ΔI/Δt. Büyüklüğü L·|ΔI|/Δt. Anahtar kapanırken akım artar → ε_öz akıma ZIT yönlü (akım gecikmeyle yükselir, ampul gecikmeli yanar);
//   açılırken akım azalır → ε_öz akımla AYNI yönlü (akımı sürdürmeye çalışır): kısa sürede büyük değer → kıvılcım, ampul kısa süre parlar.
// Model: akım değişim süresi boyunca düzgün değişir (ΔI = I∞ = ε_pil/(R + 4) → 0 ya da 0 → I∞). Kapanırken ε_öz ≤ ε_pil olabilir (akım ilk anda sıçrayamaz):
//   etkin süre Δt_etkin = max(Δt, L·ΔI/ε_pil). Açılırken Δt kullanıcının seçtiği süredir (anahtarın açılma hızı); ε_öz ≥ 25 V ise kıvılcım çizilir (eşik öğretim amaçlı).
// Sayı örneği (varsayılan: L = 2 H, ε_pil = 6 V, R = 2 Ω, Δt = 0,5 s): I∞ = 6/6 = 1,00 A; ε_öz = 2·1,00/0,5 = 4,0 V. Açılırken Δt = 0,05 s ⇒ ε_öz = 40 V (kıvılcım).
// Görünüş (Enerji ünitesi stili): pil, anahtar, reosta, bobin, ampul ve kablolar 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab);
//   okları, kıvılcım, grafikler ve yazılar 2B.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, pil as pil3, bobin, kablo, sarmal, anahtar as anahtar3, ampul } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, vektor, zemin, olcer, etiket, govde, miniGrafik, gerilimMetni } from "./induksiyonOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const R_LAMBA = 4, ESIK = 25, ONCE = 0.6, SONRA = 1.1;
export const VARSAYILAN = { islem: 0, L: 2, eps: 6, R: 2, dt: 0.5 };
export const ARALIK = { L: [0.5, 5], eps: [3, 12], R: [1, 20], dt: [0.05, 1] };
/** ε_öz büyüklüğü (V): L·ΔI/Δt. */
export const emkOz = (L, dI, dt) => (L * Math.abs(dI)) / dt;
export function kur(d) {
  const s = { islem: d.islem === 1 ? 1 : 0, L: sinir(d.L, ARALIK.L, VARSAYILAN.L), eps: sinir(d.eps, ARALIK.eps, VARSAYILAN.eps), R: sinir(d.R, ARALIK.R, VARSAYILAN.R), dt: sinir(d.dt, ARALIK.dt, VARSAYILAN.dt) };
  s.Iinf = s.eps / (s.R + R_LAMBA); s.dI = s.Iinf;
  s.dtEtkin = s.islem === 0 ? Math.max(s.dt, (s.L * s.dI) / s.eps) : s.dt;
  s.emkOz = emkOz(s.L, s.dI, s.dtEtkin);
  s.kivilcim = s.islem === 1 && s.emkOz >= ESIK;
  s.T = ONCE + s.dtEtkin + SONRA;
  return s;
}
/** tt anında: akım, ampul parlaklığı (0…1), işaretli ε_öz (V; akımla aynı yön +), anahtar kapalı mı, değişim sürüyor mu. */
export function anlik(s, tt) {
  const r = Math.min(Math.max((tt - ONCE) / s.dtEtkin, 0), 1), surer = tt > ONCE && tt < ONCE + s.dtEtkin;
  const I = s.islem === 0 ? s.Iinf * r : s.Iinf * (1 - r);
  const eps = surer ? (s.islem === 0 ? -s.emkOz : s.emkOz) : 0;
  return { r, I, parlak: s.Iinf > 0 ? I / s.Iinf : 0, eps, kapali: s.islem === 0 ? tt >= ONCE : tt < ONCE, surer };
}
export function egriler(s, tt, n = 120) {
  const akim = [], emk = [];
  for (let k = 0; k <= n; k++) { const t = (s.T * k) / n; if (t > tt) break; const a = anlik(s, t); akim.push([t, a.I]); emk.push([t, a.eps]); }
  return { akim, emk };
}

export const ayarlar = [
  { id: "islem", ad: "Anahtar", tur: "secim", secenekler: ["kapanırken", "açılırken"], varsayilan: 0 },
  { id: "L", ad: "Öz indüksiyon katsayısı *L*", min: 0.5, max: 5, adim: 0.5, varsayilan: 2, birim: "H", ondalik: 1 },
  { id: "eps", ad: "Pilin emk'sı *ε*", min: 3, max: 12, adim: 1, varsayilan: 6, birim: "V", ondalik: 0 },
  { id: "R", ad: "Reostanın direnci *R*", min: 1, max: 20, adim: 1, varsayilan: 2, birim: "Ω", ondalik: 0 },
  { id: "dt", ad: "Akımın değişme süresi Δ*t*", min: 0.05, max: 1, adim: 0.05, varsayilan: 0.5, birim: "s", ondalik: 2 },
];
export const zamanli = true;
export const formuller = [
  "*ε*öz = −*L*·Δ*I*/Δ*t*  (değişime karşı koyar)",
  "Büyüklük: *ε*öz = *L*·|Δ*I*|/Δ*t*",
  "Kapanırken akım artar → *ε*öz akıma zıt; ampul gecikmeyle yanar.",
  "Açılırken akım azalır → *ε*öz akımla aynı yön; Δ*t* küçükse çok büyük (kıvılcım).",
  "Δ*I* = *ε* / (*R* + *R*ampul), *R*ampul = 4 Ω",
];

export function okumalar(deger, t, durum) {
  const s = kur(deger), tt = durum?.azHareket ? ONCE + 0.5 * s.dtEtkin : (t ?? 0) % s.T, a = anlik(s, tt);
  return [
    { ad: "Akım *I*", deger: sayiTR(a.I, 2), birim: "A" },
    { ad: "Akım değişimi |Δ*I*|", deger: sayiTR(s.dI, 2), birim: "A" },
    { ad: "Değişme süresi Δ*t*", deger: sayiTR(s.dtEtkin, 2), birim: "s" },
    { ad: "*ε*öz = *L*·|Δ*I*|/Δ*t*", deger: sayiTR(s.emkOz, 1), birim: "V" },
    { ad: "*ε*öz'ün yönü", deger: s.islem === 0 ? "akıma zıt" : "akımla aynı", birim: "" },
    { ad: "Kıvılcım", deger: s.kivilcim ? "var" : "yok", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.L, "H", 1)}'lik bobin, ${nicelikTR(s.eps, "V", 0)}'luk pil, reosta ve ampul seri; anahtar ${s.islem === 0 ? "kapanırken" : "açılırken"} bobinde ${nicelikTR(s.emkOz, "V", 1)} öz indüksiyon emk'sı oluşuyor, ${s.islem === 0 ? "ampul gecikmeyle yanıyor" : s.kivilcim ? "anahtarda kıvılcım çıkıyor" : "ampul yavaşça sönüyor"}`;
}

// ---- Çizim ----
const MOR = etema.alan, AKIM = etema.akim, INK = etema.yazi, SOLUK = etema.ikincil, YESIL = etema.gerilim;
const yazi = (ctx, m, x, y, o = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...o });
const PX = 54, PY = 200, YU = 104, YA = 332, CXB = 320, LAX = 568, LAY = 218, HX = 112, ANH = 56, RX0 = 252, RX1 = 372;
const TURN = 8, AD = 15, YR = 30;

export function cizSahne(ctx, w, h, g) {
  const s = g.s, a = g.a;
  ctx.save();
  zemin(ctx, w, h);
  const tur = Array.from({ length: TURN }, (_, i) => CXB - ((TURN - 1) * AD) / 2 + i * AD), bl = tur[0], br = tur[TURN - 1];
  const f = (s.R - 1) / 19, sx = RX0 + 14 + f * (RX1 - RX0 - 28), acik = a.kapali ? 0 : 0.62;
  const yol1 = [[PX, PY - 24], [PX, YU], [bl, YU]], yol2 = [[br, YU], [LAX, YU], [LAX, LAY - 26]], yol3 = [[LAX, LAY + 26], [LAX, YA], [RX1 + 8, YA]];
  const yol4 = [[RX0 - 8, YA], [HX + ANH + 8, YA]], yol5 = [[HX - 8, YA], [PX, YA], [PX, PY + 24]];
  govde(ctx, g.lab, (l) => {
    for (const y of [yol1, yol2, yol3, yol4, yol5]) kablo(l, y, { r: 2.2, renk: R3.kablo });
    pil3(l, PX, PY, { boy: 44, r: 11, arti: "ust" });
    bobin(l, CXB, YU, { eksen: "x", konumlar: tur, r: YR, tel: 3.2 });
    l.kutu((RX0 + RX1) / 2, YA, 0, RX1 - RX0 + 14, 20, 20, 0xe6dccb, 1, 0.3); sarmal(l, RX0, RX1, YA, 11, 24, { rz: 11, tel: 1.5 });
    l.kutu(sx, YA - 16, 4, 12, 8, 10, 0x47546a, 1, 0.5);
    anahtar3(l, HX, YA, ANH, acik);
    ampul(l, LAX, LAY, { r: 24, parlak: a.parlak, duy: false });
  }, () => {
    ctx.strokeStyle = "#56657A"; ctx.lineWidth = 3.5;
    for (const y of [yol1, yol2, yol3, yol4, yol5]) { ctx.beginPath(); y.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke(); }
    ctx.fillStyle = "#3C4A5D"; yuvarlakDikdortgen(ctx, PX - 12, PY - 22, 24, 44, 4); ctx.fill(); ctx.fillStyle = "#D9A441"; ctx.fillRect(PX - 12, PY - 22, 24, 16);
    ctx.strokeStyle = alfaRenk(AKIM, 0.95); ctx.lineWidth = 3;
    for (const x of tur) { ctx.beginPath(); ctx.ellipse(x, YU, 6.5, YR, 0, 0, 7); ctx.stroke(); }
    ctx.fillStyle = "#E6DCCB"; ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2; yuvarlakDikdortgen(ctx, RX0 - 7, YA - 10, RX1 - RX0 + 14, 20, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#47546A"; ctx.fillRect(sx - 6, YA - 20, 12, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(HX, YA); ctx.lineTo(HX + ANH * Math.cos(acik), YA - ANH * Math.sin(acik)); ctx.stroke();
    ctx.beginPath(); ctx.arc(LAX, LAY, 24, 0, 7); ctx.fillStyle = `rgba(255,${Math.round(236 - 40 * a.parlak)},${Math.round(190 - 130 * a.parlak)},${0.35 + 0.6 * a.parlak})`; ctx.fill(); ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2.4; ctx.stroke();
  });
  // ampulun ışıması
  if (a.parlak > 0.05) {
    ctx.save(); ctx.strokeStyle = alfaRenk("#F2A900", 0.4 + 0.5 * a.parlak); ctx.lineWidth = 3;
    for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4 + 0.2, r0 = 32, r1 = 32 + 10 + 14 * a.parlak; ctx.beginPath(); ctx.moveTo(LAX + r0 * Math.cos(t), LAY + r0 * Math.sin(t)); ctx.lineTo(LAX + r1 * Math.cos(t), LAY + r1 * Math.sin(t)); ctx.stroke(); }
    ctx.restore();
  }
  // akım okları
  if (a.I > 1e-6) for (const [x, y, an] of [[PX, 150, -Math.PI / 2], [200, YU, 0], [450, YU, 0], [LAX, 304, Math.PI / 2], [330, YA, Math.PI], [PX, 290, -Math.PI / 2]]) oklu(ctx, x, y, an, AKIM, 11);
  // kıvılcım (açılırken, ε_öz büyükse)
  if (s.kivilcim && a.surer) {
    ctx.save(); ctx.strokeStyle = "#F2A900"; ctx.lineWidth = 3.4;
    const cx = HX + ANH + 4 - 6, cy = YA - 2;
    for (let k = 0; k < 9; k++) { const t = (k * 2 * Math.PI) / 9 + a.r * 3, r = 10 + 10 * ((k * 7) % 3); ctx.beginPath(); ctx.moveTo(cx + 5 * Math.cos(t), cy + 5 * Math.sin(t)); ctx.lineTo(cx + r * Math.cos(t), cy + r * Math.sin(t) * 1.1); ctx.stroke(); }
    ctx.fillStyle = "#FFF3B0"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
    ctx.restore();
    zenginYazi(ctx, "kıvılcım", cx, YA + 46, { boyut: YAZI, kalin: true, renk: "#B8730A", hiza: "center", taban: "middle" });
  }
  // ε_öz oku: bobinin altında; akıma zıt (kapanırken, sola) ya da akımla aynı (açılırken, sağa)
  if (a.surer) {
    const yon = s.islem === 0 ? -1 : 1, len = 50 + Math.min(70, s.emkOz * 3);
    vektor(ctx, CXB - yon * len / 2, YU + YR + 24, CXB + yon * len / 2, YU + YR + 24, YESIL, 5, 12);
    etiket(ctx, "*ε*öz", CXB - yon * (len / 2 + 8), YU + YR + 24, { renk: YESIL, hiza: yon > 0 ? "right" : "left" });
  }
  zenginYazi(ctx, "+", PX - 26, PY - 22, { boyut: 26, kalin: true, renk: etema.kuzey, taban: "middle" });
  zenginYazi(ctx, "−", PX - 26, PY + 22, { boyut: 26, kalin: true, renk: etema.guney, taban: "middle" });
  zenginYazi(ctx, "*ε* =", PX + 16, PY - 12, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  zenginYazi(ctx, nicelikTR(s.eps, "V", 0), PX + 16, PY + 12, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  zenginYazi(ctx, `*L* = ${nicelikTR(s.L, "H", 1)}`, CXB, YU - YR - 14, { boyut: YAZI, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, `*R* = ${nicelikTR(s.R, "Ω", 0)}`, (RX0 + RX1) / 2, YA + 32, { boyut: YAZI, kalin: true, renk: etema.akimYazi, hiza: "center", taban: "middle" });
  zenginYazi(ctx, "ampul", LAX, LAY + 46, { boyut: YAZI, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  // grafikler (devrenin içinde)
  const eg = g.egri, enb = Math.max(s.emkOz, 1e-6);
  miniGrafik(ctx, { x: 112, y: 178, w: 204, h: 142, baslik: "*I*–t", birim: "A", seriler: [{ nokta: eg.akim, renk: AKIM }], tMax: s.T, vMax: s.Iinf * 1.1, imlec: g.tt, deger: a.I });
  miniGrafik(ctx, { x: 324, y: 178, w: 204, h: 142, baslik: "*ε*öz–t", birim: "V", seriler: [{ nokta: eg.emk, renk: YESIL }], tMax: s.T, vMax: enb * 1.1, imlec: g.tt, deger: a.eps });
  etiket(ctx, `*ε*öz = −*L*·Δ*I*/Δ*t* = ${s.islem === 0 ? "−" : "+"}${nicelikTR(s.emkOz, "V", 1)}`, 10, 378, { renk: YESIL });
  etiket(ctx, s.islem === 0 ? "Akım artıyor → ters emk → ampul gecikmeyle yanar" : s.kivilcim ? "Akım hızla azalıyor → büyük emk → kıvılcım, kısa parlama" : "Akım azalıyor → emk akımı sürdürür → ampul yavaş söner", 10, 404, { renk: etema.akimYazi });
  olcer(ctx, w, { ana: g.ana ?? `*ε*öz = ${nicelikTR(s.emkOz, "V", 1)}`, alt: g.alt ?? (s.islem === 0 ? "akıma zıt yönlü" : "akımla aynı yönlü"), anaRenk: g.anaRenk ?? YESIL, vurgu: g.vurgu });
  ctx.restore();
  void yazi; void MOR; void SOLUK;
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const tt = durum.azHareket ? ONCE + 0.5 * s.dtEtkin : (durum.t ?? 0) % s.T;
  cizSahne(ctx, w, h, { s, a: anlik(s, tt), tt, egri: egriler(s, tt), lab: durum.lab });
}
