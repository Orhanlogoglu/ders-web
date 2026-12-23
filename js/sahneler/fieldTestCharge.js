// `fieldTestCharge` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): elektriksel alan ve test yükü.
// +Q kaynak yükün yanına küçük (+) test yükü *q* gelir: üzerindeki kuvvet *F* (kırmızı) ile aynı yönde alan oku *E* (mor) gösterilir;
// *E* = *F*/*q*, bu yüzden test yükü 2 katına çıkınca *F* 2 katına çıkar, *E* değişmez. Uzaklık 2 katına çıkınca *E* 1/4, 3 katına
// çıkınca 1/9 olur. Sonra alan çizgileri (+Q, −Q, dipol); çizgiler gerçek alan vektörünü izleyen RK2 çizgi izleyiciyle çizilir.
// Yalnızca web: Swift karşılığı yok. Hesap yok, oran var.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, yaz, saydam, alfaRenk, tebesirCiz, yukIsareti, kart, olcuYatay } from "../anim/teknikCizim.js";

export const fazlar = [
  { name: "setup", duration: 2 },
  { name: "testCharge", duration: 5.5 },
  { name: "distance", duration: 5 },
  { name: "fieldLines", duration: 4 },
  { name: "negative", duration: 4 },
  { name: "dipole", duration: 4 },
];

// ---------- Model (çizimden bağımsız) ----------
/** Noktasal yüklerin (k = 1 birimlerinde) (x, y) noktasındaki alanı: yukler = [{x, y, q}] (q işaretli). Vektör toplamı. */
export function alanVektoru(yukler, x, y) {
  let ex = 0, ey = 0;
  for (const c of yukler) {
    const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy;
    if (r2 < 1e-9) continue;
    const r3 = r2 * Math.sqrt(r2);
    ex += c.q * dx / r3; ey += c.q * dy / r3;
  }
  return { x: ex, y: ey };
}
export const alanBuyuklugu = (yukler, x, y) => { const e = alanVektoru(yukler, x, y); return Math.hypot(e.x, e.y); };
/** Tek yükün alanının başlangıç uzaklığındakine oranı: uzaklık oranının karesiyle ters orantılı. */
export const alanOrani = (uzaklikOrani) => 1 / (uzaklikOrani * uzaklikOrani);
/** Test yükü *q* üzerindeki kuvvet (alan birimiyle): *F* = *q**E*. */
export const kuvvetVektoru = (yukler, x, y, q) => { const e = alanVektoru(yukler, x, y); return { x: q * e.x, y: q * e.y }; };

/** Alan çizgisi izleyici (RK2, orta nokta): (x0, y0)'dan alan yönünde (yon = +1) ya da tersine (−1) ds adımlarla ilerler.
 *  kutu dışına çıkınca ya da dur listesindeki bir yüke (yarıçap r) değince biter. Dönüş: [{x, y, s}] (s: yay uzunluğu). */
export function izle(yukler, x0, y0, yon, { ds = 4, maks = 1200, kutu = [0, 0, 585, 395], dur = [] } = {}) {
  const birim = (x, y) => { const e = alanVektoru(yukler, x, y), m = Math.hypot(e.x, e.y) || 1; return [yon * e.x / m, yon * e.y / m]; };
  const pts = [{ x: x0, y: y0, s: 0 }];
  let x = x0, y = y0, s = 0;
  for (let i = 0; i < maks; i++) {
    const [ux, uy] = birim(x, y), [vx, vy] = birim(x + ux * ds / 2, y + uy * ds / 2);
    x += vx * ds; y += vy * ds; s += ds;
    pts.push({ x, y, s });
    if (x < kutu[0] || x > kutu[2] || y < kutu[1] || y > kutu[3]) break;
    if (dur.some((c) => Math.hypot(x - c.x, y - c.y) < c.r)) break;
  }
  return pts;
}

// Sahne ölçüleri
const SRC_SOL = 110, MERKEZ = 292.5, YA = 205; // kaynak x (sol), orta, eksen y
const R1 = 90; // r = 1 uzaklığı (px)
const L0 = 84; // r = 1 ve q = 1'deki ok uzunluğu (px)
const R_KAY = 17, KUTU = [6, 48, 579, 340];

