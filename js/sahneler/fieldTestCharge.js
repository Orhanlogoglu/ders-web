// `fieldTestCharge` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): elektriksel alan ve test yükü.
// +Q kaynak yükün yanına küçük (+) test yükü *q* gelir: üzerindeki kuvvet *F* (kırmızı) ile aynı yönde alan oku *E* (mor) gösterilir;
// *E* = *F*/*q*, bu yüzden test yükü 2 katına çıkınca *F* 2 katına çıkar, *E* değişmez. Uzaklık 2 katına çıkınca *E* 1/4, 3 katına
// çıkınca 1/9 olur. Sonra alan çizgileri (+Q, −Q, dipol); çizgiler gerçek alan vektörünü izleyen RK2 çizgi izleyiciyle çizilir.
// Yalnızca web: Swift karşılığı yok. Hesap yok, oran var.
// Görünüş (Enerji ünitesi stili): kaynak ve test yükleri 3B laboratuvarda gölgeli küre (elektrik3d.js; işaret 2B üstte);
//   alan çizgileri, oklar, cetvel, etiketler 2B. 3B burada yalnızca yüklerin cismidir; WebGL yoksa aynı çizim 2B.
import { RENK, yumusat, pencere, karistir, alfaRenk, yaziGenisligi, zenginYazi as zenginHam, ok, kesikli, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, katmanli, yukKure } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const R_KAY = 17, KUTU = [6, 48, 579, 380];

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
const KIRMIZI = etema.kuvvet, MAVI = etema.guney, MOR = etema.alan, GRI = "#6B7482", TAM = Math.PI * 2;
const YUK_ARTI = etema.kuzey;
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: etema.yazi, ...s });
let K = null; // katmanli() geçişi (taslak kipi): cisim geçişinde yalnızca yük küreleri kaydedilir

function yuk(ctx, x, y, isaret, r, alfa = 1) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  if (!K.ust) { K.govde((g, a) => yukKure(g, x, y, r, isaret, { a })); ctx.restore(); return; }
  if (K.boyutlu) { // 3B kürenin üstüne beyaz işaret
    ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
    if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = r > 10 ? 3.2 : 2.6; ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
    return;
  }
  const c = isaret > 0 ? YUK_ARTI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}
const duz = (m) => m.replace(/\*/g, "");
function zEtiket(ctx, m, x, y, { boyut = 20, renk = etema.yazi, opaklik = 1, sinirW = null } = {}) {
  if (!(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha *= yumusat(opaklik);
  const g = yaziGenisligi(ctx, duz(m), boyut, true) + 16, yy = Math.round(boyut * 1.2) + 6;
  if (sinirW != null) x = Math.min(Math.max(x, 4 + g / 2), sinirW - 4 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(RENK.kagit, 0.94); ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, m, x, y, { boyut, kalin: true, renk, hiza: "center", taban: "middle" });
  ctx.restore();
}
const kat = (ctx, a, f) => { if (!(a > 0)) return; ctx.save(); ctx.globalAlpha *= Math.min(a, 1); f(); ctx.restore(); };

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
function cizCizgiler(ctx, cizgi, goster, basYon, basAlfa, yukler) {
  // goster: çizilen yay uzunluğu; basYon: +1 çizgi yönü, −1 ters; ok başları 55 px aralıkla, çizgi üzerinde sabit konumlar
  ctx.strokeStyle = MOR; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const pts of cizgi) {
    const son = pts[pts.length - 1].s, kadar = Math.min(goster, son);
    if (kadar <= 0) continue;
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length && pts[i - 1].s < kadar; i++) {
      if (pts[i].s <= kadar) ctx.lineTo(pts[i].x, pts[i].y);
      else { const t = (kadar - pts[i - 1].s) / (pts[i].s - pts[i - 1].s); ctx.lineTo(karistir(pts[i - 1].x, pts[i].x, t), karistir(pts[i - 1].y, pts[i].y, t)); }
    }
    ctx.stroke();
    if (basAlfa > 0) for (const sa of [70, 160, 250]) {
      if (sa > kadar - 6 || sa > son - 10) continue;
      const q = yayNokta(pts, sa), e = alanVektoru(yukler, q.x, q.y), m = Math.hypot(e.x, e.y) || 1;
      const ux = e.x / m, uy = e.y / m; // başı gerçek alan yönünde
      void basYon;
      ctx.save(); ctx.globalAlpha *= basAlfa; ctx.translate(q.x, q.y); ctx.rotate(Math.atan2(uy, ux));
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-7, -6.5); ctx.lineTo(-7, 6.5); ctx.closePath(); ctx.fillStyle = MOR; ctx.fill(); ctx.restore();
    }
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  katmanli(ctx, lab, (k, c) => { K = k; cizHepsi(c, w, h, kare); }, { taslak: true });
}

