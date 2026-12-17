// Pil + reosta + akım makarası: reostayla akım, akımla makaranın merkezindeki alan (11. sınıf Elektrik ve Manyetizma). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/coilBatteryLab.js ve aynı çizimi kullanır. Mevcut solenoidLab'dan ayrıdır (o, akımı doğrudan seçtirir).
// Fizik: seri devre; pilin emk'sı ε, iç direnci r, reostanın kullanılan direnci R, makaranın teli ideal (direnci yok sayılır):
//   I = ε / (R + r). Uzun makaranın merkezinde B = 4π·k·N·I / ℓ (k = 10⁻⁷ N/A²); I A, ℓ cm → B(mT) = 4π·10⁻²·N·I/ℓ.
//   Örnek: ε = 6 V, r = 1 Ω, R = 5 Ω → I = 1,00 A; N = 200, ℓ = 20 cm → B = 1,257 mT. R = 2 Ω → I = 2,00 A, B = 2,513 mT.
//   Yön: pilin + ucu yukarıda iken makaranın N kutbu sağda (sarım yönü şemada sabit); pil ters bağlanınca akım ve kutuplar yer değiştirir.
// Görünüş (Enerji ünitesi stili): pil, reosta, kablolar ve bakır sarımlar 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab);
//   akım okları, alan çizgileri, kutuplar, etiketler ve ölçer 2B. Deney modu aynı çizimi lab olmadan (2B) kullanır.
import { yazi, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, pil as pil3, bobin, kablo, sarmal, R3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, zemin, olcer, etiket } from "./manyetikOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { eps: 6, r: 1, R: 5, N: 200, l: 20 };
export const R_ARALIK = [1, 20];

/** Devre akımı (A): I = ε / (R + r). Geçersiz girdide null. */
export function akim(eps, R, r) {
  if (!(Number.isFinite(eps) && Number.isFinite(R) && Number.isFinite(r)) || R + r <= 0) return null;
  return eps / (R + r);
}
/** Makaranın merkezindeki alan (mT); I A, N sarım, l cm. */
export function alan(I, N, l) {
  if (!(Number.isFinite(I) && Number.isFinite(N) && Number.isFinite(l)) || l <= 0) return null;
  return 4 * Math.PI * 1e-2 * N * Math.abs(I) / l;
}

function kur(deger) {
  const eps = sinir(deger.eps, [3, 12], VARSAYILAN.eps), r = sinir(deger.r, [0, 2], VARSAYILAN.r), R = sinir(deger.R, R_ARALIK, VARSAYILAN.R);
  const N = Math.round(sinir(deger.N, [50, 500], VARSAYILAN.N)), l = sinir(deger.l, [10, 40], VARSAYILAN.l);
  const ters = deger.yon === 1;                         // 0: + ucu yukarıda (N kutbu sağda), 1: ters bağlı
  const I = akim(eps, R, r);
  return { eps, r, R, N, l, ters, I, B: alan(I, N, l) };
}

export const ayarlar = [
  { id: "eps", ad: "Pilin emk'sı *ε*", min: 3, max: 12, adim: 1, varsayilan: 6, birim: "V", ondalik: 0 },
  { id: "r", ad: "Pilin iç direnci *r*", min: 0, max: 2, adim: 0.5, varsayilan: 1, birim: "Ω", ondalik: 1 },
  { id: "R", ad: "Reostanın direnci *R*", min: 1, max: 20, adim: 1, varsayilan: 5, birim: "Ω", ondalik: 0 },
  { id: "N", ad: "Makaranın sarım sayısı *N*", min: 50, max: 500, adim: 10, varsayilan: 200, ondalik: 0 },
  { id: "l", ad: "Makaranın boyu ℓ", min: 10, max: 40, adim: 1, varsayilan: 20, birim: "cm", ondalik: 0 },
  { id: "yon", ad: "Pilin bağlanışı", tur: "secim", secenekler: ["+ ucu yukarıda", "ters bağlı"], varsayilan: 0 },
];
export const formuller = [
  "*I* = *ε* / (*R* + *r*)",
  "*B* = 4π·*k*·*N*·*I* / ℓ",
  "*k* = 10⁻⁷ N/A²",
  "Reostanın direnci artarsa akım ve alan azalır.",
];

