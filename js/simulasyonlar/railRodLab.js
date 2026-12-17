// Raylar üzerinde kayan iletken çubuk: hareket emk'sı (11. sınıf, İndüksiyon akımı; program içi: hareketli çubuk). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/railRodLab.js ve aynı çizimi kullanır.
// Düzenek: yatay, direnci önemsiz iki ray; sol uçta direnç R; raylar arasında ℓ uzunluğunda çubuk sabit v hızıyla kayar.
//   Düzgün B tüm bölgede sayfaya giren (⊗) ya da sayfadan çıkan (⊙) yöndedir. Çubuk, direnç ve raylar kapalı çerçevedir.
// Fizik: çerçevenin alanı A = ℓ·x (x: çubuğun dirençten uzaklığı), Φ = B·ℓ·x; ΔΦ = B·ℓ·Δx = B·ℓ·v·Δt  →  |ε| = ΔΦ/Δt = B·ℓ·v.
//   I = ε / R;  çubuğa etkiyen manyetik kuvvet F = B·I·ℓ = B²·ℓ²·v / R, harekete ZIT (Lenz);  sabit hız için dış kuvvet F_dış = F.
//   P = ε·I = F·v (dış kuvvetin gücü direncin ısıtma gücüne eşit).
// Yön (x sağa, y yukarı, z okuyucuya; ⊗ = −z): + yük için q·v×B; ⊗ ve çubuk sağa → v×B = x̂×(−ẑ) = +ŷ → çubukta akım YUKARI, çerçevede saat yönünün tersi.
//   Genel: akım yukarı ⇔ (B yönü işareti)·(v yönü işareti) > 0 (⊗: +1, sağ: +1). Akım yukarıysa çubuğun üst ucu (+), alt ucu (−) kutuptur.
// Sayı örneği (varsayılan): B = 0,5 T, ℓ = 0,8 m, v = 2 m/s, R = 2 Ω → ε = 0,80 V, I = 0,40 A, F = 0,16 N, P = 0,32 W, 1 s'de ΔΦ = 0,80 Wb.
// Görünüş (Enerji ünitesi stili): raylar, çubuk ve direnç 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); alan işaretleri, oklar,
//   etiketler 2B. Animasyon yavaşlatılmıştır (çubuk ekranda 48·v px/s); okumalar gerçek v'ye göredir.
import { zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, kablo } from "../anim/elektrik3d.js";
import { YAZI, sinir, vektor, oklu, zemin, olcer, etiket, govde, alanIzgarasi } from "./induksiyonOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { B: 0.5, l: 0.8, v: 2, R: 2, yonB: 0, yonV: 0 };
export const ARALIK = { B: [0.2, 1], l: [0.4, 1.2], v: [1, 5], R: [1, 10] };
/** Hareket emk'sı (V): ε = B·ℓ·v. */
export const emk = (B, l, v) => B * l * v;
/** Akım (A). */
export const akim = (eps, R) => eps / R;
/** Çubuğa etkiyen manyetik kuvvet (N): F = B·I·ℓ = B²ℓ²v/R. */
export const kuvvet = (B, l, v, R) => (B * B * l * l * v) / R;
/** Δt sürede akı değişimi (Wb): ΔΦ = B·ℓ·v·Δt. */
export const akiDegisimi = (B, l, v, dt) => B * l * v * dt;

export function kur(d) {
  const s = {
    B: sinir(d.B, ARALIK.B, VARSAYILAN.B), l: sinir(d.l, ARALIK.l, VARSAYILAN.l), v: sinir(d.v, ARALIK.v, VARSAYILAN.v), R: sinir(d.R, ARALIK.R, VARSAYILAN.R),
    sB: d.yonB === 1 ? -1 : 1, sv: d.yonV === 1 ? -1 : 1,
  };
  s.eps = emk(s.B, s.l, s.v); s.I = akim(s.eps, s.R); s.F = kuvvet(s.B, s.l, s.v, s.R); s.P = s.eps * s.I;
  s.dPhi = akiDegisimi(s.B, s.l, s.v, 1);
  s.yukari = s.sB * s.sv > 0;                       // çubukta akım yukarı mı (çerçevede saat yönünün tersi)
  s.alanBuyuyor = s.sv > 0;                         // sağa giderken çerçeve alanı büyür
  return s;
}

export const ayarlar = [
  { id: "B", ad: "Manyetik alan *B*", min: 0.2, max: 1, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1 },
  { id: "l", ad: "Çubuğun boyu ℓ", min: 0.4, max: 1.2, adim: 0.1, varsayilan: 0.8, birim: "m", ondalik: 1 },
  { id: "v", ad: "Çubuğun hızı *v*", min: 1, max: 5, adim: 0.5, varsayilan: 2, birim: "m/s", ondalik: 1 },
  { id: "R", ad: "Direnç *R*", min: 1, max: 10, adim: 1, varsayilan: 2, birim: "Ω", ondalik: 0 },
  { id: "yonB", ad: "Manyetik alan yönü", tur: "secim", secenekler: ["içe (⊗)", "dışa (⊙)"], varsayilan: 0 },
  { id: "yonV", ad: "Çubuğun hareketi", tur: "secim", secenekler: ["sağa", "sola"], varsayilan: 0 },
];
export const zamanli = true;
export const formuller = [
  "ΔΦ = *B*·ℓ·Δ*x*  →  *ε* = ΔΦ/Δ*t* = *B*·ℓ·*v*",
  "*I* = *ε* / *R*",
  "*F*ₘ = *B*·*I*·ℓ = *B*²·ℓ²·*v* / *R*  (harekete zıt)",
  "Sabit hız: *F*dış = *F*ₘ;  *P* = *ε*·*I* = *F*·*v*",
  "Lenz: akı artıyorsa akım akıyı azaltacak yönde döner.",
];

