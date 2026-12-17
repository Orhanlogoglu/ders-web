// 2–3 düz telin bir noktadaki bileşke manyetik alanı (11. sınıf Elektrik ve Manyetizma, "Manyetik alan"). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/multiWireLab.js ve aynı çizimi kullanır.
// Fizik: sonsuz uzun düz telden d uzakta B = 2·k·I / d (k = 10⁻⁷ N/A²); I A, d cm alınınca B(μT) = 20·I/d.
//   Üstten görünüş (tel sayfaya dik): akım okuyucuya (⊙) ise alan telin çevresinde saat yönünün tersine, sayfaya (⊗) ise saat yönüne.
//   Telden P'ye birim vektör r̂ = (dx, dy)/d (y yukarı) ise ⊙ akım için B yönü = (−dy, dx)/d; ⊗ için tersi.
//   Bileşke: vektör toplamı (uç uca ekleme). Örnek: 6 A ⊙ tel (−4,5; 0) ve 4 A ⊙ tel (4,5; 0), P = (0; 0): 26,7 − 17,8 → 8,9 μT (ters yönlü, farkları).
//   Akım işareti: + ⊙ (okuyucuya), − ⊗ (sayfaya); 0 = akım yok.
// Görünüş (Enerji ünitesi stili): bakır teller ve pusula (P'de, iğne bileşke yönünde) 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab);
//   alan vektörleri, ⊙/⊗ işaretleri, etiketler, ölçer 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, dikTel, pusula as pusula3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, vektor, sembol, zemin, olcer, etiket } from "./manyetikOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const SABIT_TELLER = [{ x: -4.5, y: 0 }, { x: 4.5, y: 0 }, { x: 0, y: 5.5 }];   // cm
export const I_ARALIK = [-10, 10], PX_ARALIK = [-8, 8], PY_ARALIK = [-5, 6];
export const VARSAYILAN = { n: 0, I1: 6, I2: 4, I3: 3, Px: 0, Py: 2 };

/** Bir telin P'deki alanı: { bx, by, B (μT) }. Tel konumu, P: cm; I: A (+ ⊙ okuyucuya). Tele çok yakınsa (d < 0,05 cm) null. */
export function telAlani(tel, P) {
  const dx = P.x - tel.x, dy = P.y - tel.y, d = Math.hypot(dx, dy);
  if (!(d > 0.05) || !Number.isFinite(tel.I)) return null;
  const B = 20 * Math.abs(tel.I) / d;          // μT
  const s = Math.sign(tel.I);                  // +1: ⊙ → (−dy, dx)/d
  return { bx: s * B * (-dy / d), by: s * B * (dx / d), B, d };
}
/** Bileşke: { bx, by, B, aci (° , +x'ten saat yönünün tersine, 0–360), parcalar: [telAlani…] }. Geçersizse null. */
export function bileske(teller, P) {
  const parcalar = teller.map((t) => telAlani(t, P));
  if (parcalar.some((p) => p === null)) return null;
  const bx = parcalar.reduce((a, p) => a + p.bx, 0), by = parcalar.reduce((a, p) => a + p.by, 0);
  const B = Math.hypot(bx, by);
  let aci = (Math.atan2(by, bx) * 180) / Math.PI; if (aci < 0) aci += 360;
  return { bx, by, B, aci: B < 1e-9 ? null : aci, parcalar };
}
const YONLER = ["sağa →", "sağ üste ↗", "yukarı ↑", "sol üste ↖", "sola ←", "sol alta ↙", "aşağı ↓", "sağ alta ↘"];
/** Alan yönü için kısa sözlü ad (45°'lik sekizde birler). */
export const yonAdi = (aci) => (aci === null ? "sıfır" : YONLER[Math.round(aci / 45) % 8]);

function kur(deger) {
  const n = deger.n === 1 ? 3 : 2;
  const I = [deger.I1, deger.I2, deger.I3].map((v, i) => Math.round(sinir(v, I_ARALIK, [VARSAYILAN.I1, VARSAYILAN.I2, VARSAYILAN.I3][i])));
  const teller = SABIT_TELLER.slice(0, n).map((t, i) => ({ ...t, I: I[i] }));
  const P = { x: Math.round(sinir(deger.Px, PX_ARALIK, 0)), y: Math.round(sinir(deger.Py, PY_ARALIK, 2)) };
  return { n, teller, P, sonuc: bileske(teller, P) };
}

