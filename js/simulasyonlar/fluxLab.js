// Manyetik akı: düzgün alanda düzlem yüzeyden geçen akı (11. sınıf, İndüksiyon akımı; program içi). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/fluxLab.js ve aynı çizimi kullanır.
// Fizik: Φ = B·A·cosθ; θ yüzeyin NORMALİ ile alan arasındaki açı (0° → yüzey alana dik, akı en büyük; 90° → yüzey alana paralel, akı 0).
//   1 Wb = 1 T·m². Elle doğrulama: B = 0,5 T, A = 0,02 m², θ = 0° → 0,0100 Wb; θ = 60° → 0,00500 Wb; θ = 90° → 0.
// Çizim: alan +x yönünde (sağa); yüzey dikey eksen etrafında döner, normal n = (cosθ, 0, sinθ) (x sağ, y yukarı, z izleyiciye).
//   Eğik (oblik) izdüşüm: ekran = (x − 0,5·z, −y + 0,35·z). Alan çizgileri x'e paralel, (y, z) ızgarasında; ızgara aralığı d = 40/√B px,
//   yani birim kesite düşen çizgi sayısı ∝ B. Yüzeyi delen çizgiler: |y| ≤ H/2 ve |z| ≤ (s·cosθ)/2 (yüzeyin alana dik izdüşümü).
// Görünüş (Enerji ünitesi stili): yüzeyi çevreleyen bakır tel çerçeve 3B laboratuvarda (elektrik3d.js; köşeler bu dosyanın eğik
//   izdüşümüyle ekran düzleminde hesaplanır, böylece 2B alan çizgileri ve delik noktalarıyla hizalı kalır); yarı saydam yüzey,
//   alan çizgileri, delik noktaları, normal oku, θ yayı, okuma kutusu ve yazılar 2B. lab yoksa (WebGL yok) aynı çizim 2B.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, kablo } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const B_ARALIK = [0.1, 1.0], A_ARALIK = [0.01, 0.05], TETA_ARALIK = [0, 90];
export const VARSAYILAN = { B: 0.5, A: 0.02, teta: 0 };

