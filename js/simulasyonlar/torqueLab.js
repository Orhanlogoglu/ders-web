// Düzgün manyetik alanda akım taşıyan dikdörtgen çerçeveye etki eden döndürme momenti (11. sınıf, "Manyetik alan ve
// manyetik kuvvet"; program dışı: elektrik motorunun ilkesi). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/torqueLab.js ve aynı çizimi kullanır.
// Düzenek: eksen sayfaya dik; alan sağa (N solda, S sağda). Çerçeve yandan görünür: b = 6 cm'lik kenarlar düzlemdeki
//   doğru parçası, a = 10 cm'lik (alan çizgilerine dik) kenarlar iki uçtaki noktalar (⊙ okuyucuya, ⊗ sayfaya).
// Fizik: kenara etki eden kuvvet F = N·B·I·a; iki kuvvet zıt yönlü, aralarındaki dik uzaklık b·cos α;
//   τ = F·b·cos α = N·B·I·A·cos α (A = a·b = 0,006 m²). α: çerçeve düzlemi ile alan arasındaki açı.
//   α = 0 → düzlem alana paralel, moment en büyük; α = 90° → düzlem alana dik, moment sıfır.
//   Varsayılan: F = 10·0,5·2·0,1 = 1 N; τ = 1·0,06·cos 30° = 0,05196 N·m.
// Yön (sağ el kuralı, B = +x): I okuyucuya (⊙) olan kenarda F = I·ℓ×B → yukarı; ⊗ olan kenarda aşağı. Normal akımda ⊙ ucu
//   sağ-üstte: moment saat yönünün tersi (α'yı büyütmeye, 90°'ye doğru). Akım ters çevrilirse hepsi ters.
// Görünüş (Enerji ünitesi stili): kutup parçaları, bakır çerçeve kenarı ve mil 3B laboratuvarda (elektrik3d.js; serbest modda
//   durum.lab); alan çizgileri, ⊙/⊗ işaretleri, kuvvet okları, açı ve yazılar 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen, ok as okCiz } from "../anim/cizim.js";
import { etema, R3, tel as tel3, dikTel } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const A_KENAR = 0.10, B_KENAR = 0.06;               // m
export const ALAN_YUZEY = A_KENAR * B_KENAR;               // 0,006 m²
export const ARALIK = { alfa: [0, 90], I: [0.5, 5], B: [0.1, 1], N: [1, 50] };
export const VARSAYILAN = { alfa: 30, I: 2, B: 0.5, N: 10 };

/** Alan çizgilerine dik bir kenara etki eden kuvvet (N): F = N·B·I·a. */
export const kuvvet = (N, B, I) => N * B * I * A_KENAR;
/** Döndürme momentinin büyüklüğü (N·m): τ = N·B·I·A·cos α; α derece. */
export const moment = (N, B, I, alfaDerece) => N * B * I * ALAN_YUZEY * Math.cos((alfaDerece * Math.PI) / 180);
/** Aynı moment, kuvvet ve kol üzerinden (doğrulama): F·b·cos α. */
export const momentKolla = (N, B, I, alfaDerece) => kuvvet(N, B, I) * B_KENAR * Math.cos((alfaDerece * Math.PI) / 180);

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(d) {
  const s = {
    alfa: sinir(d.alfa, ARALIK.alfa, VARSAYILAN.alfa), I: sinir(d.I, ARALIK.I, VARSAYILAN.I),
    B: sinir(d.B, ARALIK.B, VARSAYILAN.B), N: Math.round(sinir(d.N, ARALIK.N, VARSAYILAN.N)), ters: d.yon === 1,
  };
  s.F = kuvvet(s.N, s.B, s.I);
  s.tau = moment(s.N, s.B, s.I, s.alfa);
  return s;
}

