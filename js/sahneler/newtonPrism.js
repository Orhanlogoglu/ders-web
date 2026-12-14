// `newtonPrism` sahnesi (9. sınıf Fizik Bilimi: "Isaac Newton"; program içi, hesap yok).
// Yalnızca web. Karanlık odaya küçük delikten giren beyaz ışık prizmaya gelir; prizma renklere ayırır (perdede kırmızıdan mora: mor en çok,
// kırmızı en az sapar); ikinci, ters çevrilmiş prizma renkleri yeniden beyaz ışığa birleştirir (renkler beyaz ışığın içindedir).
// Fizik: gerçek ışın izleme (Snell yasası, 2B). Eşkenar olmayan, tepe açısı 45° prizma; kırıcılık indisi kırmızıdan mora 1,50 → 1,62
// (ayrılma görülsün diye gerçek camdan fazla, şematik). İkinci prizma ilkinin nokta simetriğidir (yüzleri paralel, tepesi aşağıda):
// her renk yatay çıkar, renkler üst üste biner (beyaz). Prizmalar, duvar, perde ve Güneş 3B laboratuvarda (elektrik3d.js `prizma`);
// ışınlar ve etiketler 2B üst katmanda. WebGL yoksa 2B yedek. Her şey evre ilerlemesinin saf işlevidir (deterministik).
import { yazi, yumusat, pencere, karistir, yuvarlakDikdortgen, alfaRenk } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
import { prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "beam", duration: 3.0 },
  { name: "split", duration: 3.5 },
  { name: "recombine", duration: 3.5 },
  { name: "result", duration: 3.0 },
];

const INK = tema.yazi, IKINCIL = tema.ikincil;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");
// Düzen (px)
const X_GUNES = 40, Y_IS = 150, X_DUVAR = 100, X_PERDE = 480, PANEL = [105, 62, 468, 272]; // x, y, w, h
export const RENKLER = [
  { ad: "Kırmızı", n: 1.50, c: "#FF4A4A" }, { ad: "Turuncu", n: 1.524, c: "#FF9A2E" }, { ad: "Sarı", n: 1.548, c: "#FFE23A" },
  { ad: "Yeşil", n: 1.572, c: "#3CD070" }, { ad: "Mavi", n: 1.596, c: "#4A90FF" }, { ad: "Mor", n: 1.62, c: "#A460FF" },
];
// Prizma 1: tepe yukarıda, tepe açısı 45° (yükseklik 100, taban yarı genişliği 41,4 = 100·tan22,5°).
export const PRIZMA1 = [[250, 90], [208.6, 190], [291.4, 190]];
// Prizma 2: ilkinin nokta simetriği; M, ilkinin sağ yüzü ortasından 7 px dışarıda (iki yüz arası 14 px).
const F = [(250 + 291.4) / 2, 140], YN = [0.924, -0.383], M = [F[0] + 7 * YN[0], F[1] + 7 * YN[1]];
export const PRIZMA2 = PRIZMA1.map(([x, y]) => [2 * M[0] - x, 2 * M[1] - y]);

// ---- saf ışın izleme ----
const nokta = (a, b) => a[0] * b[0] + a[1] * b[1];
function kenarlar(P) {
  const c = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  return P.map((a, i) => {
    const b = P[(i + 1) % P.length]; let n = [b[1] - a[1], -(b[0] - a[0])]; const l = Math.hypot(...n); n = [n[0] / l, n[1] / l];
    if (nokta(n, [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]) < 0) n = [-n[0], -n[1]];
    return { a, b, n };
  });
}
function kesis(p, d, P) {
  let en = null;
  for (const { a, b, n } of kenarlar(P)) {
    const ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex;
    if (Math.abs(den) < 1e-9) continue;
    const s = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
    if (s > 1e-6 && u >= 0 && u <= 1 && (!en || s < en.s)) en = { s, n };
  }
  return en;
}
/** Snell kırılması (saf): d gelen birim yön, m ışına ters bakan birim normal, eta = n1/n2. Tam yansımada null. */
export function kir(d, m, eta) {
  const c = -nokta(m, d), k = 1 - eta * eta * (1 - c * c);
  if (k < 0) return null;
  const q = eta * c - Math.sqrt(k);
  return [eta * d[0] + q * m[0], eta * d[1] + q * m[1]];
}
/** n indisli renk için ışının izi (saf): prizma listesinden sırayla geçer. {noktalar, yon} döner (tam yansımada null).
 *  Örn. tek prizma, n=1,50 → çıkış yönü +26,5° (aşağı); n=1,62 → +34,9°; perdeye (x=480) 258 ve 299 px yükseklikte düşer. */
