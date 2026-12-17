// Çember yayının (yarım çember, çeyrek çember, tam çember) merkezindeki manyetik alan (11. sınıf Elektrik ve Manyetizma). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/arcFieldLab.js ve aynı çizimi kullanır.
// Fizik: α açılı çember yayının merkezinde B = 2π·k·N·I / r · α/360 (k = 10⁻⁷ N/A²). Gösterim, konu dosyasının "Çembersel telin merkezindeki alan"
//   formülüyle aynıdır (*B* = 2π·*k*·*N*·*I* / *r*, yarıçap r); yalnız α/360 çarpanı eklenir. α = 360° tam çember, α = 180° yarım çember → yarısı.
//   I A, r cm → B(μT) = 20π·N·I / r · α/360. Yay uçlarındaki radyal (merkeze doğru) düz parçalar merkezde alan oluşturmaz.
//   Yön: akım saat yönünün tersi → ⊙ (okuyucuya), saat yönü → ⊗ (sağ el kuralı).
//   Örnek: I = 4 A, N = 1, r = 5 cm: α = 360° → 50,27 μT; 180° → 25,13 μT; 90° → 12,57 μT.
// Görünüş (Enerji ünitesi stili): bakır yay 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); kesik tam çember, sektör, açı, oklar, ölçer 2B.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR } from "../anim/cizim.js";
import { etema, kablo, R3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, sembol, zemin, olcer, etiket } from "./manyetikOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { I: 4, N: 1, r: 5, alfa: 180 };

/** α açılı yayın merkezindeki alan (μT); I A, N sarım, r cm, alfa derece. Geçersiz girdide null. */
export function alan(I, N, r, alfa) {
  if (!(Number.isFinite(I) && Number.isFinite(N) && Number.isFinite(r) && Number.isFinite(alfa)) || r <= 0) return null;
  return 20 * Math.PI * N * Math.abs(I) / r * (alfa / 360);
}
/** Aynı I, N, r için tam çemberin merkezdeki alanı (μT). */
export const tamCember = (I, N, r) => alan(I, N, r, 360);
/** α/360 oranı: en sade kesir metni (örn. 180 → "1/2", 360 → "1"). */
export function oranMetni(alfa) {
  const a = Math.round(alfa), g = ((x, y) => { while (y) [x, y] = [y, x % y]; return x; })(a, 360);
  return 360 / g === 1 ? "1" : `${a / g}/${360 / g}`;
}

function kur(deger) {
  const I = Math.round(sinir(deger.I, [1, 10], VARSAYILAN.I)), N = Math.round(sinir(deger.N, [1, 5], VARSAYILAN.N));
  const r = sinir(deger.r, [2, 8], VARSAYILAN.r), alfa = Math.round(sinir(deger.alfa, [30, 360], VARSAYILAN.alfa) / 30) * 30;
  const ters = deger.yon !== 1;
  return { I, N, r, alfa, ters, B: alan(I, N, r, alfa), Btam: tamCember(I, N, r) };
}

export const ayarlar = [
  { id: "I", ad: "Akım *I*", min: 1, max: 10, adim: 1, varsayilan: 4, birim: "A", ondalik: 0 },
  { id: "N", ad: "Sarım sayısı *N*", min: 1, max: 5, adim: 1, varsayilan: 1, ondalik: 0 },
  { id: "r", ad: "Yarıçap *r*", min: 2, max: 8, adim: 0.5, varsayilan: 5, birim: "cm", ondalik: 1 },
  { id: "alfa", ad: "Yay açısı *α* (180° yarım, 360° tam çember)", min: 30, max: 360, adim: 30, varsayilan: 180, birim: "°", ondalik: 0 },
  { id: "yon", ad: "Akımın yönü", tur: "secim", secenekler: ["saat yönünün tersi", "saat yönü"], varsayilan: 0 },
];
export const formuller = [
  "*B* = 2π·*k*·*N*·*I* / *r* · *α*/360",
  "*α* = 360°: tam çember, *B* = 2π·*k*·*N*·*I* / *r*",
  "*α* = 180°: yarım çember, tam çemberin yarısı",
  "*k* = 10⁻⁷ N/A²",
  "Yayın uçlarındaki radyal düz parçalar merkezde alan oluşturmaz.",
];

const sayi = (v, o) => sayiTR(v, o);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Merkezdeki alan *B*", deger: sayi(s.B, 2), birim: "μT" },
    { ad: "Tam çemberin alanı (aynı *I*, *N*, *r*)", deger: sayi(s.Btam, 2), birim: "μT" },
    { ad: "*α*/360", deger: oranMetni(s.alfa), birim: "" },
    { ad: "Alanın yönü", deger: s.ters ? "okuyucuya (⊙)" : "sayfaya (⊗)", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.r, "cm", 1)} yarıçaplı, ${s.alfa}° açılı ${s.N} sarımlı yaydan ${nicelikTR(s.I, "A", 0)} akım ${s.ters ? "saat yönünün tersine" : "saat yönünde"} geçiyor; merkezdeki alan ${nicelikTR(s.B, "μT", 2)}, tam çemberin ${oranMetni(s.alfa)} katı, yönü ${s.ters ? "okuyucuya doğru" : "sayfaya doğru"}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, MOR_KOYU = "#5A2A8A";