export const ayarlar = [
  { id: "alfa", ad: "Çerçeve ile alan arasındaki açı *α*", min: 0, max: 90, adim: 5, varsayilan: 30, birim: "°", ondalik: 0 },
  { id: "I", ad: "Akım *I*", min: 0.5, max: 5, adim: 0.5, varsayilan: 2, birim: "A", ondalik: 1 },
  { id: "B", ad: "Manyetik alan *B*", min: 0.1, max: 1, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1 },
  { id: "N", ad: "Sarım sayısı *N*", min: 1, max: 50, adim: 1, varsayilan: 10, ondalik: 0 },
  { id: "yon", ad: "Akımın yönü", tur: "secim", secenekler: ["normal", "ters"], varsayilan: 0 },
];
export const formuller = [
  "*F* = *N*·*B*·*I*·*a*  (alana dik kenar)",
  "τ = *N*·*B*·*I*·*A*·cos *α*",
  "*A* = *a*·*b* = 10 cm · 6 cm = 60 cm²",
  "Sağ el kuralı: dört parmak alanı (N → S), başparmak akımı gösterirse avuç içi kuvveti gösterir.",
];
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Kenara etki eden kuvvet *F*", deger: sayiTR(s.F, 3), birim: "N" },
    { ad: "Döndürme momenti τ", deger: (s.ters && s.tau > 1e-12 ? "−" : "") + sayiTR(s.tau, 4), birim: "N·m" },
    { ad: "Dönme yönü", deger: s.tau < 1e-9 ? "dönmez (denge)" : s.ters ? "saat yönü" : "saat yönünün tersi", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Düzgün alanda ${s.N} sarımlı çerçeve, düzlemi alanla ${nicelikTR(s.alfa, "°", 0)} açı yapıyor; ${nicelikTR(s.I, "A", 1)} akımda kenara ${nicelikTR(s.F, "N", 2)} kuvvet, döndürme momenti ${nicelikTR(s.tau, "N·m", 4)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, KIRMIZI = etema.kuzey, MAVI = etema.guney, KUVVET = etema.kuvvet;
const CX = 211, CY = 218, YARI = 82;             // eksen ve çerçeve yarı boyu (b/2 → 82 px)

function sembol(ctx, x, y, yarim, okuyucuya, renk, kalinlik = 3) {
  ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(x, y, yarim, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = kalinlik;
  ctx.beginPath(); ctx.arc(x, y, yarim, 0, Math.PI * 2); ctx.stroke();
  if (okuyucuya) { ctx.beginPath(); ctx.arc(x, y, yarim * 0.3, 0, Math.PI * 2); ctx.fill(); }
  else {
    const a = yarim * 0.62;
    ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x + a, y - a); ctx.lineTo(x - a, y + a); ctx.stroke();
  }
}

/** girdi: { alfa, I, B, N, F, tau, ters, ana, anaRenk, alt, vurgu, lab }; lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  const ink = etema.yazi, soft = etema.ikincil;
  const ar = (g.alfa * Math.PI) / 180, c = Math.cos(ar), s = Math.sin(ar);
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Alan çizgileri (soldan sağa; kutup parçaları aşağıda)
  ctx.strokeStyle = alfaRenk(MOR, 0.75); ctx.fillStyle = alfaRenk(MOR, 0.75); ctx.lineWidth = 2.5;
  for (let y = 112; y <= 322; y += 30) {
    ctx.beginPath(); ctx.moveTo(52, y); ctx.lineTo(369, y); ctx.stroke();
    for (const x of [105, 305]) { ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x - 5, y - 6); ctx.lineTo(x - 5, y + 6); ctx.closePath(); ctx.fill(); }
  }
  zenginYazi(ctx, "*B*", 80, 106, { boyut: 20, kalin: true, renk: MOR, hiza: "center", taban: "bottom" });

  // Açı yayı (α) ve alana paralel referans
  ctx.strokeStyle = ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(CX, CY, 46, -ar, 0); ctx.stroke();

  // Kutup parçaları, çerçeve (yandan: doğru parçası) ve mil: 3B; yoksa 2B
  const x1 = CX + YARI * c, y1 = CY - YARI * s, x2 = CX - YARI * c, y2 = CY + YARI * s;
  const boyutlu = g.lab?.ciz(ctx, l => {
    l.kutu(29, 217, -20, 42, 250, 70, R3.kuzey, 1, .4);
    l.kutu(393, 217, -20, 42, 250, 70, R3.guney, 1, .4);
    tel3(l, x2, y2, x1, y1, { r: 4.5 });
    dikTel(l, CX, CY, { r: 5, z0: -50, z1: 6, renk: R3.celik });
  });
  if (!boyutlu) {
    ctx.fillStyle = KIRMIZI; ctx.fillRect(8, 92, 42, 250);
    ctx.fillStyle = MAVI; ctx.fillRect(372, 92, 42, 250);
    ctx.lineWidth = 2.5; ctx.strokeStyle = ink; ctx.strokeRect(8, 92, 42, 250); ctx.strokeRect(372, 92, 42, 250);
    ctx.strokeStyle = AKIM; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(CX, CY, 5, 0, Math.PI * 2); ctx.fill();
  }
  yazi(ctx, "N", 29, 217, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF", boyut: 28 });
  yazi(ctx, "S", 393, 217, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF", boyut: 28 });

  // Kuvvet okları: ⊙ (x1,y1) → yukarı; ⊗ (x2,y2) → aşağı; ters akımda tersi
  const L = 16 + 50 * Math.min(1, Math.sqrt(g.F / 12));
  const yon = g.ters ? -1 : 1;
  okCiz(ctx, x1, y1, x1, y1 - yon * L, { renk: KUVVET, kalinlik: 5 });
  okCiz(ctx, x2, y2, x2, y2 + yon * L, { renk: KUVVET, kalinlik: 5 });
  sembol(ctx, x1, y1, 11, !g.ters, AKIM); sembol(ctx, x2, y2, 11, g.ters, AKIM);
  zenginYazi(ctx, "*F*", x1 + 18, y1 - yon * L * 0.55, { boyut: 20, kalin: true, renk: KUVVET, taban: "middle" });
  zenginYazi(ctx, "*F*", x2 - 18, y2 + yon * L * 0.55, { boyut: 20, kalin: true, renk: KUVVET, hiza: "right", taban: "middle" });
  // α etiketi: yayın ortasında, alan çizgisinin hemen üstünde
  const am = ar / 2;
  zenginYazi(ctx, "*α*", CX + Math.cos(am) * 68 + 2, CY - Math.sin(am) * 68 - (g.alfa < 20 ? 14 : 0), { boyut: 20, kalin: true, renk: ink, taban: "middle" });

  // Üst sol: akım ve sarım
  zenginYazi(ctx, `*I* = ${nicelikTR(g.I, "A", 1)}`, 12, 22, { boyut: 20, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*N* = ${g.N} sarım`, 12, 48, { boyut: 20, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*α* = ${nicelikTR(g.alfa, "°", 0)}`, 190, 22, { boyut: 20, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*B* = ${nicelikTR(g.B, "T", 1)}`, 190, 48, { boyut: 20, kalin: true, renk: ink, taban: "middle" });

  // Ölçüm kutusu: moment
  const gx = 424, gy = 4, gw = w - 424 - 6, gh = 84;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 30, { boyut: 24, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 8, { boyut: 20, renk: soft, hiza: "center", taban: "bottom" });

  // Sağ panel: kuvvet, yön, kol
  const px = w - 12;
  zenginYazi(ctx, `*F* = ${nicelikTR(g.F, "N", 2)}`, px, 128, { boyut: 22, kalin: true, renk: KUVVET, hiza: "right", taban: "middle" });
  yazi(ctx, "(her kenarda)", px, 154, { boyut: 20, renk: soft, hiza: "right", taban: "middle" });
  zenginYazi(ctx, `kol = *b*·cos *α*`, px, 196, { boyut: 20, renk: ink, hiza: "right", taban: "middle" });
  zenginYazi(ctx, `= ${nicelikTR(B_KENAR * 100 * c, "cm", 1)}`, px, 222, { boyut: 20, renk: ink, hiza: "right", taban: "middle" });
  const don = g.tau < 1e-9 ? ["dönmez", "(denge)"] : g.ters ? ["saat yönünde", "döner"] : ["saat yönünün", "tersine döner"];
  const dr = g.tau < 1e-9 ? soft : AKIM;
  yazi(ctx, don[0], px, 256, { boyut: 20, kalin: true, renk: dr, hiza: "right", taban: "middle" });
  yazi(ctx, don[1], px, 282, { boyut: 20, kalin: true, renk: dr, hiza: "right", taban: "middle" });
  yazi(ctx, "⊙ okuyucuya", px, 322, { boyut: 20, renk: soft, hiza: "right", taban: "middle" });
  yazi(ctx, "⊗ sayfaya", px, 348, { boyut: 20, renk: soft, hiza: "right", taban: "middle" });

  // Alt not: komütatör
  yazi(ctx, "Düzlem alana dik (α = 90°) olunca moment sıfırdır;", 12, 372, { boyut: 20, renk: soft, taban: "middle" });
  yazi(ctx, "ötesinde yön değiştirir: komütatör akımı çevirir.", 12, 398, { boyut: 20, renk: soft, taban: "middle" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: `τ = ${nicelikTR(s.tau, "N·m", 3)}`, anaRenk: MOR, alt: "döndürme momenti", lab: durum.lab });
}
