// `loopForce` sahnesi (11. sınıf Elektrik ve Manyetizma, Manyetik Alan; program içi, niteliksel). Yalnızca web (Swift karşılığı yok).
// "Manyetik alanda akım geçen tel" bölümünde: düzgün manyetik alana dik duran, akım taşıyan çembersel halkaya etkiyen kuvvetler.
//
// Fizik: halkanın her küçük parçasına d**F** = I·d**ℓ** × **B** etkir; alan halka düzlemine dik olduğundan kuvvet düzlemde ve halkaya diktir (radyal).
//   Koordinat: x sağa, y yukarı, z okuyucuya. B sayfaya girer (⊗, −z). Akım saat yönünün tersine (CCW): sağ noktada akım yukarı (+y):
//   y × (−z) = −x → kuvvet halkanın İÇİNE (merkeze). Akım saat yönünde ya da alan ⊙ olursa kuvvet DIŞA; ikisi birden ters olunca yine içe.
//   Genel: radyal kuvvet işareti (dışa +) = −(akım işareti)·(alan işareti); akım CCW = +1, alan ⊗ = +1.
//   Karşılıklı iki parçadaki kuvvetler eşit büyüklükte, zıt yönlü: düzgün alanda halkaya etkiyen net kuvvet SIFIR (halka kaymaz);
//   ama halka sıkışır (içe) ya da gerilir (dışa). Büyüklük hesabı yok (yalnız ilişki).
// Evreler: rule, reverseI, reverseB, net.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23). Halka çift konturlu; alan sarı, akım turuncu, kuvvet kırmızı.
import { yumusat, sinirla, yuvarlakDikdortgen } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, tebesirCiz, pano } from "../anim/teknikCizim.js";
import { arka, yazi, etik, sayfaSimge, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";

export const fazlar = [
  { name: "rule", duration: 6 },
  { name: "reverseI", duration: 4 },
  { name: "reverseB", duration: 4.5 },
  { name: "net", duration: 5 },
];

// ---------- Model (saf işlevler) ----------
/** Radyal kuvvet işareti: +1 dışa (halka gerilir), −1 içe (halka sıkışır). akim: +1 saat yönünün tersi, alan: +1 sayfaya (⊗). */
export const radyalIsaret = (akim, alan) => -akim * alan;
/** Halka noktasındaki kuvvet vektörü (yönü): I·dℓ × B, dℓ = teğet (CCW: (−sin θ, cos θ, 0)), B = −alan·ẑ. [x, y, z] */
export function kuvvetVektoru(teta, akim, alan) {
  const dl = [-Math.sin(teta) * akim, Math.cos(teta) * akim, 0], B = [0, 0, -alan];
  return [dl[1] * B[2] - dl[2] * B[1], dl[2] * B[0] - dl[0] * B[2], dl[0] * B[1] - dl[1] * B[0]];
}
/** Halkaya etkiyen net kuvvet (düzgün alanda parçaların toplamı): n parça için vektör toplamı. */
export function netKuvvet(akim, alan, n = 36) {
  let sx = 0, sy = 0;
  for (let i = 0; i < n; i++) { const f = kuvvetVektoru((2 * Math.PI * i) / n, akim, alan); sx += f[0]; sy += f[1]; }
  return [sx, sy];
}
/** Sahne durumu (−1…1 sürekli): akım, alan ve radyal kuvvet işareti. rule: CCW + ⊗ → içe; reverseI: CW; reverseB: alan ⊙ (akım CW kalır) → içe. */
export function durum(kare) {
  const rI = yumusat(kare.ilerleme("reverseI")), rB = kare.basladi("reverseB") ? yumusat(kare.ilerleme("reverseB")) : 0;
  const akim = 1 - 2 * rI, alan = 1 - 2 * rB;
  return { akim, alan, radyal: radyalIsaret(akim, alan) };
}

// ---------- Çizim ----------
const X0 = 40, X1 = 545, Y0 = 44, Y1 = 292, CX = 292, CY = 168, RH = 76;

/** ⊗ (işaret > 0: alan sayfaya) ya da ⊙ (işaret < 0); |işaret| küçükken küçülür (geçiş). */
const alanIsareti = (ctx, x, y, isaret, alfa = 1, r = 8) => sayfaSimge(ctx, x, y, -isaret, { r, a: alfa });
function bolge(ctx, d) {
  yuvarlakDikdortgen(ctx, X0, Y0, X1 - X0, Y1 - Y0, 12); ctx.fillStyle = alfaRenk(ALAN, 0.05); ctx.fill();
  ctx.save(); ctx.setLineDash([7, 6]); tebesirCiz(ctx, alfaRenk(ALAN, 0.55), 1.4); ctx.restore();
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) {
    const x = 70 + i * 55, y = 72 + j * 62;
    if (Math.hypot(x - CX, y - CY) < RH + 14) continue;        // halkanın üstüne işaret koyma
    alanIsareti(ctx, x, y, d.alan, 0.8);
  }
  // halkanın içindeki işaretler (halka ince; içi boş görünür)
  for (const [dx, dy] of [[-34, -26], [34, -26], [-34, 26], [34, 26], [0, 0]]) alanIsareti(ctx, CX + dx, CY + dy, d.alan, 0.8);
}
/** Halka: çift konturlu tel. */
function telHalka(ctx) {
  ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, RH, 0, Math.PI * 2);
  tebesirCiz(ctx, TC.cizgi, 12); ctx.strokeStyle = TC.kart; ctx.lineWidth = 7.5; ctx.stroke(); ctx.restore();
}
/** Akım okları (saat yönünün tersi: akım > 0). */
function halka(ctx, d, alfa) {
  saydam(ctx, alfa, () => {
    for (let i = 0; i < 4; i++) {
      const t = Math.PI / 8 + (i * Math.PI) / 2, yon = d.akim >= 0 ? 1 : -1;
      const x = CX + RH * Math.cos(t), y = CY - RH * Math.sin(t);
      const tx = -Math.sin(t) * yon, ty = -Math.cos(t) * yon;     // ekranda teğet (y aşağı): CCW için (−sin, −cos)
      okCiz(ctx, x - tx * 14, y - ty * 14, x + tx * 16, y + ty * 16, AKIM, 6);
    }
  });
}
/** Radyal kuvvet okları: n nokta, dışa (+) ya da içe (−). */
function kuvvetOklari(ctx, radyal, alfa, noktalar = 8, vurgu = -1) {
  if (Math.abs(radyal) < 0.05) return;
  saydam(ctx, alfa, () => {
    const uz = 38 * Math.abs(radyal), yon = Math.sign(radyal);
    for (let i = 0; i < noktalar; i++) {
      const t = (2 * Math.PI * i) / noktalar;
      const c = Math.cos(t), s = -Math.sin(t);                    // ekran yönü (y aşağı)
      const bx = CX + RH * c, by = CY + RH * s;
      okCiz(ctx, bx, by, bx + c * uz * yon, by + s * uz * yon, KUVVET, vurgu === i ? 5 : 3.5);
    }
  });
}
function serit(ctx, d, alfa) {
  saydam(ctx, alfa, () => {
    pano(ctx, 10, 298, 565, 90, 12);
    // Sağ noktadaki parça: akım yukarı (CCW) ya da aşağı; alan ⊗/⊙; kuvvet sola (içe) ya da sağa
    [["Başparmak: akım", 105], ["Parmaklar: alan", 292], ["Avuç içi: kuvvet", 480]].forEach(([m, x]) => yazi(ctx, m, x, 372, { hiza: "center" }));
    okCiz(ctx, 105, 330 + 22 * d.akim, 105, 330 - 22 * d.akim, AKIM, 4);
    alanIsareti(ctx, 292, 330, d.alan, 1, 16);
    okCiz(ctx, 480 - 24 * d.radyal, 330, 480 + 24 * d.radyal, 330, KUVVET, 4);     // radyal > 0: sağ nokta için dışa = sağa
  });
}
function netSerit(ctx, alfa) {
  saydam(ctx, alfa, () => {
    pano(ctx, 10, 298, 565, 90, 12);
    yazi(ctx, "Karşılıklı parçaların kuvvetleri eşit, zıt yönlü", 292, 326, { hiza: "center" });
    yazi(ctx, "Net kuvvet = 0: halka kaymaz, yalnız sıkışır ya da gerilir", 292, 362, { hiza: "center", renk: KUVVET });
  });
}

