// Elektriksel alan: kaynak yük ve deneme yükü (11. sınıf Elektrik ve Manyetizma, "Elektriksel kuvvet").
// Yalnızca web (Swift karşılığı yok). Serbest mod burada; Deney modu deney/deneyler/electricFieldLab.js ve aynı çizimi kullanır.
// Fizik: kaynak yük Q (noktasal), ondan d uzaktaki P noktası: E = k·Q / d²; P'ye konan küçük artı deneme yükü q₀'a F = q₀·E.
//   E, q₀'a bağlı değildir. k = 9·10⁹ N·m²/C². Birimler: Q nC, d m, q₀ nC → E = 9·Q/d² (N/C), F = q₀·E (nN).
//   [9·10⁹ · 10⁻⁹ = 9; q₀(nC)·E(N/C) = nN]. Kaynak (+) ise alan dışarı, (−) ise içeri; deneme yükü hep (+).
// Görünüş (Enerji ünitesi stili): tahta cetvel, yalıtkan saplı kaynak yük ve deneme yükü 3B laboratuvarda (elektrik3d.js;
//   işaretler 2B); alan çizgileri, oklar, ölçü çizgisi, ölçer ve yazılar 2B. lab yoksa (WebGL yok) aynı çizim 2B.
import { yazi, zenginYazi, ok, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3E, yukKure, yalitkanSap } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const K_ONEMLI = 9;                  // N·m²/C² yerine: Q nC, d m ile E = 9·Q/d² (N/C)
export const K = 9e9;                       // N·m²/C²
export const Q_ARALIK = [1, 8], D_ARALIK = [1, 4], Q0_ARALIK = [1, 4];
/** Varsayılan düzenek (ilk değere göre oran için): Q = 4 nC, d = 2 m, q₀ = 1 nC → E = 9 N/C, F = 9 nN. */
export const VARSAYILAN = { Q: 4, d: 2, q0: 1 };

/** Alan büyüklüğü (N/C); Q nC, d m. Geçersiz girdide null. */
export function alan(Q, d) {
  if (!(Number.isFinite(Q) && Number.isFinite(d)) || d <= 0) return null;
  return (K_ONEMLI * Math.abs(Q)) / (d * d);
}
/** Deneme yüküne etki eden kuvvet (nN); q₀ nC, E N/C. */
export const kuvvet = (q0, E) => (Number.isFinite(q0) && Number.isFinite(E) ? Math.abs(q0) * E : null);
/** SI birimlerinde aynı alan hesabı (C ve m): doğrulama için. */
export const alanSI = (QC, dM) => (K * Math.abs(QC)) / (dM * dM);

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(deger) {
  const Q = sinir(deger.Q, Q_ARALIK, VARSAYILAN.Q), d = sinir(deger.d, D_ARALIK, VARSAYILAN.d), q0 = sinir(deger.q0, Q0_ARALIK, VARSAYILAN.q0);
  const s = deger.isaret === 1 ? -1 : 1;
  const E = alan(Q, d);
  return { Q, d, q0, s, E, F: kuvvet(q0, E) };
}

export const ayarlar = [
  { id: "Q", ad: "Kaynak yük *Q*", min: 1, max: 8, adim: 1, varsayilan: 4, birim: "nC", ondalik: 0 },
  { id: "d", ad: "Uzaklık *d*", min: 1, max: 4, adim: 0.5, varsayilan: 2, birim: "m", ondalik: 1 },
  { id: "q0", ad: "Deneme yükü *q*₀", min: 1, max: 4, adim: 1, varsayilan: 1, birim: "nC", ondalik: 0 },
  { id: "isaret", ad: "Kaynak yükün işareti", tur: "secim", secenekler: ["+", "−"], varsayilan: 0 },
];
export const formuller = [
  "*E* = *k*·*Q* / *d*²",
  "*F* = *q*₀·*E*",
  "*k* = 9·10⁹ N·m²/C²",
  "*Q* nC, *d* m alınınca: *E* = 9·*Q* / *d*² (N/C)",
];