/** Alan okunun uzunluğu (px): E oranına göre; kaynak yük sabit, uzaklık r (r = 1 → L0). */
export const alanOkUzunlugu = (rOrani) => L0 * alanOrani(rOrani);
/** Kuvvet okunun uzunluğu (px): F = q E → q oranı × alan oku. */
export const kuvvetOkUzunlugu = (qOrani, rOrani) => qOrani * alanOkUzunlugu(rOrani);

/** Test yükü evreleri: uzaklık ve q oranı. */
function uzaklikGecis(p) { // 1 → 2 → 3, duraklı
  const u = pencere(p, 0.08, 0.95) * 2, k = Math.min(Math.floor(u), 1), f = u - k;
  return 1 + k + yumusat(pencere(f, 0, 0.6));
}
export function durumAd(ad, p) {
  const e = (a, b, t) => karistir(a, b, yumusat(t));
  switch (ad) {
    case "testCharge": return { q: e(1, 2, pencere(p, 0.55, 0.8)), r: 1, gel: pencere(p, 0, 0.3), srcx: SRC_SOL };
    case "distance": return { q: e(2, 1, pencere(p, 0, 0.1)), r: uzaklikGecis(p), gel: 1, srcx: SRC_SOL };
    default: return { q: 1, r: 3, gel: 1, srcx: SRC_SOL };
  }
}

// ---------- Çizim ----------
const KIRMIZI = TC.kuvvet, MOR = TC.konum, TAM = Math.PI * 2; // KIRMIZI: kuvvet; MOR adı: alan E rengi (sarı)

const yuk = (ctx, x, y, isaret, r, alfa = 1) => yukIsareti(ctx, x, y, isaret, r, alfa);
const zEtiket = (ctx, m, x, y, { renk = TC.cizgi, opaklik = 1, sinirW = 585 } = {}) => kart(ctx, m, x, y, { renk, a: opaklik, w: sinirW });
const kat = saydam;

// ----- alan çizgileri -----
const onbellek = new Map();
function cizgiler(anahtar, yukler, baslar, yon, dur) {
  if (!onbellek.has(anahtar)) {
    onbellek.set(anahtar, baslar.map((b) => izle(yukler, b.x, b.y, yon, { ds: 4, maks: 700, kutu: KUTU, dur })));
    if (onbellek.size > 40) onbellek.delete(onbellek.keys().next().value);
  }
  return onbellek.get(anahtar);
}
const halka = (cx, cy, n, r, ofs = 0) => Array.from({ length: n }, (_, i) => ({ x: cx + r * Math.cos(ofs + i * TAM / n), y: cy + r * Math.sin(ofs + i * TAM / n) }));
const yayNokta = (pts, s) => { // yay uzunluğu s'deki konum ve yön
  let i = 1; while (i < pts.length - 1 && pts[i].s < s) i++;
  const a = pts[i - 1], b = pts[i], d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: a.x, y: a.y, ux: (b.x - a.x) / d, uy: (b.y - a.y) / d };
};
function cizCizgiler(ctx, cizgi, goster, basAlfa, yukler) {
  // goster: çizilen yay uzunluğu; ok başları 55 px aralıkla değil, çizgi üzerinde sabit konumlarda ve gerçek alan yönünde
  for (const pts of cizgi) {
    const son = pts[pts.length - 1].s, kadar = Math.min(goster, son);
    if (kadar <= 0) continue;
    const nk = [[pts[0].x, pts[0].y]];
    for (let i = 1; i < pts.length && pts[i - 1].s < kadar; i++) {
      if (pts[i].s <= kadar) nk.push([pts[i].x, pts[i].y]);
      else { const t = (kadar - pts[i - 1].s) / (pts[i].s - pts[i - 1].s); nk.push([karistir(pts[i - 1].x, pts[i].x, t), karistir(pts[i - 1].y, pts[i].y, t)]); }
    }
    kalem(ctx, nk, alfaRenk(MOR, 0.85), 2);
    if (basAlfa > 0) for (const sa of [70, 160, 250]) {
      if (sa > kadar - 6 || sa > son - 10) continue;
      const q = yayNokta(pts, sa), e = alanVektoru(yukler, q.x, q.y), m = Math.hypot(e.x, e.y) || 1;
      const ux = e.x / m, uy = e.y / m; // başı gerçek alan yönünde
      saydam(ctx, basAlfa, () => {
        ctx.translate(q.x, q.y); ctx.rotate(Math.atan2(uy, ux));
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-7, -6.5); ctx.lineTo(-7, 6.5); ctx.closePath(); ctx.fillStyle = MOR; ctx.fill();
      });
    }
  }
}

