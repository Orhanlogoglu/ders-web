// Akım makarasının (bobin) merkezindeki manyetik alan (11. sınıf Elektrik ve Manyetizma). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/solenoidLab.js ve aynı çizimi kullanır.
// Fizik: uzun makarada merkezde B = 4π·k·N·I / ℓ, k = 10⁻⁷ N/A² (= μ₀/4π).
//   I A, ℓ cm alınınca B = 4π·10⁻⁷·N·I / (ℓ·10⁻²) T = 4π·10⁻²·N·I/ℓ mT (= 0,12566·N·I/ℓ). Örnek: 2 A, 100 sarım, 25 cm → 1,005 mT.
//   Demir çekirdek: ŞEMATİK olarak B 4 kat alınır (gerçek çekirdeklerde çarpan yüzlerce–binlerce olabilir).
//   Yön: üst sıra ⊙ (akım okuyucuya), alt sıra ⊗ ise iç alan sağa, N kutbu sağda (sağ el kuralı); akım ters ise N solda.
// Görünüş (Enerji ünitesi stili): bakır sarımlar ve demir çekirdek 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab);
//   alan çizgileri, ⊙/⊗ kesit işaretleri, kutuplar, ölçüler, ölçer ve yazılar 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, bobin } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const K = 1e-7;                          // N/A²
export const I_ARALIK = [0.5, 5], N_ARALIK = [50, 500], L_ARALIK = [10, 50];
export const VARSAYILAN = { I: 2, N: 100, l: 25 };
export const CEKIRDEK_CARPANI = 4;              // şematik

/** Merkezdeki alan (mT); I A, N sarım, l cm; cekirdek: demir çekirdek var mı. Geçersiz girdide null. */
export function alan(I, N, l, cekirdek = false) {
  if (!(Number.isFinite(I) && Number.isFinite(N) && Number.isFinite(l)) || l <= 0) return null;
  return 4 * Math.PI * 1e-2 * N * Math.abs(I) / l * (cekirdek ? CEKIRDEK_CARPANI : 1);
}
/** SI birimlerinde aynı hesap (A, m → T): doğrulama için. */
export const alanSI = (I, N, lM) => (4 * Math.PI * K * N * Math.abs(I)) / lM;

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(deger) {
  const I = sinir(deger.I, I_ARALIK, VARSAYILAN.I), N = Math.round(sinir(deger.N, N_ARALIK, VARSAYILAN.N)), l = sinir(deger.l, L_ARALIK, VARSAYILAN.l);
  const cekirdek = !!deger.cekirdek, solda = deger.yon === 1;       // yon 0: N kutbu sağda (varsayılan), 1: solda
  return { I, N, l, cekirdek, solda, B: alan(I, N, l, cekirdek) };
}

export const ayarlar = [
  { id: "I", ad: "Akım *I*", min: 0.5, max: 5, adim: 0.5, varsayilan: 2, birim: "A", ondalik: 1 },
  { id: "N", ad: "Sarım sayısı *N*", min: 50, max: 500, adim: 10, varsayilan: 100, ondalik: 0 },
  { id: "l", ad: "Makaranın boyu ℓ", min: 10, max: 50, adim: 1, varsayilan: 25, birim: "cm", ondalik: 0 },
  { id: "yon", ad: "Akımın yönü", tur: "secim", secenekler: ["N kutbu sağda", "N kutbu solda"], varsayilan: 0 },
  { id: "cekirdek", ad: "Demir çekirdek", tur: "anahtar", varsayilan: false },
];
export const formuller = [
  "*B* = 4π·*k*·*N*·*I* / ℓ",
  "*k* = 10⁻⁷ N/A²",
  "Sağ el kuralı: dört parmak akım yönünde kıvrılırsa başparmak N kutbunu gösterir.",
  "Demir çekirdek (şematik): alan 4 kat. Gerçekte çok daha büyüktür.",
];

const sayi = (v, o) => sayiTR(v, o);
const ILK_B = alan(VARSAYILAN.I, VARSAYILAN.N, VARSAYILAN.l);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Merkezdeki alan *B*", deger: sayi(s.B, 3), birim: "mT" },
    { ad: "Sarım yoğunluğu *N*/ℓ", deger: sayi(s.N / (s.l / 100), 0), birim: "sarım/m" },
    { ad: "N kutbu", deger: s.solda ? "solda" : "sağda", birim: "" },
    { ad: `Alan, ilk değerin (${nicelikTR(ILK_B, "mT", 3)}) kaç katı`, deger: "×" + sayi(s.B / ILK_B, 2), birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.l, "cm", 0)} boyunda ${s.N} sarımlı makaradan ${nicelikTR(s.I, "A", 1)} akım geçiyor${s.cekirdek ? ", içinde demir çekirdek var" : ""}; merkezdeki alan ${nicelikTR(s.B, "mT", 3)}, N kutbu ${s.solda ? "solda" : "sağda"}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, KIRMIZI = etema.kuzey, MAVI = etema.guney;
