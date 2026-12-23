// `movingCharge` sahnesi (11. sınıf Elektrik ve Manyetizma; PROGRAM DIŞI: Maarif 2026'da yok, ÖSYM'de sık sorulur). Yalnızca web.
// Hareketli yüklü parçacık düzgün manyetik alanda: Lorentz kuvveti.
//
// Fizik (koordinat: x sağa, y yukarı, z okuyucuya; alan sayfaya girer: B = −z, ekranda ⊗):
//   F = q·v×B. Artı yük, v = +x: F ∝ x̂ × (−ẑ) = +ŷ → YUKARI. Kuvvet hıza ve alana diktir, merkezcildir:
//   q·v·B = m·v²/r → r = m·v/(q·B); T = 2π·r/v = 2π·m/(q·B) (v'ye bağlı değil). Artı yük: saat yönünün tersi, eksi yük: saat yönü
//   (alan sayfaya girerken). Kuvvet hıza dik olduğundan iş yapmaz: sürat ve kinetik enerji sabit.
//   Alana paralel hız bileşeni kuvvet doğurmaz; hız eğikse bileşenlerin birleşimi sarmal (helis) çizer.
// Evreler: circle, axial, negative, scale, work.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23). Yükler yük simgesiyle; hız beyaz, kuvvet kırmızı,
//   alan sarı; sarmalın arka yarısı kesikli (2B derinlik).
import { yumusat, sinirla } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, tebesirCiz, yukIsareti, yukRengi } from "../anim/teknikCizim.js";
import { arka, etik, cizgi, ucOk, sayfaSimge, ALAN, KUVVET, HIZ } from "./_manyetikKuvvet.js";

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
const PI = Math.PI;

const alanIsareti = (ctx, x, y, r = 8, alfa = 0.55) => sayfaSimge(ctx, x, y, -1, { r, a: alfa });
/** Sayfaya giren alan: ⊗ ızgarası. */
function alanIzgara(ctx, alfa = 1) { for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) alanIsareti(ctx, 30 + i * 52.5, 58 + j * 54, 8, 0.6 * alfa); }

function parcacik(ctx, x, y, isaret, boyut = 1, alfa = 1, { r: rAyar = null, cerceve = null } = {}) {
  const r = rAyar ?? 11 * boyut;
  yukIsareti(ctx, x, y, isaret, r, alfa);
  if (cerceve) saydam(ctx, alfa, () => { ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 7); tebesirCiz(ctx, cerceve, 2.2); });
}

function iz(ctx, Sx, Sy, r, s, fiSon, renk, kal = 3, desen = null) {
  if (fiSon <= 0) return;
  const nk = [], n = Math.max(2, Math.ceil(fiSon / 0.08));
  for (let k = 0; k <= n; k++) nk.push(konum(Sx, Sy, r, s, (fiSon * k) / n));
  cizgi(ctx, nk, renk, kal, desen);
}

