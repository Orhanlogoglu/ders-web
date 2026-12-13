// `plateParticleMotion` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet: paralel levhalar arasında yüklü parçacık).
// Üstte (+), altta (−) levha; aralarında düzgün alan (yukarıdan aşağı). Parçacığa sabit kuvvet etki eder: F = q·E.
// (+) yüke alan yönünde (aşağı), (−) yüke zıt yönde (yukarı). Yerçekimi ihmal. Hesap yok; ilişki ve yön gösterilir.
// Alana dik giriş: yatayda sabit hız, düşeyde artan hız → parabol. Alana paralel giriş: doğrusal ivmeli hareket.
// Yalnızca web: Swift karşılığı yok.
// Görünüş (Enerji ünitesi stili): yüklü metal levhalar ve parçacık (gölgeli küre) 3B laboratuvarda (elektrik3d.js); levhadaki
//   yük işaretleri, alan çizgileri, iz, kuvvet/hız okları ve yazılar 2B üstte. WebGL yoksa aynı çizim 2B.
import { RENK, yumusat, pencere, karistir, alfaRenk, yazi, yuvarlakDikdortgen, ok as okHam, kesikli } from "../anim/cizim.js";
import { etema, R3E, katmanli, yukKure } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "setup", duration: 3 },
  { name: "horizontal", duration: 5 },
  { name: "horizontalNegative", duration: 5 },
  { name: "verticalAlong", duration: 4.5 },
  { name: "verticalAgainst", duration: 5.5 },
  { name: "summary", duration: 4 },
];

// ---------- Model (çizimden bağımsız) ----------
// Konum birimi: sahne pikseli (y aşağı); zaman: 0…1 boyutsuz (evrenin hareket süresi). Her yörünge
//   x = x₀ + vₓ·t,  y = y₀ + vᵧ₀·t + ½·aᵧ·t²   (aᵧ sabit; kuvvet sabit olduğundan ivme sabit).
// isaret: +1 (artı yük, kuvvet aşağı = alan yönü), −1 (eksi yük, kuvvet yukarı).
export const GIRISLER = {
  yatay:      { x0: 80,  y0: (s) => (s > 0 ? 100 : 230), vx: 370, vy0: 0,    a: 220 },  // alana dik giriş
  duseyAlan:  { x0: 304, y0: () => 76,                    vx: 0,   vy0: 40,   a: 178 },  // alan yönünde (aşağı) giriş
  duseyZit:   { x0: 304, y0: () => 220,                   vx: 0,   vy0: -520, a: 1040 }, // alana zıt (yukarı) giriş
};
export function parcacikKonumu(giris, isaret, t) {
  const g = GIRISLER[giris], ay = isaret * g.a, y0 = g.y0(isaret);
  return { x: g.x0 + g.vx * t, y: y0 + g.vy0 * t + 0.5 * ay * t * t, vx: g.vx, vy: g.vy0 + ay * t, ax: 0, ay };
}
/** Düşey hızın sıfır olduğu an (0…1 içinde varsa), yoksa null. */
export function durmaAni(giris, isaret) {
  const g = GIRISLER[giris], ay = isaret * g.a;
  const t = -g.vy0 / ay;
  return ay !== 0 && t > 0 && t < 1 ? t : null;
}

// ---------- Düzen ----------
const TAM = Math.PI * 2;
const MOR = etema.alan, KIRMIZI = etema.kuvvet, MAVI = etema.hiz, MUREKKEP = etema.yazi;
const YUK_ARTI = etema.kuzey, YUK_EKSI = etema.guney;
let K = null; // katmanli() geçişi (taslak kipi): cisim geçişinde levhalar ve parçacık kaydedilir
const LEVHA_D = 64; // 3B levha derinliği (ön yüzü z = 0'da, 2B yüklerle hizalı)
const PX0 = 60, PX1 = 525, UST_Y = 40, ALT_Y = 292, KALIN = 16; // levhalar: [PX0,PX1], üst y 40…56, alt y 292…308
const ALAN_X = Array.from({ length: 10 }, (_, k) => 88 + 48 * k); // alan çizgileri (88…520)
const ALAN_Y0 = UST_Y + KALIN, ALAN_Y1 = ALT_Y;
const R = 11; // parçacık yarıçapı
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function yukSimgesi(ctx, x, y, isaret, r, alfa = 1) {
  if (!(alfa > 0) || !K.ust) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? YUK_ARTI : YUK_EKSI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = r > 8 ? 2.6 : 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}

