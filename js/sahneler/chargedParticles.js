// `chargedParticles` sahnesi (11. sınıf Elektrik ve Manyetizma, Manyetik Alan; PROGRAM DIŞI, niteliksel). Yalnızca web (Swift karşılığı yok).
// "Hareketli yüklü parçacık: Lorentz kuvveti" bölümünde: aynı hızla aynı alana giren proton, nötron ve elektron.
//
// Fizik: F = q·v×B. Alan sayfaya girer (⊗, −z), parçacıklar +x yönünde girer.
//   Proton (q > 0): x × (−z) = +y → kuvvet YUKARI, saat yönünün tersine sapar.
//   Elektron (q < 0): kuvvet AŞAĞI, saat yönünde sapar. Nötron (q = 0): F = 0, doğru gider.
//   Sağ el kuralı (artı yük): başparmak v, parmaklar B, avuç içi F; eksi yükte kuvvet ters.
//   Yarıçap r = m·v/(|q|·B): aynı v ve B'de elektronun kütlesi protonunkinin ≈ 1/1836'sıdır; elektron çok daha küçük çember çizer.
//   ÇİZİM ÖLÇEKSİZDİR: protonun yarıçapı gerçek oranda çizilirse sapma görünmez, elektronunki de nokta kalır; yalnız yönler ve "elektron daha dar" ilişkisi doğrudur.
// Evreler: enter, deflect, rule, compare.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23). Yükler yük simgesiyle; hız beyaz, kuvvet kırmızı, alan sarı.
import { yumusat, sinirla, yuvarlakDikdortgen } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, tebesirCiz, yukIsareti, yukRengi, pano, kutu } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cizgi, daire, sayfaSimge, ALAN, KUVVET, HIZ } from "./_manyetikKuvvet.js";

export const fazlar = [
  { name: "enter", duration: 3.5 },
  { name: "deflect", duration: 6.5 },
  { name: "rule", duration: 5 },
  { name: "compare", duration: 4 },
];

// ---------- Model (saf işlevler) ----------
export const BX0 = 190, BX1 = 450, BY0 = 24, BY1 = 306;   // alan bölgesi
export const GX = 40, GY = 170;                           // parçacık tabancası (hepsi buradan, aynı hızla)
export const RP = 600, RE = 45;                            // çizim yarıçapları (ölçeksiz; elektron daha dar)
export const MAKS = 330;                                   // alan içinde (ve sonrasında) alınan en uzun yol
export const PARCACIKLAR = [
  { id: "proton", ad: "proton", isaret: "+", q: 1, renk2: yukRengi(1) },
  { id: "notron", ad: "nötron", isaret: "0", q: 0, renk2: TC.soluk },
  { id: "elektron", ad: "elektron", isaret: "−", q: -1, renk2: yukRengi(-1) },
];
/** Kuvvetin yönü ekranda (+1 yukarı, −1 aşağı, 0 yok): F = q·v×B, v = +x, B = ⊗. */
export const kuvvetYonu = (q) => Math.sign(q);
/** Yörünge yarıçapı (çizim): proton RP, elektron RE, nötron sonsuz. */
export const yaricapCizim = (q) => (q > 0 ? RP : q < 0 ? RE : Infinity);

/** Parçacığın tabancadan d kadar yol aldıktan sonraki konumu ve hız yönü (ekran, y aşağı). d: tabancadan yol (px). */
export function konum(q, d) {
  if (d <= BX0 - GX) return { x: GX + d, y: GY, aci: 0 };
  const s = Math.min(d - (BX0 - GX), MAKS);
  if (q === 0) return { x: BX0 + s, y: GY, aci: 0 };
  const R = yaricapCizim(q), yon = q > 0 ? 1 : -1;     // yon: +1 yukarı sapar (ekranda y azalır)
  const fiSon = q > 0 ? Math.asin(Math.min(1, (BX1 - BX0) / R)) : Math.PI;   // alandan çıkış açısı
  const fi = s / R;
  if (fi <= fiSon) return { x: BX0 + R * Math.sin(fi), y: GY - yon * R * (1 - Math.cos(fi)), aci: yon * fi };
  // alandan çıkış: doğru boyunca
  const xe = BX0 + R * Math.sin(fiSon), ye = GY - yon * R * (1 - Math.cos(fiSon)), ek = Math.min(s - R * fiSon, q > 0 ? MAKS : 90);
  return { x: xe + ek * Math.cos(fiSon), y: ye - yon * ek * Math.sin(fiSon), aci: yon * fiSon };
}
/** Parçacıkların tabancadan çıkış gecikmesi (px): üçü aynı hızla ama art arda çıkar, yan yana görünsün. */
export const GECIKME = { "1": 0, "0": 34, "-1": 68 };
/** Tüm yol (px): proton, alan içinde ve sonrasında MAKS kadar; en geç çıkan elektron da bitirsin. */
export const DSON = BX0 - GX + MAKS + GECIKME["-1"];
/** Parçacığın (q) konumu, ortak yol sayacı d (px) verilince; gecikmesi içinde henüz tabancadaysa null. */
export function konumGec(q, d) { const dq = d - GECIKME[String(q)]; return dq < 0 ? null : konum(q, dq); }

