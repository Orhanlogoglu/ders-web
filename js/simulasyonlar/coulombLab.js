// Coulomb kuvveti: iki noktasal yük (11. sınıf Elektrik ve Manyetizma, "Elektriksel kuvvet").
// Yalnızca web (Swift karşılığı yok). Serbest mod burada; Deney modu deney/deneyler/coulombLab.js ve aynı çizimi kullanır.
// Fizik: F = k·q₁·q₂ / d², k = 9·10⁹ N·m²/C². Birimler öğretim için temiz: yük μC, uzaklık cm; bu birimlerle
//   F = 90·q₁·q₂ / d²  (N; q μC, d cm)   [9·10⁹ · 10⁻¹² / 10⁻⁴ = 90].
// Aynı işaretli yükler iter, zıt işaretliler çeker; iki yüke uygulanan kuvvetler eşit büyüklükte, zıt yönlüdür (etki–tepki).
// Görünüş (Enerji ünitesi stili): tahta cetvel, yalıtkan saplı yüklü küreler 3B laboratuvarda (elektrik3d.js; işaretler 2B);
//   cetvel çizgileri, oklar, ölçü çizgisi, ölçer ve yazılar 2B. lab yoksa (WebGL yok) aynı çizim 2B.
import { yazi, zenginYazi, ok, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3E, yukKure, yalitkanSap } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
/** Coulomb sabiti, μC ve cm birimlerinde (N·cm²/μC²). */
export const K_ONEMLI = 90;
export const K = 9e9;                       // N·m²/C²
export const Q_ARALIK = [1, 5], D_ARALIK = [1, 6];
/** Varsayılan düzenek (ilk değere göre oran için): q₁ = 1 μC, q₂ = 2 μC, d = 3 cm → 20 N. */
export const VARSAYILAN = { q1: 1, q2: 2, d: 3 };

/** Kuvvetin büyüklüğü (N); q μC, d cm. Geçersiz girdide null. */
export function kuvvet(q1, q2, d) {
  if (!(Number.isFinite(q1) && Number.isFinite(q2) && Number.isFinite(d)) || d <= 0) return null;
  return (K_ONEMLI * Math.abs(q1) * Math.abs(q2)) / (d * d);
}
/** SI birimlerinde aynı hesap (C ve m): doğrulama için. */
export const kuvvetSI = (q1C, q2C, dM) => (K * Math.abs(q1C) * Math.abs(q2C)) / (dM * dM);
/** "itme" (aynı işaret) ya da "çekme" (zıt işaret). */
export const etkilesim = (isaret1, isaret2) => (isaret1 * isaret2 > 0 ? "itme" : "çekme");

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(deger) {
  const q1 = sinir(deger.q1, Q_ARALIK, VARSAYILAN.q1), q2 = sinir(deger.q2, Q_ARALIK, VARSAYILAN.q2), d = sinir(deger.d, D_ARALIK, VARSAYILAN.d);
  const s1 = deger.isaret1 === 1 ? -1 : 1, s2 = deger.isaret2 === 1 ? -1 : 1;
  return { q1, q2, d, s1, s2, F: kuvvet(q1, q2, d), tur: etkilesim(s1, s2) };
}

export const ayarlar = [
  { id: "q1", ad: "Yük *q*₁", min: 1, max: 5, adim: 1, varsayilan: 1, birim: "μC", ondalik: 0 },
  { id: "q2", ad: "Yük *q*₂", min: 1, max: 5, adim: 1, varsayilan: 2, birim: "μC", ondalik: 0 },
  { id: "d", ad: "Uzaklık *d*", min: 1, max: 6, adim: 0.5, varsayilan: 3, birim: "cm", ondalik: 1 },
  { id: "isaret1", ad: "Birinci yükün işareti", tur: "secim", secenekler: ["+", "−"], varsayilan: 0 },
  { id: "isaret2", ad: "İkinci yükün işareti", tur: "secim", secenekler: ["+", "−"], varsayilan: 0 },
];
export const formuller = [
  "*F* = *k*·*q*₁·*q*₂ / *d*²",
  "*k* = 9·10⁹ N·m²/C²",
  "*q* μC, *d* cm alınınca: *F* = 90·*q*₁·*q*₂ / *d*² (N)",
];

