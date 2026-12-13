// `movingCharge` sahnesi (11. sınıf Elektrik ve Manyetizma; PROGRAM DIŞI: Maarif 2026'da yok, ÖSYM'de sık sorulur). Yalnızca web.
// Hareketli yüklü parçacık düzgün manyetik alanda: Lorentz kuvveti.
//
// Fizik (koordinat: x sağa, y yukarı, z okuyucuya; alan sayfaya girer: B = −z, ekranda ⊗):
//   F = q·v×B. Artı yük, v = +x: F ∝ x̂ × (−ẑ) = +ŷ → YUKARI. Kuvvet hıza ve alana diktir, merkezcildir:
//   q·v·B = m·v²/r → r = m·v/(q·B); T = 2π·r/v = 2π·m/(q·B) (v'ye bağlı değil). Artı yük: saat yönünün tersi, eksi yük: saat yönü
//   (alan sayfaya girerken). Kuvvet hıza dik olduğundan iş yapmaz: sürat ve kinetik enerji sabit.
//   Alana paralel hız bileşeni kuvvet doğurmaz; hız eğikse bileşenlerin birleşimi sarmal (helis) çizer.
// Evreler: circle, axial, negative, scale, work.
// Görünüş (Enerji ünitesi stili): yüklü parçacıklar 3B gölgeli küre (laboratuvar, elektrik3d.js); alan ızgarası, yörüngeler,
//   hız/kuvvet okları, işaretler ve etiketler 2B. Oklar kürenin arkasında (3B'den önce), işaretler ve etiketler önünde çizilir.
//   3B'nin katkısı yalnızca kürelerin gölgelenmesidir; yörünge düzlemsel olduğundan başka cisim yoktur. WebGL yoksa 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, yaziGenisligi, alfaRenk, yumusat, sinirla, karistir, ok as okCiz, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "circle", duration: 6 },
  { name: "axial", duration: 6 },
  { name: "negative", duration: 5 },
  { name: "scale", duration: 7 },
  { name: "work", duration: 4 },
];

// ---------- Model (saf işlevler) ----------
/** Dairesel yörüngenin yarıçapı r = m·v/(q·B) (SI). */
export const yaricap = (m, v, q, B) => (m * v) / (Math.abs(q) * B);
/** Dönme periyodu T = 2π·m/(q·B) (SI); v'den bağımsız. */
export const periyot = (m, q, B) => (2 * Math.PI * m) / (Math.abs(q) * B);
/** Lorentz kuvvetinin yönü: F = q·v×B (3 boyutlu vektörler); işaretli q. */
export function lorentz(q, v, B) {
  return [q * (v[1] * B[2] - v[2] * B[1]), q * (v[2] * B[0] - v[0] * B[2]), q * (v[0] * B[1] - v[1] * B[0])];
}
/**
 * Dairesel yörüngede konum: başlangıç S, ilk hız +x. s = +1: artı yük (merkez yukarıda, saat yönünün tersi),
 * s = −1: eksi yük (merkez aşağıda, saat yönü). φ: dönülen açı. Ekran koordinatı (y aşağı).
 */
export function konum(Sx, Sy, r, s, fi) { return [Sx + r * Math.sin(fi), Sy - s * r * (1 - Math.cos(fi))]; }
/** Birim hız yönü (ekran): (cos φ, −s·sin φ). Kuvvet (merkeze): (−sin φ, −s·cos φ). */
export const hizYonu = (s, fi) => [Math.cos(fi), -s * Math.sin(fi)];
export const kuvvetYonu = (s, fi) => [-Math.sin(fi), -s * Math.cos(fi)];

// ---------- Çizim ----------
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney, HIZ = etema.hiz, KUV = etema.kuvvet, INK = etema.yazi, YESIL = etema.yesil, TURUNCU = etema.akimYazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const NS = " ";
const PI = Math.PI;

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}