const YAZI = 20;
const SC = 9;                    // px/cm (boy)
const CX = 320, CY = 232, YF = 56;   // makara merkezi, tel sıraları eksenden ±YF

function oklu(ctx, x, y, aci, renk, b = 9) {
  ctx.fillStyle = renk;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(aci) * b, y + Math.sin(aci) * b);
  ctx.lineTo(x - Math.cos(aci) * b * 0.55 - Math.sin(aci) * b * 0.7, y - Math.sin(aci) * b * 0.55 + Math.cos(aci) * b * 0.7);
  ctx.lineTo(x - Math.cos(aci) * b * 0.55 + Math.sin(aci) * b * 0.7, y - Math.sin(aci) * b * 0.55 - Math.cos(aci) * b * 0.7);
  ctx.closePath(); ctx.fill();
}
function sembol(ctx, x, y, yarim, okuyucuya, renk, kalinlik = 2) {
  ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = kalinlik;
  ctx.beginPath(); ctx.arc(x, y, yarim, 0, Math.PI * 2); ctx.stroke();
  if (okuyucuya) { ctx.beginPath(); ctx.arc(x, y, yarim * 0.3, 0, Math.PI * 2); ctx.fill(); }
  else {
    const a = yarim * 0.62;
    ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x + a, y - a); ctx.lineTo(x - a, y + a); ctx.stroke();
  }
}

/** Gösterilen tel kesiti sayısı ve her birinin temsil ettiği sarım. */
export function kesitSayisi(N, lPx) {
  const n = Math.max(3, Math.min(Math.round(N / 20), Math.floor(lPx / 11)));
  return { n, her: N / n };
}