export function ciz(ctx, w, h, kare) {
  zemin(ctx, w, h, acilisOrani(kare));
  cizHepsi(ctx, w, h, kare);
}

function cizHepsi(ctx, w, h, kare) {
  const il = (ad) => kare.ilerleme(ad), faz = kare.faz, p = kare.oynayanIlerleme ?? 1;
  const bas = (ad) => kare.basladi(ad);
  const idx = (ad) => kare.fazlar.findIndex((f) => f.name === ad);
  const simdi = kare.indeks;
  ctx.save();
  const sinirW = w;

  // Kaynak konumu ve işareti
  let srcx = SRC_SOL;
  if (simdi >= idx("fieldLines")) srcx = karistir(SRC_SOL, MERKEZ, yumusat(il("fieldLines")));
  const negAlfa = simdi >= idx("negative") ? yumusat(pencere(simdi === idx("negative") ? p : 1, 0, 0.3)) : 0; // + → − renk geçişi
  const dipol = simdi >= idx("dipole");
  const pd = dipol ? p : 0;
  const negX = dipol ? karistir(MERKEZ, MERKEZ + R1, yumusat(pencere(pd, 0.05, 0.4))) : srcx;
  const posX = dipol ? MERKEZ - R1 : srcx;
  if (dipol) srcx = MERKEZ;

  // ----- setup / testCharge / distance: test yükü ve oklar -----
  const testGor = simdi <= idx("distance") ? 1 : simdi === idx("fieldLines") ? 1 - pencere(p, 0, 0.25) : simdi === idx("negative") ? 0 : 0;
  if (simdi >= idx("setup") && simdi <= idx("fieldLines")) {
    // halkalar (alan bölgesi): yalnızca setup'ta belirgin
    const hal = simdi === idx("setup") ? pencere(p, 0.2, 0.9) : simdi === idx("testCharge") ? 1 - pencere(p, 0, 0.3) : 0;
    kat(ctx, hal, () => {
      ctx.setLineDash([6, 7]);
      for (const r of [70, 140, 210, 280]) { ctx.beginPath(); ctx.arc(srcx, YA, r * hal, 0, TAM); tebesirCiz(ctx, alfaRenk(MOR, 0.5), 1.6); }
    });
  }
  if (simdi >= idx("testCharge") && simdi <= idx("fieldLines") && testGor > 0) {
    const s = simdi === idx("testCharge") ? durumAd("testCharge", p) : simdi === idx("distance") ? durumAd("distance", p) : durumAd("distance", 1);
    const q = s.q, r = s.r;
    const x = karistir(560, srcx + R1 * r, yumusat(s.gel));
    const rr = 9 + 3 * (q - 1);
    kat(ctx, testGor, () => {
      const alanL = alanOkUzunlugu(r), kuvL = kuvvetOkUzunlugu(q, r);
      const gel = simdi === idx("testCharge") ? pencere(p, 0.3, 0.45) : 1;
      // uzaklık cetveli
      const yc = 262;
      if (x - srcx > 4) olcuYatay(ctx, yc, srcx, x, TC.cizgi);
      const rm = Math.abs(r - Math.round(r)) < 0.02 ? Math.round(r) : 0;
      if (rm) zEtiket(ctx, rm === 1 ? "*r*" : `${rm}*r*`, (srcx + x) / 2, yc + 0, { sinirW });
      // alan oku (mor, yukarıda) ve kuvvet oku (kırmızı, yükün üstünde)
      kat(ctx, gel, () => {
        ok(ctx, x, YA - 50, x + alanL * gel, YA - 50, MOR, 3.6);
        ok(ctx, x + rr + 2, YA, x + rr + 2 + kuvL * gel, YA, KIRMIZI, 3.6);
        zEtiket(ctx, "*E*", x + alanL + 24, YA - 50, { renk: MOR, opaklik: gel, sinirW });
        zEtiket(ctx, "*F*", x + rr + kuvL + 26, YA, { renk: KIRMIZI, opaklik: gel, sinirW });
      });
      yuk(ctx, x, YA, +1, rr);
      zEtiket(ctx, q > 1.5 ? "2*q*" : "*q*", x, YA + 30, { opaklik: pencere(s.gel, 0.6, 1), sinirW });
      // sahne içi ilişki etiketi
      if (simdi === idx("testCharge")) {
        zEtiket(ctx, "*E* = *F* / *q*", w / 2, 36, { opaklik: pencere(p, 0.35, 0.55) });
        zEtiket(ctx, "2*q* → *F* 2 katı, *E* aynı", w / 2, 336, { opaklik: pencere(p, 0.82, 0.95), sinirW });
      }
      if (simdi === idx("distance")) {
        zEtiket(ctx, "*E* = *F* / *q*", w / 2, 36);
        const a2 = Math.abs(r - 2) < 0.02 ? 1 : 0, a3 = Math.abs(r - 3) < 0.02 ? 1 : 0;
        zEtiket(ctx, "2*r* → alan 1/4", w / 2, 336, { opaklik: a2, sinirW });
        zEtiket(ctx, "3*r* → alan 1/9", w / 2, 336, { opaklik: a3, sinirW });
      }
    });
  }

  if (simdi === idx("fieldLines")) zEtiket(ctx, "3*r* → alan 1/9", w / 2, 336, { opaklik: 1 - pencere(p, 0, 0.12), sinirW });
  if (simdi < idx("fieldLines")) {
    yuk(ctx, srcx, YA, +1, R_KAY, yumusat(simdi === 0 ? pencere(p, 0, 0.3) : 1));
    zEtiket(ctx, "+*Q*", srcx, YA - R_KAY - 22, { opaklik: simdi === 0 ? pencere(p, 0.2, 0.5) : 1, sinirW });
  }
  // ----- alan çizgileri -----
  if (simdi >= idx("fieldLines")) {
    const q0 = [{ x: srcx, y: YA, q: +1 }];
    let ciz1 = null, goster = 0;
    const ilkAyak = (simdi === idx("fieldLines")) ? yumusat(pencere(p, 0.25, 1)) : 1;
    goster = 380 * ilkAyak;
    const tek = (isaret) => cizgiler(`tek${isaret}:${Math.round(srcx)}`, [{ x: srcx, y: YA, q: isaret }], halka(srcx, YA, 12, R_KAY + 3, 0), isaret, []);
    if (!dipol) {
      const isaretAlfa = negAlfa; // 0 = +, 1 = −
      const yuklerP = [{ x: srcx, y: YA, q: +1 }], yuklerN = [{ x: srcx, y: YA, q: -1 }];
      const g = tek(+1);
      if (isaretAlfa < 1) cizCizgiler(ctx, g, goster, 1 - isaretAlfa, yuklerP);
      if (isaretAlfa > 0) cizCizgiler(ctx, g, goster, isaretAlfa, yuklerN);
      void q0; void ciz1;
      yuk(ctx, srcx, YA, +1, R_KAY, 1 - isaretAlfa); yuk(ctx, srcx, YA, -1, R_KAY, isaretAlfa);
      zEtiket(ctx, isaretAlfa > 0.5 ? "−*Q*" : "+*Q*", srcx, YA - R_KAY - 22, { sinirW });
    }
    // sınama notları
    if (simdi === idx("fieldLines")) {
      zEtiket(ctx, "yakında sık → alan büyük; uzakta seyrek → küçük", w / 2, 362, { opaklik: pencere(p, 0.6, 0.85), sinirW });
    }
    // negatif evre: (+) test yükü, kuvvet kaynağa doğru
    if (simdi === idx("negative")) {
      const a = pencere(p, 0.45, 0.7), xt = MERKEZ + 150, rr = 9;
      kat(ctx, a, () => {
        ok(ctx, xt - rr - 2, YA, xt - rr - 2 - 78 * pencere(p, 0.6, 0.85), YA, KIRMIZI, 3.6);
        yuk(ctx, xt, YA, +1, rr);
        zEtiket(ctx, "*q*", xt, YA + 32, { sinirW });
        zEtiket(ctx, "*F*", xt - 60, YA - 30, { renk: KIRMIZI, opaklik: pencere(p, 0.78, 0.95), sinirW });
      });
      zEtiket(ctx, "(+) test yükü kaynağa doğru çekilir", w / 2, 362, { opaklik: pencere(p, 0.75, 0.95), sinirW });
    }
    // önceki evrenin yazıları yumuşakça söner
    const sonen = 1 - pencere(p, 0, 0.12);
    if (simdi === idx("negative")) zEtiket(ctx, "yakında sık → alan büyük; uzakta seyrek → küçük", w / 2, 362, { opaklik: sonen, sinirW: w });
    if (dipol) { zEtiket(ctx, "(+) test yükü kaynağa doğru çekilir", w / 2, 362, { opaklik: sonen, sinirW: w }); zEtiket(ctx, "−*Q*", MERKEZ, YA - R_KAY - 22, { opaklik: sonen, sinirW: w }); }
    // dipol
    if (dipol) cizDipol(ctx, w, pd, posX, negX);
  }
  ctx.restore();
}