function alanIsareti(ctx, x, y, r = 8, alfa = 0.55) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.strokeStyle = MOR; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  const a = r * 0.55; ctx.beginPath(); ctx.moveTo(x - a, y - a); ctx.lineTo(x + a, y + a); ctx.moveTo(x - a, y + a); ctx.lineTo(x + a, y - a); ctx.stroke(); ctx.restore();
}
/** Sayfaya giren alan: ⊗ ızgarası. */
function alanIzgara(ctx, alfa = 1) { for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) alanIsareti(ctx, 30 + i * 52.5, 36 + j * 52, 8, 0.5 * alfa); }

/** Parçacık çizim kipi: null → tam 2B; "kayit" → yalnızca 3B küre listesine ekle; "isaret" → 3B kürenin üstüne ± işareti. */
let kip = null, kureler = [];
function parcacik(ctx, x, y, isaret, boyut = 1, alfa = 1, { r: rAyar = null, cerceve = null } = {}) {
  const r = rAyar ?? 11 * boyut;
  if (kip === "kayit") { kureler.push({ x, y, r, isaret, a: ctx.globalAlpha * alfa }); return; }
  ctx.save(); ctx.globalAlpha *= alfa;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
  if (kip === null) { ctx.fillStyle = isaret > 0 ? KIRMIZI : MAVI; ctx.fill(); }
  if (cerceve) { ctx.lineWidth = 3; ctx.strokeStyle = cerceve; ctx.stroke(); }
  else if (kip === null) { ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke(); }
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.4; const a = cerceve ? 5 : r * 0.5;
  ctx.beginPath(); ctx.moveTo(x - a, y); ctx.lineTo(x + a, y); if (isaret > 0) { ctx.moveTo(x, y - a); ctx.lineTo(x, y + a); } ctx.stroke();
  ctx.restore();
}