const sayi = (v, o) => sayiTR(v, o);
const ILK = (() => { const I = akim(VARSAYILAN.eps, VARSAYILAN.R, VARSAYILAN.r); return { I, B: alan(I, VARSAYILAN.N, VARSAYILAN.l) }; })();
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Devre akımı *I*", deger: sayi(s.I, 3), birim: "A" },
    { ad: "Toplam direnç *R* + *r*", deger: sayi(s.R + s.r, 1), birim: "Ω" },
    { ad: "Merkezdeki alan *B*", deger: sayi(s.B, 3), birim: "mT" },
    { ad: "N kutbu", deger: s.ters ? "solda" : "sağda", birim: "" },
    { ad: `Alan, ilk değerin (${nicelikTR(ILK.B, "mT", 3)}) kaç katı`, deger: "×" + sayi(s.B / ILK.B, 2), birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Pil (${nicelikTR(s.eps, "V", 0)}, iç direnç ${nicelikTR(s.r, "Ω", 1)}), ${nicelikTR(s.R, "Ω", 0)} reosta ve ${s.N} sarımlı, ${nicelikTR(s.l, "cm", 0)} boyunda makara seri bağlı; akım ${nicelikTR(s.I, "A", 2)}, makaranın merkezindeki alan ${nicelikTR(s.B, "mT", 3)}, N kutbu ${s.ters ? "solda" : "sağda"}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, AKIM = etema.akim, MOR_KOYU = "#5A2A8A";
const CYc = 130, CXc = 345, YF = 30;               // makara ekseni ve yarıçapı
const SC = 7;                                      // px/cm (makara boyu)
const PX = 70, PY = 215;                           // pil
const RY = 335, RX0 = 190, RX1 = 430, SAG = 565;    // reosta ve sağ dikey kablo
const RAIL = 300;

/** girdi: { eps, r, R, N, l, ters, I, B, ana, anaRenk, alt, vurgu, lab, gizle } */
export function cizSahne(ctx, w, h, g) {
  const { N, l, ters, R, eps, r } = g;
  const ink = etema.yazi, soft = etema.ikincil;
  const Lpx = l * SC, xL = CXc - Lpx / 2, xR = CXc + Lpx / 2;
  const f = (R - R_ARALIK[0]) / (R_ARALIK[1] - R_ARALIK[0]);
  const sx = RX0 + 16 + f * (RX1 - RX0 - 32);                  // kayar kontak
  const s = ters ? -1 : 1;                                     // alan yönü (+1 sağa)
  const kes = Math.max(3, Math.min(Math.round(N / 20), Math.floor(Lpx / 11)));
  const kesX = (i) => xL + (Lpx * (i + 0.5)) / kes;
  const yol1 = [[PX, PY - 22], [PX, CYc], [xL, CYc]], yol2 = [[xR, CYc], [SAG, CYc], [SAG, RAIL], [sx, RAIL], [sx, RY - 12]], yol3 = [[PX, PY + 22], [PX, RY], [RX0 - 6, RY]];
  ctx.save();
  zemin(ctx, w, h);

  const boyutlu = g.lab?.ciz(ctx, l3 => {
    for (const y of [yol1, yol2, yol3]) kablo(l3, y, { r: 2.2, renk: R3.kablo });
    pil3(l3, PX, PY, { boy: 44, r: 11, arti: ters ? "alt" : "ust" });
    bobin(l3, CXc, CYc, { eksen: "x", konumlar: Array.from({ length: kes }, (_, i) => kesX(i)), r: YF, tel: Math.min(3.4, (Lpx / kes) * 0.3) });
    l3.kutu((RX0 + RX1) / 2, RY, 0, RX1 - RX0 + 14, 20, 20, 0xe6dccb, 1, 0.3);
    sarmal(l3, RX0, RX1, RY, 11, 26, { rz: 11, tel: 1.6 });
    l3.kutu(sx, RY - 16, 4, 12, 8, 10, 0x47546a, 1, 0.5);
  });
  if (!boyutlu) {
    ctx.strokeStyle = "#56657A"; ctx.lineWidth = 3.5;
    for (const y of [yol1, yol2, yol3]) { ctx.beginPath(); y.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke(); }
    // pil
    ctx.fillStyle = "#3C4A5D"; yuvarlakDikdortgen(ctx, PX - 12, PY - 22, 24, 44, 4); ctx.fill();
    ctx.fillStyle = "#D9A441"; ctx.fillRect(PX - 12, ters ? PY + 6 : PY - 22, 24, 16);
    // makara
    ctx.strokeStyle = alfaRenk(AKIM, 0.9); ctx.lineWidth = 3;
    for (let i = 0; i < kes; i++) { ctx.beginPath(); ctx.ellipse(kesX(i), CYc, 7, YF, 0, 0, Math.PI * 2); ctx.stroke(); }
    // reosta
    ctx.fillStyle = "#E6DCCB"; ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2;
    yuvarlakDikdortgen(ctx, RX0 - 7, RY - 10, RX1 - RX0 + 14, 20, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#B87333"; ctx.lineWidth = 2;
    for (let x = RX0; x <= RX1; x += 8) { ctx.beginPath(); ctx.moveTo(x, RY - 9); ctx.lineTo(x + 4, RY + 9); ctx.stroke(); }
    ctx.fillStyle = "#47546A"; ctx.fillRect(sx - 6, RY - 20, 12, 10);
  }
  // Reostanın kullanılan kısmı (sol uçtan kaydırıcıya): vurgu
  ctx.strokeStyle = alfaRenk(AKIM, 0.9); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(RX0 - 6, RY + 17); ctx.lineTo(sx, RY + 17); ctx.stroke();
  etiket(ctx, `reosta: *R* = ${nicelikTR(R, "Ω", 0)}`, (RX0 + RX1) / 2, RY + 40, { hiza: "center", renk: etema.akimYazi });

  // Pil etiketi
  zenginYazi(ctx, ters ? "−" : "+", PX + 24, ters ? PY + 22 : PY - 22, { boyut: 26, kalin: true, renk: etema.kuzey, taban: "middle" });
  zenginYazi(ctx, ters ? "+" : "−", PX + 24, ters ? PY - 22 : PY + 22, { boyut: 26, kalin: true, renk: etema.guney, taban: "middle" });
  zenginYazi(ctx, `*ε* = ${nicelikTR(eps, "V", 0)}`, PX + 40, PY - 8, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });
  zenginYazi(ctx, `*r* = ${nicelikTR(r, "Ω", 1)}`, PX + 40, PY + 16, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });

  // Akım okları (geleneksel yön: + uçtan çıkar)
  const yon = ters ? -1 : 1;
  const oklar = [[PX, 168, -Math.PI / 2], [140, CYc, 0], [SAG, 215, Math.PI / 2], [SAG - 60, RAIL, Math.PI], [PX, 290, -Math.PI / 2]];
  if (g.I > 1e-9) for (const [x, y, a] of oklar) oklu(ctx, x, y, yon > 0 ? a : a + Math.PI, AKIM, 10);

  // Makaranın içindeki alan çizgileri ve kutuplar
  const kal = 1.5 + 1.1 * Math.log2(1 + g.B);
  ctx.strokeStyle = alfaRenk(MOR, 0.85); ctx.lineWidth = kal;
  for (const dy of [-16, 0, 16]) {
    ctx.beginPath(); ctx.moveTo(xL + 12, CYc + dy); ctx.lineTo(xR - 12, CYc + dy); ctx.stroke();
    oklu(ctx, CXc + s * Lpx * 0.22, CYc + dy, s > 0 ? 0 : Math.PI, MOR, 7); oklu(ctx, CXc - s * Lpx * 0.22, CYc + dy, s > 0 ? 0 : Math.PI, MOR, 7);
  }
  const kutup = (x, harf, renk) => {
    ctx.beginPath(); ctx.arc(x, CYc + 66, 16, 0, Math.PI * 2);
    ctx.fillStyle = alfaRenk(renk, 0.15); ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.stroke();
    yazi(ctx, harf, x, CYc + 67, { boyut: 22, kalin: true, renk, hiza: "center", taban: "middle" });
  };
  kutup(s > 0 ? xR : xL, "N", etema.kuzey); kutup(s > 0 ? xL : xR, "S", etema.guney);
  zenginYazi(ctx, `*N* = ${N} sarım, ℓ = ${nicelikTR(l, "cm", 0)}`, 12, 26, { boyut: YAZI, kalin: true, renk: ink, taban: "middle" });

  // Akım değeri (devrenin ortasında)
  const ikr = g.gizle && !(g.I > 0) ? "—" : nicelikTR(g.I, "A", 2);
  zenginYazi(ctx, `*I* = *ε*/(*R*+*r*) = ${ikr}`, 330, 226, { boyut: YAZI + 2, kalin: true, renk: etema.akimYazi, hiza: "center", taban: "middle" });
  if (!g.gizle) zenginYazi(ctx, `(*R* + *r*) = ${nicelikTR(R + r, "Ω", 1)}`, 330, 254, { boyut: YAZI, renk: soft, hiza: "center", taban: "middle" });
  olcer(ctx, w, g);
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, { ...s, ana: "*B* = " + nicelikTR(s.B, "mT", 3), anaRenk: MOR_KOYU, alt: "makaranın merkezinde", lab: durum.lab });
}