export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "İndüksiyon gerilimi *ε* = *B*·ℓ·*v*", deger: sayiTR(s.eps, 2), birim: "V" },
    { ad: "Akım *I* = *ε*/*R*", deger: sayiTR(s.I, 2), birim: "A" },
    { ad: "Manyetik kuvvet *F* = *B*·*I*·ℓ", deger: sayiTR(s.F, 3), birim: "N" },
    { ad: "1 s'de akı değişimi ΔΦ", deger: sayiTR(s.dPhi, 2), birim: "Wb" },
    { ad: "Akım yönü (çerçevede)", deger: s.yukari ? "saat yönünün tersi" : "saat yönü", birim: "" },
    { ad: "Çubuğun + ucu", deger: s.yukari ? "üst" : "alt", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${s.sB > 0 ? "Sayfaya giren" : "Sayfadan çıkan"} ${nicelikTR(s.B, "T", 1)} alanda ${nicelikTR(s.l, "m", 1)} boyundaki çubuk raylar üzerinde ${s.sv > 0 ? "sağa" : "sola"} ${nicelikTR(s.v, "m/s", 1)} hızla gidiyor; gerilim ${nicelikTR(s.eps, "V", 2)}, akım ${nicelikTR(s.I, "A", 2)}, manyetik kuvvet harekete zıt ${nicelikTR(s.F, "N", 3)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, KUV = etema.kuvvet, HIZ = etema.hiz, INK = etema.yazi, SOLUK = etema.ikincil;
const DIS = "#1B7A3A";                                  // dış kuvvet
export const PX_M = 120;                                // ℓ: 1 m = 120 px (dikey)
export const X_RAY0 = 84, X_RAY1 = 598, X_BAS = 196, X_SON = 568, SURAT = 48;   // ray uçları; çubuğun başlangıç/bitiş x'i; px/s per (m/s)
export const Y_ORTA = 186;

/** Çubuğun ekran konumu: azalan t için tekrar eden koşu. frac 0…1 (koşu ilerlemesi). */
export const cubukX = (sv, frac) => (sv > 0 ? X_BAS + (X_SON - X_BAS) * frac : X_SON - (X_SON - X_BAS) * frac);
export const kosuSuresi = (v) => (X_SON - X_BAS) / (SURAT * v);

/** g: model alanları + { frac (0…1), ana, alt, anaRenk, vurgu, lab }. */
export function cizSahne(ctx, w, h, g) {
  const lp = g.l * PX_M, yU = Y_ORTA - lp / 2, yA = Y_ORTA + lp / 2, xr = cubukX(g.sv, g.frac ?? 0.5);
  const xd = X_RAY0 + 36;                               // direnç sütunu
  ctx.save();
  zemin(ctx, w, h);
  // alan bölgesi
  yuvarlakDikdortgen(ctx, 14, 52, w - 28, 276, 12); ctx.fillStyle = alfaRenk(MOR, 0.06); ctx.fill(); ctx.strokeStyle = alfaRenk(MOR, 0.3); ctx.lineWidth = 1.5; ctx.stroke();
  alanIzgarasi(ctx, 44, 74, w - 44, 316, 11, 4, g.sB, { atla: (x, y) => y > yU - 12 && y < yA + 12 && x > X_RAY0 - 12 && x < X_RAY1 + 8 });
  // çerçeve içi (akıyı gösteren) açık dolgu: direnç ile çubuk arası
  ctx.fillStyle = alfaRenk(AKIM, 0.07); ctx.fillRect(xd, yU, xr - xd, lp);
  const ust = g.yukari;                                  // çubukta akım yukarı
  govde(ctx, g.lab, (l) => {
    l.kutu((X_RAY0 + X_RAY1) / 2, yU, 0, X_RAY1 - X_RAY0, 7, 12, R3.celik, 1, 0.6);
    l.kutu((X_RAY0 + X_RAY1) / 2, yA, 0, X_RAY1 - X_RAY0, 7, 12, R3.celik, 1, 0.6);
    kablo(l, [[xd, yU], [xd, yU + lp * 0.18]], { r: 2.4, renk: R3.kablo }); kablo(l, [[xd, yA - lp * 0.18], [xd, yA]], { r: 2.4, renk: R3.kablo });
    l.kutu(xd, Y_ORTA, 0, 22, lp * 0.64, 18, 0xe6dccb, 1, 0.3);
    l.sil(xr, Y_ORTA, 5, 5.5, lp + 22, R3.bakir, 1, 0.8);
  }, () => {
    ctx.strokeStyle = "#56657A"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(X_RAY0, yU); ctx.lineTo(X_RAY1, yU); ctx.moveTo(X_RAY0, yA); ctx.lineTo(X_RAY1, yA); ctx.stroke();
    ctx.fillStyle = "#E6DCCB"; ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2; yuvarlakDikdortgen(ctx, xd - 11, Y_ORTA - lp * 0.32, 22, lp * 0.64, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#B87333"; ctx.lineWidth = 2; for (let y = Y_ORTA - lp * 0.3; y < Y_ORTA + lp * 0.3; y += 8) { ctx.beginPath(); ctx.moveTo(xd - 9, y); ctx.lineTo(xd + 9, y + 4); ctx.stroke(); }
    ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(xr, yU - 11); ctx.lineTo(xr, yA + 11); ctx.stroke();
    ctx.strokeStyle = "#8A4F1F"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xr, yU - 11); ctx.lineTo(xr, yA + 11); ctx.stroke();
  });
  ctx.strokeStyle = "#B87333"; ctx.lineWidth = 2; ctx.beginPath();
  for (let k = 0; k <= 8; k++) { const y = Y_ORTA - lp * 0.28 + (k * lp * 0.56) / 8; ctx.lineTo(xd + (k % 2 ? 8 : -8) * (k === 0 || k === 8 ? 0 : 1), y); } ctx.stroke();
  zenginYazi(ctx, "*R*", xd + 19, Y_ORTA, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  // akım okları (geleneksel yön); ε = 0 ise çizilmez
  if (g.I > 1e-9) {
    const d = ust ? 1 : -1;                              // +1: saat yönünün tersi (çubukta yukarı)
    const xm = (xd + xr) / 2;
    oklu(ctx, xr, Y_ORTA, d > 0 ? -Math.PI / 2 : Math.PI / 2, AKIM, 11);
    oklu(ctx, xm, yU, d > 0 ? Math.PI : 0, AKIM, 11);
    oklu(ctx, xm, yA, d > 0 ? 0 : Math.PI, AKIM, 11);
    oklu(ctx, xd - 18, Y_ORTA, d > 0 ? Math.PI / 2 : -Math.PI / 2, AKIM, 11);
  }
  // çubuğun uç kutupları
  const tutucu = (y, yazi, renk) => { ctx.beginPath(); ctx.arc(xr + 20, y, 13, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke(); zenginYazi(ctx, yazi, xr + 20, y + 1, { boyut: 22, kalin: true, renk, hiza: "center", taban: "middle" }); };
  tutucu(yU - 4, ust ? "+" : "−", ust ? etema.kuzey : etema.guney); tutucu(yA + 4, ust ? "−" : "+", ust ? etema.guney : etema.kuzey);
  // hız ve kuvvet okları (çubuğun altında, sütun halinde)
  const sv = g.sv, yy = yA + 28;
  const Lv = 24 + 9 * g.v, Lf = 22 + 38 * Math.sqrt(Math.min(1, g.F / 1.5));
  const satir = (y, uz, yon, renk, ad) => {
    vektor(ctx, xr, y, xr + yon * uz, y, renk, 5, 12);
    etiket(ctx, ad, xr - yon * 8, y, { renk, hiza: yon > 0 ? "right" : "left" });
  };
  satir(yy, Lv, sv, HIZ, "*v*");
  satir(yy + 28, Lf, -sv, KUV, "*F*ₘ");
  satir(yy + 56, Lf, sv, DIS, "*F*dış");
  // etiketler
  etiket(ctx, `*B* ${g.sB > 0 ? "⊗" : "⊙"}  ${nicelikTR(g.B, "T", 1)}`, 18, 28);
  etiket(ctx, `ℓ = ${nicelikTR(g.l, "m", 1)}`, X_RAY1, yU - 18, { hiza: "right", renk: SOLUK });
  // alt şerit: ilişkiler
  const lenz = g.sv > 0 ? "Alan artar" : "Alan azalır";
  etiket(ctx, `${lenz} → akım ${ust ? "saat yönünün tersine" : "saat yönünde"} (Lenz)`, 320, 354, { hiza: "center", renk: etema.akimYazi });
  etiket(ctx, "*ε* = *B*·ℓ·*v*   |   *F*ₘ = *B*·*I*·ℓ   |   *F*dış = *F*ₘ", 320, 388, { hiza: "center" });
  olcer(ctx, w, { ana: g.ana ?? `*ε* = ${nicelikTR(g.eps, "V", 2)}`, alt: g.alt ?? `*I* = ${nicelikTR(g.I, "A", 2)}`, anaRenk: g.anaRenk ?? etema.gerilim, vurgu: g.vurgu });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger), T = kosuSuresi(s.v);
  const frac = durum.azHareket ? 0.5 : (durum.t % T) / T;
  cizSahne(ctx, w, h, { ...s, frac, lab: durum.lab });
}