function cizDipol(ctx, w, pd, posX, negX) {
  const yukler = [{ x: MERKEZ - R1, y: YA, q: +1 }, { x: MERKEZ + R1, y: YA, q: -1 }];
  // önceki evrenin −Q çizgileri: ilk çeyrekte söner
  const eskiA = 1 - pencere(pd, 0, 0.25);
  if (eskiA > 0) {
    kat(ctx, eskiA, () => {
      const g = cizgiler(`tek1:${Math.round(MERKEZ)}`, [{ x: MERKEZ, y: YA, q: 1 }], halka(MERKEZ, YA, 12, R_KAY + 3, 0), +1, []);
      cizCizgiler(ctx, g, 380, 1, [{ x: MERKEZ, y: YA, q: -1 }]);
    });
  }
  const yeni = pencere(pd, 0.4, 1);
  const g = cizgiler("dipol", yukler, halka(MERKEZ - R1, YA, 14, R_KAY + 2, TAM / 28), +1, [{ x: MERKEZ + R1, y: YA, r: R_KAY - 2 }]);
  cizCizgiler(ctx, g, 460 * yumusat(yeni), 1, yukler);
  yuk(ctx, posX, YA, +1, R_KAY, yumusat(pencere(pd, 0.05, 0.4)));
  yuk(ctx, negX, YA, -1, R_KAY, 1);
  zEtiket(ctx, "+*Q*", MERKEZ - R1, YA + R_KAY + 24, { opaklik: pencere(pd, 0.4, 0.6), sinirW: w });
  zEtiket(ctx, "−*Q*", MERKEZ + R1, YA + R_KAY + 24, { opaklik: pencere(pd, 0.4, 0.6), sinirW: w });
  // orta noktada iki alanın toplamı
  const a = pencere(pd, 0.7, 0.9), E1 = alanBuyuklugu([yukler[0]], MERKEZ, YA), E2 = alanBuyuklugu([yukler[1]], MERKEZ, YA);
  const Et = alanBuyuklugu(yukler, MERKEZ, YA), olc = 40 / E1;
  kat(ctx, a, () => {
    const yo = 46;
    ctx.fillStyle = alfaRenk(TC.kart, 0.92); ctx.fillRect(MERKEZ - 56, YA + yo - 11, 112, 52);
    ok(ctx, MERKEZ - E1 * olc, YA + yo, MERKEZ, YA + yo, TC.cizgi, 3.6);
    ok(ctx, MERKEZ, YA + yo, MERKEZ + E2 * olc, YA + yo, TC.cizgi, 3.6);
    zEtiket(ctx, "*E*₊ + *E*₋", MERKEZ, YA + yo + 28, { renk: MOR, sinirW: w });
    void Et;
  });
  zEtiket(ctx, "çizgiler +'dan −'ye; ortada alanlar toplanır", w / 2, 362, { opaklik: pencere(pd, 0.8, 0.95), sinirW: w });
}

export const model = { alanVektoru, alanOrani, izle, alanOkUzunlugu, kuvvetOkUzunlugu };