const sayi = (v, o) => sayiTR(v, o);
export function okumalar(deger) {
  const s = kur(deger);
  const oran = s.F / kuvvet(VARSAYILAN.q1, VARSAYILAN.q2, VARSAYILAN.d);
  return [
    { ad: "Kuvvet *F*", deger: sayi(s.F, 2), birim: "N" },
    { ad: "Etkileşim", deger: s.tur, birim: "" },
    { ad: "İlk değere göre (20 N) kuvvet", deger: "×" + sayi(oran, 2), birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `İki noktasal yük cetvel üzerinde ${nicelikTR(s.d, "cm", 1)} arayla duruyor; kuvvet ${nicelikTR(s.F, "N", 2)}, ${s.tur}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MAVI = etema.guney, KIRMIZI = etema.kuzey;
const CETVEL_D = 46;          // 3B cetvelin derinliği (ön yüzü z = 0'da, 2B çizgilerle hizalı)
const YAZI = 20;
const CM_PX = 64;            // cetvelde 1 cm
const CETVEL_X0 = 64;        // cetvelde 0 cm'nin yeri; cetvel 0–8 cm
const R = 26;                // küre yarıçapı (yükle orantılı değil)
const CY = 168;              // kürelerin merkez yüksekliği
const OK_CARPAN = 2.4, OK_EN_COK = 100, OK_EN_AZ = 0;   // ok uzunluğu = F·2,4 px, en çok 100 px

/**
 * Düzeneği çizer. girdi: { q1, q2, d, s1, s2, F, p, gosterge, tur, lab } (lab: 3B laboratuvar; yoksa 2B)
 *  F: oklar için gerçek kuvvet (N); p: okların ilerlemesi 0–1; gosterge: ölçerin metni ("20 N" ya da "—" / "…");
 *  tur: "itme" | "çekme" | null (ölçüm yokken).
 */
export function cizSahne(ctx, w, h, g) {
  const { q1, q2, d, s1, s2, F } = g, p = g.p ?? 1;
  const merkez = CETVEL_X0 + 4 * CM_PX;
  const x1 = merkez - (d / 2) * CM_PX, x2 = merkez + (d / 2) * CM_PX;
  const ink = etema.yazi, soft = etema.ikincil;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Cetvel (0–8 cm); 3B: tahta cetvel ve üstüne yalıtkan saplarla oturan küreler
  const cy0 = 292, ch = 44;
  const boyutlu = !!g.lab?.ciz(ctx, l3 => {
    l3.kutu(CETVEL_X0 + 4 * CM_PX, cy0 + ch / 2, -CETVEL_D / 2, 8 * CM_PX + 28, ch, CETVEL_D, R3E.tahta, 1, .25);
    for (const [x, s] of [[x1, s1], [x2, s2]]) { yalitkanSap(l3, x, CY + R - 4, cy0 + 2, { r: 4, taban: 13, renk: 0xcfd7dd }); yukKure(l3, x, CY, R, s); }
  });
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, CETVEL_X0 - 14, cy0, 8 * CM_PX + 28, ch, 6);
    ctx.fillStyle = "#F3EBCF"; ctx.fill(); ctx.strokeStyle = "#B9AE86"; ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.strokeStyle = "#5B5233"; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= 16; i++) {
    const x = CETVEL_X0 + (i * CM_PX) / 2, uz = i % 2 === 0 ? 18 : 10;
    ctx.moveTo(x, cy0); ctx.lineTo(x, cy0 + uz);
  }
  ctx.stroke();
  for (let i = 0; i <= 8; i++) yazi(ctx, String(i), CETVEL_X0 + i * CM_PX, cy0 + 22, { boyut: YAZI, renk: "#5B5233", hiza: "center", taban: "top" });
  yazi(ctx, "cm", CETVEL_X0 + 8 * CM_PX + 10, cy0 + 8, { boyut: YAZI, renk: "#5B5233", hiza: "left", taban: "top" });

  // Küreden cetvele kesikli çizgiler (3B'de yalıtkan saplar aynı işi görür) ve ölçü çizgisi (d)
  if (!boyutlu) {
    ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (const x of [x1, x2]) { ctx.moveTo(x, CY + R); ctx.lineTo(x, cy0); }
    ctx.stroke(); ctx.setLineDash([]);
  }
  const yd = 262;
  ok(ctx, merkez, yd, x1, yd, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, merkez, yd, x2, yd, { renk: ink, kalinlik: 2.5, hale: false });
  zenginYazi(ctx, "*d* = " + nicelikTR(d, "cm", 1), merkez, yd - 6, { boyut: YAZI, kalin: true, renk: ink, hiza: "center", taban: "bottom" });

  // Kuvvet okları (küre başına bir satır: 1. küre üstte, 2. küre altta)
  const uz = Math.min(Math.max(F * OK_CARPAN, OK_EN_AZ), OK_EN_COK) * p;
  const kirpildi = F * OK_CARPAN > OK_EN_COK;
  const itme = g.tur === "itme";
  if (g.tur) {
    const yA = CY - R - 24, yB = CY + R + 24;
    // 1. küre sola (itme) ya da sağa (çekme); 2. küre tersi.
    const yon1 = itme ? -1 : 1;
    ok(ctx, x1, yA, x1 + yon1 * uz, yA, { renk: etema.kuvvet, kalinlik: 5 });
    ok(ctx, x2, yB, x2 - yon1 * uz, yB, { renk: etema.kuvvet, kalinlik: 5 });
    if (uz > 10) {
      const e1 = x1 + yon1 * uz, e2 = x2 - yon1 * uz;
      zenginYazi(ctx, "*F*₁", e1 + yon1 * 10, yA, { boyut: YAZI, kalin: true, renk: etema.kuvvet, hiza: yon1 < 0 ? "right" : "left", taban: "middle" });
      zenginYazi(ctx, "*F*₂", e2 - yon1 * 10, yB, { boyut: YAZI, kalin: true, renk: etema.kuvvet, hiza: yon1 < 0 ? "left" : "right", taban: "middle" });
    }
  }

  // Küreler
  for (const [x, q, s, ad] of [[x1, q1, s1, "1"], [x2, q2, s2, "2"]]) {
    const c = s > 0 ? KIRMIZI : MAVI;
    if (!boyutlu) { ctx.beginPath(); ctx.arc(x, CY, R, 0, Math.PI * 2); ctx.fillStyle = alfaRenk(c, 0.2); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.stroke(); }
    yazi(ctx, s > 0 ? "+" : "−", x, CY + 1, { boyut: 36, kalin: true, renk: boyutlu ? "#FFFFFF" : c, hiza: "center", taban: "middle" });
  }
  // Yük etiketleri (sol üst: q₁, sağ üst: q₂) ve kuvvet ölçer
  const t1 = `*q*₁ = ${s1 > 0 ? "+" : "−"}${nicelikTR(q1, "μC", 0)}`, t2 = `*q*₂ = ${s2 > 0 ? "+" : "−"}${nicelikTR(q2, "μC", 0)}`;
  zenginYazi(ctx, t1, 12, 22, { boyut: YAZI, kalin: true, renk: s1 > 0 ? KIRMIZI : MAVI, taban: "middle" });
  zenginYazi(ctx, t2, w - 12, 22, { boyut: YAZI, kalin: true, renk: s2 > 0 ? KIRMIZI : MAVI, hiza: "right", taban: "middle" });
  // Kuvvet ölçer
  const gx = 170, gy = 6, gw = 300, gh = 62;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, "*F* = " + g.gosterge, gx + gw / 2, gy + 24, { boyut: 28, kalin: true, renk: g.tur ? etema.kuvvet : ink, hiza: "center", taban: "middle" });
  yazi(ctx, g.tur ? (itme ? "itme: yükler birbirini iter" : "çekme: yükler birbirini çeker") : "kuvvet ölçer", gx + gw / 2, gy + gh - 8, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });

  // Alt not
  const not = kirpildi && g.tur ? "Oklar kısaltıldı; kuvvet ölçere bakın." : "Kuvvetler eşit büyüklükte, zıt yönlü.";
  yazi(ctx, not, w / 2, h - 12, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, p: 1, gosterge: nicelikTR(s.F, "N", 2), tur: s.tur, lab: durum.lab });
}
