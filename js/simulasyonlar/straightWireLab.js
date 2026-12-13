// Düz telin manyetik alanı (11. sınıf Elektrik ve Manyetizma, "Manyetik alan ve manyetik kuvvet"). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/straightWireLab.js ve aynı çizimi kullanır.
// Fizik: sonsuz uzun düz telden d uzaktaki alan B = 2·k·I / d, k = 10⁻⁷ N/A² (= μ₀/4π); yön sağ el kuralıyla,
//   tele teğet çemberler. Tel sayfaya dik (üstten görünüş): akım içeri (⊗) ise alan saat yönünde, dışarı (⊙) ise saat yönünün tersine.
//   I A, d cm alınınca B(μT) = 2·10⁻⁷·I / (d·10⁻²) · 10⁶ = 20·I/d. Örnek: I = 10 A, d = 5 cm → 40 μT. Dünya'nın alanı yok sayılır.
// Görünüş (Enerji ünitesi stili): bakır tel (sayfaya dik) ve pusula (algılayıcı) 3B laboratuvarda (elektrik3d.js; serbest modda
//   durum.lab); alan çizgileri, oklar, ölçüler, ölçer kutusu ve yazılar 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, ok, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, dikTel, pusula as pusula3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const K = 1e-7;                          // N/A²
export const I_ARALIK = [1, 20], D_ARALIK = [1, 10];
export const VARSAYILAN = { I: 10, d: 5 };

/** Alan büyüklüğü (μT); I A, d cm. Geçersiz girdide null. */
export function alan(I, d) {
  if (!(Number.isFinite(I) && Number.isFinite(d)) || d <= 0) return null;
  return 20 * Math.abs(I) / d;
}
/** SI birimlerinde aynı hesap (A, m → T): doğrulama için. */
export const alanSI = (I, dM) => (2 * K * Math.abs(I)) / dM;

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(deger) {
  const I = sinir(deger.I, I_ARALIK, VARSAYILAN.I), d = sinir(deger.d, D_ARALIK, VARSAYILAN.d);
  const ic = deger.yon !== 1;                    // 0: içeri ⊗ (varsayılan), 1: dışarı ⊙
  return { I, d, ic, B: alan(I, d) };
}

export const ayarlar = [
  { id: "I", ad: "Akım *I*", min: 1, max: 20, adim: 1, varsayilan: 10, birim: "A", ondalik: 0 },
  { id: "d", ad: "Uzaklık *d*", min: 1, max: 10, adim: 0.5, varsayilan: 5, birim: "cm", ondalik: 1 },
  { id: "yon", ad: "Akımın yönü", tur: "secim", secenekler: ["içeri ⊗", "dışarı ⊙"], varsayilan: 0 },
];
export const formuller = [
  "*B* = 2*k*·*I* / *d*",
  "*k* = 10⁻⁷ N/A²",
  "Sağ el kuralı: başparmak akım yönünde, dört parmak alanın yönünde.",
];

const sayi = (v, o) => sayiTR(v, o);
const ILK_B = alan(VARSAYILAN.I, VARSAYILAN.d);
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Manyetik alan *B*", deger: sayi(s.B, 1), birim: "μT" },
    { ad: "Alanın yönü", deger: s.ic ? "saat yönü" : "saat yönünün tersi", birim: "" },
    { ad: `Alan, ilk değerin (${nicelikTR(ILK_B, "μT", 0)}) kaç katı`, deger: "×" + sayi(s.B / ILK_B, 2), birim: "" },
    { ad: "*B*·*d*", deger: sayi(s.B * s.d, 1), birim: "μT·cm" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Düşey tel sayfaya ${s.ic ? "giren" : "çıkan"} ${nicelikTR(s.I, "A", 0)} akım taşıyor; ${nicelikTR(s.d, "cm", 1)} uzaktaki noktada alan ${nicelikTR(s.B, "μT", 1)}, yönü ${s.ic ? "saat yönünde" : "saat yönünün tersinde"}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan;
const YAZI = 20;
const SC = 28;                 // px/cm
const WX = 190, WY = 215;      // tel kesiti (üstten görünüş)
const RT = 10, RP = 16;        // tel kesiti ve pusula yarıçapı

/** Pusula iğnesi açısı (ekran, y aşağı): alanın tele teğet yönü, algılayıcı telin sağında. ⊗ → saat yönü → aşağı. */
export const igneAcisi = (ic) => (ic ? Math.PI / 2 : -Math.PI / 2);

function oklu(ctx, x, y, aci, renk) {
  ctx.fillStyle = renk;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(aci) * 7, y + Math.sin(aci) * 7);
  ctx.lineTo(x - Math.cos(aci) * 4 - Math.sin(aci) * 5, y - Math.sin(aci) * 4 + Math.cos(aci) * 5);
  ctx.lineTo(x - Math.cos(aci) * 4 + Math.sin(aci) * 5, y - Math.sin(aci) * 4 - Math.cos(aci) * 5);
  ctx.closePath(); ctx.fill();
}

/**
 * girdi: { I, d, ic, B, p, igne (açı), ana, anaRenk, alt, vurgu, lab }; p: B okunun ilerlemesi 0–1. lab: 3B laboratuvar (yoksa 2B).
 */
