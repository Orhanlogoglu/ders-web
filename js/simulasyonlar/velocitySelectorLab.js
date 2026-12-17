// Hız seçici: elektrik ve manyetik alanın birlikte etki ettiği yüklü parçacık (11. sınıf, "Manyetik kuvvet"; PROGRAM DIŞI). Yalnızca web.
// Serbest mod burada; Deney modu deney/deneyler/velocitySelectorLab.js ve aynı çizimi kullanır.
// Fizik (yalnızca hız seçici düzeyi, türetme yok): levhalar arasında aşağı yönlü düzgün E ve sayfaya giren (⊗) düzgün B; parçacık +x yönünde, ikisine dik girer.
//   Artı yükte: elektrik kuvveti F_E = q·E AŞAĞI, manyetik kuvvet F_B = q·v·B YUKARI (x × (−z) = +y). Eksi yükte ikisi de ters yönde (E: yukarı, B: aşağı);
//   büyüklükleri aynı. Denge: q·E = q·v·B → v = E/B (yükün işareti ve kütlesi bu hızı değiştirmez).
//   v > E/B: manyetik kuvvet baskın → artı yük yukarı, eksi yük aşağı sapar. v < E/B: elektrik kuvvet baskın → artı yük aşağı, eksi yük yukarı sapar.
//   Oran: F_B/F_E = v/(E/B) = v/vₛ.
// Sayılar (SI): q = 1,6·10⁻¹⁹ C. E kV/m, B mT, v km/s girilir; F, 10⁻¹⁶ N olarak verilir.
//   Örnek: E = 5 kV/m, B = 50 mT → vₛ = 5000/0,05 = 1,0·10⁵ m/s = 100 km/s; F_E = 1,6·10⁻¹⁹·5000 = 8,0·10⁻¹⁶ N; v = 100 km/s için F_B = 1,6·10⁻¹⁹·10⁵·0,05 = 8,0·10⁻¹⁶ N.
// Çizim: sapma ölçeksizdir (yön ve oran doğru: bağıl fark F_B/F_E − 1 ile orantılı, levhaya çarpana dek); levha aralığı ve ekrandaki delik sabit.
// Görünüş (Enerji ünitesi stili): levhalar ve parçacık 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); alan işaretleri, oklar, iz ve etiketler 2B.
//   Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { zenginYazi, yaziGenisligi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen, ok } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler; SI girdiler dönüşümle) ----
export const Q = 1.6e-19;
export const ARALIK = { E: [1, 10], B: [20, 100], v: [10, 500] };
export const VARSAYILAN = { E: 5, B: 50, v: 100 };
export const DENGE_TOL = 0.03;                                  // |v/vₛ − 1| bu kadar küçükse "düz geçer"
/** Hız seçicinin seçtiği hız vₛ = E/B (km/s): E kV/m, B mT. */
export const secilenHiz = (E, B) => (E / B) * 1000;
/** Elektrik kuvveti F_E = q·E (10⁻¹⁶ N): E kV/m. */
export const elektrikKuvveti = (E) => Q * E * 1e3 * 1e16;
/** Manyetik kuvvet F_B = q·v·B (10⁻¹⁶ N): v km/s, B mT. */
export const manyetikKuvveti = (v, B) => Q * v * 1e3 * B * 1e-3 * 1e16;
/** Sapma sonucu: "duz" | "manyetik" (manyetik kuvvet baskın) | "elektrik". */
export function sonuc(E, B, v) {
  const oran = v / secilenHiz(E, B);
  return Math.abs(oran - 1) <= DENGE_TOL ? "duz" : oran > 1 ? "manyetik" : "elektrik";
}
/** Ekranda sapma yönü: +1 yukarı, −1 aşağı, 0 düz. isaret: +1 artı yük, −1 eksi yük. */
export function sapmaYonu(E, B, v, isaret) {
  const s = sonuc(E, B, v);
  return s === "duz" ? 0 : (s === "manyetik" ? 1 : -1) * isaret;
}

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
export function kur(d) {
  const s = { E: sinir(d.E, ARALIK.E, VARSAYILAN.E), B: sinir(d.B, ARALIK.B, VARSAYILAN.B), v: sinir(d.v, ARALIK.v, VARSAYILAN.v), isaret: d.isaret === 1 ? -1 : 1 };
  s.vs = secilenHiz(s.E, s.B); s.FE = elektrikKuvveti(s.E); s.FB = manyetikKuvveti(s.v, s.B);
  s.oran = s.v / s.vs; s.sonuc = sonuc(s.E, s.B, s.v); s.yon = sapmaYonu(s.E, s.B, s.v, s.isaret);
  return s;
}