export const ayarlar = [
  { id: "n", ad: "Tel sayısı", tur: "secim", secenekler: ["2 tel", "3 tel"], varsayilan: 0 },
  { id: "I1", ad: "*I*₁ (+ ⊙ dışarı, − ⊗ içeri)", min: -10, max: 10, adim: 1, varsayilan: 6, birim: "A", ondalik: 0 },
  { id: "I2", ad: "*I*₂ (+ ⊙, − ⊗)", min: -10, max: 10, adim: 1, varsayilan: 4, birim: "A", ondalik: 0 },
  { id: "I3", ad: "*I*₃ (+ ⊙, − ⊗; 3 telde)", min: -10, max: 10, adim: 1, varsayilan: 3, birim: "A", ondalik: 0 },
  { id: "Px", ad: "P noktası: *x*", min: -8, max: 8, adim: 1, varsayilan: 0, birim: "cm", ondalik: 0 },
  { id: "Py", ad: "P noktası: *y*", min: -5, max: 6, adim: 1, varsayilan: 2, birim: "cm", ondalik: 0 },
];
export const formuller = [
  "*B*ᵢ = 2*k*·*I*ᵢ / *d*ᵢ   (her tel için)",
  "**B** = **B**₁ + **B**₂ (+ **B**₃)   vektör toplamı",
  "*k* = 10⁻⁷ N/A²",
  "Sağ el kuralı: başparmak akımda, dört parmak alanın yönünde.",
];