/** Parçacık: 3B gölgeli küre (işaret beyaz, 2B) ya da 2B yük simgesi. */
function parcacik(ctx, x, y, isaret, alfa = 1) {
  if (!(alfa > 0) || K.alt) return;
  if (!K.ust) { ctx.save(); ctx.globalAlpha *= alfa; K.govde((g, a) => yukKure(g, x, y, R, isaret, { a })); ctx.restore(); return; }
  if (!K.boyutlu) { yukSimgesi(ctx, x, y, isaret, R, alfa); return; }
  ctx.save(); ctx.globalAlpha *= alfa;
  ctx.beginPath(); ctx.moveTo(x - R * 0.5, y); ctx.lineTo(x + R * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - R * 0.5); ctx.lineTo(x, y + R * 0.5); }
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.8; ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}
/** Parçacığın merkezinden çıkan ok: 2B'de simge kuyruğu örter; 3B'de ok küre kenarından başlar (görünen ok aynı). */
function ok(ctx, x0, y0, x1, y1, s) {
  if (!K.ust) return;
  const L = Math.hypot(x1 - x0, y1 - y0);
  if (s?.kure && K.boyutlu && L > R) { x0 += (x1 - x0) / L * R; y0 += (y1 - y0) / L * R; }
  okHam(ctx, x0, y0, x1, y1, s);
}

function cizLevhalarVeAlan(ctx, a) {
  if (!(a > 0)) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (const [y, c, s] of [[UST_Y, YUK_ARTI, +1], [ALT_Y, YUK_EKSI, -1]]) {
    if (K.alt) continue;
    if (!K.ust) K.govde((g, al) => g.kutu((PX0 + PX1) / 2, y + KALIN / 2, -LEVHA_D / 2, PX1 - PX0, KALIN, LEVHA_D, s > 0 ? R3E.levhaArti : R3E.levhaEksi, al, .8));
    else if (!K.boyutlu) { yuvarlakDikdortgen(ctx, PX0, y, PX1 - PX0, KALIN, 4); ctx.fillStyle = alfaRenk(c, 0.22); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.stroke(); }
    for (const x of ALAN_X) yukSimgesi(ctx, x, y + KALIN / 2, s, 6);
  }
  // alan çizgileri 3B levhaların ve parçacığın arkasında (alt geçiş)
  ctx.strokeStyle = MOR; ctx.fillStyle = MOR; ctx.lineWidth = 2; ctx.lineCap = "round";
  if (K.alt) for (const x of ALAN_X) {
    ctx.beginPath(); ctx.moveTo(x, ALAN_Y0 + 4); ctx.lineTo(x, ALAN_Y1 - 4); ctx.stroke();
    for (const y of [120, 200, 270]) { ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 6.5, y - 5); ctx.lineTo(x + 6.5, y - 5); ctx.closePath(); ctx.fill(); }
  }
  ok(ctx, 26, 110, 26, 220, { renk: MOR, kalinlik: 4 });
  if (K.ust) yazi(ctx, "E", 26, 250, { kalin: true, italik: true, renk: MOR, hiza: "center", taban: "middle" });
  ctx.restore();
}