function cizHepsi(ctx, w, h, kare) {
  const il = (ad) => kare.ilerleme(ad), faz = kare.faz, p = kare.oynayanIlerleme ?? 1;
  const bas = (ad) => kare.basladi(ad);
  const idx = (ad) => kare.fazlar.findIndex((f) => f.name === ad);
  const simdi = kare.indeks;
  ctx.save();
  const sinir = w, sinirW = w;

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
      ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 2;
      kesikli(ctx, [6, 7], () => { for (const r of [70, 140, 210, 280]) { ctx.beginPath(); ctx.arc(srcx, YA, r * hal, 0, TAM); ctx.stroke(); } });
    });
  }
  if (simdi >= idx("testCharge") && simdi <= idx("fieldLines") && testGor > 0) {
    const s = simdi === idx("testCharge") ? durumAd("testCharge", p) : simdi === idx("distance") ? durumAd("distance", p) : durumAd("distance", 1);
    const q = s.q, r = s.r;
    const x = karistir(560, srcx + R1 * r, yumusat(s.gel));
    const rr = 8 + 3 * (q - 1);
    kat(ctx, testGor, () => {
      const alanL = alanOkUzunlugu(r), kuvL = kuvvetOkUzunlugu(q, r);
      const gel = simdi === idx("testCharge") ? pencere(p, 0.3, 0.45) : 1;
      // uzaklık cetveli
      ctx.strokeStyle = GRI; ctx.lineWidth = 2; ctx.lineCap = "round";
      const yc = 262;
      ctx.beginPath(); ctx.moveTo(srcx, yc); ctx.lineTo(x, yc); ctx.moveTo(srcx, yc - 7); ctx.lineTo(srcx, yc + 7); ctx.moveTo(x, yc - 7); ctx.lineTo(x, yc + 7); ctx.stroke();
      const rm = simdi === idx("distance") && Math.abs(r - Math.round(r)) < 0.02 ? Math.round(r) : simdi === idx("distance") ? 0 : 1;
      if (rm) zEtiket(ctx, rm === 1 ? "*r*" : `${rm}*r*`, (srcx + x) / 2, yc + 0, { sinirW });
      // alan oku (mor, yukarıda) ve kuvvet oku (kırmızı, yükün üstünde)
      kat(ctx, gel, () => {
        ok(ctx, x, YA - 50, x + alanL * gel, YA - 50, { renk: MOR });
        ok(ctx, x + rr + 2, YA, x + rr + 2 + kuvL * gel, YA, { renk: KIRMIZI });
        zEtiket(ctx, "*E*", x + alanL + 24, YA - 50, { renk: MOR, sinirW });
        zEtiket(ctx, "*F*", x + rr + kuvL + 26, YA, { renk: KIRMIZI, sinirW });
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
      cizCizgiler(ctx, g, goster, +1, 1 - isaretAlfa, yuklerP);
      cizCizgiler(ctx, g, goster, -1, isaretAlfa, yuklerN);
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
      const a = pencere(p, 0.45, 0.7), xt = MERKEZ + 150, rr = 8;
      kat(ctx, a, () => {
        ok(ctx, xt - rr - 2, YA, xt - rr - 2 - 78 * pencere(p, 0.6, 0.85), YA, { renk: KIRMIZI });
        yuk(ctx, xt, YA, +1, rr);
        zEtiket(ctx, "*q*", xt, YA + 32, { sinirW });
        zEtiket(ctx, "*F*", xt - 60, YA - 30, { renk: KIRMIZI, opaklik: pencere(p, 0.78, 0.95), sinirW });
      });
      zEtiket(ctx, "(+) test yükü kaynağa doğru çekilir", w / 2, 362, { opaklik: pencere(p, 0.75, 0.95), sinirW });
    }
    // dipol
    if (dipol) cizDipol(ctx, w, pd, posX, negX, sinir);
  }
  ctx.restore();
}

function cizDipol(ctx, w, pd, posX, negX, sinir) {
  const yukler = [{ x: MERKEZ - R1, y: YA, q: +1 }, { x: MERKEZ + R1, y: YA, q: -1 }];
  // önceki evrenin −Q çizgileri: ilk çeyrekte söner
  const eskiA = 1 - pencere(pd, 0, 0.25);
  if (eskiA > 0) {
    kat(ctx, eskiA, () => {
      const g = cizgiler(`tek1:${Math.round(MERKEZ)}`, [{ x: MERKEZ, y: YA, q: 1 }], halka(MERKEZ, YA, 12, R_KAY + 3, 0), +1, []);
      cizCizgiler(ctx, g, 380, -1, 1, [{ x: MERKEZ, y: YA, q: -1 }]);
    });
  }
  const yeni = pencere(pd, 0.4, 1);
  const g = cizgiler("dipol", yukler, halka(MERKEZ - R1, YA, 14, R_KAY + 2, TAM / 28), +1, [{ x: MERKEZ + R1, y: YA, r: R_KAY - 2 }]);
  cizCizgiler(ctx, g, 460 * yumusat(yeni), +1, 1, yukler);
  yuk(ctx, posX, YA, +1, R_KAY, yumusat(pencere(pd, 0.05, 0.4)));
  yuk(ctx, negX, YA, -1, R_KAY, 1);
  zEtiket(ctx, "+*Q*", MERKEZ - R1, YA + R_KAY + 24, { opaklik: pencere(pd, 0.4, 0.6), sinirW: w });
  zEtiket(ctx, "−*Q*", MERKEZ + R1, YA + R_KAY + 24, { opaklik: pencere(pd, 0.4, 0.6), sinirW: w });
  // orta noktada iki alanın toplamı
  const a = pencere(pd, 0.7, 0.9), E1 = alanBuyuklugu([yukler[0]], MERKEZ, YA), E2 = alanBuyuklugu([yukler[1]], MERKEZ, YA);
  const Et = alanBuyuklugu(yukler, MERKEZ, YA), olc = 40 / E1;
  kat(ctx, a, () => {
    const yo = 46;
    ok(ctx, MERKEZ - E1 * olc, YA + yo, MERKEZ, YA + yo, { renk: MOR, kalinlik: 3.5 });
    ok(ctx, MERKEZ, YA + yo, MERKEZ + E2 * olc, YA + yo, { renk: MOR, kalinlik: 3.5 });
    zEtiket(ctx, "*E*₊ + *E*₋", MERKEZ, YA + yo + 28, { renk: MOR, sinirW: w });
    void Et;
  });
  zEtiket(ctx, "çizgiler +'dan −'ye; ortada alanlar toplanır", w / 2, 362, { opaklik: pencere(pd, 0.8, 0.95), sinirW: w });
}

export const model = { alanVektoru, alanOrani, izle, alanOkUzunlugu, kuvvetOkUzunlugu };