/** Parçacıkta hız (beyaz) ve kuvvet (kırmızı) okları. */
function oklar(ctx, x, y, s, fi, hizUz = 56, kuvUz = 46, adlar = true) {
  const [hx, hy] = hizYonu(s, fi), [fx, fy] = kuvvetYonu(s, fi);
  okCiz(ctx, x, y, x + hx * hizUz, y + hy * hizUz, HIZ, 3.6);
  okCiz(ctx, x, y, x + fx * kuvUz, y + fy * kuvUz, KUVVET, 3.6);
  if (adlar) {
    etik(ctx, "*v*", x + hx * (hizUz + 16), y + hy * (hizUz + 16), { renk: HIZ });
    etik(ctx, "*F*", x + fx * (kuvUz + 16), y + fy * (kuvUz + 16), { renk: KUVVET });
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const ad = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  const baslik = { circle: "Hız alana dik", axial: "Hız alana paralel ya da eğik", negative: "Eksi yük", scale: "Yarıçap ve periyot", work: "Lorentz kuvveti iş yapmaz" }[ad];
    if (ad === "circle") {
      const r = 80, Sx = 292, Sy = 300, fi = 2 * PI * 0.97 * p;
      const tam = p >= 1 ? 2 * PI : fi;
      const [x, y] = konum(Sx, Sy, r, 1, tam);
      {
        alanIzgara(ctx);
        iz(ctx, Sx, Sy, r, 1, tam, alfaRenk(TC.cizgi, 0.55), 2.2, [7, 6]);
        oklar(ctx, x, y, 1, p >= 1 ? 0 : tam);
      }
      parcacik(ctx, x, y, 1);
      {
        etik(ctx, "*B* ⊗", 540, 26, { renk: ALAN });
        if (p > 0.15) etik(ctx, "Sağ el: başparmak *v*, parmaklar *B*, avuç içi *F*", 292, 368, {});
      }
    } else if (ad === "axial") {
      const yUst = 104, xU = 60 + 400 * p;
      const cy = 262, R = 48, pit = 120, tur = 2.6, th = 2 * PI * tur * p, n = Math.max(2, Math.ceil(th / 0.1));
      const nokta = (t) => [60 + (pit * t) / (2 * PI), cy - R * Math.sin(t), Math.cos(t)];
      {
        // yandan görünüş: alan yatay (→)
        for (const y of [64, 104, 144, 184, 224, 264, 304, 344]) {
          cizgi(ctx, [[20, y], [565, y]], alfaRenk(ALAN, 0.4), 1.4);
          for (const x of [120, 290, 460]) ucOk(ctx, x, y, 0, 11, alfaRenk(ALAN, 0.75));
        }
        // üst: v ∥ B → doğru, F = 0
        cizgi(ctx, [[60, yUst], [Math.max(61, xU), yUst]], alfaRenk(TC.cizgi, 0.7), 3, [7, 6]);
        okCiz(ctx, xU, yUst, xU + 56, yUst, HIZ, 3.6);
      }
      etik(ctx, "*B* →", 540, 26, { renk: ALAN });
      parcacik(ctx, xU, yUst, 1);
      etik(ctx, "*v* ∥ *B*: *F* = 0, doğru", 360, 64 + 0, {});
      // alt: eğik hız → sarmal
      {
        for (let q = 0; q < n; q++) {
          const [x0, y0, d0] = nokta((th * q) / n), [x1, y1] = nokta((th * (q + 1)) / n);
          if (d0 < 0 && q % 2) continue;                                   // arka yarı kesikli ve soluk
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); tebesirCiz(ctx, alfaRenk(TC.cizgi, d0 >= 0 ? 0.95 : 0.45), d0 >= 0 ? 3 : 2);
        }
      }
      const [px, py, pd] = nokta(th);
      parcacik(ctx, px, py, 1, 1 + 0.25 * pd);
      etik(ctx, "*v* eğik: sarmal", 410, 344, {});
      // yarıçap ölçüsü: yalnızca bitince
    } else if (ad === "negative") {
      const r = 75, Sx = 292, Sy = 198, tam = 1.5 * PI * p;
      alanIzgara(ctx, 0.9);
      for (const s of [1, -1]) {
        const [x, y] = konum(Sx, Sy, r, s, tam);
        iz(ctx, Sx, Sy, r, s, tam, alfaRenk(yukRengi(s), 0.7), 2.2, [7, 6]);
        { const [hx, hy] = hizYonu(s, tam), [fx, fy] = kuvvetYonu(s, tam); okCiz(ctx, x, y, x + hx * 44, y + hy * 44, HIZ, 3.2); okCiz(ctx, x, y, x + fx * 36, y + fy * 36, KUVVET, 3.2); }
        parcacik(ctx, x, y, s);
      }
      // başlangıç noktasında kuvvetler (her an görünsün)
      {
        etik(ctx, "*B* ⊗", 540, 26, { renk: ALAN });
        etik(ctx, "artı yük", 380, 134, { renk: yukRengi(1), hiza: "left" }); etik(ctx, "saat yönünün tersi", 380, 164, { renk: yukRengi(1), hiza: "left" });
        etik(ctx, "eksi yük", 380, 234, { renk: yukRengi(-1), hiza: "left" }); etik(ctx, "saat yönünde", 380, 264, { renk: yukRengi(-1), hiza: "left" });
      }
    } else if (ad === "scale") {
      const Sx = 292, Sy = 345, th = 2 * PI * 2 * p; // taban: 2 tur
      const set = [{ r: 70, ad: "*v*, *B*", w: 1, renk: TC.cizgi }, { r: 140, ad: "2*v*", w: 1, renk: TC.hiz }, { r: 35, ad: "2*B*", w: 2, renk: TC.konum }];
      alanIzgara(ctx, 0.8);
      for (const c of set) {
        iz(ctx, Sx, Sy, c.r, 1, 2 * PI, alfaRenk(c.renk, 0.7), 3);
        const [x, y] = konum(Sx, Sy, c.r, 1, th * c.w);
        parcacik(ctx, x, y, 1, 1, 1, { r: 12, cerceve: c.renk });
      }
      {
        const L = [["*v*, *B*: *r*", TC.cizgi, 0.05], ["2*v*: 2*r*", TC.hiz, 0.2], ["2*B*: *r*/2", TC.konum, 0.4]];
        if (p > 0.55) { ctx.save(); ctx.globalAlpha = yumusat(sinirla((p - 0.55) / 0.15)); etik(ctx, "*T* = 2π*m*/(*qB*): *v*'ye bağlı değil", 292, 373, {}); ctx.restore(); }
        L.forEach(([m, renk, a0], q) => { const a = yumusat(sinirla((p - a0 + 0.1) / 0.15)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; etik(ctx, m, 14, 66 + q * 34, { renk, hiza: "left" }); ctx.restore(); } });
      }
    } else if (ad === "work") {
      const r = 105, Cx = 292, Cy = 185, Sx = Cx, Sy = Cy + r;
      iz(ctx, Sx, Sy, r, 1, 2 * PI, alfaRenk(TC.cizgi, 0.5), 2.2, [7, 6]);
      [0, PI / 2, PI, 1.5 * PI].forEach((fi, q) => {
        const a = yumusat(sinirla((p - 0.05 - q * 0.15) / 0.15)); if (a <= 0) return;
        const [x, y] = konum(Sx, Sy, r, 1, fi);
        ctx.save(); ctx.globalAlpha = a;
        oklar(ctx, x, y, 1, fi, 48, 38, true);
        parcacik(ctx, x, y, 1);
        // dik açı işareti
        {
          const [hx, hy] = hizYonu(1, fi), [fx, fy] = kuvvetYonu(1, fi), d = 14;
          cizgi(ctx, [[x + hx * d, y + hy * d], [x + (hx + fx) * d, y + (hy + fy) * d], [x + fx * d, y + fy * d]], TC.cizgi, 1.4);
        }
        ctx.restore();
      });
      {
        const b = yumusat(sinirla((p - 0.65) / 0.25));
        if (b > 0) { ctx.save(); ctx.globalAlpha = b; etik(ctx, "*W* = 0", Cx, Cy, {}); etik(ctx, "*F* ⟂ *v*: sürat ve kinetik enerji sabit", Cx, 372, {}); ctx.restore(); }
        etik(ctx, "*B* ⊗", 540, 26, { renk: ALAN });
      }
    }
  etik(ctx, baslik, 14, 24, { hiza: "left" });
  ctx.restore();
}

export const model = { yaricap, periyot, lorentz, konum, hizYonu, kuvvetYonu };
