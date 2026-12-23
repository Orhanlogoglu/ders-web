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
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23). Tel çift konturlu; alan sarı, akım turuncu, kuvvet kırmızı.
import { yumusat, sinirla, yuvarlakDikdortgen } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, tebesirCiz, pano, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cizgi, yay, ucOk, sayfaSimge, tel, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";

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
const NS = " ";
const X0 = 50, X1 = 535, Y0 = 50, Y1 = 290, WY = 170, TX0 = 130, TX1 = 455, TXM = (TX0 + TX1) / 2;

/** ⊗ (işaret > 0: alan sayfaya) ya da ⊙ (işaret < 0); |işaret| küçükken küçülür (geçiş). */
const alanIsareti = (ctx, x, y, isaret, alfa = 1, r = 8, renk = ALAN) => sayfaSimge(ctx, x, y, -isaret, { r, a: alfa, renk });
function bolge(ctx) {
  yuvarlakDikdortgen(ctx, X0, Y0, X1 - X0, Y1 - Y0, 12); ctx.fillStyle = alfaRenk(ALAN, 0.05); ctx.fill();
  ctx.save(); ctx.setLineDash([7, 6]); tebesirCiz(ctx, alfaRenk(ALAN, 0.55), 1.4); ctx.restore();
}
/** İşaretli yatay ok: merkez (cx, y), uzunluk uz (negatif sola). */
function yatayOk(ctx, cx, y, uz, renk, kal = 4) { if (Math.abs(uz) > 4) okCiz(ctx, cx - uz / 2, y, cx + uz / 2, y, renk, kal); }
/** İşaretli düşey ok: merkez (x, cy), uzunluk uz (pozitif yukarı). */
function dikeyOk(ctx, x, cy, uz, renk, kal = 4) { if (Math.abs(uz) > 4) okCiz(ctx, x, cy + uz / 2, x, cy - uz / 2, renk, kal); }

/** Ana sahne: alan bölgesi, tel, akım ve kuvvet okları. g: { akim, alan, kuvvet, akimG, kuvG, olcu (ℓ çizgisi), etiket: {B, I, F, L} } */
function anaSahne(ctx, g, alfa) {
  saydam(ctx, alfa, () => {
    bolge(ctx);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) alanIsareti(ctx, 80 + i * 55, 76 + j * 50, g.alan, 0.8);
    tel(ctx, [[TX0, WY], [TX1, WY]], 13);
    saydam(ctx, g.olcu, () => { olcuYatay(ctx, WY + 30, TX0, TX1, TC.cizgi, g.olcu); etik(ctx, g.etiket.L, TXM, WY + 30); });
    const kx = TXM + 90;
    if (g.akimG > 0) { yatayOk(ctx, TXM - 70, WY, 110 * g.akimG * g.akim, AKIM, 6); if (g.akimG > 0.6) etik(ctx, g.etiket.I, TXM - 70, WY - 30, { renk: AKIM }); }
    if (g.kuvG > 0) {
      const uz = 84 * g.kuvG * g.kuvvet, cy = WY - uz / 2 - 8 * Math.sign(uz);
      dikeyOk(ctx, kx, cy, uz, KUVVET, 5);
      if (g.kuvG > 0.6) etik(ctx, g.etiket.F, kx + 18, cy, { renk: KUVVET, hiza: "left" });
    }
    etik(ctx, g.etiket.B, 118, Y0 + 3, { renk: ALAN });
  });
}

function seritKural(ctx, d, alfa) {
  saydam(ctx, alfa, () => {
    pano(ctx, 10, 298, 565, 90, 12);
    [["Başparmak: akım", 105], ["Parmaklar: alan", 292], ["Avuç içi: kuvvet", 480]].forEach(([m, x]) => yazi(ctx, m, x, 372, { hiza: "center" }));
    yatayOk(ctx, 105, 330, 50 * d.akim, AKIM, 4);
    alanIsareti(ctx, 292, 330, d.alan, 1, 16);
    dikeyOk(ctx, 480, 330, 44 * d.kuvvet, KUVVET, 4);
  });
}

function seritOrnek(ctx, alfa) {
  saydam(ctx, alfa, () => {
    pano(ctx, 10, 298, 565, 90, 12);
    yazi(ctx, `*F* = *B*·*I*·ℓ = 0,1${NS}T · 2${NS}A · 0,05${NS}m`, 292, 326, { hiza: "center" });
    yazi(ctx, `*F* = 0,01${NS}N`, 292, 364, { boyut: 26, ag: 700, hiza: "center", renk: KUVVET });
  });
}