const sinir = (x, [a, b], yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
/** cosθ (θ derece); sayısal artık (6·10⁻¹⁷) sıfıra çekilir. */
export function kosinus(tetaDerece) {
  const c = Math.cos((tetaDerece * Math.PI) / 180);
  return Math.abs(c) < 1e-12 ? 0 : c;
}
/** Akı (Wb): Φ = B·A·cosθ; B T, A m², θ derece. Geçersiz girdide null. */
export function aki(B, A, tetaDerece) {
  if (!(Number.isFinite(B) && Number.isFinite(A) && Number.isFinite(tetaDerece))) return null;
  return B * A * kosinus(tetaDerece);
}
/** Üç anlamlı basamakla Türkçe sayı ("0,0100"); sıfır "0". */
export function uc3(v) {
  if (v === 0 || !Number.isFinite(v)) return v === 0 ? "0" : "–";
  return Number(v).toPrecision(3).replace(".", ",");
}

function kur(deger) {
  const B = sinir(deger.B, B_ARALIK, VARSAYILAN.B), A = sinir(deger.A, A_ARALIK, VARSAYILAN.A), teta = sinir(deger.teta, TETA_ARALIK, VARSAYILAN.teta);
  return { B, A, teta, kos: kosinus(teta), phi: aki(B, A, teta), phiMaks: B * A };
}

export const ayarlar = [
  { id: "B", ad: "Manyetik alan *B*", min: 0.1, max: 1.0, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1 },
  { id: "A", ad: "Yüzey alanı *A*", min: 0.01, max: 0.05, adim: 0.005, varsayilan: 0.02, birim: "m²", ondalik: 3 },
  { id: "teta", ad: "Açı *θ* (normal–alan)", min: 0, max: 90, adim: 1, varsayilan: 0, birim: "°", ondalik: 0 },
];
export const formuller = [
  "*Φ* = *B*·*A*·cos *θ*",
  "*θ*: yüzeyin normali ile alan çizgileri arasındaki açı",
  "1 Wb = 1 T·m²",
];

export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Manyetik akı *Φ*", deger: uc3(s.phi), birim: "Wb" },
    { ad: "cos *θ*", deger: sayiTR(s.kos, 3), birim: "" },
    { ad: "En büyük akı *B*·*A* (*θ* = 0°)", deger: uc3(s.phiMaks), birim: "Wb" },
    { ad: "Akı, en büyüğün yüzde kaçı", deger: sayiTR(s.kos * 100, 1), birim: "%" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.B, "T", 1)} düzgün alanda ${nicelikTR(s.A, "m²", 3)} yüzeyin normali alanla ${nicelikTR(s.teta, "°", 0)} açı yapıyor; manyetik akı ${uc3(s.phi)} Wb`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, MOR_KOYU = "#4B3B72", YUZEY = etema.soguk, NORMAL = etema.yesil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const YAZI = 20;
const S = 900;                  // px/m (yüzey kenarı s = √A m)
const CX = 300, CY = 232;       // yüzey merkezi
const KX = -0.5, KY = 0.35;     // z (izleyiciye) başına ekran kayması

const ekran = (x, y, z) => [CX + x + KX * z, CY - y + KY * z];     // px cinsinden 3B → ekran

function ucOk(ctx, x, y, aci, renk, boy = 11) {
  ctx.fillStyle = renk;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(aci) * boy * 0.8, y + Math.sin(aci) * boy * 0.8);
  ctx.lineTo(x - Math.cos(aci) * boy * 0.5 - Math.sin(aci) * boy * 0.5, y - Math.sin(aci) * boy * 0.5 + Math.cos(aci) * boy * 0.5);
  ctx.lineTo(x - Math.cos(aci) * boy * 0.5 + Math.sin(aci) * boy * 0.5, y - Math.sin(aci) * boy * 0.5 - Math.cos(aci) * boy * 0.5);
  ctx.closePath(); ctx.fill();
}

/** Alan çizgisi ızgarası (px): d aralığı; Y, Z düzeyleri. Merkez (0, 0) her zaman vardır. */
export function izgara(B) {
  const d = 40 / Math.sqrt(B);
  const duzey = (sinirPx) => { const n = Math.floor(sinirPx / d); return Array.from({ length: 2 * n + 1 }, (_, i) => (i - n) * d); };
  return { d, ys: duzey(150), zs: duzey(128) };
}
/** Yüzeyi delen çizgi sayısı (izgara düzeyleri; yaklaşık, kesikli): çizim ve sınama için. */
export function delenSayisi(B, A, tetaDerece) {
  const g = izgara(B), s = Math.sqrt(A) * S, c = kosinus(tetaDerece);
  let n = 0;
  for (const y of g.ys) for (const z of g.zs) if (Math.abs(y) <= s / 2 + 1e-9 && Math.abs(z) <= (s * c) / 2 + 1e-9 && c > 0) n++;
  return n;
}

/** girdi: { B, A, teta, phi, ana, anaRenk, alt, vurgu, lab }; lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  const { B, A, teta } = g;
  const ink = etema.yazi, soft = etema.ikincil;
  const t = (teta * Math.PI) / 180, c = kosinus(teta), sn = Math.sin(t);
  const s = Math.sqrt(A) * S;
  ctx.save();
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Alan çizgileri
  const { ys, zs } = izgara(B);
  const x0 = 14, x1 = w - 16;
  for (const Y of ys) for (const Z of zs) {
    const [, sy] = ekran(0, Y, Z);
    const dele = c > 0 && Math.abs(Y) <= s / 2 + 1e-9 && Math.abs(Z) <= (s * c) / 2 + 1e-9;
    const renk = dele ? MOR_KOYU : alfaRenk(MOR, 0.38);
    ctx.strokeStyle = renk; ctx.lineWidth = dele ? 3 : 1.6;
    ctx.beginPath(); ctx.moveTo(x0, sy); ctx.lineTo(x1, sy); ctx.stroke();
    ucOk(ctx, x1 - 4, sy, 0, renk, dele ? 13 : 10);
    if (Math.abs(Y) < 1e-9 && Math.abs(Z) < 1e-9) ucOk(ctx, x0 + 150, sy, 0, renk, dele ? 13 : 10);
  }

  // Yüzey (yarı saydam), dikey eksen etrafında θ kadar döner; v = (−sinθ, 0, cosθ)
  const vx = -sn * s / 2, vz = c * s / 2, hy = s / 2;
  const kose = [[-vx, -hy, -vz], [vx, -hy, vz], [vx, hy, vz], [-vx, hy, -vz]].map(([x, y, z]) => ekran(x, y, z));
  ctx.beginPath(); kose.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = alfaRenk(YUZEY, 0.3); ctx.fill();
  const boyutlu = g.lab?.ciz(ctx, l3 => kablo(l3, [...kose, kose[0]], { r: 3, renk: R3.bakir, parlak: .75 }));
  if (!boyutlu) { ctx.strokeStyle = YUZEY; ctx.lineWidth = 3.5; ctx.stroke(); }

  // Delik noktaları: çizgi yüzey düzlemini x = −z·tanθ noktasında deler
  if (c > 0) for (const Y of ys) for (const Z of zs) {
    if (!(Math.abs(Y) <= s / 2 + 1e-9 && Math.abs(Z) <= (s * c) / 2 + 1e-9)) continue;
    const [px, py] = ekran(-Z * sn / c, Y, Z);
    ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fillStyle = "#FFFFFF"; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = MOR_KOYU; ctx.stroke();
  }

  // Normal oku n = (cosθ, 0, sinθ), yüzeyin merkezinden
  const L = 125;
  const [nx0, ny0] = ekran(0, 0, 0), [nx1, ny1] = ekran(L * c, 0, L * sn);
  ctx.strokeStyle = NORMAL; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(nx0, ny0); ctx.lineTo(nx1, ny1); ctx.stroke();
  ucOk(ctx, nx1, ny1, Math.atan2(ny1 - ny0, nx1 - nx0), NORMAL, 15);
  zenginYazi(ctx, "*n*", nx1 + (nx1 >= nx0 ? 6 : -22), ny1 + (ny1 > ny0 ? 22 : -8), { boyut: YAZI, kalin: true, renk: NORMAL });

  // θ yayı: alandan (+x) normale
  if (teta > 0) {
    const r = 62;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const a = (t * i) / 24; const [ax, ay] = ekran(r * Math.cos(a), 0, r * Math.sin(a)); i ? ctx.lineTo(ax, ay) : ctx.moveTo(ax, ay); }
    ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.stroke();
    const [lx, ly] = ekran(88 * Math.cos(t / 2), 0, 88 * Math.sin(t / 2));
    const ey = teta > 70 ? 10 : 0;
    ctx.beginPath(); ctx.arc(lx, ly + ey, 17, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.88)"; ctx.fill();
    zenginYazi(ctx, "*θ*", lx, ly + ey, { boyut: YAZI, kalin: true, renk: ink, hiza: "center", taban: "middle" });
  }

  // Alan etiketi (sağ üst, çizgilerin üzerinde)
  const bx = w - 16;
  const eb = "*B* →";
  ctx.font = `bold ${YAZI}px system-ui, sans-serif`;
  yuvarlakDikdortgen(ctx, bx - 66, 84, 66, 28, 8); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  zenginYazi(ctx, eb, bx - 4, 98, { boyut: YAZI, kalin: true, renk: MOR_KOYU, hiza: "right", taban: "middle" });

  // Okuma kutusu (sol üst)
  const gx = 10, gy = 4, gw = 300, gh = 70;
  yuvarlakDikdortgen(ctx, gx, gy, gw, gh, 12);
  ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana, gx + gw / 2, gy + 24, { boyut: 28, kalin: true, renk: g.anaRenk, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.alt, gx + gw / 2, gy + gh - 7, { boyut: YAZI, renk: soft, hiza: "center", taban: "bottom" });

  // Alt etiketler
  const ys2 = 392;
  const mt = (v, ond) => sayiTR(v, ond);
  zenginYazi(ctx, `*B* = ${mt(B, 1)} T    *A* = ${mt(A, 3)} m²    *θ* = ${mt(teta, 0)}°`, 12, ys2, { boyut: YAZI, kalin: true, renk: ink, taban: "bottom" });
  yuvarlakDikdortgen(ctx, w - 296, ys2 - 52, 290, 28, 8); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  yazi(ctx, "kalın çizgiler yüzeyi deler", w - 12, ys2 - 28, { boyut: YAZI, renk: MOR_KOYU, hiza: "right", taban: "bottom", kalin: true });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  cizSahne(ctx, w, h, {
    ...s,
    ana: "*Φ* = " + (s.phi === 0 ? "0" : uc3(s.phi)) + " Wb", anaRenk: MOR_KOYU,
    alt: `${sayiTR(s.B, 1)}·${sayiTR(s.A, 3)}·${sayiTR(s.kos, 3)}`, lab: durum.lab,
  });
}
