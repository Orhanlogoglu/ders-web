// Düzgün manyetik alanda dönen bobin: akı ve indüksiyon gerilimi (11. sınıf, İndüksiyon akımı; program içi). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/rotatingCoilLab.js ve aynı çizimi kullanır. Devrede PİL YOK: gerilim ibreli bir voltmetreyle okunur.
// Düzenek: eksen sayfaya dik, B sağa. Bobin yandan görünür (doğru parçası); yüzey normali n bobinin düzlemine diktir.
//   θ = ω·t: normal ile alan arasındaki açı; θ = 0'da bobin alana DİK (akı en büyük), n sağı gösterir. Dönüş saat yönünün tersine.
// Fizik: tek sarımın akısı Φ = B·A·cos θ (Φ grafiği ve okuması tek sarım içindir); ε = −N·dΦ/dt = N·B·A·ω·sin θ, ω = 2π·f.
//   ε_maks = N·B·A·ω. Varsayılan (f = 1 dev/s, B = 0,5 T, N = 100, A = 200 cm²): Φ_maks = 0,5·0,02 = 0,01 Wb = 10 mWb;
//   ε_maks = 100·0,5·0,02·2π = 6,283 V. Akı sıfırken (θ = 90°) gerilim en büyük, akı en büyükken (θ = 0) gerilim sıfır.
// Görünüş (Enerji ünitesi stili): bobin (sayfaya dik eksen çevresinde dönen dikdörtgen sarım: ön/arka kenarlar ve uç
//   kesitleri), mil ve voltmetre gövdesi 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab, Deney modunda deneyin lab'ı);
//   alan çizgileri, normal oku, açı yayı, kadran ve ibre, okumalar, grafikler ve yazılar 2B. lab yoksa aynı çizim 2B.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen, ok as okCiz, etiket as etiketHam } from "../anim/cizim.js";
import { etema, R3, dikTel, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { f: 1, B: 0.5, N: 100, A: 200 };
/** Açısal hız (rad/s). */
export const omega = (f) => 2 * Math.PI * f;
/** Tek sarımın akısı (mWb): B T, A cm², θ rad. */
export const aki = (B, A, theta) => B * A * 1e-4 * 1e3 * Math.cos(theta);
/** İndüksiyon gerilimi (V): N·B·A·ω·sin θ. */
export const gerilim = (N, B, A, f, theta) => N * B * A * 1e-4 * omega(f) * Math.sin(theta);
/** En büyük gerilim (V). */
export const gerilimMaks = (N, B, A, f) => N * B * A * 1e-4 * omega(f);
/** Tek sarımın en büyük akısı (mWb). */
export const akiMaks = (B, A) => B * A * 1e-1;

const sinir = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(d) {
  return { f: sinir(d.f, 0.5, 5, 1), B: sinir(d.B, 0.1, 1, 0.5), N: Math.round(sinir(d.N, 50, 500, 100)), A: sinir(d.A, 50, 300, 200) };
}

export const ayarlar = [
  { id: "f", ad: "Dönme sıklığı *f*", min: 0.5, max: 5, adim: 0.5, varsayilan: 1, birim: "dev/s", ondalik: 1 },
  { id: "B", ad: "Manyetik alan *B*", min: 0.1, max: 1, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1 },
  { id: "N", ad: "Sarım sayısı *N*", min: 50, max: 500, adim: 50, varsayilan: 100, ondalik: 0 },
  { id: "A", ad: "Bobinin yüzey alanı *A*", min: 50, max: 300, adim: 10, varsayilan: 200, birim: "cm²", ondalik: 0 },
];
export const zamanli = true;
export const formuller = [
  "Φ = *B*·*A*·cos *θ*",
  "ε = *N*·ΔΦ/Δ*t*  (büyüklük)",
  "ε_maks = *N*·*B*·*A*·*ω*,  *ω* = 2π*f*",
  "Akı sıfırken gerilim en büyük; akı en büyükken gerilim sıfır.",
];

const THETA_DURGUN = Math.PI / 3;                   // Hareketi azalt: dondurulmuş kare
export function anlik(durum) {
  const s = kur(durum.deger), y = durum.yerel;
  if (durum.azHareket) { y.faz = THETA_DURGUN; y.sonT = durum.t; }
  else {
    if (y.faz === undefined || y.sonT === undefined || durum.t < y.sonT) { y.faz = y.faz ?? 0; y.sonT = durum.t; }
    y.faz += omega(s.f) * (durum.t - y.sonT); y.sonT = durum.t;
  }
  const th = y.faz;
  return { s, theta: th, phi: aki(s.B, s.A, th), eps: gerilim(s.N, s.B, s.A, s.f, th), izTheta: ((th % (4 * Math.PI)) + 4 * Math.PI) % (4 * Math.PI) };
}

export function okumalar(deger, _t, durum) {
  const a = anlik(durum ?? { deger, yerel: {}, t: 0, azHareket: false });
  const s = a.s, deg = ((a.theta * 180 / Math.PI) % 360 + 360) % 360;
  return [
    { ad: "Dönme açısı *θ*", deger: sayiTR(deg, 0), birim: "°" },
    { ad: "Anlık akı Φ (tek sarım)", deger: sayiTR(a.phi, 2), birim: "mWb" },
    { ad: "Anlık gerilim ε", deger: sayiTR(a.eps, 2), birim: "V" },
    { ad: "En büyük gerilim ε_maks", deger: sayiTR(gerilimMaks(s.N, s.B, s.A, s.f), 2), birim: "V" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${s.N} sarımlı, ${nicelikTR(s.A, "cm²", 0)} alanlı bobin ${nicelikTR(s.B, "T", 1)} düzgün alanda ${nicelikTR(s.f, "dev/s", 1)} ile dönüyor; en büyük gerilim ${nicelikTR(gerilimMaks(s.N, s.B, s.A, s.f), "V", 2)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, KIRMIZI = etema.kuvvet, INK = etema.yazi, IKINCIL = etema.ikincil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const DERIN = 34;                                    // 3B bobinin sayfaya dik yarı derinliği
const CX = 180, CY = 128, YARI = 78;

function grafik(ctx, x0, y0, w, h, baslik, sag, fn, th, tamEgri, vMax, ustEtiket, renk) {
  const gx = x0 + 56, gw = w - 64, gy = y0 + 24, gh = h - 28;
  const X = (a) => gx + (a / (4 * Math.PI)) * gw, Y = (v) => gy + gh / 2 - (v / vMax) * (gh / 2);
  yazi(ctx, baslik, x0 + 4, y0 + 10, { boyut: 20, kalin: true, renk, taban: "middle" });
  yazi(ctx, sag, x0 + w - 4, y0 + 10, { boyut: 20, hiza: "right", taban: "middle", renk: IKINCIL });
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(gx, gy, gw, gh); ctx.strokeStyle = alfaRenk(IKINCIL, 0.45); ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh);
  ctx.strokeStyle = alfaRenk(INK, 0.2); ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(gx, Y(vMax)); ctx.lineTo(gx + gw, Y(vMax)); ctx.moveTo(gx, Y(-vMax)); ctx.lineTo(gx + gw, Y(-vMax)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, Y(0)); ctx.lineTo(gx + gw, Y(0)); ctx.stroke();
  const yol = (son, n) => { ctx.beginPath(); for (let k = 0; k <= n; k++) { const a = (son * k) / n; const px = X(a), py = Y(fn(a)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
  ctx.lineJoin = "round"; ctx.strokeStyle = alfaRenk(renk, 0.22); ctx.lineWidth = 3; yol(4 * Math.PI, 160);
  ctx.strokeStyle = renk; ctx.lineWidth = 3.5; yol(th, Math.max(2, Math.ceil(th / (4 * Math.PI) * 160)));
  ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(X(th), Y(fn(th)), 5.5, 0, 7); ctx.fill();
  const gri = { boyut: 20, hiza: "right", taban: "middle", renk: IKINCIL };
  yazi(ctx, ustEtiket, gx - 4, Y(vMax), gri); yazi(ctx, "0", gx - 4, Y(0), gri); yazi(ctx, "−" + ustEtiket, gx - 4, Y(-vMax), gri);
}
const biçim = (v) => sayiTR(v, v < 10 ? 2 : v < 100 ? 1 : 0);

/** g: { theta, izTheta, N, B, A, f, baslik?, ana?, ana2?, alt?, vurgu?, durumYazi? } */
export function cizSahne(ctx, w, h, g) {
  const th = ((g.theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), c = Math.cos(th), s = Math.sin(th);
  const phi = aki(g.B, g.A, th), eps = gerilim(g.N, g.B, g.A, g.f, th), eMaks = gerilimMaks(g.N, g.B, g.A, g.f), pMaks = akiMaks(g.B, g.A);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  // Alan çizgileri (sağa)
  ctx.strokeStyle = alfaRenk(MOR, 0.6); ctx.fillStyle = alfaRenk(MOR, 0.6); ctx.lineWidth = 2.5;
  for (let y = 44; y <= 212; y += 28) {
    ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(352, y); ctx.stroke();
    for (const x of [70, 290]) { ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x - 5, y - 6); ctx.lineTo(x - 5, y + 6); ctx.closePath(); ctx.fill(); }
  }
  // Bobin (yandan görünüş): düzlem doğrultusu (sin θ, cos θ); yüzey normali n = (cos θ, −sin θ)
  const ux = s, uy = c, nx = c, ny = -s;
  const gx = 372, gw = w - gx - 8, by = 102, bh = 92;
  const boyutlu = g.lab?.ciz(ctx, l3 => {
    const A = [CX - ux * YARI, CY - uy * YARI], B = [CX + ux * YARI, CY + uy * YARI];
    for (const z of [-DERIN, DERIN]) l3.boru(A[0], A[1], B[0], B[1], z, 4.5, R3.bakir, 1, .75);
    for (const [x, y] of [A, B]) dikTel(l3, x, y, { r: 7, z0: -DERIN, z1: DERIN, renk: R3.bakir });
    dikTel(l3, CX, CY, { r: 4, z0: -DERIN - 24, z1: DERIN + 6, renk: 0x8d969f });
    yuvarlakKutu(l3, gx + gw / 2, by + bh / 2, gw, bh, 10, 22, 0xe9edf0, { z: -6, parlak: .3 });
  });
  if (!boyutlu) {
    ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(CX - ux * YARI, CY - uy * YARI); ctx.lineTo(CX + ux * YARI, CY + uy * YARI); ctx.stroke();
    ctx.strokeStyle = AKIM; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(CX - ux * YARI, CY - uy * YARI); ctx.lineTo(CX + ux * YARI, CY + uy * YARI); ctx.stroke();
    for (const sg of [-1, 1]) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(CX + sg * ux * YARI, CY + sg * uy * YARI, 7, 0, 7); ctx.fill(); }
  }
  // normal oku ve açı yayı
  okCiz(ctx, CX, CY, CX + nx * 66, CY + ny * 66, { renk: KIRMIZI, kalinlik: 4 });
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(CX, CY, 34, -th, 0, false); ctx.stroke();
  if (!boyutlu) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(CX, CY, 6, 0, 7); ctx.fill(); }
  zenginYazi(ctx, "*n*", CX + nx * 84, CY + ny * 84, { boyut: 20, kalin: true, renk: KIRMIZI, hiza: "center", taban: "middle" });
  etiket(ctx, `θ = ${sayiTR(th * 180 / Math.PI, 0)}°`, 62, 20, { sinirW: 360 });
  etiket(ctx, "B →", 316, 20, { sinirW: 360, renk: MOR });
  etiket(ctx, `${g.N} sarım, ${sayiTR(g.A, 0)} cm²`, 250, 217, { sinirW: 360, kalin: false, boyut: 20 });
  // sağ sütun: okumalar
  yuvarlakDikdortgen(ctx, gx, 6, gw, 88, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana ?? `ε = ${nicelikTR(eps, "V", 2)}`, gx + gw / 2, 28, { boyut: 24, kalin: true, renk: AKIM, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.ana2 ?? `Φ = ${nicelikTR(phi, "mWb", 2)}`, gx + gw / 2, 58, { boyut: 22, kalin: true, renk: MOR, hiza: "center", taban: "middle" });
  yazi(ctx, g.alt ?? "tek sarımın akısı", gx + gw / 2, 81, { boyut: 20, renk: IKINCIL, hiza: "center", taban: "middle" });
  // voltmetre (ibre): ε/ε_maks
  const px = gx + gw / 2, py = by + bh - 8;
  if (boyutlu) { yuvarlakDikdortgen(ctx, gx + 8, by + 7, gw - 16, bh - 12, 7); ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); }
  else { yuvarlakDikdortgen(ctx, gx, by, gw, bh, 10); ctx.fillStyle = "#F5F6F7"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(gx + 3, by + 3, gw - 6, bh - 6); ctx.clip();
  ctx.lineWidth = 2.5; ctx.strokeStyle = alfaRenk(INK, 0.6); ctx.beginPath(); ctx.arc(px, py, 70, -Math.PI / 2 - 1.1, -Math.PI / 2 + 1.1); ctx.stroke();
  for (let k = -2; k <= 2; k++) { const t = -Math.PI / 2 + k * 0.55, Lk = k === 0 ? 14 : 8; ctx.beginPath(); ctx.moveTo(px + 70 * Math.cos(t), py + 70 * Math.sin(t)); ctx.lineTo(px + (70 - Lk) * Math.cos(t), py + (70 - Lk) * Math.sin(t)); ctx.stroke(); }
  const t = -Math.PI / 2 + (eps / eMaks) * 1.1;
  ctx.lineWidth = 5; ctx.strokeStyle = KIRMIZI; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 66 * Math.cos(t), py + 66 * Math.sin(t)); ctx.stroke();
  ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
  yazi(ctx, "voltmetre", gx + 8, by + bh - 6, { boyut: 20, renk: IKINCIL, taban: "bottom" });
  // vurgu satırı
  const durum = g.durumYazi ?? (Math.abs(c) < 0.12 ? "Φ ≈ 0: ε en büyük" : Math.abs(s) < 0.12 ? "Φ en büyük: ε ≈ 0" : "");
  if (durum) yazi(ctx, durum, gx + gw / 2, 216, { boyut: 20, kalin: true, renk: Math.abs(c) < 0.12 ? AKIM : MOR, hiza: "center", taban: "middle" });
  // grafikler: faz ekseninde (2 tur), t cinsinden etiket
  const T2 = 2 / g.f;
  grafik(ctx, 6, 236, 306, 180, "Φ–t (mWb)", `0–${sayiTR(T2, 1)} s`, (a) => aki(g.B, g.A, a), g.izTheta, null, pMaks, biçim(pMaks), MOR);
  grafik(ctx, 326, 236, 306, 180, "ε–t (V)", `0–${sayiTR(T2, 1)} s`, (a) => gerilim(g.N, g.B, g.A, g.f, a), g.izTheta, null, eMaks, biçim(eMaks), AKIM);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const a = anlik(durum), s = a.s;
  cizSahne(ctx, w, h, { ...s, theta: a.theta, izTheta: a.izTheta, lab: durum.lab });
}
