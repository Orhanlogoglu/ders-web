// `wireForce` sahnesi (11. sınıf Elektrik ve Manyetizma, Manyetik Alan; program içi). Yalnızca web (Swift karşılığı yok).
// "Manyetik alanda akım geçen tel" (imageText) ve "Ölçümler: tele etki eden kuvvet" slaytlarının yerine geçer.
//
// Fizik: alana dik, ℓ boyunda akım taşıyan telde F = I·ℓ×B (vektör çarpımı), büyüklüğü F = B·I·ℓ·sin α (α: tel ile alan arası açı).
//   Koordinat: x sağa, y yukarı, z okuyucuya. Alan sayfaya girer (⊗): B = −z.
//   Akım sağa (+x): F ∝ x × (−z) = +y → YUKARI.  Akım sola: aşağı.  Alan sayfadan çıkar (⊙, +z) ve akım sağa: x × z = −y → aşağı.
//   Genel: F yönü = (akım işareti)·(alan işareti); işaret: akım sağa = +1, alan ⊗ = +1, kuvvet yukarı = +1.
//   Sağ el kuralı: başparmak akım yönünde, dört parmak alan yönünde, avuç içi kuvvetin yönüne bakar.
//   Örnek: B = 0,1 T, I = 2 A, ℓ = 0,05 m → F = 0,01 N.
// Evreler: rule, reverseI, reverseB, parallel, ratios, example.
// Görünüş (Enerji ünitesi stili): bakır tel 3B laboratuvarda (elektrik3d.js); alan bölgesi, ⊗/⊙ işaretleri, oklar, etiketler ve
//   şeritler 2B. Alan bölgesi telin arkasında (3B'den önce), oklar ve etiketler üstünde (3B'den sonra) çizilir. WebGL yoksa 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, yaziGenisligi, alfaRenk, yumusat, sinirla, karistir, ok as okCiz, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, tel as tel3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "rule", duration: 5.5 },
  { name: "reverseI", duration: 3.5 },
  { name: "reverseB", duration: 4.5 },
  { name: "parallel", duration: 5 },
  { name: "ratios", duration: 6 },
  { name: "example", duration: 4 },
];

// ---------- Model (saf işlevler) ----------
/** Kuvvetin büyüklüğü (N): F = B·I·ℓ·sin α; B T, I A, ℓ m, α derece. */
export const kuvvet = (B, I, l, alfaDerece = 90) => B * I * l * Math.sin((alfaDerece * Math.PI) / 180);
/** Kuvvetin yönü: (akım işareti)·(alan işareti) → +1 yukarı, −1 aşağı. Akım sağa = +1, alan sayfaya (⊗) = +1. */
export const kuvvetYonu = (akimIsaret, alanIsaret) => akimIsaret * alanIsaret;
/** Vektör çarpımı a×b (üç boyutlu); doğrulama için. */
export const capraz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Ana sahnenin (akım, alan) işaretleri; sürekli geçişli (−1…1). Evre sonrası durumlar da buradan: reverseB bitince akım +1, alan ⊙ (−1). */
export function durum(kare) {
  const rI = yumusat(kare.ilerleme("reverseI")), rB = kare.ilerleme("reverseB");
  let akim = 1 - 2 * rI, alan = 1;
  if (kare.basladi("reverseB")) {
    akim = -1 + 2 * yumusat(sinirla(rB / 0.3));                // akım eski yönüne döner
    alan = 1 - 2 * yumusat(sinirla((rB - 0.4) / 0.5));         // sonra alan ters çevrilir
  }
  return { akim, alan, kuvvet: akim * alan };
}
/** Paralel evresindeki açı (derece): 90° → 0°. */
export function aciDerece(kare) { return 90 * (1 - yumusat(sinirla((kare.ilerleme("parallel") - 0.25) / 0.55))); }

// ---------- Çizim ----------
const MOR = etema.alan, TURUNCU = etema.akim, TURUNCU_YAZI = etema.akimYazi, KIRMIZI = etema.kuvvet, INK = etema.yazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const NS = " ";
const X0 = 50, X1 = 535, Y0 = 50, Y1 = 290, WY = 170, TX0 = 130, TX1 = 455, TXM = (TX0 + TX1) / 2;

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}

/** ⊗ (işaret > 0) ya da ⊙ (işaret < 0); |işaret| küçükken küçülür (geçiş). */
function alanIsareti(ctx, x, y, isaret, alfa = 1, r = 8, renk = MOR) {
  const k = Math.abs(isaret); if (k < 0.04) return;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = 2;
  const rr = r * (0.4 + 0.6 * k);
  ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke();
  if (isaret > 0) { const a = rr * 0.55; ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x - a, y + a); ctx.lineTo(x + a, y - a); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y, rr * 0.28, 0, 7); ctx.fill(); }
  ctx.restore();
}

