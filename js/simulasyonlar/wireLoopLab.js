// Düz tel + çembersel telin çember merkezindeki bileşke manyetik alanı (11. sınıf Elektrik ve Manyetizma). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/wireLoopLab.js ve aynı çizimi kullanır.
// Fizik: çember (N sarım, r yarıçap) merkezde B₁ = 2π·k·N·I₁/r; I₁ A, r cm → B(μT) = 20π·N·I₁/r. Çember düzleminde, merkezden d uzakta
//   duran uzun düz telin merkezdeki alanı B₂ = 2·k·I₂/d → B(μT) = 20·I₂/d. İkisi de çember düzlemine DİKTİR: ⊙ (okuyucuya) ya da ⊗ (sayfaya),
//   bu yüzden bileşke cebirsel toplamdır (⊙ pozitif). k = 10⁻⁷ N/A².
//   Yönler: çemberde akım saat yönünün tersi → merkezde ⊙; düz tel merkezin SAĞINDA, akım yukarı → merkezde ⊙ (sağ el kuralı), akım aşağı → ⊗.
//   Örnek: N = 1, I₁ = 4 A, r = 4 cm → 62,8 μT ⊙; I₂ = 6 A yukarı, d = 4 cm (tel çembere teğet) → 30,0 μT ⊙; bileşke 92,8 μT ⊙.
// Görünüş (Enerji ünitesi stili): bakır çember ve tel 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); oklar, ⊙/⊗, ölçüler, ölçer 2B.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR } from "../anim/cizim.js";
import { etema, halkaTel, tel as tel3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, sembol, zemin, olcer, etiket, vektor } from "./manyetikOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { Ic: 4, N: 1, r: 4, It: 6, d: 4, yon: 0 };

/** Çemberin merkezindeki alan (μT, işaretli: ⊙ +). ters: akım saat yönünün tersi mi. */
export function cemberAlani(I, N, r, ters = true) {
  if (!(Number.isFinite(I) && Number.isFinite(N) && Number.isFinite(r)) || r <= 0) return null;
  return (ters ? 1 : -1) * 20 * Math.PI * N * Math.abs(I) / r;
}
/** Merkezin sağındaki düz telin merkezdeki alanı (μT, işaretli: akım yukarı → ⊙ +). I: A (+ yukarı), d cm. */
export function telAlani(I, d) {
  if (!(Number.isFinite(I) && Number.isFinite(d)) || d <= 0) return null;
  return 20 * I / d;
}
/** Bileşke (μT, işaretli) */
export const toplam = (Bc, Bt) => Bc + Bt;

function kur(deger) {
  const Ic = Math.round(sinir(deger.Ic, [1, 10], VARSAYILAN.Ic)), N = Math.round(sinir(deger.N, [1, 5], VARSAYILAN.N));
  const r = sinir(deger.r, [2, 8], VARSAYILAN.r), It = Math.round(sinir(deger.It, [-10, 10], VARSAYILAN.It)), d = sinir(deger.d, [2, 10], VARSAYILAN.d);
  const ters = deger.yon !== 1;
  const Bc = cemberAlani(Ic, N, r, ters), Bt = telAlani(It, d);
  return { Ic, N, r, It, d, ters, Bc, Bt, B: Bc + Bt };
}

export const ayarlar = [
  { id: "Ic", ad: "Çemberin akımı *I*₁", min: 1, max: 10, adim: 1, varsayilan: 4, birim: "A", ondalik: 0 },
  { id: "N", ad: "Çember sayısı *N*", min: 1, max: 5, adim: 1, varsayilan: 1, ondalik: 0 },
  { id: "r", ad: "Yarıçap *r*", min: 2, max: 8, adim: 0.5, varsayilan: 4, birim: "cm", ondalik: 1 },
  { id: "yon", ad: "Çemberdeki akım", tur: "secim", secenekler: ["saat yönünün tersi", "saat yönü"], varsayilan: 0 },
  { id: "It", ad: "Düz telin akımı *I*₂ (+ yukarı, − aşağı)", min: -10, max: 10, adim: 1, varsayilan: 6, birim: "A", ondalik: 0 },
  { id: "d", ad: "Telin merkeze uzaklığı *d*", min: 2, max: 10, adim: 0.5, varsayilan: 4, birim: "cm", ondalik: 1 },
];
export const formuller = [
  "*B*₁ = 2π·*k*·*N*·*I*₁ / *r*   (çember, merkezde)",
  "*B*₂ = 2*k*·*I*₂ / *d*   (düz tel)",
  "*B* = *B*₁ ± *B*₂   (⊙ ve ⊗ zıt işaretli)",
  "*k* = 10⁻⁷ N/A²",
];

