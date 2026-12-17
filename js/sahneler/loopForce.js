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
// Görünüş (Enerji ünitesi stili): bakır halka 3B laboratuvarda (elektrik3d.js `halkaTel`); alan bölgesi/işaretleri 3B'nin arkasında,
//   akım okları, kuvvet okları ve yazılar önünde 2B. WebGL yoksa 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, yaziGenisligi, alfaRenk, yumusat, sinirla, ok as okCiz, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, halkaTel } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const MOR = etema.alan, TURUNCU = etema.akim, KIRMIZI = etema.kuvvet, INK = etema.yazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const NS = " ";
const X0 = 40, X1 = 545, Y0 = 44, Y1 = 292, CX = 292, CY = 168, RH = 76;

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}
/** ⊗ (işaret > 0) ya da ⊙ (işaret < 0); |işaret| küçükken küçülür (geçiş). */
function alanIsareti(ctx, x, y, isaret, alfa = 1, r = 8) {
  const k = Math.abs(isaret); if (k < 0.04) return;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.strokeStyle = MOR; ctx.fillStyle = MOR; ctx.lineWidth = 2;
  const rr = r * (0.4 + 0.6 * k);
  ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke();
  if (isaret > 0) { const a = rr * 0.55; ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x - a, y + a); ctx.lineTo(x + a, y - a); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y, rr * 0.28, 0, 7); ctx.fill(); }
  ctx.restore();
}
function bolge(ctx, d) {
  yuvarlakDikdortgen(ctx, X0, Y0, X1 - X0, Y1 - Y0, 12); ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fill();
  ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) {
    const x = 70 + i * 55, y = 72 + j * 62;
    if (Math.hypot(x - CX, y - CY) < RH + 14) continue;        // halkanın üstüne işaret koyma
    alanIsareti(ctx, x, y, d.alan, 0.75);
  }
  // halkanın içindeki işaretler (halka ince; içi boş görünür)
  for (const [dx, dy] of [[-34, -26], [34, -26], [-34, 26], [34, 26], [0, 0]]) alanIsareti(ctx, CX + dx, CY + dy, d.alan, 0.75);
}
/** Halka ve akım okları (saat yönünün tersi: akım > 0). */
function halka(ctx, d, alfa) {
  ctx.save(); ctx.globalAlpha *= alfa;
  for (let i = 0; i < 4; i++) {
    const t = Math.PI / 8 + (i * Math.PI) / 2, yon = d.akim >= 0 ? 1 : -1;
    const x = CX + RH * Math.cos(t), y = CY - RH * Math.sin(t);
    const tx = -Math.sin(t) * yon, ty = -Math.cos(t) * yon;     // ekranda teğet (y aşağı): CCW için (−sin, −cos)
    okCiz(ctx, x - tx * 12, y - ty * 12, x + tx * 14, y + ty * 14, { renk: TURUNCU, kalinlik: 6 });
  }
  ctx.restore();
}
/** Radyal kuvvet okları: n nokta, dışa (+) ya da içe (−). */
function kuvvetOklari(ctx, radyal, alfa, noktalar = 8, vurgu = -1) {
  if (alfa <= 0 || Math.abs(radyal) < 0.05) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const uz = 38 * Math.abs(radyal), yon = Math.sign(radyal);
  for (let i = 0; i < noktalar; i++) {
    const t = (2 * Math.PI * i) / noktalar;
    const c = Math.cos(t), s = -Math.sin(t);                    // ekran yönü (y aşağı)
    const bx = CX + RH * c, by = CY + RH * s;
    okCiz(ctx, bx, by, bx + c * uz * yon, by + s * uz * yon, { renk: KIRMIZI, kalinlik: vurgu === i ? 7 : 5 });
  }
  ctx.restore();
}
function serit(ctx, d, alfa) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 300, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  // Sağ noktadaki parça: akım yukarı (CCW) ya da aşağı; alan ⊗/⊙; kuvvet sola (içe) ya da sağa
  [["Başparmak: akım", 105], ["Parmaklar: alan", 292], ["Avuç içi: kuvvet", 480]].forEach(([m, x]) => yazi(ctx, m, x, 372, { boyut: 20, kalin: true, hiza: "center", taban: "middle" }));
  okCiz(ctx, 105, 342 + 24 * d.akim, 105, 342 - 24 * d.akim, { renk: TURUNCU, kalinlik: 5 });
  alanIsareti(ctx, 292, 332, d.alan, 1, 16);
  okCiz(ctx, 480 - 24 * d.radyal, 332, 480 + 24 * d.radyal, 332, { renk: KIRMIZI, kalinlik: 5 });     // radyal > 0: sağ nokta için dışa = sağa
  ctx.restore();
}
function netSerit(ctx, alfa) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 300, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, "Karşılıklı parçaların kuvvetleri eşit, zıt yönlü", 292, 330, { hiza: "center", taban: "middle", kalin: true });
  zenginYazi(ctx, "Net kuvvet = 0: halka kaymaz, yalnız sıkışır ya da gerilir", 292, 364, { hiza: "center", taban: "middle", kalin: true, renk: KIRMIZI });
  ctx.restore();
}

const BASLIK = { rule: "Alandaki akım taşıyan halka", reverseI: "Akım ters çevrilir", reverseB: "Alan da ters çevrilir", net: "Net kuvvet" };
const SON = (n) => ({ ilerleme: (a) => (a === n || (n === "reverseB" && a === "reverseI") ? 1 : 0), basladi: (a) => a === n });

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  const d = ad === "net" ? { akim: -1, alan: -1, radyal: radyalIsaret(-1, -1) } : durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  bolge(ctx, d);
  const boyutlu = lab?.ciz(ctx, (g) => { halkaTel(g, CX, CY, RH, { tel: 4.5 }); });
  if (!boyutlu) {
    ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(CX, CY, RH, 0, 7); ctx.stroke();
    ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(CX, CY, RH, 0, 7); ctx.stroke();
  }
  const giris = ad === "rule" ? yumusat(sinirla(p / 0.15)) : 1;
  halka(ctx, d, giris);
  if (ad === "rule") {
    kuvvetOklari(ctx, d.radyal, yumusat(sinirla((p - 0.3) / 0.2)), 8, p > 0.55 ? 0 : -1);
    serit(ctx, d, yumusat(sinirla((p - 0.6) / 0.25)));
    etik(ctx, "*I*", CX - RH - 38, CY, { renk: etema.akimYazi });
  } else if (ad === "reverseI" || ad === "reverseB") {
    kuvvetOklari(ctx, d.radyal, 1, 8, 0);
    serit(ctx, d, 1);
  } else {
    kuvvetOklari(ctx, d.radyal, 1, 8);
    // karşılıklı iki parça: sağ ve sol, eşit ve zıt kuvvet
    etik(ctx, "*F*", CX + RH + 44, CY, { renk: KIRMIZI }); etik(ctx, "−*F*", CX - RH - 44, CY, { renk: KIRMIZI });
    netSerit(ctx, yumusat(sinirla((p - 0.25) / 0.3)));
  }
  etik(ctx, d.alan > 0 ? "*B*  ⊗" : "*B*  ⊙", 108, Y0 + 3, { renk: MOR });
  ctx.restore();
  yazi(ctx, BASLIK[ad], 14, 26, { kalin: true, taban: "middle" });
  void NS; void SON; void alfaRenk;
}

export const model = { radyalIsaret, kuvvetVektoru, netKuvvet, durum };
