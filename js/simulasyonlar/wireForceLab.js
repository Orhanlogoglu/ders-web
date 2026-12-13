// Manyetik alandaki akım taşıyan tele etki eden kuvvet (11. sınıf Elektrik ve Manyetizma, "Manyetik alan ve manyetik kuvvet"). Yalnızca web.
// Serbest mod burada; Deney modu deney/deneyler/wireForceLab.js ve aynı çizimi kullanır.
// Fizik: düzgün alanda ℓ boyunda, I akımı taşıyan tele F = B·I·ℓ·sin α (α: tel ile alan arasındaki açı) kuvveti etki eder.
//   α = 90° (dik): F = B·I·ℓ; α = 0° (paralel): F = 0. Kuvvet, telin ve alanın düzlemine diktir (burada sayfaya doğru, ⊗).
//   Örnek: B = 0,1 T, I = 2 A, ℓ = 0,05 m, α = 90° → F = 0,1·2·0,05 = 0,010 N; α = 30° → 0,005 N; α = 0° → 0.
// Çizim: alan yatay (→, sayfa düzleminde); tel α açısıyla; kuvvet sayfaya doğru, simge yarıçapı ve sağdaki kuvvet çubuğu F ile büyür.
// Görünüş (Enerji ünitesi stili): bakır tel 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); alan bölgesi, oklar,
//   ⊗ kuvvet simgesi, etiketler ve kuvvet göstergesi 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, yaziGenisligi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen, ok } from "../anim/cizim.js";
import { etema, tel as tel3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const ARALIK = { B: [0.05, 0.5], I: [0.5, 5], l: [0.02, 0.1], alfa: [0, 90] };
export const VARSAYILAN = { B: 0.1, I: 2, l: 0.05, alfa: 90 };
export const F_MAKS = 0.5 * 5 * 0.1;            // en büyük olası kuvvet (N): 0,25 N
const OLCEKLER = [0.025, 0.05, 0.1, 0.25];         // kuvvet çubuğunun tam ölçeği (N): F'yi kapsayan en küçük

/** Kuvvet (N): F = B·I·ℓ·sin α; B T, I A, ℓ m, α derece. */
export const kuvvet = (B, I, l, alfaDerece = 90) => B * I * l * Math.sin((alfaDerece * Math.PI) / 180);

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(d) {
  const s = { B: sinir(d.B, ARALIK.B, VARSAYILAN.B), I: sinir(d.I, ARALIK.I, VARSAYILAN.I), l: sinir(d.l, ARALIK.l, VARSAYILAN.l), alfa: sinir(d.alfa, ARALIK.alfa, VARSAYILAN.alfa) };
  s.F = kuvvet(s.B, s.I, s.l, s.alfa);
  return s;
}

export const ayarlar = [
  { id: "B", ad: "Manyetik alan *B*", min: 0.05, max: 0.5, adim: 0.05, varsayilan: 0.1, birim: "T", ondalik: 2 },
  { id: "I", ad: "Akım *I*", min: 0.5, max: 5, adim: 0.5, varsayilan: 2, birim: "A", ondalik: 1 },
  { id: "l", ad: "Alandaki tel boyu ℓ", min: 0.02, max: 0.1, adim: 0.01, varsayilan: 0.05, birim: "m", ondalik: 2 },
  { id: "alfa", ad: "Tel ile alan arasındaki açı *α*", min: 0, max: 90, adim: 5, varsayilan: 90, birim: "°", ondalik: 0 },
];
export const formuller = [
  "*F* = *B*·*I*·ℓ·sin *α*",
  "Tel alana dik (*α* = 90°): *F* = *B*·*I*·ℓ",
  "Tel alana paralel (*α* = 0°): *F* = 0",
  "1 T = 1 N/(A·m)",
  "Sağ el: başparmak akım, parmaklar alan; avuç içi kuvvetin yönünü gösterir.",
];

const ILK_F = kuvvet(VARSAYILAN.B, VARSAYILAN.I, VARSAYILAN.l, VARSAYILAN.alfa);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Kuvvet *F*", deger: sayiTR(s.F, 4), birim: "N" },
    { ad: "Alana dik bileşen *B*·sin *α*", deger: sayiTR(s.B * Math.sin((s.alfa * Math.PI) / 180), 3), birim: "T" },
    { ad: `Kuvvet, ilk değerin (${nicelikTR(ILK_F, "N", 3)}) kaç katı`, deger: "×" + sayiTR(s.F / ILK_F, 2), birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Yatay manyetik alanda ${nicelikTR(s.l, "m", 2)} boyunda, ${nicelikTR(s.I, "A", 1)} akım taşıyan tel, alanla ${nicelikTR(s.alfa, "°", 0)} açı yapıyor; ${nicelikTR(s.B, "T", 2)} alanda kuvvet ${nicelikTR(s.F, "N", 4)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, TURUNCU = etema.akim, KIRMIZI = etema.kuvvet, INK = etema.yazi, SOLUK = etema.ikincil;
const BX0 = 14, BX1 = 468, BY0 = 52, BY1 = 410, CX = 241, CY = 231, PX_PER_M = 2400;

function etik(ctx, metin, x, y, { renk = INK, boyut = 20 } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x, y, { boyut, kalin: true, renk, hiza: "center", taban: "middle" });
}

/**
 * g: { B, I, l, alfa, F, p (kuvvetin gösterilen payı 0…1), ana (gösterge metni), anaRenk, vurgu, alt, lab (3B; yoksa 2B) }
 */
export function cizSahne(ctx, w, h, g) {
  const { B, I, l, alfa, F } = g, p = g.p ?? 1, a = (alfa * Math.PI) / 180, s = Math.sin(a);
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Alan bölgesi: yatay çizgiler (→); çizgi sayısı B ile artar
  yuvarlakDikdortgen(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 12); ctx.fillStyle = "rgba(122,63,181,0.07)"; ctx.fill();
  ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  const n = Math.round(3 + 18 * B), dy = (BY1 - BY0) / n;
  ctx.lineWidth = 2.4;
  for (let i = 0; i < n; i++) {
    const y = BY0 + (i + 0.5) * dy;
    ctx.strokeStyle = alfaRenk(MOR, 0.6); ctx.beginPath(); ctx.moveTo(BX0 + 14, y); ctx.lineTo(BX1 - 14, y); ctx.stroke();
    ctx.fillStyle = alfaRenk(MOR, 0.8);
    for (const x of [96, 241, 386]) { ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x - 5, y - 6); ctx.lineTo(x - 5, y + 6); ctx.closePath(); ctx.fill(); }
  }

  // Tel: merkezden α açısıyla; boy ℓ ile orantılı (2400 px/m); akım telin boyunca (yukarı-sağ)
  const yar = (l * PX_PER_M) / 2, ux = Math.cos(a), uy = -Math.sin(a);
  const x0 = CX - yar * ux, y0 = CY - yar * uy, x1 = CX + yar * ux, y1 = CY + yar * uy;
  if (!g.lab?.ciz(ctx, l3 => tel3(l3, x0, y0, x1, y1, { r: 6 }))) {
    ctx.strokeStyle = INK; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }
  const ak = Math.min(yar * 0.8, 24 + 10 * I), cx = CX + ux * yar * 0.5, cy = CY + uy * yar * 0.5;
  ok(ctx, cx - ux * ak / 2, cy - uy * ak / 2, cx + ux * ak / 2, cy + uy * ak / 2, { renk: TURUNCU, kalinlik: 5 });

  // Açı yayı
  if (alfa > 2 && yar > 34) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(CX, CY, 46, -a, 0, false); ctx.stroke();
  }
  // Kuvvet simgesi (sayfaya doğru ⊗), yarıçapı kuvvetle büyür
  if (s > 0.02 && F > 0) {
    const r = (10 + 38 * Math.sqrt(F / F_MAKS)) * Math.min(1, Math.max(p, 0.001));
    ctx.beginPath(); ctx.arc(CX, CY, r, 0, 7); ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fill();
    ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 3.5; ctx.stroke();
    const c = r * 0.55; ctx.beginPath(); ctx.moveTo(CX - c, CY - c); ctx.lineTo(CX + c, CY + c); ctx.moveTo(CX - c, CY + c); ctx.lineTo(CX + c, CY - c); ctx.stroke();
  }

  // Etiketler
  etik(ctx, "*B* →  " + nicelikTR(B, "T", 2), 106, BY0 - 20 + 2, { renk: MOR });
  const px = Math.sin(a), py = Math.cos(a), kay = 26 + 58 * s;
  const kenar = (x, y) => [Math.min(Math.max(x, BX0 + 70), BX1 - 70), Math.min(Math.max(y, BY0 + 18), BY1 - 18)];
  etik(ctx, "*I* = " + nicelikTR(I, "A", 1), ...kenar(x1 - px * kay * 0.8 - ux * 4, y1 - py * kay * 0.8 - uy * 4), { renk: TURUNCU });
  etik(ctx, "ℓ = " + nicelikTR(l, "m", 2), ...kenar(CX - ux * yar * 0.55 + px * kay, CY - uy * yar * 0.55 + py * kay), { renk: INK });
  if (alfa > 2 && yar > 34) etik(ctx, "*α* = " + nicelikTR(alfa, "°", 0), CX + 108 * Math.cos(a / 2), CY - 108 * Math.sin(a / 2) + 0, { renk: INK });

  // Kuvvet göstergesi (sağ panel)
  const gx = 484, gw = 146;
  yuvarlakDikdortgen(ctx, gx, 8, gw, 404, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, "Kuvvet *F*", gx + gw / 2, 36, { boyut: 22, kalin: true, renk: KIRMIZI, hiza: "center", taban: "middle" });
  const bx = gx + 70, bw = 50, by0 = 56, by1 = 296;
  yuvarlakDikdortgen(ctx, bx, by0, bw, by1 - by0, 8); ctx.fillStyle = "#EEF0F3"; ctx.fill(); ctx.strokeStyle = etema.kalin; ctx.lineWidth = 1.5; ctx.stroke();
  const olcek = OLCEKLER.find((o) => o >= F - 1e-12) ?? F_MAKS, dol = Math.max(0, Math.min(1, (F / olcek) * p)) * (by1 - by0 - 4);
  if (dol > 1) { yuvarlakDikdortgen(ctx, bx + 2, by1 - 2 - dol, bw - 4, dol, 6); ctx.fillStyle = KIRMIZI; ctx.fill(); }
  ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.lineWidth = 1.5;
  for (const f of [0, 0.5, 1]) { const y = by1 - 2 - f * (by1 - by0 - 4); ctx.beginPath(); ctx.moveTo(bx - 8, y); ctx.lineTo(bx, y); ctx.stroke(); }
  yazi(ctx, "0", bx - 12, by1 - 2, { boyut: 20, hiza: "right", taban: "middle", renk: SOLUK });
  yazi(ctx, sayiTR(olcek, 3), bx - 12, by0 + 6, { boyut: 20, hiza: "right", taban: "middle", renk: SOLUK });
  zenginYazi(ctx, g.ana, gx + gw / 2, 334, { boyut: 26, kalin: true, renk: g.anaRenk ?? KIRMIZI, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt ?? "", gx + gw / 2, 368, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, alfa < 1 ? "tel alana paralel" : alfa > 89 ? "tel alana dik" : "", gx + gw / 2, 394, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, p: 1, ana: nicelikTR(s.F, "N", 4), anaRenk: KIRMIZI, alt: "(sayfaya doğru ⊗)", lab: durum.lab });
}