export function cizSahne(ctx, w, h, g) {
  const { I, d, ic, B } = g, p = g.p ?? 1;
  const sx = WX + d * SC;
  const ink = etema.yazi, soft = etema.ikincil;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Alan çizgileri: yarıçaplar geometrik dizilir (tele yakın sık, uzakta seyrek); akım artınca çizgi sayısı artar.
  const n = Math.round(3 + I * 0.45);
  const r0 = 0.9 * SC, r1 = 11.5 * SC;
  ctx.strokeStyle = alfaRenk(MOR, 0.5); ctx.lineWidth = 2;
  const dir = ic ? 1 : -1;     // ekranda saat yönü = artan açı (y aşağı)
  for (let i = 0; i < n; i++) {
    const r = r0 * Math.pow(r1 / r0, i / (n - 1));
    ctx.beginPath(); ctx.arc(WX, WY, r, 0, Math.PI * 2); ctx.stroke();
    for (const th of [-0.9 + i * 0.55, -0.9 + i * 0.55 + Math.PI]) {
      const x = WX + Math.cos(th) * r, y = WY + Math.sin(th) * r;
      if (x < 12 || x > w - 12 || y < 12 || y > h - 40) continue;
      oklu(ctx, x, y, th + dir * Math.PI / 2, alfaRenk(MOR, 0.75));
    }
  }
  // Algılayıcıdan geçen çember (kesikli)
  ctx.strokeStyle = alfaRenk(soft, 0.7); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.arc(WX, WY, d * SC, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

  // 3B: bakır tel ve pusula
  const ia = g.igne ?? igneAcisi(ic);
  const boyutlu = g.lab?.ciz(ctx, l => { dikTel(l, WX, WY, { r: RT, z0: -20, z1: 4 }); pusula3(l, sx, WY, ia, { r: RP, yukseklik: 6 }); });

  // Tel kesiti (3B'de bakırın üst yüzünde işaret)
  const rt = boyutlu ? 7.5 : RT;
  ctx.beginPath(); ctx.arc(WX, WY, rt, 0, Math.PI * 2);
  ctx.fillStyle = boyutlu ? "rgba(255,255,255,0.88)" : "#FFFFFF"; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = boyutlu ? 2 : 2.5; ctx.stroke();
  ctx.fillStyle = ink; ctx.strokeStyle = ink;
  if (ic) {
    ctx.lineWidth = 2.5; ctx.beginPath();
    const a = rt * 0.55;
    ctx.moveTo(WX - a, WY - a); ctx.lineTo(WX + a, WY + a); ctx.moveTo(WX + a, WY - a); ctx.lineTo(WX - a, WY + a); ctx.stroke();
  } else { ctx.beginPath(); ctx.arc(WX, WY, 3.2, 0, Math.PI * 2); ctx.fill(); }

  // Alan oku (mor): algılayıcıdan, alanın yönünde (çizgi uzunluğu logaritmik: çok farklı değerler sığsın)
  const uz = (18 + 18 * Math.log(1 + B / 4)) * p;
  const ya = igneAcisi(ic);
  if (uz > 6) {
    const yb = WY + Math.sin(ya) * (RP + 3);
    ok(ctx, sx, yb, sx, yb + Math.sin(ya) * uz, { renk: MOR, kalinlik: 5 });
    zenginYazi(ctx, "*B*", sx + 14, yb + Math.sin(ya) * uz * 0.6, { boyut: YAZI, kalin: true, renk: MOR, hiza: "left", taban: "middle" });
  }

  // Pusula (algılayıcı, 2B yedek): iğne alan yönünde; ucu kırmızı
  if (!boyutlu) {
    ctx.beginPath(); ctx.arc(sx, WY, RP, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.stroke();
    const ux = Math.cos(ia), uy = Math.sin(ia), vx = -uy, vy = ux;
    const iguc = (s, c) => { ctx.beginPath(); ctx.moveTo(sx + ux * s, WY + uy * s); ctx.lineTo(sx + vx * 4.5, WY + vy * 4.5); ctx.lineTo(sx - vx * 4.5, WY - vy * 4.5); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
    iguc(12, etema.kuzey); iguc(-12, "#8A93A3");
    ctx.beginPath(); ctx.arc(sx, WY, 2, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill();
  }

  // Uzaklık ölçü çizgisi (altta) ve kesikli uzantılar
  const yd = 366, xm = (WX + sx) / 2;
  ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(WX, WY + RT + 4); ctx.lineTo(WX, yd + 14); ctx.moveTo(sx, 342); ctx.lineTo(sx, yd + 14); ctx.stroke(); ctx.setLineDash([]);
  ok(ctx, xm, yd, WX, yd, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, xm, yd, sx, yd, { renk: ink, kalinlik: 2.5, hale: false });
  const dm = nicelikTR(d, "cm", 1);
  zenginYazi(ctx, "*d* = " + dm, xm, yd - 8, { boyut: YAZI, kalin: true, renk: ink, hiza: "center", taban: "bottom" });

  // Etiketler ve ölçer
  zenginYazi(ctx, `*I* = ${nicelikTR(I, "A", 0)}`, 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  yazi(ctx, ic ? "⊗ akım sayfaya girer" : "⊙ akım sayfadan çıkar", 12, 48, { boyut: YAZI, renk: soft, taban: "middle" });
  const gx = w - 262, gy = 4, gw = 250, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 22, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 6, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  yazi(ctx, ic ? "Alan saat yönünde" : "Alan saat yönünün tersinde", w / 2, h - 10, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, {
    ...s, p: 1,
    ana: "*B* = " + nicelikTR(s.B, "μT", 1), anaRenk: MOR,
    alt: "alan ölçer", lab: durum.lab,
  });
}