const sayi = (v, o) => sayiTR(v, o);
export function okumalar(deger) {
  const s = kur(deger);
  if (!s.sonuc) return [{ ad: "P noktası", deger: "tel üzerinde", birim: "" }];
  const o = s.sonuc.parcalar.map((p, i) => ({ ad: `Tel ${i + 1}: *B*${"₁₂₃"[i]}  (${s.teller[i].I === 0 ? "akım yok" : s.teller[i].I > 0 ? "⊙" : "⊗"})`, deger: sayi(p.B, 1), birim: `μT (d = ${sayi(p.d, 1)} cm)` }));
  o.push({ ad: "Bileşke alan *B*", deger: sayi(s.sonuc.B, 1), birim: "μT" });
  o.push({ ad: "Bileşke yönü", deger: s.sonuc.aci === null ? "sıfır" : `${sayi(s.sonuc.aci, 0)}° · ${yonAdi(s.sonuc.aci)}`, birim: "" });
  return o;
}
export function aciklama(deger) {
  const s = kur(deger);
  if (!s.sonuc) return "P noktası telin üzerinde";
  return `${s.n} düz tel sayfaya dik; akımlar ${s.teller.map((t) => (t.I === 0 ? "yok" : nicelikTR(Math.abs(t.I), "A", 0) + (t.I > 0 ? " ⊙" : " ⊗"))).join(", ")}; P (${s.P.x}; ${s.P.y}) noktasında bileşke alan ${nicelikTR(s.sonuc.B, "μT", 1)}${s.sonuc.aci === null ? "" : ", yönü " + yonAdi(s.sonuc.aci)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan;
const SC0 = 24, O0 = [300, 232];                // px/cm, başlangıç noktasının ekrandaki yeri
const RT = 11, PUSULA_R = 17;
const MOR_KOYU = "#5A2A8A";

/**
 * girdi: { teller:[{x,y,I}], P:{x,y}, ana, anaRenk, alt, vurgu, lab, sc, o:[ox,oy], vektorGoster }
 * Bileşke hesabı burada yapılır; lab: 3B laboratuvar (yoksa 2B).
 */
export function cizSahne(ctx, w, h, g) {
  const sc = g.sc ?? SC0, [ox, oy] = g.o ?? O0;
  const ex = (x) => ox + x * sc, ey = (y) => oy - y * sc;
  const ink = etema.yazi, soft = etema.ikincil;
  const s = bileske(g.teller, g.P);
  const px = ex(g.P.x), py = ey(g.P.y);
  ctx.save();
  zemin(ctx, w, h);

  // Eksen çizgileri (hafif) ve karton (2B yedek)
  const tahta = [ox - 215, oy - 150, 430, 300];
  const boyutlu = g.lab?.ciz(ctx, l => {
    l.kutu(ox, oy + 3, -16, tahta[2], tahta[3], 6, 0xfffdf6, 1, 0.1);
    for (const t of g.teller) dikTel(l, ex(t.x), ey(t.y), { r: RT, z0: -20, z1: 4 });
    const ia = s && s.aci !== null ? -(s.aci * Math.PI) / 180 : -Math.PI / 2;
    pusula3(l, px, py, ia, { r: PUSULA_R, yukseklik: 6, z: -13 });
  });
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, tahta[0], tahta[1], tahta[2], tahta[3], 8);
    ctx.fillStyle = "rgba(255,253,246,0.92)"; ctx.fill(); ctx.strokeStyle = alfaRenk(soft, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.strokeStyle = alfaRenk(soft, 0.35); ctx.lineWidth = 1; ctx.setLineDash([4, 6]);
  ctx.beginPath(); ctx.moveTo(tahta[0] + 6, oy); ctx.lineTo(tahta[0] + tahta[2] - 6, oy); ctx.moveTo(ox, tahta[1] + 6); ctx.lineTo(ox, tahta[1] + tahta[3] - 6); ctx.stroke(); ctx.setLineDash([]);

  // Tellerden P'ye kesikli uzaklık çizgileri
  ctx.strokeStyle = alfaRenk(soft, 0.55); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  for (const t of g.teller) if (t.I !== 0) { ctx.beginPath(); ctx.moveTo(ex(t.x), ey(t.y)); ctx.lineTo(px, py); ctx.stroke(); }
  ctx.setLineDash([]);

  // Teller (kesit): ⊙ / ⊗ ve akım etiketi
  g.teller.forEach((t, i) => {
    const x = ex(t.x), y = ey(t.y);
    ctx.beginPath(); ctx.arc(x, y, boyutlu ? 8 : RT, 0, Math.PI * 2);
    ctx.fillStyle = boyutlu ? "rgba(255,255,255,0.9)" : "#FFFFFF"; ctx.fill(); ctx.strokeStyle = t.I === 0 ? alfaRenk(ink, 0.4) : ink; ctx.lineWidth = 2; ctx.stroke();
    if (t.I !== 0) {
      ctx.fillStyle = ink; ctx.strokeStyle = ink;
      if (t.I > 0) { ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }
      else { const a = 4.2; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x + a, y - a); ctx.lineTo(x - a, y + a); ctx.stroke(); }
    }
    const ad = t.I === 0 ? `*I*${"₁₂₃"[i]} = 0` : `*I*${"₁₂₃"[i]} = ${nicelikTR(Math.abs(t.I), "A", 0)}`;
    etiket(ctx, ad, x, i === 2 ? y - 24 : y + 24, { renk: etema.akimYazi, hiza: "center" });
  });

  // Vektörler (uç uca): her telin alanı + bileşke
  if (s && g.vektorGoster !== false) {
    const en = Math.max(...s.parcalar.map((p) => p.B), s.B);
    const f = en > 1e-9 ? Math.min(95 / en, 95) : 0;     // μT → px; en uzun ok ≤ 95 px
    let cx = px, cy = py;
    s.parcalar.forEach((p, i) => {
      if (p.B * f < 3 || g.teller[i].I === 0) return;
      const x1 = cx + p.bx * f, y1 = cy - p.by * f;
      vektor(ctx, cx, cy, x1, y1, alfaRenk(MOR, 0.6), 2.5, 9);
      etiket(ctx, `*B*${"₁₂₃"[i]}`, (cx + x1) / 2 + 4, (cy + y1) / 2 - 14, { renk: MOR, boyut: YAZI });
      cx = x1; cy = y1;
    });
    if (s.B * f >= 3) {
      vektor(ctx, px, py, px + s.bx * f, py - s.by * f, MOR_KOYU, 5, 13);
      etiket(ctx, "*B*", px + s.bx * f * 0.5 - 14, py - s.by * f * 0.5 + 16, { renk: MOR_KOYU, hiza: "center" });
    }
    ctx.fillStyle = soft; 
    yazi(ctx, "Oklar ölçekli: en uzun ok 95 px", 12, h - 10, { boyut: YAZI, renk: soft, taban: "bottom" });
  }
  // P noktası
  if (!boyutlu) {
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.stroke();
  }
  etiket(ctx, "P", px + 14, py - 14, { renk: ink });

  zenginYazi(ctx, g.baslik ?? "Üstten görünüş", 12, 22, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  olcer(ctx, w, g);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, {
    teller: s.teller, P: s.P, ana: "*B* = " + (s.sonuc ? nicelikTR(s.sonuc.B, "μT", 1) : "—"), anaRenk: MOR,
    alt: "bileşke alan (P'de)", lab: durum.lab,
  });
}