function bolge(ctx) {
  yuvarlakDikdortgen(ctx, X0, Y0, X1 - X0, Y1 - Y0, 12); ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fill();
  ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
}
/** Tel: 3B laboratuvar varsa (`telBoyutlu`) yalnızca kaydedilir, yoksa 2B çizilir. */
let telListesi = null;
function tel(ctx, x0, y0, x1, y1) {
  if (telListesi) { telListesi.push({ x0, y0, x1, y1, a: ctx.globalAlpha }); return; }
  ctx.save(); ctx.lineCap = "round";
  ctx.strokeStyle = INK; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.restore();
}
/** İşaretli yatay ok: merkez (cx, y), uzunluk uz (negatif sola). */
function yatayOk(ctx, cx, y, uz, renk, kal = 6) { if (Math.abs(uz) > 2 * kal) okCiz(ctx, cx - uz / 2, y, cx + uz / 2, y, { renk, kalinlik: kal }); }
/** İşaretli düşey ok: merkez (x, cy), uzunluk uz (pozitif yukarı). */
function dikeyOk(ctx, x, cy, uz, renk, kal = 6) { if (Math.abs(uz) > 2 * kal) okCiz(ctx, x, cy + uz / 2, x, cy - uz / 2, { renk, kalinlik: kal }); }

/** Ana sahne: alan bölgesi, tel, akım ve kuvvet okları. g: { akim, alan, kuvvet, giris (alan+tel), akimG, kuvG, olcu (ℓ çizgisi), etiket: {B, I, F, L} } */
/** katman: "arka" (bölge, işaretler, tel kaydı) | "on" (ölçü, oklar, etiketler) | yok (hepsi, 2B sırası). */
function anaSahne(ctx, g, alfa, katman) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  if (katman !== "on") {
    bolge(ctx);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) alanIsareti(ctx, 80 + i * 55, 76 + j * 50, g.alan, 0.75);
    tel(ctx, TX0, WY, TX1, WY);
  }
  if (katman === "arka") { ctx.restore(); return; }
  if (g.olcu > 0) {
    ctx.save(); ctx.globalAlpha *= g.olcu; ctx.strokeStyle = alfaRenk(INK, 0.75); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TX0, WY + 16); ctx.lineTo(TX0, WY + 40); ctx.moveTo(TX1, WY + 16); ctx.lineTo(TX1, WY + 40); ctx.moveTo(TX0, WY + 28); ctx.lineTo(TX1, WY + 28); ctx.stroke();
    etik(ctx, g.etiket.L, TXM, WY + 28); ctx.restore();
  }
  const kx = TXM + 90;
  if (g.akimG > 0) { yatayOk(ctx, TXM - 70, WY, 110 * g.akimG * g.akim, TURUNCU, 6); if (g.akimG > 0.6) etik(ctx, g.etiket.I, TXM - 70, WY - 30, { renk: TURUNCU_YAZI }); }
  if (g.kuvG > 0) {
    const uz = 84 * g.kuvG * g.kuvvet, cy = WY - uz / 2 - 8 * Math.sign(uz);
    dikeyOk(ctx, kx, cy, uz, KIRMIZI, 7);
    if (g.kuvG > 0.6) etik(ctx, g.etiket.F, kx + 14, cy, { renk: KIRMIZI, hiza: "left" });
  }
  etik(ctx, g.etiket.B, 118, Y0 + 3, { renk: MOR });
  ctx.restore();
}

function seritKural(ctx, d, alfa, katman) {
  if (alfa <= 0 || katman === "arka") return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 300, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  [["Başparmak: akım", 105], ["Parmaklar: alan", 292], ["Avuç içi: kuvvet", 480]].forEach(([m, x]) => yazi(ctx, m, x, 372, { kalin: true, hiza: "center", taban: "middle" }));
  yatayOk(ctx, 105, 332, 50 * d.akim, TURUNCU, 5);
  alanIsareti(ctx, 292, 332, d.alan, 1, 16);
  dikeyOk(ctx, 480, 332, 46 * d.kuvvet, KIRMIZI, 5);
  ctx.restore();
}