export const ayarlar = [
  { id: "E", ad: "Elektrik alan *E*", min: 1, max: 10, adim: 0.5, varsayilan: 5, birim: "kV/m", ondalik: 1 },
  { id: "B", ad: "Manyetik alan *B*", min: 20, max: 100, adim: 5, varsayilan: 50, birim: "mT", ondalik: 0 },
  { id: "v", ad: "Parçacığın hızı *v*", min: 10, max: 500, adim: 5, varsayilan: 100, birim: "km/s", ondalik: 0 },
  { id: "isaret", ad: "Yükün işareti", tur: "secim", secenekler: ["artı (proton)", "eksi (elektron)"], varsayilan: 0 },
];
export const zamanli = true;
export const formuller = [
  "*F*ₑ = *q*·*E*   (elektrik kuvveti)",
  "*F*ₘ = *q*·*v*·*B*   (manyetik kuvvet)",
  "Sapmasız: *q*·*E* = *q*·*v*·*B*  →  *v* = *E* / *B*",
  "*v* > *E*/*B*: manyetik kuvvet baskın; *v* < *E*/*B*: elektrik kuvvet baskın.",
  "*q* = 1,6·10⁻¹⁹ C; *v*ₛ yükün işaretine ve kütlesine bağlı değil.",
];

const YON_METNI = { "1": "yukarı", "-1": "aşağı", "0": "sapmadan geçer" };
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Seçilen hız *v*ₛ = *E*/*B*", deger: sayiTR(s.vs, 1), birim: "km/s" },
    { ad: "Elektrik kuvveti *F*ₑ = *q*·*E*", deger: sayiTR(s.FE, 2), birim: "×10⁻¹⁶ N" },
    { ad: "Manyetik kuvvet *F*ₘ = *q*·*v*·*B*", deger: sayiTR(s.FB, 2), birim: "×10⁻¹⁶ N" },
    { ad: "*F*ₘ / *F*ₑ = *v* / *v*ₛ", deger: sayiTR(s.oran, 2), birim: "" },
    { ad: "Sapma", deger: YON_METNI[String(s.yon)], birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  const nasil = s.yon === 0 ? "sapmadan geçer: elektrik ve manyetik kuvvet birbirini dengeler"
    : s.sonuc === "manyetik" ? `manyetik kuvvet baskın olduğundan ${YON_METNI[String(s.yon)]} sapar` : `elektrik kuvvet baskın olduğundan ${YON_METNI[String(s.yon)]} sapar`;
  return `${nicelikTR(s.E, "kV/m", 1)} aşağı yönlü elektrik alan ve sayfaya giren ${nicelikTR(s.B, "mT", 0)} manyetik alandan ${nicelikTR(s.v, "km/s", 0)} hızla geçen ${s.isaret > 0 ? "artı" : "eksi"} yüklü parçacık ${nasil}; seçilen hız ${nicelikTR(s.vs, "km/s", 1)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney, HIZ = etema.hiz, KUV = etema.kuvvet, INK = etema.yazi, SOLUK = etema.ikincil;
const ELEK = "#12857A";                                       // elektrik alanı ve kuvveti
const PX0 = 150, PX1 = 440, PY0 = 120, PY1 = 300, PYM = 210;  // levhalar (x aralığı) ve aralığın üst/alt/orta çizgisi
const GX = 40, EKX = 520, DELIK = 8;                          // tabanca, ekran ve delik yarıçapı
const EKRAN_YARI = 100;                                       // ekran duvarının yarı yüksekliği
const YARI = (PY1 - PY0) / 2;                                 // aralığın yarı yüksekliği
const SAPMA_K = 110;                                          // oran farkı 1 → 110 px (ölçeksiz)

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}

/** Parçacığın yolu: x'e göre y (ekran, yukarı −). Alan içinde parabol, çıkınca doğru; levhaya ya da ekrana çarparsa durur.
 *  Döner: { y(x), xSon, olay: "gecti" | "levha" | "ekran", yCikis } */
export function yol(s) {
  const fark = s.sonuc === "duz" ? 0 : (s.oran - 1) * (s.isaret > 0 ? 1 : -1);   // + : yukarı sapma (ekranda y azalır)
  const yAlan = (x) => PYM - SAPMA_K * fark * ((x - PX0) / (PX1 - PX0)) ** 2;
  const yc = yAlan(PX1), egim = (-2 * SAPMA_K * fark) / (PX1 - PX0);
  const y = (x) => (x <= PX0 ? PYM : x <= PX1 ? yAlan(x) : yc + egim * (x - PX1));
  // levhaya çarpma: alan içinde |y − PYM| ≥ YARI − 6
  let xSon = EKX, olay = "ekran";
  for (let x = PX0; x <= PX1; x += 1) if (Math.abs(y(x) - PYM) >= YARI - 6) { xSon = x; olay = "levha"; break; }
  if (olay === "ekran") { const d = Math.abs(y(EKX) - PYM); olay = d <= DELIK ? "gecti" : d > EKRAN_YARI ? "disari" : "ekran"; }
  return { y, xSon, olay, yCikis: yc };
}