/** Paralel sahne: alan yatay (sayfa düzleminde, →), tel açısı α. */
function paralelSahne(ctx, aciD, alfa) {
  const a = (aciD * Math.PI) / 180, s = Math.sin(a), cx = 292, cy = 170, L = 76;
  saydam(ctx, alfa, () => {
    bolge(ctx);
    for (const y of [74, 122, 170, 218, 266]) {
      cizgi(ctx, [[X0 + 16, y], [X1 - 16, y]], alfaRenk(ALAN, 0.75), 2);
      for (const x of (y === 170 ? [100, 512] : [150, 292, 430])) ucOk(ctx, x, y, 0, 12);
    }
    // tel (merkezden dönen), akım oku telin boyunca
    tel(ctx, [[cx - L * Math.cos(a), cy + L * Math.sin(a)], [cx + L * Math.cos(a), cy - L * Math.sin(a)]], 13);
    okCiz(ctx, cx + (L * 0.25) * Math.cos(a), cy - (L * 0.25) * Math.sin(a), cx + (L * 1.02) * Math.cos(a), cy - (L * 1.02) * Math.sin(a), AKIM, 5);
    // açı yayı ve etiketi
    if (aciD > 2) {
      yay(ctx, cx, cy, 52, 52, -a, 0, TC.cizgi, 2);
      const m = a / 2; etik(ctx, "*α*", cx + 80 * Math.cos(m), cy - 80 * Math.sin(m));
    }
    // kuvvet: sayfaya (⊗), yarıçap sin α ile orantılı
    if (s > 0.04) { ctx.beginPath(); ctx.arc(440, cy, 12 + 22 * s, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); alanIsareti(ctx, 440, cy, 1, 1, 12 + 22 * s, KUVVET); }
    etik(ctx, s > 0.04 ? "*F* ⊗" : "*F* = 0", 440, cy + (s > 0.04 ? 12 + 22 * s + 24 : 36), { renk: KUVVET });
    etik(ctx, "*B* →", 100, Y0 + 3, { renk: ALAN });
    // alt şerit
    pano(ctx, 10, 298, 565, 90, 12);
    yazi(ctx, "*F* = *B*·*I*·ℓ·sin *α*", 292, 326, { hiza: "center", ag: 700 });
    const sd = (Math.round(s * 100) / 100).toFixed(2).replace(".", ",");
    yazi(ctx, `*α* = ${Math.round(aciD)}°  →  sin *α* = ${sd}`, 292, 362, { hiza: "center", renk: KUVVET });
  });
}

/** Oran sahnesi: üç satır, her biri bir büyüklüğü 2 katına çıkarır; kuvvet oku iki katı uzar. */
function oranSahnesi(ctx, p, alfa) {
  saydam(ctx, alfa, () => {
    const satir = [["*I* → 2*I*", "ℓ ve *B* sabit"], ["ℓ → 2ℓ", "*I* ve *B* sabit"], ["*B* → 2*B*", "*I* ve ℓ sabit"]];
    satir.forEach(([ad, alt], k) => {
      const y = 108 + k * 92, a0 = 0.04 + k * 0.3, g = yumusat(sinirla((p - a0) / 0.12)), b = yumusat(sinirla((p - a0 - 0.1) / 0.17));
      saydam(ctx, g, () => {
        pano(ctx, 10, y - 40, 565, 80, 12);
        yazi(ctx, ad, 24, y - 14, { ag: 700 });
        yazi(ctx, alt, 24, y + 16, { renk: TC.soluk });
        okCiz(ctx, 215, y, 275, y, alfaRenk(KUVVET, 0.65), 4);
        yazi(ctx, "→", 295, y, { ag: 700, hiza: "center" });
        if (b > 0) okCiz(ctx, 316, y, 316 + 124 * b + 4, y, KUVVET, 4);
        if (b > 0.7) yazi(ctx, "*F* ×2", 462, y, { ag: 700, renk: KUVVET, boyut: 22 });
      });
    });
  });
}

const ETIKET0 = { B: "*B*  ⊗", I: "*I*", F: "*F*", L: "ℓ" };
export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const ad = kare.faz, d = durum(kare), p = kare.oynayanIlerleme;
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  const baslik = { rule: "Alandaki akım taşıyan tel", reverseI: "Akım ters çevrilir", reverseB: "Alan ters çevrilir", parallel: "Tel alana paralel", ratios: "Kuvvet neye bağlı?", example: "Örnek" }[ad];
  const hepsi = { akimG: 1, kuvG: 1, olcu: 0 };
  if (ad === "rule") {
    const g = { ...d, akimG: yumusat(sinirla((p - 0.2) / 0.2)), kuvG: yumusat(sinirla((p - 0.4) / 0.2)), olcu: yumusat(sinirla((p - 0.62) / 0.15)), etiket: ETIKET0 };
    anaSahne(ctx, g, yumusat(sinirla(p / 0.2)));
    seritKural(ctx, d, yumusat(sinirla((p - 0.72) / 0.22)));
  } else if (ad === "reverseI" || ad === "reverseB") {
    const bI = ad === "reverseI";
    const etiket = { ...ETIKET0, B: d.alan > 0 ? "*B*  ⊗" : "*B*  ⊙" };
    anaSahne(ctx, { ...d, ...hepsi, olcu: bI ? 1 - yumusat(sinirla(p / 0.2)) : 0, etiket }, 1);
    seritKural(ctx, d, 1);
  } else if (ad === "parallel") {
    const son = durum({ ilerleme: (n) => (n === "reverseB" || n === "reverseI" ? 1 : 0), basladi: (n) => n === "reverseB" });
    anaSahne(ctx, { ...son, ...hepsi, etiket: { ...ETIKET0, B: "*B*  ⊙" } }, 1 - yumusat(sinirla(p / 0.15)));
    paralelSahne(ctx, aciDerece(kare), yumusat(sinirla((p - 0.1) / 0.2)));
  } else if (ad === "ratios") {
    paralelSahne(ctx, 0, 1 - yumusat(sinirla(p / 0.1)));
    oranSahnesi(ctx, p, yumusat(sinirla((p - 0.02) / 0.08)));
  } else if (ad === "example") {
    const etiket = { B: `*B* = 0,1${NS}T  ⊗`, I: `*I* = 2${NS}A`, F: `*F* = 0,01${NS}N`, L: `ℓ = 0,05${NS}m` };
    oranSahnesi(ctx, 1, 1 - yumusat(sinirla(p / 0.15)));
    anaSahne(ctx, { akim: 1, alan: 1, kuvvet: 1, ...hepsi, olcu: 1, etiket }, yumusat(sinirla((p - 0.1) / 0.25)));
    seritOrnek(ctx, yumusat(sinirla((p - 0.35) / 0.3)));
  }
  yazi(ctx, baslik, 14, 26, { ag: 700 });
  ctx.restore();
}

export const model = { kuvvet, kuvvetYonu, capraz, durum, aciDerece };