function haleYazi(ctx, metin, x, y, renk, hiza = "center") {
  if (!K.ust) return;
  ctx.save(); ctx.font = `bold italic 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle";
  ctx.lineWidth = 5; ctx.strokeStyle = "#FFFFFF"; ctx.lineJoin = "round"; ctx.strokeText(metin, x, y); ctx.fillStyle = renk; ctx.fillText(metin, x, y); ctx.restore();
}

/** Parçacık, kuvvet ve hız okları. hiz: [{dx, dy, ad, ...}] (piksel uzunluk). */
function cizParcacik(ctx, k, isaret, { alfa = 1, kuvvet = 0, bilesen = null, toplam = null }) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  if (kuvvet > 0) {
    const yon = isaret > 0 ? 1 : -1, L = 44 * kuvvet, fx = k.x - 22;
    ok(ctx, fx, k.y, fx, k.y + yon * L, { renk: KIRMIZI, kalinlik: 4 });
    if (kuvvet > 0.8) haleYazi(ctx, "F", fx - 14, k.y + yon * (L + 8) * 0.9 + (yon > 0 ? 4 : -4), KIRMIZI);
  }
  if (bilesen) for (const b of bilesen) {
    ok(ctx, k.x, k.y, k.x + b.dx, k.y + b.dy, { renk: MAVI, kalinlik: 4, kure: true });
    if (Math.hypot(b.dx, b.dy) > 14) haleYazi(ctx, b.ad, k.x + b.dx + (b.dx ? 8 : 18), k.y + b.dy + (b.dy ? (b.dy > 0 ? 8 : -8) : 0), MAVI, b.dx ? "left" : "center");
  }
  if (toplam) {
    ok(ctx, k.x, k.y, k.x + toplam.dx, k.y + toplam.dy, { renk: MAVI, kalinlik: 4, kure: true });
    if (toplam.ad) haleYazi(ctx, toplam.ad, k.x + toplam.dx + 14, k.y + toplam.dy + (toplam.dy >= 0 ? 6 : -4), MAVI, "left");
  }
  parcacik(ctx, k.x, k.y, isaret);
  ctx.restore();
}

/** İz: 0…t aralığı kesikli; eşit zaman aralıklı noktalar (konum aralığı hareketi gösterir). */
function cizIz(ctx, giris, isaret, t, { alfa = 1, adet = 8, ayir = 0 } = {}) {
  if (!(alfa > 0) || !(t > 0) || !K.alt) return; // iz parçacığın arkasında (alt geçiş)
  ctx.save(); ctx.globalAlpha *= alfa;
  const dur = durmaAni(giris, isaret), f = (u) => parcacikKonumu(giris, isaret, u);
  ctx.strokeStyle = alfaRenk(MUREKKEP, 0.55); ctx.lineWidth = 2.5; ctx.lineCap = "butt";
  kesikli(ctx, [7, 6], () => { ctx.beginPath(); for (let i = 0; i <= 48; i++) { const p = f(t * i / 48); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); });
  for (let j = 1; j <= adet; j++) {
    const u = j / adet; if (u > t + 1e-9) break;
    const p = f(u), geri = dur !== null && u > dur + 1e-9;
    const x = p.x + (ayir ? (geri ? ayir : -ayir) : 0);
    ctx.beginPath(); ctx.arc(x, p.y, 4, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}

// ----- zengin etiket (*eğik*): Canvas metni, kâğıt dolgulu kutu -----
function zenginParca(metin) { return String(metin).split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false })); }
function zenginEtiket(ctx, metin, cx, cy, { renk = MUREKKEP, opaklik = 1, sinirW = 585 } = {}) {
  if (!(opaklik > 0) || !K.ust) return;
  ctx.save(); ctx.globalAlpha = yumusat(opaklik);
  const par = zenginParca(metin), font = (i) => `${i ? "italic " : ""}bold 20px ${FONT}`;
  let tw = 0; for (const p of par) { ctx.font = font(p.i); p.g = ctx.measureText(p.t).width; tw += p.g; }
  const g = tw + 16, yy = 30; cx = Math.min(Math.max(cx, 4 + g / 2), sinirW - 4 - g / 2);
  yuvarlakDikdortgen(ctx, cx - g / 2, cy - yy / 2, g, yy, 8); ctx.fillStyle = alfaRenk(RENK.kagit, 0.94); ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  let x = cx - tw / 2; for (const p of par) { ctx.font = font(p.i); ctx.fillText(p.t, x, cy); x += p.g; }
  ctx.restore();
}

// ---------- Çizim ----------
const MESAJ = {
  setup: ["düzgün alan *E*; yüklü parçacık", "parçacık çok hafif: yerçekimi ihmal"],
  horizontal: ["alana dik giriş: *v*ₓ sabit, *v*ᵧ artar", "kuvvet sabit: yörünge parabol"],
  horizontalNegative: ["(−) yük: kuvvet alana zıt, yukarı", "yörünge (+) levhaya doğru bükülür"],
  verticalAlong: ["alana paralel giriş, alan yönünde", "hız hep artar: hızlanan doğrusal hareket"],
  verticalAgainst: ["alana zıt giriş: yavaşlar, durur, döner", "en üstte *v* = 0; kuvvet hep aşağı"],
  summary: [null, "ortak neden: kuvvet sabit, alan doğrultusunda"],
};

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  katmanli(ctx, lab, (k, c) => { K = k; cizHepsi(c, w, h, kare); }, { taslak: true, alt: true });
}

function cizHepsi(ctx, w, h, kare) {
  const ad = kare.faz, i = kare.indeks, p = kare.oynayanIlerleme ?? 1;
  const girdi = i === 0 ? yumusat(pencere(p, 0, 0.5)) : 1;
  const hareket = pencere(p, 0.12, 1);          // parçacık kısa bir bekleyişten sonra gider
  const onceki = i > 0 ? 1 - pencere(p, 0, 0.15) : 0; // önceki evrenin bitmiş görüntüsü yumuşakça söner
  ctx.save();
  cizLevhalarVeAlan(ctx, girdi);

  // önceki evrenin sonu (yalnız ilk 0,15'te)
  if (onceki > 0) {
    const e = { horizontal: ["yatay", +1, 1], horizontalNegative: ["yatay", -1, 1], verticalAlong: ["duseyAlan", +1, 1], verticalAgainst: ["duseyZit", +1, 1] };
    const onc = fazlar[i - 1]?.name;
    if (onc === "setup") cizParcacik(ctx, parcacikKonumu("yatay", +1, 0), +1, { alfa: onceki, kuvvet: 1 });
    if (onc === "horizontal" || onc === "horizontalNegative" || onc === "verticalAlong" || onc === "verticalAgainst") {
      const [g, s] = e[onc]; cizIz(ctx, g, s, 1, { alfa: onceki, adet: onc === "verticalAlong" ? 6 : onc === "verticalAgainst" ? 16 : 8, ayir: onc === "verticalAgainst" ? 12 : 0 });
      cizParcacik(ctx, parcacikKonumu(g, s, 1), s, { alfa: onceki });
    }
  }

  if (ad === "setup") {
    const k = parcacikKonumu("yatay", +1, 0);
    cizParcacik(ctx, k, +1, { alfa: girdi, kuvvet: yumusat(pencere(p, 0.55, 0.85)) });
  } else if (ad === "horizontal" || ad === "horizontalNegative") {
    const s = ad === "horizontal" ? +1 : -1, k = parcacikKonumu("yatay", s, hareket), K = 0.18;
    cizIz(ctx, "yatay", s, hareket);
    cizParcacik(ctx, parcacikKonumu("yatay", s, hareket), s, {
      alfa: pencere(p, 0, 0.12), kuvvet: 1,
      bilesen: [{ dx: k.vx * K, dy: 0, ad: "vₓ" }, { dx: 0, dy: k.vy * K, ad: "vᵧ" }],
    });
  } else if (ad === "verticalAlong") {
    const k = parcacikKonumu("duseyAlan", +1, hareket);
    cizIz(ctx, "duseyAlan", +1, hareket, { adet: 6 });
    cizParcacik(ctx, k, +1, { alfa: pencere(p, 0, 0.12), kuvvet: 1, toplam: { dx: 0, dy: k.vy * 0.3, ad: "v" } });
  } else if (ad === "verticalAgainst") {
    const k = parcacikKonumu("duseyZit", +1, hareket);
    cizIz(ctx, "duseyZit", +1, hareket, { adet: 16, ayir: 12 });
    cizParcacik(ctx, k, +1, { alfa: pencere(p, 0, 0.12), kuvvet: 1, toplam: { dx: 0, dy: k.vy * 0.08, ad: Math.abs(k.vy) > 60 ? "v" : "" } });
    const dur = durmaAni("duseyZit", +1);
    if (hareket > dur - 0.04 && hareket < dur + 0.12) haleYazi(ctx, "v = 0", k.x + 30, k.y - 22, MAVI, "left");
  } else if (ad === "summary") {
    const a1 = pencere(p, 0, 0.5), a2 = pencere(p, 0.4, 0.8), ko = (s) => parcacikKonumu("yatay", s, 0);
    cizIz(ctx, "yatay", +1, a1, { adet: 0 }); cizIz(ctx, "yatay", -1, a1, { adet: 0 });
    parcacik(ctx, ko(+1).x, ko(+1).y, +1, pencere(p, 0, 0.2)); parcacik(ctx, ko(-1).x, ko(-1).y, -1, pencere(p, 0, 0.2));
    // alana paralel: tek doğru
    const x = 496, y0 = 96, y1 = 250;
    if (K.alt) {
      ctx.save(); ctx.strokeStyle = alfaRenk(MUREKKEP, 0.55); ctx.lineWidth = 2.5;
      kesikli(ctx, [7, 6], () => { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, karistir(y0, y1 - 24, a2)); ctx.stroke(); });
      ctx.restore();
    }
    if (a2 > 0.99) ok(ctx, x, y1 - 40, x, y1, { renk: MAVI, kalinlik: 4 });
    parcacik(ctx, x, y0, +1, pencere(p, 0.3, 0.5));
    const sa = pencere(p, 0.7, 0.95);
    zenginEtiket(ctx, "alana dik: parabol", 250, 335, { opaklik: sa, renk: MAVI, sinirW: w });
    zenginEtiket(ctx, "alana paralel: doğru", 480, 335, { opaklik: sa, renk: MAVI, sinirW: w });
  }

  // mesajlar
  const [m1, m2] = MESAJ[ad], op = pencere(p, ad === "setup" ? 0.5 : 0.1, ad === "setup" ? 0.8 : 0.3);
  if (m1) zenginEtiket(ctx, m1, w / 2, 335, { opaklik: op, sinirW: w });
  zenginEtiket(ctx, m2, w / 2, ad === "summary" ? 372 : 372, { opaklik: op, sinirW: w });
  ctx.restore();
}

export const model = { parcacikKonumu, durmaAni };