/**
 * g: { E, B, v, isaret (±1), vs, FE, FB, oran, sonuc, yon, konumPay (0…1: parçacığın yol boyunca ilerlemesi; 1 = bitti),
 *     ana: { v, f } metinleri (panel), vurgu, lab (3B; yoksa 2B) }
 */
export function cizSahne(ctx, w, h, g) {
  const s = g.isaret, y = yol(g);
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  // alan bölgesi: aralıkta ⊗ ızgarası (B) ve aşağı oklar (E)
  yuvarlakDikdortgen(ctx, PX0, PY0, PX1 - PX0, PY1 - PY0, 6); ctx.fillStyle = "rgba(122,63,181,0.06)"; ctx.fill();
  const nB = Math.round(3 + 4 * (g.B - 20) / 80);
  ctx.strokeStyle = alfaRenk(MOR, 0.5); ctx.lineWidth = 1.8;
  for (let i = 0; i < nB; i++) for (const yy of [PYM - 34, PYM + 34]) {
    const x = PX0 + 50 + ((i + 0.5) * (PX1 - PX0 - 60)) / nB;
    ctx.beginPath(); ctx.arc(x, yy, 6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 3.3, yy - 3.3); ctx.lineTo(x + 3.3, yy + 3.3); ctx.moveTo(x - 3.3, yy + 3.3); ctx.lineTo(x + 3.3, yy - 3.3); ctx.stroke();
  }
  const nE = Math.round(3 + 4 * (g.E - 1) / 9);
  for (let i = 0; i < nE; i++) {
    const x = PX0 + ((i + 0.75) * (PX1 - PX0)) / nE - 6;
    ok(ctx, x, PY0 + 8, x, PY0 + 38, { renk: ELEK, kalinlik: 3, hale: false }); ok(ctx, x, PY1 - 40, x, PY1 - 8, { renk: ELEK, kalinlik: 3, hale: false });
  }
  // levhalar, tabanca ve ekran (3B; yoksa 2B)
  const boyutlu = g.lab?.ciz(ctx, (l) => {
    l.kutu((PX0 + PX1) / 2, PY0 - 9, 0, PX1 - PX0 + 20, 12, 28, 0xb2c7ce, 1, 0.85);
    l.kutu((PX0 + PX1) / 2, PY1 + 9, 0, PX1 - PX0 + 20, 12, 28, 0xb2c7ce, 1, 0.85);
    l.kutu(GX - 8, PYM, 0, 34, 44, 28, R3.kablo, 1, 0.4);
    l.kutu(EKX, (PYM - EKRAN_YARI + PYM - DELIK) / 2, 0, 12, EKRAN_YARI - DELIK, 28, R3.koyu, 1, 0.4);
    l.kutu(EKX, (PYM + DELIK + PYM + EKRAN_YARI) / 2, 0, 12, EKRAN_YARI - DELIK, 28, R3.koyu, 1, 0.4);
  });
  if (!boyutlu) {
    ctx.fillStyle = "#B2C7CE"; ctx.strokeStyle = "#56657A"; ctx.lineWidth = 2;
    yuvarlakDikdortgen(ctx, PX0 - 10, PY0 - 15, PX1 - PX0 + 20, 12, 4); ctx.fill(); ctx.stroke();
    yuvarlakDikdortgen(ctx, PX0 - 10, PY1 + 3, PX1 - PX0 + 20, 12, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#56657A"; yuvarlakDikdortgen(ctx, GX - 25, PYM - 22, 34, 44, 5); ctx.fill();
    ctx.fillStyle = "#47546A"; ctx.fillRect(EKX - 6, PYM - EKRAN_YARI, 12, EKRAN_YARI - DELIK); ctx.fillRect(EKX - 6, PYM + DELIK, 12, EKRAN_YARI - DELIK);
  }
  // levha işaretleri: üst + , alt −
  zenginYazi(ctx, "+", PX0 + 22, PY0 - 9, { boyut: 24, kalin: true, renk: KIRMIZI, hiza: "center", taban: "middle" });
  zenginYazi(ctx, "−", PX0 + 22, PY1 + 9, { boyut: 26, kalin: true, renk: MAVI, hiza: "center", taban: "middle" });
  // yörünge ve parçacık
  const pay = g.konumPay ?? 1, xP = GX + (y.xSon - GX) * pay, yP = y.y(xP);
  ctx.strokeStyle = alfaRenk(s > 0 ? KIRMIZI : MAVI, 0.65); ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(GX, PYM);
  for (let x = GX; x <= xP; x += 4) ctx.lineTo(x, y.y(x));
  ctx.lineTo(xP, yP); ctx.stroke(); ctx.setLineDash([]);
  // girişteki kuvvet okları (parçacık alana girerken): F_E ve F_B, uzunlukları kuvvetlerle orantılı
  const bas = Math.min(1, Math.max(0, (xP - PX0) / 40));
  const eUz = 62 * Math.min(1.3, g.FE / (elektrikKuvveti(5))) , bUz = 62 * Math.min(1.3, g.FB / (elektrikKuvveti(5)));
  const eYon = s > 0 ? 1 : -1;                                 // ekranda aşağı +1 (artı yük): F_E aşağı; eksi yükte yukarı
  const oxx = PX0 + 14, oy = PYM;
  if (bas > 0 || pay === 1) {
    ok(ctx, oxx, oy, oxx, oy + eYon * eUz, { renk: ELEK, kalinlik: 5 });
    ok(ctx, oxx + 18, oy, oxx + 18, oy - eYon * bUz, { renk: KUV, kalinlik: 5 });
    etik(ctx, "*F*ₑ", oxx + 8, oy + eYon * (eUz + 16), { renk: ELEK, boyut: 20, hiza: "right" });
    etik(ctx, "*F*ₘ", oxx + 26, oy - eYon * (bUz + 16), { renk: KUV, boyut: 20, hiza: "left" });
  }
  // hız oku
  ok(ctx, GX + 20, PYM, GX + 20 + 44, PYM, { renk: HIZ, kalinlik: 4 });
  zenginYazi(ctx, "*v*", GX + 30, PYM - 20, { boyut: 20, kalin: true, renk: HIZ, taban: "middle" });
  // parçacık (3B küre yoksa 2B)
  if (!g.lab?.ciz(ctx, (l) => l.top(xP, yP, 6, 10, s > 0 ? R3.kuzey : R3.guney, 1, 0.7))) {
    ctx.beginPath(); ctx.arc(xP, yP, 10, 0, 7); ctx.fillStyle = s > 0 ? KIRMIZI : MAVI; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
  }
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xP - 5, yP); ctx.lineTo(xP + 5, yP); if (s > 0) { ctx.moveTo(xP, yP - 5); ctx.lineTo(xP, yP + 5); } ctx.stroke();
  // sonuç etiketi (parçacık bitince)
  if (pay >= 1) {
    const metin = y.olay === "gecti" ? "delikten geçti" : y.olay === "levha" ? "levhaya çarptı" : y.olay === "disari" ? "ekranın dışına çıktı" : "ekrana çarptı";
    etik(ctx, metin, 300, 352, { renk: y.olay === "gecti" ? "#1B7A3A" : KIRMIZI });
  }
  // alan etiketleri
  etik(ctx, "*E* ↓  " + nicelikTR(g.E, "kV/m", 1), 130, 52, { renk: ELEK });
  etik(ctx, "*B* ⊗  " + nicelikTR(g.B, "mT", 0), 130, 86, { renk: MOR });
  etik(ctx, "ekran", EKX, PYM + EKRAN_YARI + 20, { boyut: 20, renk: SOLUK });
  etik(ctx, "*q*·*E* = *q*·*v*·*B*  →  *v* = *E*/*B*", 320, 392, { renk: INK });
  // sağ üst panel
  const gx = 436, gy = 6, gw = 198, gh = 92;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  const ana = g.ana ?? { v: sayiTR(g.vs, 1) + " km/s", f: sayiTR(g.FB - g.FE, 2) + " ×10⁻¹⁶ N" };
  zenginYazi(ctx, "Seçilen hız *v*ₛ", gx + gw / 2, gy + 20, { boyut: 20, renk: SOLUK, hiza: "center", taban: "middle" });
  zenginYazi(ctx, ana.v, gx + gw / 2, gy + 48, { boyut: 24, kalin: true, renk: g.anaRenk ?? MOR, hiza: "center", taban: "middle" });
  zenginYazi(ctx, s > 0 ? "artı yük (proton)" : "eksi yük (elektron)", gx + gw / 2, gy + 76, { boyut: 20, kalin: true, renk: s > 0 ? KIRMIZI : MAVI, hiza: "center", taban: "middle" });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const konumPay = durum.azHareket ? 1 : Math.min(1, ((durum.t % 4) / 3));
  cizSahne(ctx, w, h, { ...s, konumPay, lab: durum.lab });
}
