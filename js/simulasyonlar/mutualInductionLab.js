// Akım makarasındaki akı değişiminin sonucu: komşu makarada karşılıklı indüksiyon (11. sınıf, İndüksiyon akımı; PROGRAM DIŞI). Yalnızca web (Swift yok).
// Düzenek: birinci devre = pil + anahtar + reosta + birinci makara; ikinci devre = ikinci makara + galvanometre (pil yok). Makaralar aynı eksende, yan yanadır.
//   Birinci makaradaki akım değişince (anahtar kapanır/açılır ya da reosta oynatılır) onun alanı ve ikinci makaradan geçen akı değişir → ikinci makarada ε₂ ve akım oluşur.
// Fizik (nitel + ε = −ΔΦ/Δt): I₁ = ε_pil/(R + r), r = 1 Ω (pilin iç direnci). İkinci makaranın bir sarımından geçen akı Φ₂ = κ·I₁ (κ = 0,25 mWb/A; makaralar yakın);
//   ΔΦ₂ = κ·ΔI₁ (Δt süresince, akım DÜZGÜN değişir kabul edilir); ε₂ = −N₂·ΔΦ₂/Δt; akım değişmiyorsa ε₂ = 0.
//   Yön (Lenz): birinci makaranın alanı sağa (N ucu ikinci makaraya bakar). I₁ artarken akı artar → ikinci makarada akıyı azaltan yönde akım: sol ucu N (birinciyi iter),
//   ε₂ < 0 (ibre sağa). I₁ azalırken sol ucu S (birinciyi çeker), ε₂ > 0 (ibre sola). Biçim magnetCoilLab ile aynıdır.
// Sayı örneği (varsayılan: ε_pil = 6 V, r = 1 Ω, reosta 4 Ω, N₂ = 200, Δt = 1 s, anahtar kapanır): I₁: 0 → 1,20 A, ΔΦ₂ = 0,25·1,20 = 0,30 mWb, ε₂ = −200·0,30·10⁻³/1 = −60 mV.
//   Reosta 12 Ω → 4 Ω: I₁ 0,4615 → 1,20 A, ΔΦ₂ = 0,1846 mWb, ε₂ = −36,9 mV (Δt = 1 s).
// Görünüş (Enerji ünitesi stili): pil, anahtar, reosta, makaralar, kablolar, galvanometre gövdesi 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); alan okları,
//   akım okları, kutuplar, kadran ve yazılar 2B.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, pil as pil3, bobin, kablo, sarmal, anahtar as anahtar3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, zemin, etiket, govde, kadran, gerilimMetni, gerilimYazi } from "./induksiyonOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const KAPPA = 0.25, R_IC = 1, R_AZ = 4, R_COK = 12;            // mWb/A; pilin iç direnci; reostanın iki değeri (Ω)
export const ONCE = 1.0, SONRA = 1.5;
export const VARSAYILAN = { islem: 0, N2: 200, eps: 6, dt: 1 };
export const ISLEMLER = ["anahtar kapanır", "anahtar açılır", "reosta direnci azalır", "reosta direnci artar"];
/** Birinci devrenin akımı (A). */
export const akim1 = (eps, R) => eps / (R + R_IC);
export function kur(d) {
  const islem = [0, 1, 2, 3].includes(d.islem) ? d.islem : 0;
  const s = { islem, N2: Math.round(sinir(d.N2, [50, 500], VARSAYILAN.N2)), eps: sinir(d.eps, [3, 12], VARSAYILAN.eps), dt: sinir(d.dt, [0.2, 2], VARSAYILAN.dt) };
  const iAz = akim1(s.eps, R_COK), iCok = akim1(s.eps, R_AZ);
  [s.Ia, s.Ib] = [[0, iCok], [iCok, 0], [iAz, iCok], [iCok, iAz]][islem];
  s.dI = s.Ib - s.Ia; s.dPhi = KAPPA * s.dI;                          // mWb
  s.epsRamp = (-s.N2 * s.dPhi * 1e-3) / s.dt;                        // V (değişim süresince sabit)
  s.T = ONCE + s.dt + SONRA;
  s.anahtarda = islem < 2;
  return s;
}
/** tt anında: ramp ilerlemesi 0…1, I₁, Φ₂ (mWb), ε₂ (V), anahtar kapalı mı, reosta direnci. */
export function anlik(s, tt) {
  const r = Math.min(Math.max((tt - ONCE) / s.dt, 0), 1), I1 = s.Ia + s.dI * r, calisiyor = tt > ONCE && tt < ONCE + s.dt;
  const kapali = s.islem === 0 ? tt >= ONCE : s.islem === 1 ? tt < ONCE : true;   // anahtar toplam ramp başında konum değiştirir
  const R = s.anahtarda ? R_AZ : (I1 > 1e-9 ? s.eps / I1 - R_IC : R_COK);
  return { r, I1, phi: KAPPA * I1, eps: calisiyor ? s.epsRamp : 0, kapali, R, calisiyor };
}