// ---------- Çizim ----------
function bolge(ctx) {
  yuvarlakDikdortgen(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 12); ctx.fillStyle = alfaRenk(ALAN, 0.05); ctx.fill();
  ctx.save(); ctx.setLineDash([7, 6]); tebesirCiz(ctx, alfaRenk(ALAN, 0.55), 1.4); ctx.restore();
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) sayfaSimge(ctx, BX0 + 28 + i * 51, BY0 + 28 + j * 56, -1, { a: 0.75 });
}
function tabanca(ctx) { kutu(ctx, 6, GY - 20, 38, 40, { r: 6 }); kutu(ctx, 38, GY - 6, 10, 12, { r: 2 }); }
function kure(ctx, x, y, p) {
  if (p.q) { yukIsareti(ctx, x, y, p.q, 12); return; }
  daire(ctx, x, y, 12, { renk: TC.soluk, dolgu: alfaRenk(TC.soluk, 0.3), kal: 2.2 });
  yazi(ctx, p.isaret, x, y + 1, { ag: 800, boyut: 18, hiza: "center" });
}
function iz(ctx, p, dSon) {
  const nk = [], n = Math.max(2, Math.ceil(dSon / 6));
  for (let k = 0; k <= n; k++) { const c = konum(p.q, (dSon * k) / n); nk.push([c.x, c.y]); }
  cizgi(ctx, nk, alfaRenk(p.renk2, 0.85), 2.4, [8, 6]);
}
/** Giriş noktasındaki v, F okları (rule evresi). */
function girisOklari(ctx, alfa) {
  saydam(ctx, alfa, () => {
    const y = GY;
    okCiz(ctx, BX0 + 6, y, BX0 + 76, y, HIZ, 4);
    etik(ctx, "*v*", BX0 + 92, y - 2, { renk: HIZ });
    okCiz(ctx, BX0 + 6, y - 6, BX0 + 6, y - 66, KUVVET, 4.5);
    okCiz(ctx, BX0 + 6, y + 6, BX0 + 6, y + 66, KUVVET, 4.5);
    etik(ctx, "*F*(p)", BX0 + 54, y - 56, { renk: KUVVET });
    etik(ctx, "*F*(e)", BX0 + 54, y + 58, { renk: KUVVET });
    etik(ctx, "*F* = 0", BX0 + 100, y + 26, { renk: TC.soluk });
  });
}
function serit(ctx, alfa, metin) {
  saydam(ctx, alfa, () => {
    pano(ctx, 10, 314, 565, 74, 12);
    metin.forEach(([m, renk, y]) => yazi(ctx, m, 292, y, { hiza: "center", renk }));
  });
}

const BASLIK = { enter: "Aynı hızla aynı alana", deflect: "Alanda sapma", rule: "Kuvvetin yönü", compare: "Karşılaştırma" };

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  bolge(ctx); tabanca(ctx);
  etik(ctx, "*B*  ⊗", BX1 - 50, BY0 + 3, { renk: ALAN });
  // yol: enter evresinde tabancanın yanında kısa ilerleme; deflect'te alanın içinde; sonrasında son durum
  const girisYol = BX0 - GX, DENTER = 130;
  let d;
  if (ad === "enter") d = DENTER * yumusat(sinirla((p - 0.1) / 0.8));
  else if (ad === "deflect") d = DENTER + (DSON - DENTER) * sinirla((p - 0.02) / 0.96);
  else d = DSON;
  // iz (kesikli) ve parçacıklar: çizim sırası elektron, nötron, proton
  for (const pa of [...PARCACIKLAR].reverse()) { if (d - GECIKME[String(pa.q)] > 0) iz(ctx, pa, d - GECIKME[String(pa.q)]); }
  for (const pa of [...PARCACIKLAR].reverse()) { const c = konumGec(pa.q, d); if (c) kure(ctx, c.x, c.y, pa); }
  if (ad === "enter") {
    saydam(ctx, yumusat(sinirla((p - 0.55) / 0.35)), () => {
      yazi(ctx, "proton, nötron ve elektron aynı hızla", 292, 332, { boyut: 22, hiza: "center", ag: 700 });
      yazi(ctx, "alana dik girer", 292, 362, { boyut: 22, hiza: "center", ag: 700 });
    });
  } else {
    const son = ad !== "deflect" || p > 0.97;
    if (son) {
      etik(ctx, "proton (+)", BX1 + 8, konum(1, girisYol + MAKS).y - 30, { renk: yukRengi(1), hiza: "left" });
      etik(ctx, "nötron (0)", BX1 + 8, GY + 30, { renk: TC.soluk, hiza: "left" });
      etik(ctx, "elektron (−)", 78, konum(-1, girisYol + MAKS).y + 28, { renk: yukRengi(-1) });
    }
    if (ad === "deflect") yazi(ctx, "çizim ölçeksiz: elektronun çemberi çok daha dar", 14, 340, { renk: TC.soluk });
  }
  if (ad === "rule") {
    girisOklari(ctx, yumusat(sinirla(p / 0.2)));
    serit(ctx, yumusat(sinirla((p - 0.35) / 0.25)), [
      ["Sağ el: başparmak *v*, parmaklar *B*, avuç içi *F*", TC.cizgi, 336],
      ["Artı yük yukarı, eksi yük aşağı sapar; yüksüzde *F* = 0", KUVVET, 368],
    ]);
  }
  if (ad === "compare") {
    serit(ctx, yumusat(sinirla(p / 0.3)), [
      ["Proton ve elektron zıt yönde sapar, nötron düz gider", TC.cizgi, 336],
      ["*F* = *q*·*v*·*B* → yüksüz parçacık için *q* = 0, *F* = 0", KUVVET, 368],
    ]);
  }
  etik(ctx, BASLIK[ad], 14, 22, { hiza: "left" });
  ctx.restore();
}

export const model = { konum, konumGec, kuvvetYonu, yaricapCizim };