const sayi = (v, o) => sayiTR(v, o);
const yonAd = (B) => (Math.abs(B) < 1e-9 ? "sıfır" : B > 0 ? "okuyucuya ⊙" : "sayfaya ⊗");
export function okumalar(deger) {
  const s = kur(deger);
  const ek = Math.abs(s.Bc) < 1e-9 ? "—" : "×" + sayi(Math.abs(s.B / s.Bc), 2);
  return [
    { ad: "Çemberin alanı *B*₁", deger: sayi(Math.abs(s.Bc), 1), birim: "μT · " + yonAd(s.Bc) },
    { ad: "Düz telin alanı *B*₂", deger: sayi(Math.abs(s.Bt), 1), birim: "μT · " + yonAd(s.Bt) },
    { ad: "Bileşke alan *B*", deger: sayi(Math.abs(s.B), 1), birim: "μT · " + yonAd(s.B) },
    { ad: "Bileşke, çemberin kendi alanının kaç katı", deger: ek, birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.r, "cm", 1)} yarıçaplı ${s.N} sarımlı çemberde ${nicelikTR(s.Ic, "A", 0)} akım ${s.ters ? "saat yönünün tersine" : "saat yönünde"}; merkezden ${nicelikTR(s.d, "cm", 1)} sağdaki düz telden ${nicelikTR(Math.abs(s.It), "A", 0)} akım ${s.It >= 0 ? "yukarı" : "aşağı"}; merkezdeki bileşke alan ${nicelikTR(Math.abs(s.B), "μT", 1)}, ${yonAd(s.B)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, MOR_KOYU = "#5A2A8A";
const SC = 16;                    // px/cm
const CX = 190, CY = 215;

/** girdi: { Ic, N, r, It, d, ters, Bc, Bt, B, ana, anaRenk, alt, vurgu, lab } */
export function cizSahne(ctx, w, h, g) {
  const { N, r, d, ters, Ic, It } = g;
  const R = r * SC, XT = CX + d * SC;
  const ink = etema.yazi, soft = etema.ikincil;
  ctx.save();
  zemin(ctx, w, h);

  // 3B: bakır çember (N sarım) ve düz tel (çemberin önünde, hafifçe öne)
  const kay = Math.min(2.4, 12 / N);
  const boyutlu = g.lab?.ciz(ctx, l => {
    for (let j = 0; j < N; j++) halkaTel(l, CX + (j - (N - 1) / 2) * kay, CY, R, { tel: 2.6, z: -2 });
    tel3(l, XT, 92, XT, 372, { r: 3.4, z: 8 });
  });
  if (!boyutlu) {
    for (let j = 0; j < N; j++) {
      ctx.beginPath(); ctx.arc(CX + (j - (N - 1) / 2) * kay, CY, R, 0, Math.PI * 2);
      ctx.strokeStyle = j === N - 1 ? AKIM : alfaRenk(AKIM, 0.8); ctx.lineWidth = 3.5; ctx.stroke();
    }
    ctx.strokeStyle = AKIM; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(XT, 92); ctx.lineTo(XT, 372); ctx.stroke();
  }
  // Akım okları: çemberde (3 tane), telde (2 tane)
  for (const th of [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 + 4.189]) {
    const yon = ters ? th - Math.PI / 2 : th + Math.PI / 2;
    oklu(ctx, CX + Math.cos(th) * R + ((N - 1) / 2) * kay, CY + Math.sin(th) * R, yon, AKIM);
  }
  if (It !== 0) for (const y of [150, 300]) oklu(ctx, XT, y, It > 0 ? -Math.PI / 2 : Math.PI / 2, AKIM, 10);

  // Merkez: alan ölçer (bileşke yönü) + r ve d ölçüleri
  const okuyucuya = g.B > 0;
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(CX, CY, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  if (Math.abs(g.B) > 1e-9) sembol(ctx, CX, CY, 10, okuyucuya, MOR_KOYU, 3);
  ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
  const ta = 3.6; const rx = CX + Math.cos(ta) * R, ry = CY + Math.sin(ta) * R;
  ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(rx, ry); ctx.stroke(); ctx.setLineDash([]);
  etiket(ctx, "*r* = " + nicelikTR(r, "cm", 1), CX + Math.cos(ta) * R * 0.5 - 4, CY + Math.sin(ta) * R * 0.5 + 18, { hiza: "right" });
  const yd = 372 + 0;           // ölçü çizgisi telin altında değil: çemberin altında
  const yo = Math.min(CY + R + 32, 366);
  ctx.strokeStyle = alfaRenk(soft, 0.6); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(CX, CY + 20); ctx.lineTo(CX, yo + 8); ctx.moveTo(XT, 330); ctx.lineTo(XT, yo + 8); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(CX, yo); ctx.lineTo(XT, yo); ctx.moveTo(CX, yo - 6); ctx.lineTo(CX, yo + 6); ctx.moveTo(XT, yo - 6); ctx.lineTo(XT, yo + 6); ctx.stroke();
  etiket(ctx, "*d* = " + nicelikTR(d, "cm", 1), (CX + XT) / 2, yo - 16, { hiza: "center" });
  void yd;

  // Etiketler
  zenginYazi(ctx, `*I*₁ = ${nicelikTR(Ic, "A", 0)}, *N* = ${N}`, 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*I*₂ = ${nicelikTR(Math.abs(It), "A", 0)} ${It === 0 ? "(akım yok)" : It > 0 ? "↑" : "↓"}`, XT + 10, 112, { boyut: YAZI, kalin: true, renk: etema.akimYazi, taban: "middle" });
  olcer(ctx, w, g);
  const bil = (ad, B, y, renk) => yazi(ctx, `${ad} = ${nicelikTR(Math.abs(B), "μT", 1)} ${Math.abs(B) < 1e-9 ? "" : B > 0 ? "⊙" : "⊗"}`, w - 12, y, { boyut: YAZI, renk, hiza: "right", taban: "middle", kalin: true });
  if (!g.gizle) { bil("Çember", g.Bc, 262, MOR); bil("Düz tel", g.Bt, 290, MOR); bil("Bileşke", g.B, 318, MOR_KOYU); }
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: "*B* = " + nicelikTR(Math.abs(s.B), "μT", 1) + (Math.abs(s.B) < 1e-9 ? "" : s.B > 0 ? " ⊙" : " ⊗"), anaRenk: MOR_KOYU, alt: "merkezde bileşke alan", lab: durum.lab });
}