function seritOrnek(ctx, alfa, katman) {
  if (alfa <= 0 || katman === "arka") return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 300, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, `*F* = *B*·*I*·ℓ = 0,1${NS}T · 2${NS}A · 0,05${NS}m`, 292, 328, { hiza: "center", taban: "middle", kalin: true });
  zenginYazi(ctx, `*F* = 0,01${NS}N`, 292, 364, { boyut: 26, hiza: "center", taban: "middle", kalin: true, renk: KIRMIZI });
  ctx.restore();
}

/** Paralel sahne: alan yatay (sayfa düzleminde, →), tel açısı α. */
function paralelSahne(ctx, aciD, alfa, katman) {
  if (alfa <= 0) return;
  const a = (aciD * Math.PI) / 180, s = Math.sin(a), cx = 292, cy = 170, L = 76;
  ctx.save(); ctx.globalAlpha *= alfa;
  if (katman !== "on") {
    bolge(ctx);
    for (const y of [74, 122, 218, 266]) {
      ctx.strokeStyle = alfaRenk(MOR, 0.65); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(X0 + 16, y); ctx.lineTo(X1 - 16, y); ctx.stroke();
      for (const x of [150, 292, 430]) { ctx.fillStyle = alfaRenk(MOR, 0.8); ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x - 5, y - 6); ctx.lineTo(x - 5, y + 6); ctx.closePath(); ctx.fill(); }
    }
    ctx.strokeStyle = alfaRenk(MOR, 0.65); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(X0 + 16, cy); ctx.lineTo(X1 - 16, cy); ctx.stroke();
    for (const x of [100, 470]) { ctx.fillStyle = alfaRenk(MOR, 0.8); ctx.beginPath(); ctx.moveTo(x + 8, cy); ctx.lineTo(x - 5, cy - 6); ctx.lineTo(x - 5, cy + 6); ctx.closePath(); ctx.fill(); }
    // tel (merkezden dönen), akım oku telin boyunca
    tel(ctx, cx - L * Math.cos(a), cy + L * Math.sin(a), cx + L * Math.cos(a), cy - L * Math.sin(a));
  }
  if (katman === "arka") { ctx.restore(); return; }
  okCiz(ctx, cx + (L * 0.25) * Math.cos(a), cy - (L * 0.25) * Math.sin(a), cx + (L * 1.02) * Math.cos(a), cy - (L * 1.02) * Math.sin(a), { renk: TURUNCU, kalinlik: 5 });
  // açı yayı ve etiketi
  if (aciD > 2) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 52, -a, 0, false); ctx.stroke();
    const m = a / 2; etik(ctx, "*α*", cx + 80 * Math.cos(m), cy - 80 * Math.sin(m), { renk: INK });
  }
  // kuvvet: sayfaya (⊗), yarıçap sin α ile orantılı
  if (s > 0.04) alanIsareti(ctx, 440, cy, 1, 1, 12 + 22 * s, KIRMIZI);
  etik(ctx, s > 0.04 ? "*F* ⊗" : "*F* = 0", 440, cy + (s > 0.04 ? 12 + 22 * s + 24 : 36), { renk: KIRMIZI });
  etik(ctx, "*B* →", 100, Y0 + 3, { renk: MOR });
  ctx.restore();
  // alt şerit
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 300, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, "*F* = *B*·*I*·ℓ·sin *α*", 292, 328, { hiza: "center", taban: "middle", kalin: true });
  const sd = (Math.round(s * 100) / 100).toFixed(2).replace(".", ",");
  zenginYazi(ctx, `*α* = ${Math.round(aciD)}°  →  sin *α* = ${sd}`, 292, 364, { hiza: "center", taban: "middle", renk: KIRMIZI, kalin: true });
  ctx.restore();
}

/** Oran sahnesi: üç satır, her biri bir büyüklüğü 2 katına çıkarır; kuvvet oku iki katı uzar. */
function oranSahnesi(ctx, p, alfa, katman) {
  if (alfa <= 0 || katman === "arka") return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const satir = [["*I* → 2*I*", "ℓ ve *B* sabit"], ["ℓ → 2ℓ", "*I* ve *B* sabit"], ["*B* → 2*B*", "*I* ve ℓ sabit"]];
  satir.forEach(([ad, alt], k) => {
    const y = 108 + k * 92, a0 = 0.04 + k * 0.3, g = yumusat(sinirla((p - a0) / 0.12)), b = yumusat(sinirla((p - a0 - 0.1) / 0.17));
    if (g <= 0) return;
    ctx.save(); ctx.globalAlpha *= g;
    yuvarlakDikdortgen(ctx, 10, y - 40, 565, 80, 12); ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.5); ctx.lineWidth = 1; ctx.stroke();
    zenginYazi(ctx, ad, 24, y - 12, { kalin: true, taban: "middle" });
    zenginYazi(ctx, alt, 24, y + 16, { taban: "middle", renk: etema.ikincil });
    okCiz(ctx, 215, y, 275, y, { renk: alfaRenk(KIRMIZI, 0.55), kalinlik: 6 });
    zenginYazi(ctx, "→", 292, y, { kalin: true, hiza: "center", taban: "middle" });
    if (b > 0) okCiz(ctx, 316, y, 316 + 124 * b + 4, y, { renk: KIRMIZI, kalinlik: 6 });
    if (b > 0.7) zenginYazi(ctx, "*F* ×2", 458, y, { kalin: true, taban: "middle", renk: KIRMIZI, boyut: 22 });
    ctx.restore();
  });
  ctx.restore();
}

