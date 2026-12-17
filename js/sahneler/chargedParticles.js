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
// Görünüş (Enerji ünitesi stili): parçacık küreleri 3B laboratuvarda (elektrik3d.js); alan bölgesi, yörünge izleri, oklar, yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, yaziGenisligi, alfaRenk, yumusat, sinirla, ok as okCiz, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
  { id: "proton", ad: "proton", isaret: "+", q: 1, renk: R3.kuzey, renk2: etema.kuzey },
  { id: "notron", ad: "nötron", isaret: "0", q: 0, renk: 0x9aa4ae, renk2: "#7A8591" },
  { id: "elektron", ad: "elektron", isaret: "−", q: -1, renk: R3.guney, renk2: etema.guney },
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
const MOR = etema.alan, KIRMIZI = etema.kuvvet, MAVI = etema.hiz, INK = etema.yazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const hex = (n) => "#" + n.toString(16).padStart(6, "0");

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}
function capraz(ctx, x, y, r) { ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x - r, y + r); ctx.lineTo(x + r, y - r); ctx.stroke(); }
function bolge(ctx) {
  yuvarlakDikdortgen(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 12); ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fill();
  ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = alfaRenk(MOR, 0.6); ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const x = BX0 + 28 + i * 51, y = BY0 + 28 + j * 56;
    ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.stroke(); capraz(ctx, x, y, 4.4);
  }
}
function tabanca(ctx) {
  yuvarlakDikdortgen(ctx, 6, GY - 20, 38, 40, 6); ctx.fillStyle = "#56657A"; ctx.fill();
  ctx.fillStyle = "#3C4A5D"; ctx.fillRect(38, GY - 6, 10, 12);
}
function kure(ctx, lab, x, y, p) {
  const bu = lab?.ciz(ctx, (g) => g.top(x, y, 6, 11, p.renk, 1, 0.7));
  if (!bu) { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = p.renk2; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke(); }
  zenginYazi(ctx, p.isaret, x, y + 1, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
}
function iz(ctx, p, dSon) {
  ctx.save(); ctx.strokeStyle = alfaRenk(p.renk2, 0.7); ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
  ctx.beginPath(); const n = Math.max(2, Math.ceil(dSon / 6));
  for (let k = 0; k <= n; k++) { const c = konum(p.q, (dSon * k) / n); if (k === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); }
  ctx.stroke(); ctx.restore();
}
/** Giriş noktasındaki v, F okları (rule evresi). */
function girisOklari(ctx, alfa) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const y = GY;
  okCiz(ctx, BX0 + 6, y, BX0 + 76, y, { renk: MAVI, kalinlik: 5 });
  zenginYazi(ctx, "*v*", BX0 + 90, y - 2, { kalin: true, renk: MAVI, taban: "middle" });
  okCiz(ctx, BX0 + 6, y - 6, BX0 + 6, y - 66, { renk: KIRMIZI, kalinlik: 6 });
  okCiz(ctx, BX0 + 6, y + 6, BX0 + 6, y + 66, { renk: KIRMIZI, kalinlik: 6 });
  etik(ctx, "*F*(p)", BX0 + 54, y - 56, { renk: KIRMIZI });
  etik(ctx, "*F*(e)", BX0 + 54, y + 58, { renk: KIRMIZI });
  etik(ctx, "*F* = 0", BX0 + 100, y + 22, { renk: "#5B6470" });
  ctx.restore();
}
function serit(ctx, alfa, metin) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 10, 314, 565, 74, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  metin.forEach(([m, renk, y]) => zenginYazi(ctx, m, 292, y, { hiza: "center", taban: "middle", kalin: true, renk }));
  ctx.restore();
}

const BASLIK = { enter: "Aynı hızla aynı alana", deflect: "Alanda sapma", rule: "Kuvvetin yönü", compare: "Karşılaştırma" };

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  bolge(ctx); tabanca(ctx);
  etik(ctx, "*B*  ⊗", BX1 - 50, BY0 + 3, { renk: MOR });
  // yol: enter evresinde tabancanın yanında kısa ilerleme; deflect'te alanın içinde; sonrasında son durum
  const girisYol = BX0 - GX, DENTER = 130;
  let d;
  if (ad === "enter") d = DENTER * yumusat(sinirla((p - 0.1) / 0.8));
  else if (ad === "deflect") d = DENTER + (DSON - DENTER) * sinirla((p - 0.02) / 0.96);
  else d = DSON;
  // iz (kesikli) ve küreler: çizim sırası elektron, nötron, proton
  for (const pa of [...PARCACIKLAR].reverse()) { if (d - GECIKME[String(pa.q)] > 0) iz(ctx, pa, d - GECIKME[String(pa.q)]); }
  for (const pa of [...PARCACIKLAR].reverse()) { const c = konumGec(pa.q, d); if (c) kure(ctx, lab, c.x, c.y, pa); }
  if (ad === "enter") {
    const a = yumusat(sinirla((p - 0.55) / 0.35));
    ctx.save(); ctx.globalAlpha = a;
    zenginYazi(ctx, "proton, nötron ve elektron aynı hızla", 292, 330, { boyut: 22, hiza: "center", taban: "middle", kalin: true });
    zenginYazi(ctx, "alana dik girer", 292, 358, { boyut: 22, hiza: "center", taban: "middle", kalin: true });
    ctx.restore();
  } else {
    const son = ad !== "deflect" || p > 0.97;
    if (son) {
      etik(ctx, "proton (+)", BX1 + 8, konum(1, girisYol + MAKS).y - 2, { renk: etema.kuzey, hiza: "left" });
      etik(ctx, "nötron (0)", BX1 + 8, GY + 2, { renk: "#5B6470", hiza: "left" });
      etik(ctx, "elektron (−)", 78, konum(-1, girisYol + MAKS).y + 28, { renk: etema.guney, hiza: "center" });
    }
    if (ad === "deflect") zenginYazi(ctx, "çizim ölçeksiz: elektronun çemberi çok daha dar", 14, 332, { boyut: 20, taban: "middle", renk: "#5B6470" });
  }
  if (ad === "rule") {
    girisOklari(ctx, yumusat(sinirla(p / 0.2)));
    serit(ctx, yumusat(sinirla((p - 0.35) / 0.25)), [
      ["Sağ el: başparmak *v*, parmaklar *B*, avuç içi *F*", INK, 336],
      ["Artı yük yukarı, eksi yük aşağı sapar; yüksüzde *F* = 0", KIRMIZI, 368],
    ]);
  }
  if (ad === "compare") {
    serit(ctx, yumusat(sinirla(p / 0.3)), [
      ["Proton ve elektron zıt yönde sapar, nötron düz gider", INK, 336],
      ["*F* = *q*·*v*·*B* → yüksüz parçacık için *q* = 0, *F* = 0", KIRMIZI, 368],
    ]);
  }
  ctx.restore();
  yazi(ctx, BASLIK[ad], 14, 26, { kalin: true, taban: "middle" });
  void hex;
}

export const model = { konum, konumGec, kuvvetYonu, yaricapCizim };