const BASLIK = { rule: "Alandaki akım taşıyan halka", reverseI: "Akım ters çevrilir", reverseB: "Alan da ters çevrilir", net: "Net kuvvet" };

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  const d = ad === "net" ? { akim: -1, alan: -1, radyal: radyalIsaret(-1, -1) } : durum(kare);
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  bolge(ctx, d);
  telHalka(ctx);
  const giris = ad === "rule" ? yumusat(sinirla(p / 0.15)) : 1;
  halka(ctx, d, giris);
  if (ad === "rule") {
    kuvvetOklari(ctx, d.radyal, yumusat(sinirla((p - 0.3) / 0.2)), 8, p > 0.55 ? 0 : -1);
    serit(ctx, d, yumusat(sinirla((p - 0.6) / 0.25)));
    etik(ctx, "*I*", CX - RH - 38, CY, { renk: AKIM });
  } else if (ad === "reverseI" || ad === "reverseB") {
    kuvvetOklari(ctx, d.radyal, 1, 8, 0);
    serit(ctx, d, 1);
  } else {
    kuvvetOklari(ctx, d.radyal, 1, 8);
    // karşılıklı iki parça: sağ ve sol, eşit ve zıt kuvvet
    etik(ctx, "*F*", CX + RH + 44, CY, { renk: KUVVET }); etik(ctx, "−*F*", CX - RH - 44, CY, { renk: KUVVET });
    netSerit(ctx, yumusat(sinirla((p - 0.25) / 0.3)));
  }
  etik(ctx, d.alan > 0 ? "*B*  ⊗" : "*B*  ⊙", 108, Y0 + 3, { renk: ALAN });
  yazi(ctx, BASLIK[ad], 14, 22, { ag: 700 });
  ctx.restore();
}

export const model = { radyalIsaret, kuvvetVektoru, netKuvvet, durum };