/** girdi: { I, N, l, cekirdek, solda, B, ana, anaRenk, alt, vurgu, lab }; lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  const { I, N, l, cekirdek, solda, B } = g;
  const ink = etema.yazi, soft = etema.ikincil;
  const Lpx = l * SC, xL = CX - Lpx / 2, xR = CX + Lpx / 2;
  const s = solda ? -1 : 1;                  // alan yönü (+1: sağa)
  const { n, her } = kesitSayisi(N, Lpx);
  const kesitX = (i) => xL + (Lpx * (i + 0.5)) / n;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Dışarıdaki dönüş çizgileri (N kutbundan S kutbuna)
  const yukseklik = 70;
  ctx.strokeStyle = alfaRenk(MOR, 0.4); ctx.lineWidth = 2;
  for (const yz of [-1, 1]) {
    const xN = s > 0 ? xR : xL, xS = s > 0 ? xL : xR;
    ctx.beginPath();
    ctx.moveTo(xN, CY + yz * 24);
    ctx.bezierCurveTo(xN + s * 120, CY + yz * (24 + yukseklik * 1.5), xS - s * 120, CY + yz * (24 + yukseklik * 1.5), xS, CY + yz * 24);
    ctx.stroke();
    const my = CY + yz * (24 + yukseklik * 1.5 * 0.75);
    oklu(ctx, (xN + xS) / 2, my, s > 0 ? Math.PI : 0, alfaRenk(MOR, 0.65), 8);
  }

  // 3B: sarımlar (yatay eksenli bobin; her halka bir kesit çiftidir) ve demir çekirdek
  const boyutlu = g.lab?.ciz(ctx, l3 => bobin(l3, CX, CY, {
    eksen: "x", konumlar: Array.from({ length: n }, (_, i) => kesitX(i)), r: YF, tel: Math.min(3.6, (Lpx / n) * 0.3),
    cekirdek: cekirdek ? { r: 30, boy: Lpx - 12 } : null,
  }));

  if (!boyutlu) {
    // Demir çekirdek
    if (cekirdek) {
      ctx.fillStyle = "#B8BEC7"; ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2;
      yuvarlakDikdortgen(ctx, xL + 6, CY - 30, Lpx - 12, 60, 4); ctx.fill(); ctx.stroke();
    }
    // Makara gövdesi
    ctx.strokeStyle = alfaRenk(AKIM, 0.5); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(xL, CY - YF); ctx.lineTo(xR, CY - YF); ctx.moveTo(xL, CY + YF); ctx.lineTo(xR, CY + YF); ctx.stroke();
  }

  // İç alan çizgileri: sayı alanla artar
  const adet = Math.max(2, Math.min(9, Math.round(1.5 + 1.6 * Math.log2(1 + B * 4))));
  const aralik = (2 * (YF - 12)) / (adet + 1);
  ctx.strokeStyle = alfaRenk(MOR, 0.85); ctx.lineWidth = 2.5;
  for (let i = 1; i <= adet; i++) {
    const y = CY - (YF - 12) + i * aralik;
    if (cekirdek && Math.abs(y - CY) < 30) continue;      // çekirdeğin içinde çizgi gösterme (çekirdek çizgileri taşır)
    ctx.beginPath(); ctx.moveTo(xL + 14, y); ctx.lineTo(xR - 14, y); ctx.stroke();
    oklu(ctx, CX + s * (Lpx * 0.28), y, s > 0 ? 0 : Math.PI, MOR, 8);
    oklu(ctx, CX - s * (Lpx * 0.28), y, s > 0 ? 0 : Math.PI, MOR, 8);
  }
  if (cekirdek) {
    for (const y of [CY - 40, CY + 40]) { ctx.beginPath(); ctx.moveTo(xL + 14, y); ctx.lineTo(xR - 14, y); ctx.stroke(); oklu(ctx, CX, y, s > 0 ? 0 : Math.PI, MOR, 8); }
  }

  // Tel kesitleri: üst sıra ⊙ (akım okuyucuya), alt sıra ⊗; N kutbu solda ise tersi
  const yar = Math.min(6, (Lpx / n) * 0.42);
  for (let i = 0; i < n; i++) {
    const x = kesitX(i);
    if (boyutlu) {           // bakırın üstünde okunsun diye beyaz zemin
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      for (const y of [CY - YF, CY + YF]) { ctx.beginPath(); ctx.arc(x, y, yar + 1.5, 0, Math.PI * 2); ctx.fill(); }
    }
    sembol(ctx, x, CY - YF, yar, !solda, AKIM, 2);
    sembol(ctx, x, CY + YF, yar, solda, AKIM, 2);
  }

  // Merkezde alan ölçer
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  yuvarlakDikdortgen(ctx, CX - 14, CY - 14, 28, 28, 5); ctx.fill(); ctx.stroke();
  oklu(ctx, CX + s * 3, CY, s > 0 ? 0 : Math.PI, MOR, 9);

  // N ve S kutupları
  const kutup = (x, harf, renk) => {
    ctx.beginPath(); ctx.arc(x, CY, 18, 0, Math.PI * 2);
    ctx.fillStyle = alfaRenk(renk, 0.15); ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.stroke();
    yazi(ctx, harf, x, CY + 1, { boyut: 26, kalin: true, renk, hiza: "center", taban: "middle" });
  };
  kutup(solda ? xL - 30 : xR + 30, "N", KIRMIZI);
  kutup(solda ? xR + 30 : xL - 30, "S", MAVI);

  // Boy ölçü çizgisi (altta)
  const yd = 360;
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(xL, yd); ctx.lineTo(xR, yd);
  ctx.moveTo(xL, yd - 7); ctx.lineTo(xL, yd + 7); ctx.moveTo(xR, yd - 7); ctx.lineTo(xR, yd + 7); ctx.stroke();
  ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(xL, CY + YF + 10); ctx.lineTo(xL, yd - 9); ctx.moveTo(xR, CY + YF + 10); ctx.lineTo(xR, yd - 9); ctx.stroke(); ctx.setLineDash([]);
  zenginYazi(ctx, "ℓ = " + nicelikTR(l, "cm", 0), CX, yd + 12, { boyut: YAZI, kalin: true, renk: ink, hiza: "center", taban: "top" });

  // Etiketler ve ölçer
  zenginYazi(ctx, `*I* = ${nicelikTR(I, "A", 1)}`, 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*N* = ${N} sarım`, 12, 48, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  if (cekirdek) yazi(ctx, "Demir çekirdek: şematik ×4", 12, 74, { boyut: YAZI, renk: soft, taban: "middle" });
  const gx = w - 262, gy = 4, gw = 250, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 22, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 6, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  yazi(ctx, her > 1.01 ? `Her kesit ≈ ${sayiTR(her, her % 1 ? 1 : 0)} sarımı temsil eder` : "Her kesit bir sarım", w - 12, h - 10, { boyut: YAZI, renk: soft, hiza: "right", taban: "bottom" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: "*B* = " + nicelikTR(s.B, "mT", 3), anaRenk: MOR, alt: "alan ölçer", lab: durum.lab });
}