const ETIKET0 = { B: "*B*  ⊗", I: "*I*", F: "*F*", L: "ℓ" };
export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const ad = kare.faz, d = durum(kare), p = kare.oynayanIlerleme;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const baslik = { rule: "Alandaki akım taşıyan tel", reverseI: "Akım ters çevrilir", reverseB: "Alan ters çevrilir", parallel: "Tel alana paralel", ratios: "Kuvvet neye bağlı?", example: "Örnek" }[ad];
  const hepsi = { giris: 1, akimG: 1, kuvG: 1, olcu: 0 };
  const cizim = (k) => {
    if (ad === "rule") {
      const g = { ...d, akimG: yumusat(sinirla((p - 0.2) / 0.2)), kuvG: yumusat(sinirla((p - 0.4) / 0.2)), olcu: yumusat(sinirla((p - 0.62) / 0.15)), etiket: ETIKET0 };
      anaSahne(ctx, g, yumusat(sinirla(p / 0.2)), k);
      seritKural(ctx, d, yumusat(sinirla((p - 0.72) / 0.22)), k);
    } else if (ad === "reverseI" || ad === "reverseB") {
      const bI = ad === "reverseI";
      const etiket = { ...ETIKET0, B: d.alan > 0 ? "*B*  ⊗" : "*B*  ⊙" };
      anaSahne(ctx, { ...d, ...hepsi, olcu: bI ? 1 - yumusat(sinirla(p / 0.2)) : 0, etiket }, 1, k);
      seritKural(ctx, d, 1, k);
    } else if (ad === "parallel") {
      const son = durum({ ilerleme: (n) => (n === "reverseB" || n === "reverseI" ? 1 : 0), basladi: (n) => n === "reverseB" });
      anaSahne(ctx, { ...son, ...hepsi, etiket: { ...ETIKET0, B: "*B*  ⊙" } }, 1 - yumusat(sinirla(p / 0.15)), k);
      paralelSahne(ctx, aciDerece(kare), yumusat(sinirla((p - 0.1) / 0.2)), k);
    } else if (ad === "ratios") {
      paralelSahne(ctx, 0, 1 - yumusat(sinirla(p / 0.1)), k);
      oranSahnesi(ctx, p, yumusat(sinirla((p - 0.02) / 0.08)), k);
    } else if (ad === "example") {
      const etiket = { B: `*B* = 0,1${NS}T  ⊗`, I: `*I* = 2${NS}A`, F: `*F* = 0,01${NS}N`, L: `ℓ = 0,05${NS}m` };
      oranSahnesi(ctx, 1, 1 - yumusat(sinirla(p / 0.15)), k);
      anaSahne(ctx, { akim: 1, alan: 1, kuvvet: 1, ...hepsi, olcu: 1, etiket }, yumusat(sinirla((p - 0.1) / 0.25)), k);
      seritOrnek(ctx, yumusat(sinirla((p - 0.35) / 0.3)), k);
    }
  };
  if (lab) {
    // arka katman (alan bölgesi, işaretler) → 3B teller → ön katman (oklar, etiketler, şeritler)
    telListesi = [];
    cizim("arka");
    const teller = telListesi; telListesi = null;
    const boyutlu = lab.ciz(ctx, g => { for (const t of teller) tel3(g, t.x0, t.y0, t.x1, t.y1, { r: 5.5, a: t.a }); });
    if (!boyutlu) for (const t of teller) { ctx.save(); ctx.globalAlpha = t.a; tel(ctx, t.x0, t.y0, t.x1, t.y1); ctx.restore(); }
    cizim("on");
  } else cizim();
  ctx.restore();
  yazi(ctx, baslik, 14, 26, { kalin: true, taban: "middle" });
}

export const model = { kuvvet, kuvvetYonu, capraz, durum, aciDerece };