export function izle(prizmalar, n, p = [X_DUVAR, Y_IS], d = [1, 0]) {
  const nk = [p];
  for (const P of prizmalar) {
    const h = kesis(p, d, P);
    if (!h || nokta(d, h.n) >= 0) continue;
    p = [p[0] + d[0] * h.s, p[1] + d[1] * h.s]; nk.push(p);
    d = kir(d, h.n, 1 / n); if (!d) return null;
    const h2 = kesis(p, d, P);
    p = [p[0] + d[0] * h2.s, p[1] + d[1] * h2.s]; nk.push(p);
    d = kir(d, [-h2.n[0], -h2.n[1]], n); if (!d) return null;
  }
  return { noktalar: nk, yon: d };
}
/** Perdede (x = X_PERDE) düşme yüksekliği (saf). */
export function perdeY(iz) { const q = iz.noktalar.at(-1); return q[1] + (X_PERDE - q[0]) * iz.yon[1] / iz.yon[0]; }
const yolSon = (iz) => [...iz.noktalar, [X_PERDE, perdeY(iz)]];

/** Evre ilerlemeleri (saf). */
export function durum(kare) {
  const beam = kare.ilerleme("beam"), split = kare.ilerleme("split"), rec = kare.ilerleme("recombine"), res = kare.ilerleme("result");
  return { beam, split, rec, res, idx: kare.indeks };
}

