// Çembersel telin merkezindeki manyetik alan (11. sınıf Elektrik ve Manyetizma; program dışı). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/loopLab.js ve aynı çizimi kullanır.
// Fizik: N sarımlı, r yarıçaplı çembersel telin merkezinde B = 2π·k·N·I / r, k = 10⁻⁷ N/A² (= μ₀/4π).
//   I A, r cm alınınca B(μT) = 2π·10⁻⁷·N·I / (r·10⁻²) · 10⁶ = 20π·N·I / r  (= 62,83·N·I/r).
//   Örnek: I = 4 A, N = 3, r = 5 cm → 150,8 μT. (Görev metnindeki "≈ 15,1 μT" 10 kat küçük: k=10⁻⁷ ile 150,8 μT çıkar.)
//   Yön: akım saat yönünün tersine ise merkezde alan okuyucuya (⊙), saat yönünde ise sayfaya (⊗).
// Görünüş (Enerji ünitesi stili): bakır sarımlar 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab);
//   alan sembolleri, akım okları, yarıçap, ölçer kutusu ve yazılar 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, halkaTel } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const K = 1e-7;                          // N/A²
export const I_ARALIK = [1, 10], N_ARALIK = [1, 10], R_ARALIK = [1, 10];
export const VARSAYILAN = { I: 4, N: 3, r: 5 };

/** Merkezdeki alan (μT); I A, N sarım, r cm. Geçersiz girdide null. */
export function alan(I, N, r) {
  if (!(Number.isFinite(I) && Number.isFinite(N) && Number.isFinite(r)) || r <= 0) return null;
  return 20 * Math.PI * N * Math.abs(I) / r;
}
/** SI birimlerinde aynı hesap (A, m → T): doğrulama için. */
export const alanSI = (I, N, rM) => (2 * Math.PI * K * N * Math.abs(I)) / rM;

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(deger) {
  const I = sinir(deger.I, I_ARALIK, VARSAYILAN.I), N = Math.round(sinir(deger.N, N_ARALIK, VARSAYILAN.N)), r = sinir(deger.r, R_ARALIK, VARSAYILAN.r);
  const ters = deger.yon !== 1;                  // 0: saat yönünün tersi (⊙, varsayılan), 1: saat yönü (⊗)
  return { I, N, r, ters, B: alan(I, N, r) };
}

export const ayarlar = [
  { id: "I", ad: "Akım *I*", min: 1, max: 10, adim: 1, varsayilan: 4, birim: "A", ondalik: 0 },
  { id: "N", ad: "Sarım sayısı *N*", min: 1, max: 10, adim: 1, varsayilan: 3, ondalik: 0 },
  { id: "r", ad: "Yarıçap *r*", min: 1, max: 10, adim: 0.5, varsayilan: 5, birim: "cm", ondalik: 1 },
  { id: "yon", ad: "Akımın yönü", tur: "secim", secenekler: ["saat yönünün tersi", "saat yönü"], varsayilan: 0 },
];
export const formuller = [
  "*B* = 2π·*k*·*N*·*I* / *r*",
  "*k* = 10⁻⁷ N/A²",
  "Sağ el kuralı: dört parmak akım yönünde kıvrılırsa başparmak merkezdeki alanı gösterir.",
];

const sayi = (v, o) => sayiTR(v, o);
const ILK_B = alan(VARSAYILAN.I, VARSAYILAN.N, VARSAYILAN.r);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Merkezdeki alan *B*", deger: sayi(s.B, 1), birim: "μT" },
    { ad: "Alanın yönü", deger: s.ters ? "okuyucuya (⊙)" : "sayfaya (⊗)", birim: "" },
    { ad: `Alan, ilk değerin (${nicelikTR(ILK_B, "μT", 1)}) kaç katı`, deger: "×" + sayi(s.B / ILK_B, 2), birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.r, "cm", 1)} yarıçaplı ${s.N} sarımlı çembersel telden ${nicelikTR(s.I, "A", 0)} akım geçiyor, akım ${s.ters ? "saat yönünün tersine" : "saat yönünde"}; merkezdeki alan ${nicelikTR(s.B, "μT", 1)}, yönü ${s.ters ? "okuyucuya doğru" : "sayfaya doğru"}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim;
const YAZI = 20;
const SC = 17;                  // px/cm
const CX = 240, CY = 240;       // halka merkezi