function iz(ctx, Sx, Sy, r, s, fiSon, renk, kal = 3, desen = null) {
  if (fiSon <= 0) return;
  ctx.save(); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; if (desen) ctx.setLineDash(desen);
  ctx.beginPath();
  const n = Math.max(2, Math.ceil(fiSon / 0.08));
  for (let k = 0; k <= n; k++) { const [x, y] = konum(Sx, Sy, r, s, (fiSon * k) / n); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
}

/** Parçacıkta hız (mavi) ve kuvvet (kırmızı) okları. */
function oklar(ctx, x, y, s, fi, hizUz = 56, kuvUz = 46, adlar = true) {
  const [hx, hy] = hizYonu(s, fi), [fx, fy] = kuvvetYonu(s, fi);
  okCiz(ctx, x, y, x + hx * hizUz, y + hy * hizUz, { renk: HIZ, kalinlik: 5 });
  okCiz(ctx, x, y, x + fx * kuvUz, y + fy * kuvUz, { renk: KUV, kalinlik: 5 });
  if (adlar) {
    zenginYazi(ctx, "*v*", x + hx * (hizUz + 16) - 6 + (hx < -0.5 ? -4 : 0), y + hy * (hizUz + 16), { kalin: true, renk: HIZ, taban: "middle" });
    zenginYazi(ctx, "*F*", x + fx * (kuvUz + 16) - 6, y + fy * (kuvUz + 16), { kalin: true, renk: KUV, taban: "middle" });
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const baslik = { circle: "Hız alana dik", axial: "Hız alana paralel ya da eğik", negative: "Eksi yük", scale: "Yarıçap ve periyot", work: "Lorentz kuvveti iş yapmaz" }[ad];
  // k: "arka" (ızgara, yörünge, oklar; küreler kaydedilir) | "on" (± işaretleri, etiketler) | yok (tam 2B, eski sıra)
  const cizim = (k) => {
    const arka = k !== "on", on = k !== "arka";
    if (ad === "circle") {
      const r = 80, Sx = 292, Sy = 300, fi = 2 * PI * 0.97 * p;
      const tam = p >= 1 ? 2 * PI : fi;
      const [x, y] = konum(Sx, Sy, r, 1, tam);
      if (arka) {
        alanIzgara(ctx);
        iz(ctx, Sx, Sy, r, 1, tam, alfaRenk(INK, 0.45), 3, [7, 6]);
        oklar(ctx, x, y, 1, p >= 1 ? 0 : tam);
      }
      parcacik(ctx, x, y, 1);
      if (on) {
        etik(ctx, "*B* ⊗", 540, 26, { renk: MOR });
        if (p > 0.15) etik(ctx, "Sağ el: başparmak *v*, parmaklar *B*, avuç içi *F*", 292, 368, { opaklik: 1 });
      }
    } else if (ad === "axial") {
      const yUst = 104, xU = 60 + 400 * p;
      const cy = 262, R = 48, pit = 120, tur = 2.6, th = 2 * PI * tur * p, n = Math.max(2, Math.ceil(th / 0.1));
      const nokta = (t) => [60 + (pit * t) / (2 * PI), cy - R * Math.sin(t), Math.cos(t)];
      if (arka) {
        // yandan görünüş: alan yatay (→)
        for (const y of [64, 104, 144, 184, 224, 264, 304, 344]) {
          ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(565, y); ctx.stroke();
          ctx.fillStyle = alfaRenk(MOR, 0.55); for (const x of [120, 290, 460]) { ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x - 5, y - 5); ctx.lineTo(x - 5, y + 5); ctx.closePath(); ctx.fill(); }
        }
        // üst: v ∥ B → doğru, F = 0
        ctx.strokeStyle = alfaRenk(INK, 0.45); ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.moveTo(60, yUst); ctx.lineTo(xU, yUst); ctx.stroke(); ctx.setLineDash([]);
        okCiz(ctx, xU, yUst, xU + 56, yUst, { renk: HIZ, kalinlik: 5 });
      }
      if (on) etik(ctx, "*B* →", 540, 26, { renk: MOR });
      parcacik(ctx, xU, yUst, 1);
      if (on) etik(ctx, "*v* ∥ *B*: *F* = 0, doğru", 360, 64 + 0, { renk: INK });
      // alt: eğik hız → sarmal
      if (arka) {
        ctx.lineWidth = 3; ctx.lineCap = "round";
        for (let q = 0; q < n; q++) {
          const [x0, y0, d0] = nokta((th * q) / n), [x1, y1] = nokta((th * (q + 1)) / n);
          ctx.strokeStyle = alfaRenk(INK, d0 >= 0 ? 0.75 : 0.3); ctx.setLineDash(d0 >= 0 ? [] : [5, 5]);
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      const [px, py, pd] = nokta(th);
      parcacik(ctx, px, py, 1, 1 + 0.25 * pd);
      if (on) etik(ctx, "*v* eğik: sarmal", 410, 344, { renk: INK });
      // yarıçap ölçüsü: yalnızca bitince
    } else if (ad === "negative") {
      const r = 75, Sx = 292, Sy = 198, tam = 1.5 * PI * p;
      if (arka) alanIzgara(ctx, 0.9);
      for (const s of [1, -1]) {
        const [x, y] = konum(Sx, Sy, r, s, tam);
        if (arka) iz(ctx, Sx, Sy, r, s, tam, alfaRenk(s > 0 ? KIRMIZI : MAVI, 0.5), 3, [7, 6]);
        // (2B'de oklar parçacığın üstündeydi; 3B'de kürenin arkasında kalır)
        if (!k) parcacik(ctx, x, y, s);
        if (arka) { const [hx, hy] = hizYonu(s, tam), [fx, fy] = kuvvetYonu(s, tam); okCiz(ctx, x, y, x + hx * 44, y + hy * 44, { renk: HIZ, kalinlik: 4 }); okCiz(ctx, x, y, x + fx * 36, y + fy * 36, { renk: KUV, kalinlik: 4 }); }
        if (k) parcacik(ctx, x, y, s);
      }
      // başlangıç noktasında kuvvetler (her an görünsün)
      if (on) {
        etik(ctx, "*B* ⊗", 540, 26, { renk: MOR });
        etik(ctx, "artı yük", 380, 134, { renk: KIRMIZI, hiza: "left" }); etik(ctx, "saat yönünün tersi", 380, 164, { renk: KIRMIZI, hiza: "left" });
        etik(ctx, "eksi yük", 380, 234, { renk: MAVI, hiza: "left" }); etik(ctx, "saat yönünde", 380, 264, { renk: MAVI, hiza: "left" });
      }
    } else if (ad === "scale") {
      const Sx = 292, Sy = 345, th = 2 * PI * 2 * p; // taban: 2 tur
      const set = [{ r: 70, ad: "*v*, *B*", w: 1, renk: INK }, { r: 140, ad: "2*v*", w: 1, renk: YESIL }, { r: 35, ad: "2*B*", w: 2, renk: TURUNCU }];
      if (arka) alanIzgara(ctx, 0.8);
      for (const c of set) {
        if (arka) iz(ctx, Sx, Sy, c.r, 1, 2 * PI, alfaRenk(c.renk, 0.7), 3);
        const [x, y] = konum(Sx, Sy, c.r, 1, th * c.w);
        parcacik(ctx, x, y, 1, 1, 1, { r: 12, cerceve: c.renk });
      }
      if (on) {
        const L = [["*v*, *B*: *r*", INK, 0.05], ["2*v*: 2*r*", YESIL, 0.2], ["2*B*: *r*/2", TURUNCU, 0.4]];
        if (p > 0.55) { ctx.save(); ctx.globalAlpha = yumusat(sinirla((p - 0.55) / 0.15)); etik(ctx, "*T* = 2π*m*/(*qB*): *v*'ye bağlı değil", 292, 373, { renk: INK }); ctx.restore(); }
        L.forEach(([m, renk, a0], q) => { const a = yumusat(sinirla((p - a0 + 0.1) / 0.15)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; etik(ctx, m, 14, 66 + q * 34, { renk, hiza: "left" }); ctx.restore(); } });
      }
    } else if (ad === "work") {
      const r = 105, Cx = 292, Cy = 185, Sx = Cx, Sy = Cy + r;
      if (arka) iz(ctx, Sx, Sy, r, 1, 2 * PI, alfaRenk(INK, 0.4), 3, [7, 6]);
      [0, PI / 2, PI, 1.5 * PI].forEach((fi, q) => {
        const a = yumusat(sinirla((p - 0.05 - q * 0.15) / 0.15)); if (a <= 0) return;
        const [x, y] = konum(Sx, Sy, r, 1, fi);
        ctx.save(); ctx.globalAlpha = a;
        if (arka) oklar(ctx, x, y, 1, fi, 48, 38, true);
        parcacik(ctx, x, y, 1);
        // dik açı işareti
        if (on) {
          const [hx, hy] = hizYonu(1, fi), [fx, fy] = kuvvetYonu(1, fi), d = 14;
          ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + hx * d, y + hy * d); ctx.lineTo(x + (hx + fx) * d, y + (hy + fy) * d); ctx.lineTo(x + fx * d, y + fy * d); ctx.stroke();
        }
        ctx.restore();
      });
      if (on) {
        const b = yumusat(sinirla((p - 0.65) / 0.25));
        if (b > 0) { ctx.save(); ctx.globalAlpha = b; etik(ctx, "*W* = 0", Cx, Cy, { renk: INK }); etik(ctx, "*F* ⟂ *v*: sürat ve kinetik enerji sabit", Cx, 372, { renk: INK }); ctx.restore(); }
        etik(ctx, "*B* ⊗", 540, 26, { renk: MOR });
      }
    }
  };
  if (lab) {
    kip = "kayit"; kureler = [];
    cizim("arka");
    const liste = kureler; kureler = [];
    const boyutlu = lab.ciz(ctx, g => { for (const q of liste) g.top(q.x, q.y, 0, q.r, q.isaret > 0 ? R3.kuzey : R3.guney, q.a, .7); });
    kip = boyutlu ? "isaret" : null;          // 3B olmazsa "on" geçişi parçacıkları tam 2B çizer
    cizim("on");
    kip = null;
  } else cizim();
  ctx.restore();
  yazi(ctx, baslik, 14, 26, { kalin: true, taban: "middle" });
}

export const model = { yaricap, periyot, lorentz, konum, hizYonu, kuvvetYonu };