function parcaCiz(ctx, pts, oran, renk, kal) { // pts poligonunu başından oran kadar çiz
  let top = 0; const L = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); top += l; }
  let kal0 = oran * top;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && kal0 > 0; i++) {
    const t = Math.min(1, kal0 / L[i - 1]); ctx.lineTo(karistir(pts[i - 1][0], pts[i][0], t), karistir(pts[i - 1][1], pts[i][1], t)); kal0 -= L[i - 1];
  }
  ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => {
    for (const q of o) {
      if (q.t === "p") prizma(g, q.x, q.y, q.pts, q.d, q.c, { a: q.a, ad: q.ad, parlak: q.p ?? .5 });
      else if (q.t === "t") g.gunes(q.x,q.y,q.r*1.1,q.a);
      else g.kutu(q.x, q.y, 0, q.w, q.h, q.d, q.c, q.a, .3);
    }
  });
  if (boyutlu) return;
  for (const q of o) {
    ctx.save(); ctx.globalAlpha = q.a; ctx.fillStyle = hex(q.c); ctx.strokeStyle = "rgba(200,215,230,0.7)"; ctx.lineWidth = 1.5;
    if (q.t === "p") { ctx.beginPath(); q.pts.forEach(([u, v], i) => (i ? ctx.lineTo(q.x + u, q.y + v) : ctx.moveTo(q.x + u, q.y + v))); ctx.closePath(); ctx.globalAlpha = q.a * 0.7; ctx.fill(); ctx.stroke(); }
    else if (q.t === "t") { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fill(); }
    else { yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 2); ctx.fill(); }
    ctx.restore();
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), o = [];
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  const set = yumusat(pencere(d.beam, 0, 0.3));
  // karanlık oda paneli (3B cisimlerin arkasında)
  ctx.save(); ctx.globalAlpha = set; yuvarlakDikdortgen(ctx, PANEL[0], PANEL[1], PANEL[2], PANEL[3], 8);
  ctx.fillStyle = "rgba(22,30,48,0.88)"; ctx.fill(); ctx.restore();

  // ---- 3B: Güneş, delikli duvar, perde, prizmalar ----
  const gu = set;
  o.push({ t: "t", x: X_GUNES, y: Y_IS, r: 17, c: 0xF2B93B, a: gu, p: .2 });
  o.push({ k: 1, t: "k", x: X_DUVAR, y: (PANEL[1] + Y_IS - 5) / 2, w: 10, h: Y_IS - 5 - PANEL[1], d: 40, c: 0x8D6E4A, a: set });
  o.push({ k: 1, t: "k", x: X_DUVAR, y: (Y_IS + 5 + PANEL[1] + PANEL[3]) / 2, w: 10, h: PANEL[1] + PANEL[3] - Y_IS - 5, d: 40, c: 0x8D6E4A, a: set });
  o.push({ t: "k", x: X_PERDE, y: 215, w: 8, h: 220, d: 50, c: 0xF4ECD0, a: set });
  const pa = yumusat(pencere(d.beam, 0.05, 0.4));
  const cx1 = 250, cy1 = 140;
  o.push({ t: "p", x: cx1, y: cy1, pts: PRIZMA1.map(([u, v]) => [u - cx1, v - cy1]), d: 44, c: 0xCFE8F5, a: 0.55 * pa, ad: "newtonP1", p: .6 });
  const kay = -150 * (1 - yumusat(pencere(d.rec, 0, 0.4)));
  const p2a = d.idx >= 2 ? yumusat(pencere(d.rec, 0, 0.2)) : 0;
  const cx2 = 2 * M[0] - cx1, cy2 = 2 * M[1] - cy1;
  if (p2a > 0.01) o.push({ t: "p", x: cx2, y: cy2 + kay, pts: PRIZMA1.map(([u, v]) => [-(u - cx1), -(v - cy1)]), d: 44, c: 0xCFE8F5, a: 0.55 * p2a, ad: "newtonP2", p: .6 });
  cisimler(ctx, o, lab);
  for(const q of o.filter(q=>q.t==="p")) {
    ctx.save();ctx.globalAlpha=q.a;
    const pts=q.pts.map(([x,y])=>[x+q.x,y+q.y]);
    parcaCiz(ctx,[...pts,pts[0]],1,"#dffcff",2);
    ctx.restore();
  }

  // ---- 2B: Güneş çevresi, ışınlar ----
  ctx.save(); ctx.globalAlpha = gu; ctx.strokeStyle = "#F2B93B"; ctx.lineWidth = 3;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(X_GUNES + Math.cos(a) * 24, Y_IS + Math.sin(a) * 24); ctx.lineTo(X_GUNES + Math.cos(a) * 32, Y_IS + Math.sin(a) * 32); ctx.stroke(); }
  ctx.restore();

  const izler = RENKLER.map((r) => izle([PRIZMA1], r.n)), izler2 = RENKLER.map((r) => izle([PRIZMA1, PRIZMA2], r.n));
  const giris = izler[0].noktalar[1];
  // beyaz ışın: Güneş → delik → prizma
  if (d.beam > 0) {
    const u = yumusat(pencere(d.beam, 0.15, 0.85)), xs = karistir(X_GUNES + 20, giris[0], u);
    ctx.save(); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(X_GUNES + 20, Y_IS); ctx.lineTo(xs, Y_IS); ctx.strokeStyle = "rgba(255,244,200,0.35)"; ctx.lineWidth = 11; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X_GUNES + 20, Y_IS); ctx.lineTo(xs, Y_IS); ctx.strokeStyle = "#FFFBEA"; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  }
  // renkli ışınlar
  const fanA = d.idx >= 2 ? 1 - yumusat(pencere(d.rec, 0.3, 0.5)) : 1;
  const sp = d.idx === 1 ? yumusat(pencere(d.split, 0.05, 0.9)) : d.idx >= 2 ? 1 : 0;
  if (sp > 0 && fanA > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fanA;
    const ust = yolSon(izler[0]), alt = yolSon(izler.at(-1));
    if (sp > 0.5) { // renk bandının dolgusu
      const t = yumusat(pencere(sp, 0.5, 1)); ctx.beginPath(); ctx.moveTo(...ust[2]); ctx.lineTo(...ust[3]); ctx.lineTo(...alt[3]); ctx.closePath();
      ctx.fillStyle = `rgba(120,120,140,${0.14 * t})`; ctx.fill();
    }
    RENKLER.forEach((r, i) => parcaCiz(ctx, yolSon(izler[i]).slice(1), sp, r.c, 3));
    ctx.restore();
    // perdede renk bandı
    const ba = d.idx >= 2 ? fanA : yumusat(pencere(sp, 0.85, 1));
    if (ba > 0.01) {
      ctx.save(); ctx.globalAlpha = ba;
      const ys = izler.map(perdeY);
      RENKLER.forEach((r, i) => {
        const y0 = i === 0 ? ys[0] - 7 : (ys[i - 1] + ys[i]) / 2, y1 = i === 5 ? ys[5] + 7 : (ys[i] + ys[i + 1]) / 2;
        ctx.fillStyle = r.c; ctx.fillRect(X_PERDE - 5, y0, 10, y1 - y0 + 0.5);
      });
      ctx.restore();
    }
  }
  // birleşme: ters prizmadan çıkan ışınlar ve beyaz leke
  if (d.idx >= 2) {
    const m = yumusat(pencere(d.rec, 0.4, 0.95));
    if (m > 0) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      RENKLER.forEach((r, i) => parcaCiz(ctx, [...izler2[i].noktalar.slice(2), [X_PERDE, perdeY(izler2[i])]], m, alfaRenk(r.c, 0.85), 3.5));
      ctx.restore();
      const yb = perdeY(izler2[2]), spot = ctx.createRadialGradient(X_PERDE, yb, 1, X_PERDE, yb, 26);
      spot.addColorStop(0, `rgba(255,255,255,${m})`); spot.addColorStop(0.5, `rgba(255,252,235,${0.55 * m})`); spot.addColorStop(1, "rgba(255,250,230,0)");
      ctx.fillStyle = spot; ctx.beginPath(); ctx.arc(X_PERDE, yb, 26, 0, 2 * Math.PI); ctx.fill();
    }
  }
  // prizma içindeki ışık için dolgunluk: giriş noktasında küçük parlama
  if (d.beam > 0.9 || d.idx >= 1) { ctx.beginPath(); ctx.arc(giris[0], giris[1], 4, 0, 2 * Math.PI); ctx.fillStyle = "#FFFBEA"; ctx.fill(); }

  // ---- etiketler ----
  const LB = "#EAF2FA";
  const ea = yumusat(pencere(d.beam, 0.35, 0.8));
  if (ea > 0.01) {
    ctx.save(); ctx.globalAlpha = ea;
    yazi(ctx, "Beyaz ışık", 50, 114, { boyut: 18, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Delik", X_DUVAR + 12, 90, { boyut: 20, kalin: true, renk: LB, hiza: "left" });
    yazi(ctx, "Prizma", 214, 80, { boyut: 20, kalin: true, renk: LB, hiza: "center" });
    yazi(ctx, "Perde", X_PERDE, 98, { boyut: 20, kalin: true, renk: LB, hiza: "center" });
    ctx.restore();
  }
  if (d.idx >= 1 && fanA > 0.01) { // renk adları: yalnız kırmızı ve mor uçları
    const ba = (d.idx === 1 ? yumusat(pencere(sp, 0.9, 1)) : 1) * fanA;
    if (ba > 0.01) {
      ctx.save(); ctx.globalAlpha = ba;
      yazi(ctx, "Kırmızı", X_PERDE + 14, perdeY(izler[0]) + 4, { boyut: 20, kalin: true, renk: RENKLER[0].c, hiza: "left" });
      yazi(ctx, "Mor", X_PERDE + 14, perdeY(izler[5]) + 8, { boyut: 20, kalin: true, renk: "#BE90FF", hiza: "left" });
      ctx.restore();
    }
  }
  if (d.idx >= 2) {
    const m = yumusat(pencere(d.rec, 0.7, 1));
    ctx.save(); ctx.globalAlpha = m; yazi(ctx, "Beyaz", X_PERDE + 14, perdeY(izler2[2]) + 7, { boyut: 20, kalin: true, renk: "#FFFBEA", hiza: "left" });
    yazi(ctx, "Ters prizma", 389, 85, { boyut: 20, kalin: true, renk: LB, hiza: "center" }); ctx.restore();
  }
  // sonuç kutusu
  if (d.idx >= 3) {
    const a = yumusat(pencere(d.res, 0, 0.5));
    ctx.save(); ctx.globalAlpha = a;
    yuvarlakDikdortgen(ctx, 125, 236, 340, 84, 10); ctx.fillStyle = "rgba(255,252,246,0.96)"; ctx.fill(); ctx.strokeStyle = tema.kalin; ctx.lineWidth = 2.5; ctx.stroke();
    yazi(ctx, "Renkler beyaz ışığın içinde.", 295, 268, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Newton bunu deneyle gösterdi.", 295, 302, { boyut: 20, kalin: true, renk: tema.soguk, hiza: "center" });
    ctx.restore();
  }

  // ---- başlık ve altyazı ----
  yazi(ctx, "Newton: prizma deneyi", w / 2, 34, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  const alt = [
    "Beyaz ışık delikten geçip prizmaya gelir",
    "Prizma renklere ayırır: mor en çok sapar",
    "Ters prizma renkleri yeniden beyaza toplar",
    "Deneyle gösterdi: renkler beyaz ışıktadır",
  ][Math.min(d.idx, 3)];
  yazi(ctx, alt, w / 2, 378, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });
  ctx.restore();
}