export const ayarlar = [
  { id: "islem", ad: "Birinci devrede", tur: "secim", secenekler: ISLEMLER, varsayilan: 0 },
  { id: "N2", ad: "İkinci makaranın sarım sayısı *N*₂", min: 50, max: 500, adim: 50, varsayilan: 200, ondalik: 0 },
  { id: "eps", ad: "Pilin emk'sı *ε*", min: 3, max: 12, adim: 1, varsayilan: 6, birim: "V", ondalik: 0 },
  { id: "dt", ad: "Değişim süresi Δ*t*", min: 0.2, max: 2, adim: 0.2, varsayilan: 1, birim: "s", ondalik: 1 },
];
export const zamanli = true;
export const formuller = [
  "*I*₁ = *ε* / (*R* + *r*)   (birinci devre)",
  "Akım değişirse akı değişir: ΔΦ ∝ Δ*I*₁",
  "*ε*₂ = −*N*₂·ΔΦ/Δ*t*",
  "Akım sabitse ΔΦ = 0 ve *ε*₂ = 0.",
  "Lenz: akım artarken ikinci makara iter, azalırken çeker.",
];

export function okumalar(deger, t, durum) {
  const s = kur(deger), tt = durum?.azHareket ? ONCE + 0.5 * s.dt : (t ?? 0) % s.T, a = anlik(s, tt);
  const e = gerilimYazi(a.eps, 1);
  return [
    { ad: "Birinci makaradaki akım *I*₁", deger: sayiTR(a.I1, 2), birim: "A" },
    { ad: "Toplam akı değişimi ΔΦ (Δ*t* boyunca)", deger: sayiTR(s.dPhi, 3), birim: "mWb" },
    { ad: "*ε*₂ = −*N*₂·ΔΦ/Δ*t* (şu an)", deger: e.deger, birim: e.birim },
    { ad: "Galvanometre", deger: a.eps === 0 ? "sıfırda" : a.eps < 0 ? "sağa sapar" : "sola sapar", birim: "" },
    { ad: "İkinci makaranın sol ucu", deger: a.eps === 0 ? "kutupsuz" : a.eps < 0 ? "N (iter)" : "S (çeker)", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Birinci devrede ${ISLEMLER[s.islem]}; komşu ${s.N2} sarımlı ikinci makarada ${gerilimMetni(s.epsRamp, 1)} gerilim oluşuyor (Δt = ${nicelikTR(s.dt, "s", 1)}), galvanometre ${s.epsRamp < 0 ? "sağa" : "sola"} sapıyor`;
}

// ---- Çizim ----
const MOR = etema.alan, AKIM = etema.akim, INK = etema.yazi, SOLUK = etema.ikincil, YESIL = etema.gerilim;
const yazi = (ctx, m, x, y, o = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...o });
const Y = 120, X1 = 200, X2 = 400, YR = 34, TUR = 6, AD = 16;               // makara ekseni y, merkezler, yarıçap, sarım sayısı, aralık
const PX = 56, PY = 218, YB = 312, RX0 = 150, RX1 = 250, XR = 266, HX = 84, ANH = 50;   // pil, alt tel y, reosta, sağ tel, anahtar menteşesi/kolu
const GX = 500, GY = 250;

export function cizSahne(ctx, w, h, g) {
  const s = g.s, a = g.a, tt = g.tt;
  ctx.save();
  zemin(ctx, w, h);
  const tur = (x0) => Array.from({ length: TUR }, (_, i) => x0 - ((TUR - 1) * AD) / 2 + i * AD);
  const t1 = tur(X1), t2 = tur(X2), l1 = t1[0], r1 = t1[TUR - 1], l2 = t2[0], r2 = t2[TUR - 1];
  const f = (a.R - 1) / 19, sx = RX0 + 14 + f * (RX1 - RX0 - 28);
  const acik = a.kapali ? 0 : 0.7;
  const yol1 = [[PX, PY - 24], [PX, Y], [l1, Y]], yol2 = [[r1, Y], [XR, Y], [XR, YB], [RX1 + 8, YB]], yol3 = [[RX0 - 8, YB], [HX + ANH + 8, YB]], yol4 = [[HX - 8, YB], [PX, YB], [PX, PY + 24]];
  const yolS = [[r2, Y], [GX + 80, Y], [GX + 80, GY], [GX + 62, GY]], yolS2 = [[l2, Y], [l2 - 14, Y], [l2 - 14, GY], [GX - 62, GY]];
  govde(ctx, g.lab, (l) => {
    for (const y of [yol1, yol2, yol3, yol4, yolS, yolS2]) kablo(l, y, { r: 2.2, renk: R3.kablo });
    pil3(l, PX, PY, { boy: 44, r: 11, arti: "ust" });
    bobin(l, X1, Y, { eksen: "x", konumlar: t1, r: YR, tel: 3.2 }); bobin(l, X2, Y, { eksen: "x", konumlar: t2, r: YR, tel: 3.2 });
    l.kutu((RX0 + RX1) / 2, YB, 0, RX1 - RX0 + 14, 20, 20, 0xe6dccb, 1, 0.3); sarmal(l, RX0, RX1, YB, 11, 24, { rz: 11, tel: 1.5 });
    l.kutu(sx, YB - 16, 4, 12, 8, 10, 0x47546a, 1, 0.5);
    anahtar3(l, HX, YB, ANH, acik);
    l.kutu(GX, GY, 0, 124, 96, 28, R3.beyaz, 1, 0.3);
  }, () => {
    ctx.strokeStyle = "#56657A"; ctx.lineWidth = 3.5;
    for (const y of [yol1, yol2, yol3, yol4, yolS, yolS2]) { ctx.beginPath(); y.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke(); }
    ctx.fillStyle = "#3C4A5D"; yuvarlakDikdortgen(ctx, PX - 12, PY - 22, 24, 44, 4); ctx.fill(); ctx.fillStyle = "#D9A441"; ctx.fillRect(PX - 12, PY - 22, 24, 16);
    ctx.strokeStyle = alfaRenk(AKIM, 0.95); ctx.lineWidth = 3;
    for (const x of [...t1, ...t2]) { ctx.beginPath(); ctx.ellipse(x, Y, 6.5, YR, 0, 0, 7); ctx.stroke(); }
    ctx.fillStyle = "#E6DCCB"; ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2; yuvarlakDikdortgen(ctx, RX0 - 7, YB - 10, RX1 - RX0 + 14, 20, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#47546A"; ctx.fillRect(sx - 6, YB - 20, 12, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(HX, YB); ctx.lineTo(HX + ANH * Math.cos(acik), YB - ANH * Math.sin(acik)); ctx.stroke();
    ctx.fillStyle = "#F5F6F7"; yuvarlakDikdortgen(ctx, GX - 62, GY - 48, 124, 96, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  });
  // birinci devre: akım okları (geleneksel yön: pilin + ucundan çıkar)
  if (a.I1 > 1e-6) {
    for (const [x, y, an] of [[PX, 168, -Math.PI / 2], [112, Y, 0], [XR, 220, Math.PI / 2], [206, YB, Math.PI], [PX, 280, -Math.PI / 2]]) oklu(ctx, x, y, an, AKIM, 11);
  }
  zenginYazi(ctx, "+", PX - 26, PY - 22, { boyut: 26, kalin: true, renk: etema.kuzey, taban: "middle" });
  zenginYazi(ctx, "−", PX - 26, PY + 22, { boyut: 26, kalin: true, renk: etema.guney, taban: "middle" });
  zenginYazi(ctx, "*ε* =", PX + 16, PY - 12, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  zenginYazi(ctx, nicelikTR(s.eps, "V", 0), PX + 16, PY + 12, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  zenginYazi(ctx, "reosta", (RX0 + RX1) / 2, YB + 30, { boyut: YAZI, kalin: true, renk: etema.akimYazi, hiza: "center", taban: "middle" });
  // birinci makaranın alanı (sağa), ikinci makaradan geçen akı: ok uzunluğu ∝ I₁
  const Imax = akim1(12, R_AZ), kal = 1.5 + 3.2 * (a.I1 / Imax);
  if (a.I1 > 1e-6) for (const dy of [-14, 0, 14]) {
    ctx.strokeStyle = alfaRenk(MOR, 0.35 + 0.5 * (a.I1 / Imax)); ctx.lineWidth = kal; ctx.beginPath(); ctx.moveTo(r1 + 8, Y + dy); ctx.lineTo(l2 - 22, Y + dy); ctx.stroke();
    oklu(ctx, (r1 + l2) / 2 + 6, Y + dy, 0, MOR, 7);
  }
  // kutuplar: birinci makara N ucu sağda; ikinci makara Lenz'e göre
  const rozet = (x, y, harf, renk) => { ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fillStyle = alfaRenk(renk, 0.16); ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.6; ctx.stroke(); yazi(ctx, harf, x, y + 1, { kalin: true, hiza: "center", taban: "middle", renk }); };
  if (a.I1 > 1e-6) { rozet(r1 + 22, Y + 56, "N", etema.kuzey); rozet(l1 - 22, Y + 56, "S", etema.guney); }
  if (a.eps !== 0) {
    const solN = a.eps < 0;
    rozet(l2 - 22, Y + 56, solN ? "N" : "S", solN ? etema.kuzey : etema.guney); rozet(r2 + 22, Y + 56, solN ? "S" : "N", solN ? etema.guney : etema.kuzey);
    oklu(ctx, X2, Y - 2, solN ? -Math.PI / 2 : Math.PI / 2, AKIM, 13);                  // ön tel: sol uç N → akım yukarı
  }
  zenginYazi(ctx, "1. makara", X1, Y - YR - 18, { boyut: YAZI, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, `2. makara (*N*₂ = ${s.N2})`, X2, Y - YR - 18, { boyut: YAZI, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  // galvanometre
  const ib = a.eps === 0 ? 0 : Math.max(-1, Math.min(1, -Math.tanh(a.eps / Math.max(Math.abs(s.epsRamp), 1e-9) * 1.2)));
  kadran(ctx, GX, GY + 32, ib, { r: 40 });
  yazi(ctx, "G", GX, GY - 30, { kalin: true, hiza: "center", taban: "middle", renk: SOLUK });
  // alt şerit
  etiket(ctx, `*I*₁ = ${nicelikTR(a.I1, "A", 2)}`, 296, 346, { renk: etema.akimYazi });
  etiket(ctx, `*ε*₂ = ${gerilimMetni(a.eps, 1)}`, 470, 346, { renk: YESIL });
  const lenz = a.calisiyor ? (s.dI > 0 ? "Akı artıyor → 2. makara akıyı azaltan akım verir (iter)" : "Akı azalıyor → 2. makara akıyı koruyan akım verir (çeker)") : "Akım sabit → ΔΦ = 0 → *ε*₂ = 0, ibre sıfırda";
  etiket(ctx, lenz, 10, 378, { renk: a.calisiyor ? etema.akimYazi : SOLUK });
  etiket(ctx, `*ε*₂ = −*N*₂·ΔΦ/Δ*t* = ${gerilimMetni(s.epsRamp, 1)}   (Δ*t* = ${nicelikTR(s.dt, "s", 1)})`, 10, 404, { renk: INK });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const tt = durum.azHareket ? ONCE + 0.5 * s.dt : (durum.t ?? 0) % s.T;
  cizSahne(ctx, w, h, { s, a: anlik(s, tt), tt, lab: durum.lab });
}