const sayi = (v, o) => sayiTR(v, o);
const ILK_E = alan(VARSAYILAN.Q, VARSAYILAN.d);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Alan *E*", deger: sayi(s.E, 2), birim: "N/C" },
    { ad: "Deneme yüküne etki eden kuvvet *F*", deger: sayi(s.F, 2), birim: "nN" },
    { ad: `Alan, ilk değerin (${sayi(ILK_E, 0)} N/C) kaç katı`, deger: "×" + sayi(s.E / ILK_E, 2), birim: "" },
    { ad: "Alanın yönü", deger: s.s > 0 ? "kaynaktan uzağa" : "kaynağa doğru", birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Kaynak yük ${s.s > 0 ? "artı" : "eksi"} ${nicelikTR(s.Q, "nC", 0)}; ${nicelikTR(s.d, "m", 1)} uzaktaki P noktasında alan ${nicelikTR(s.E, "N/C", 2)}, ${nicelikTR(s.q0, "nC", 0)} deneme yüküne etki eden kuvvet ${nicelikTR(s.F, "nN", 2)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MAVI = etema.guney, KIRMIZI = etema.kuzey, MOR = etema.alan;
const CETVEL_D = 46;          // 3B cetvelin derinliği (ön yüzü z = 0'da, 2B çizgilerle hizalı)
const YAZI = 20;
const M_PX = 100;            // cetvelde 1 m
const X0 = 70;               // cetvelde 0 m = kaynak yükün merkezi; cetvel 0–5 m
const R = 26, R0 = 13;       // kaynak ve deneme yükü yarıçapı (yükle orantılı değil)
const CY = 150;              // yüklerin merkez yüksekliği
const OK_CARPAN = 2.6, OK_EN_COK = 110;   // ok uzunluğu = değer·2,6 px, en çok 110 px
const YE = CY - 46, YF = CY + 46;         // alan oku ve kuvvet oku yükseklikleri

/**
 * Düzeneği çizer. girdi: { Q, d, q0, s, E, F, p, ana, anaRenk, alt, vurgu, lab } (lab: 3B laboratuvar; yoksa 2B)
 *  s: kaynak işareti (+1/−1); p: kuvvet okunun ilerlemesi 0–1 (alan oku hep tam); ana/alt: ölçer metinleri.
 */
export function cizSahne(ctx, w, h, g) {
  const { Q, d, q0, s, E, F } = g, p = g.p ?? 1;
  const xP = X0 + d * M_PX;
  const ink = etema.yazi, soft = etema.ikincil;
  const cK = s > 0 ? KIRMIZI : MAVI;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Cetvel (0–5 m); 3B: tahta cetvel ve üstüne yalıtkan saplarla oturan yükler
  const cy0 = 292, ch = 44;
  const boyutlu = !!g.lab?.ciz(ctx, l3 => {
    l3.kutu(X0 + 2.5 * M_PX, cy0 + ch / 2, -CETVEL_D / 2, 5 * M_PX + 28, ch, CETVEL_D, R3E.tahta, 1, .25);
    for (const [x, r, sg] of [[X0, R, s], [xP, R0, 1]]) { yalitkanSap(l3, x, CY + r - 3, cy0 + 2, { r: 4, taban: 13, renk: 0xcfd7dd }); yukKure(l3, x, CY, r, sg); }
  });
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, X0 - 14, cy0, 5 * M_PX + 28, ch, 6);
    ctx.fillStyle = "#F3EBCF"; ctx.fill(); ctx.strokeStyle = "#B9AE86"; ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.strokeStyle = "#5B5233"; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= 10; i++) {
    const x = X0 + (i * M_PX) / 2, uz = i % 2 === 0 ? 18 : 10;
    ctx.moveTo(x, cy0); ctx.lineTo(x, cy0 + uz);
  }
  ctx.stroke();
  for (let i = 0; i <= 5; i++) yazi(ctx, String(i), X0 + i * M_PX, cy0 + 22, { boyut: YAZI, renk: "#5B5233", hiza: "center", taban: "top" });
  yazi(ctx, "m", X0 + 5 * M_PX + 22, cy0 + 8, { boyut: YAZI, renk: "#5B5233", hiza: "left", taban: "top" });

  // Kaynak çevresinde ince radyal alan çizgileri (sabit sayıda; yön işarete göre)
  ctx.strokeStyle = alfaRenk(MOR, 0.45); ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, c = Math.cos(a), sn = Math.sin(a);
    const r0 = R + 4, r1 = R + 46;
    ctx.beginPath(); ctx.moveTo(X0 + c * r0, CY + sn * r0); ctx.lineTo(X0 + c * r1, CY + sn * r1); ctx.stroke();
    const uc = s > 0 ? r1 : r0, yon = s > 0 ? 1 : -1;   // ok ucu: dışarı ya da içeri
    const bx = X0 + c * uc, by = CY + sn * uc;
    ctx.fillStyle = alfaRenk(MOR, 0.6);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx - yon * (c * 9) + (-sn) * 4.5, by - yon * (sn * 9) + c * 4.5);
    ctx.lineTo(bx - yon * (c * 9) - (-sn) * 4.5, by - yon * (sn * 9) - c * 4.5);
    ctx.closePath(); ctx.fill();
  }

  // Yüklerden cetvele kesikli çizgiler (3B'de yalıtkan saplar aynı işi görür) ve uzaklık ölçü çizgisi
  if (!boyutlu) {
    ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(X0, CY + R); ctx.lineTo(X0, cy0);
    ctx.moveTo(xP, CY + R0); ctx.lineTo(xP, cy0);
    ctx.stroke(); ctx.setLineDash([]);
  }
  const yd = 262, xm = (X0 + xP) / 2;
  ok(ctx, xm, yd, X0, yd, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, xm, yd, xP, yd, { renk: ink, kalinlik: 2.5, hale: false });
  zenginYazi(ctx, "*d* = " + nicelikTR(d, "m", 1), xm, yd - 6, { boyut: YAZI, kalin: true, renk: ink, hiza: "center", taban: "bottom" });

  // Alan oku (mor) ve kuvvet oku (kırmızı): P'den, alanın yönünde
  const yon = s > 0 ? 1 : -1;
  const en = yon < 0 ? Math.min(OK_EN_COK, Math.max(xP - X0 - R - 30, 20)) : OK_EN_COK;   // eksi kaynakta ok kaynağa binmesin
  const uE = Math.min(E * OK_CARPAN, en), uF = Math.min(F * OK_CARPAN, en) * p;
  const kirpildi = E * OK_CARPAN > en || F * OK_CARPAN > en;
  ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
  ctx.beginPath();
  if (boyutlu) { ctx.moveTo(xP, YE); ctx.lineTo(xP, CY - R0 - 2); ctx.moveTo(xP, CY + R0 + 2); ctx.lineTo(xP, YF); } // 3B küreyi kesmesin
  else { ctx.moveTo(xP, YE); ctx.lineTo(xP, YF); }
  ctx.stroke(); ctx.setLineDash([]);
  ok(ctx, xP, YE, xP + yon * uE, YE, { renk: MOR, kalinlik: 5 });
  if (uE > 10) zenginYazi(ctx, "*E*", xP + yon * (uE + 10), YE, { boyut: YAZI, kalin: true, renk: MOR, hiza: yon > 0 ? "left" : "right", taban: "middle" });
  ok(ctx, xP, YF, xP + yon * uF, YF, { renk: etema.kuvvet, kalinlik: 5 });
  if (uF > 10) zenginYazi(ctx, "*F*", xP + yon * (uF + 10), YF, { boyut: YAZI, kalin: true, renk: etema.kuvvet, hiza: yon > 0 ? "left" : "right", taban: "middle" });

  // Yükler: kaynak (işaretli) ve artı deneme yükü P'de
  if (!boyutlu) {
    ctx.beginPath(); ctx.arc(X0, CY, R, 0, Math.PI * 2);
    ctx.fillStyle = alfaRenk(cK, 0.2); ctx.fill(); ctx.strokeStyle = cK; ctx.lineWidth = 4; ctx.stroke();
  }
  yazi(ctx, s > 0 ? "+" : "−", X0, CY + 1, { boyut: 36, kalin: true, renk: boyutlu ? "#FFFFFF" : cK, hiza: "center", taban: "middle" });
  if (!boyutlu) {
    ctx.beginPath(); ctx.arc(xP, CY, R0, 0, Math.PI * 2);
    ctx.fillStyle = alfaRenk(KIRMIZI, 0.2); ctx.fill(); ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 3; ctx.stroke();
  }
  yazi(ctx, "+", xP, CY + 1, { boyut: 24, kalin: true, renk: boyutlu ? "#FFFFFF" : KIRMIZI, hiza: "center", taban: "middle" });
  yazi(ctx, "P", xP - R0 - 6, CY + 2, { boyut: YAZI, kalin: true, renk: ink, hiza: "right", taban: "middle" });

  // Yük etiketleri ve ölçer
  zenginYazi(ctx, `*Q* = ${s > 0 ? "+" : "−"}${nicelikTR(Q, "nC", 0)}`, 12, 22, { boyut: YAZI, kalin: true, renk: cK, taban: "middle" });
  zenginYazi(ctx, `*q*₀ = +${nicelikTR(q0, "nC", 0)}`, w - 12, 22, { boyut: YAZI, kalin: true, renk: KIRMIZI, hiza: "right", taban: "middle" });
  const gx = 170, gy = 4, gw = 300, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 22, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 6, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });

  // Alt not
  const not = kirpildi ? "Oklar kısaltıldı; değerlere bakın." : "Deneme yükü küçük ve artıdır.";
  yazi(ctx, not, w / 2, h - 12, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, {
    ...s, p: 1,
    ana: "*E* = " + nicelikTR(s.E, "N/C", 2), anaRenk: MOR,
    alt: "*F* = *q*₀·*E* = " + nicelikTR(s.F, "nN", 2), lab: durum.lab,
  });
}