const SC = 17;                    // px/cm
const CX = 255, CY = 222;
const rad = (d) => (d * Math.PI) / 180;

/** girdi: { I, N, r, alfa, ters, B, Btam, ana, anaRenk, alt, vurgu, lab, gizle } */
export function cizSahne(ctx, w, h, g) {
  const { N, r, alfa, ters } = g;
  const R = r * SC, ink = etema.yazi, soft = etema.ikincil;
  // Yay: üst noktaya (90°) göre simetrik; matematik açısı, y yukarı. Ekran: y = CY − R·sin.
  const a0 = 90 - alfa / 2, a1 = 90 + alfa / 2;
  const nokta = (aci, rr, dx = 0) => [CX + dx + rr * Math.cos(rad(aci)), CY - rr * Math.sin(rad(aci))];
  const kay = Math.min(3, 10 / N);
  ctx.save();
  zemin(ctx, w, h);

  // Sektör, kesik tam çember ve açı
  ctx.fillStyle = alfaRenk(MOR, 0.08);
  ctx.beginPath(); ctx.moveTo(CX, CY); ctx.arc(CX, CY, R, -rad(a1), -rad(a0)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = alfaRenk(soft, 0.6); ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]);
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([5, 4]);
  ctx.strokeStyle = alfaRenk(ink, 0.55);
  ctx.beginPath(); for (const a of [a0, a1]) { const [x, y] = nokta(a, R); ctx.moveTo(CX, CY); ctx.lineTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
  if (alfa < 360) {
    ctx.strokeStyle = ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(CX, CY, Math.min(34, R * 0.4), -rad(a1), -rad(a0)); ctx.stroke();
  }
  const [lx, ly] = nokta(90, Math.min(34, R * 0.4) + 22);
  etiket(ctx, `*α* = ${alfa}°`, lx, Math.max(ly, CY - R * 0.55), { hiza: "center" });

  // 3B: bakır yay (N sarım yan yana) ve radyal uç parçaları
  const adim = alfa > 240 ? 8 : 6;
  const yol = (dx) => {
    const p = []; const [sx, sy] = nokta(a0, R + 34, dx); p.push([sx, sy]);
    for (let a = a0; a < a1 - 1e-6; a += adim) p.push(nokta(a, R, dx));
    p.push(nokta(a1, R, dx)); p.push(nokta(a1, R + 34, dx)); return p;
  };
  const boyutlu = g.lab?.ciz(ctx, l => { for (let j = 0; j < N; j++) kablo(l, yol((j - (N - 1) / 2) * kay), { r: 2.5, renk: R3.bakir, parlak: 0.7 }); });
  if (!boyutlu) for (let j = 0; j < N; j++) {
    ctx.strokeStyle = j === N - 1 ? AKIM : alfaRenk(AKIM, 0.8); ctx.lineWidth = 3.6;
    ctx.beginPath(); const p = yol((j - (N - 1) / 2) * kay); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  }
  // Akım okları: yayın ortasında ve uçlara yakın
  const yonlu = (aci) => { const t = ters ? aci + 90 : aci - 90; return -rad(t); };       // ekran açısı
  for (const a of [a0 + alfa * 0.18, 90, a1 - alfa * 0.18]) { const [x, y] = nokta(a, R, 0); oklu(ctx, x, y, yonlu(a), AKIM, 10); }

  // Merkez: alan ölçer (⊙ / ⊗) ve yarıçap
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(CX, CY, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  sembol(ctx, CX, CY, 9, ters, MOR_KOYU, 3);
  const ta = -0.5; const [rx, ry] = [CX + Math.cos(ta) * R, CY + Math.sin(ta) * R];
  ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(CX + Math.cos(ta) * 15, CY + Math.sin(ta) * 15); ctx.lineTo(rx, ry); ctx.stroke(); ctx.setLineDash([]);
  etiket(ctx, "*r* = " + nicelikTR(r, "cm", 1), CX + Math.cos(ta) * R * 0.55 + 6, CY + Math.sin(ta) * R * 0.55 + 20, {});

  zenginYazi(ctx, `*I* = ${nicelikTR(g.I, "A", 0)}`, 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*N* = ${N} sarım`, 12, 48, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  olcer(ctx, w, g);
  yazi(ctx, ters ? "Akım: saat yönünün tersi" : "Akım: saat yönü", w - 12, 300, { boyut: YAZI, renk: AKIM, hiza: "right", taban: "middle", kalin: true });
  yazi(ctx, ters ? "Merkezde alan: okuyucuya ⊙" : "Merkezde alan: sayfaya ⊗", w - 12, 326, { boyut: YAZI, renk: MOR, hiza: "right", taban: "middle", kalin: true });
  if (!g.gizle) yazi(ctx, `Tam çember: ${nicelikTR(g.Btam, "μT", 1)} · ×${oranMetni(alfa)}`, w - 12, 352, { boyut: YAZI, renk: soft, hiza: "right", taban: "middle" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: "*B* = " + nicelikTR(s.B, "μT", 2), anaRenk: MOR_KOYU, alt: "alan ölçer", lab: durum.lab });
}