function oklu(ctx, x, y, aci, renk) {
  ctx.fillStyle = renk;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(aci) * 9, y + Math.sin(aci) * 9);
  ctx.lineTo(x - Math.cos(aci) * 5 - Math.sin(aci) * 7, y - Math.sin(aci) * 5 + Math.cos(aci) * 7);
  ctx.lineTo(x - Math.cos(aci) * 5 + Math.sin(aci) * 7, y - Math.sin(aci) * 5 - Math.cos(aci) * 7);
  ctx.closePath(); ctx.fill();
}
/** Alan sembolü: ⊙ (okuyucuya) ya da ⊗ (sayfaya). */
function sembol(ctx, x, y, yarim, okuyucuya, renk, kalinlik = 2.5) {
  ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = kalinlik;
  ctx.beginPath(); ctx.arc(x, y, yarim, 0, Math.PI * 2); ctx.stroke();
  if (okuyucuya) { ctx.beginPath(); ctx.arc(x, y, yarim * 0.28, 0, Math.PI * 2); ctx.fill(); }
  else {
    const a = yarim * 0.62;
    ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x + a, y - a); ctx.lineTo(x - a, y + a); ctx.stroke();
  }
}

/** girdi: { I, N, r, ters, B, ana, anaRenk, alt, vurgu, lab }; lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  const { I, N, r, ters } = g;
  const R = r * SC;
  const ink = etema.yazi, soft = etema.ikincil;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Alan sembolleri: halkanın içinde alanın yönünde, dışında ters yönde (soluk)
  if (R > 48) for (const [fx, fy] of [[-0.55, 0], [0.55, 0], [0, -0.55], [0, 0.55]]) sembol(ctx, CX + fx * R, CY + fy * R, 8, ters, alfaRenk(MOR, 0.55), 2);
  for (const [x, y] of [[28, 150], [28, 350], [612, 230], [612, 300]]) sembol(ctx, x, y, 8, !ters, alfaRenk(MOR, 0.35), 2);

  // Sarımlar: N halka, hafif kaydırılmış yığın görünümü
  const kay = Math.min(2.4, 16 / N);
  const boyutlu = g.lab?.ciz(ctx, l => {
    for (let j = 0; j < N; j++) halkaTel(l, CX + (j - (N - 1) / 2) * kay, CY, R, { tel: 2.6 });
  });
  if (!boyutlu) for (let j = 0; j < N; j++) {
    const x = CX + (j - (N - 1) / 2) * kay;
    ctx.beginPath(); ctx.arc(x, CY, R, 0, Math.PI * 2);
    ctx.strokeStyle = j === N - 1 ? AKIM : alfaRenk(AKIM, 0.8); ctx.lineWidth = 3.5; ctx.stroke();
  }
  // Akım okları (en önde duran sarım üzerinde)
  const xo = CX + ((N - 1) / 2) * kay;
  for (const th of [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 + 4.189]) {
    const yon = ters ? th - Math.PI / 2 : th + Math.PI / 2;   // ekranda saat yönünün tersi: açı azalır
    oklu(ctx, xo + Math.cos(th) * R, CY + Math.sin(th) * R, yon, AKIM);
  }

  // Yarıçap çizgisi
  const ta = -0.62, rx = CX + Math.cos(ta) * R, ry = CY + Math.sin(ta) * R;
  ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(rx, ry); ctx.stroke(); ctx.setLineDash([]);
  const etx = CX + Math.cos(ta) * R * 0.5 + 4, ety = CY + Math.sin(ta) * R * 0.5 - 10;
  const e = "r = " + nicelikTR(r, "cm", 1);
  ctx.font = `bold ${YAZI}px system-ui, sans-serif`;
  const ew = ctx.measureText(e).width + 10;
  ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(etx - 2, ety - 14, ew, 26);
  zenginYazi(ctx, "*r* = " + nicelikTR(r, "cm", 1), etx + 3, ety, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });

  // Merkezde alan ölçer: kare algılayıcı + alanın sembolü
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  yuvarlakDikdortgen(ctx, CX - 17, CY - 17, 34, 34, 6); ctx.fill(); ctx.stroke();
  sembol(ctx, CX, CY, 10, ters, MOR, 3);

  // Etiketler ve ölçer
  zenginYazi(ctx, `*I* = ${nicelikTR(I, "A", 0)}`, 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*N* = ${N} sarım`, 12, 48, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  const gx = w - 262, gy = 4, gw = 250, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 22, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 6, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  const ys = 366;
  yazi(ctx, ters ? "Akım: saat yönünün tersi" : "Akım: saat yönü", w - 12, ys, { boyut: YAZI, renk: AKIM, hiza: "right", taban: "middle", kalin: true });
  yazi(ctx, ters ? "Merkezde alan: okuyucuya ⊙" : "Merkezde alan: sayfaya ⊗", w - 12, ys + 26, { boyut: YAZI, renk: MOR, hiza: "right", taban: "middle", kalin: true });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: "*B* = " + nicelikTR(s.B, "μT", 1), anaRenk: MOR, alt: "alan ölçer", lab: durum.lab });
}
