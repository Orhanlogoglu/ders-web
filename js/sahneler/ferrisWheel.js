// `ferrisWheel` sahnesi (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-24): dönme dolapta yolcuya etki eden kuvvetler.
// 50 kg'lık yolcu, r = 10 m, g = 10. v = 5 m/s: m·v²/r = 125 N, üstte N = 375 N, altta 625 N. v = 10 m/s: üstte 0, altta 1000 N.
// N: koltuğun yolcuya uyguladığı kuvvetin düşey bileşeni; N = m·g + (m·v²/r)·cos a (a = 0 en alt nokta).
import { TC, ok, kalem, saydam, evre, alfaRenk, kutu, disk, yerCizgisi } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "don", duration: 6 }, { name: "ust", duration: 6 }, { name: "alt", duration: 6 }, { name: "grafik", duration: 8 }, { name: "hizli", duration: 6 }, { name: "yavas", duration: 6 }];
export const normal = (a, v, r = 10, m = 50, g = 10) => m * g + m * v * v / r * Math.cos(a);
const CX = 158, CY = 196, R = 112, YK = 0.085;
const yer = (a) => [CX + R * Math.sin(a), CY + R * Math.cos(a)];
function dolap(ctx, a) {
  kalem(ctx, [[CX, CY], [CX - 58, 370]], TC.soluk, 2.6); kalem(ctx, [[CX, CY], [CX + 58, 370]], TC.soluk, 2.6); kalem(ctx, Array.from({ length: 73 }, (_, i) => yer(i * Math.PI / 36)), TC.cizgi, 2.6);
  for (let i = 0; i < 8; i++) { const [x, y] = yer(a + i * Math.PI / 4); kalem(ctx, [[CX, CY], [x, y]], alfaRenk(TC.cizgi, 0.35), 1.3); if (i) kutu(ctx, x - 9, y - 6, 18, 16, { r: 3, renk: TC.soluk, dolgu: TC.alt, kal: 1.4 }); } disk(ctx, CX, CY, 5, TC.cizgi);
  const [x, y] = yer(a); kutu(ctx, x - 16, y - 16, 32, 32, { r: 5, renk: TC.konum, dolgu: TC.alt, kal: 2.4 }); disk(ctx, x, y - 6, 5, TC.konum); kalem(ctx, [[x, y], [x, y + 9]], TC.konum, 4); return [x, y];
}
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), PI = Math.PI; arka(ctx, w, h, kare, ortam); yerCizgisi(ctx, 14, 302, 370);
  const a = { don: 2 * PI * p, ust: PI * e(0, 0.35), alt: PI + PI * e(0, 0.35), grafik: 2 * PI * Math.min(p / 0.9, 1), hizli: PI * e(0, 0.4), yavas: 0.5 * p }[f], v = f === "hizli" ? 10 : f === "yavas" ? 0 : 5, [x, y] = dolap(ctx, a), N = normal(a, v);
  const sag = (g, m, Y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 322, Y, { renk, ag: 700 }));
  if (f === "don") { ok(ctx, x, y, x + 56 * Math.cos(a), y - 56 * Math.sin(a), TC.hiz, 4.4); ok(ctx, x, y, x - 56 * Math.sin(a), y - 56 * Math.cos(a), TC.ivme, 4.4); sag(1, "Dönüş sürati sabit", 120); sag(e(0.1, 0.25), "Hız: çembere teğet", 170, TC.hiz); sag(e(0.3, 0.45), "İvme: hep merkeze doğru", 206, TC.ivme); sag(e(0.55, 0.7), "50 kg,  *r* = 10 m,  *v* = 5 m/s", 262); }
  else {
    const g = f === "ust" || f === "alt" ? e(0.36, 0.48) : 1, xs = 24; if (g > 0.03) { ok(ctx, x - xs, y, x - xs, y + YK * 500 * g, TC.kuvvet, 4.6); if (N > 25) ok(ctx, x + xs, y, x + xs, y - YK * N * g, TC.hiz, 4.6); }
    saydam(ctx, g, () => { etik(ctx, "*m*·*g*", x - xs, y + YK * 500 + 14, { renk: TC.kuvvet }); etik(ctx, N > 25 ? "*N*" : "*N* = 0", x + xs + 10, y - 20, { renk: TC.hiz, hiza: "left" }); });
  }
  if (f === "ust") { sag(e(0.4, 0.5), "Merkez aşağıda", 104, TC.ivme); sag(e(0.5, 0.6), "*m*·*g* − *N* = *m*·*v*² / *r*", 150); sag(e(0.6, 0.7), "500 − *N* = 50·5² / 10 = 125", 186); sag(e(0.72, 0.82), "*N* = 375 N", 236, TC.hiz); sag(e(0.84, 0.94), "Yolcu hafif hisseder.", 286, TC.konum); }
  if (f === "alt") { sag(e(0.4, 0.5), "Merkez yukarıda", 104, TC.ivme); sag(e(0.5, 0.6), "*N* − *m*·*g* = *m*·*v*² / *r*", 150); sag(e(0.6, 0.7), "*N* − 500 = 125", 186); sag(e(0.72, 0.82), "*N* = 625 N", 236, TC.hiz); sag(e(0.84, 0.94), "Yolcu ağır hisseder.", 286, TC.konum); }
  if (f === "grafik") {
    const x0 = 366, x1 = 556, Y0 = 306, Y = (n) => Y0 - n * 0.3, X = (q) => x0 + (x1 - x0) * q / (2 * PI); ok(ctx, x0, Y0, x1 + 16, Y0, TC.cizgi, 2); ok(ctx, x0, Y0, x0, 82, TC.cizgi, 2); yazi(ctx, "*N* (N)", x0 + 10, 88);
    for (const n of [375, 500, 625]) { kalem(ctx, [[x0, Y(n)], [x1, Y(n)]], alfaRenk(n === 500 ? TC.kuvvet : TC.cizgi, n === 500 ? 0.8 : 0.35), 1.4, { kesik: [6, 5] }); yazi(ctx, String(n), x0 - 8, Y(n) + 6, { hiza: "right", boyut: 18, renk: n === 500 ? TC.kuvvet : TC.soluk }); } etik(ctx, "*m*·*g*", x1 - 14, Y(500) + 18, { renk: TC.kuvvet });
    kalem(ctx, Array.from({ length: 61 }, (_, i) => { const q = a * i / 60; return [X(q), Y(normal(q, 5))]; }), TC.hiz, 3.4); disk(ctx, X(a), Y(N), 6, TC.hiz); [["alt", 0], ["üst", PI], ["alt", 2 * PI]].forEach(([m, q]) => yazi(ctx, m, X(q), Y0 + 26, { hiza: "center", boyut: 18, renk: TC.soluk })); sag(1, `*N* = ${Math.round(N)} N`, 362, TC.hiz);
  }
  if (f === "hizli") { sag(1, "*v* = 10 m/s", 104, TC.hiz); sag(e(0.1, 0.2), "*m*·*v*² / *r* = 500 N", 140); sag(e(0.45, 0.55), "üstte: *N* = 500 − 500 = 0", 196, TC.konum); sag(e(0.6, 0.7), "Ağırlıksızlık hissi", 230, TC.konum); sag(e(0.78, 0.88), "altta: *N* = 1000 N", 286, TC.hiz); }
  if (f === "yavas") { sag(1, "Büyük dönme dolap", 104); sag(e(0.1, 0.22), "*r* = 60 m, bir tur 30 dakika", 140); sag(e(0.3, 0.42), "*v* ≈ 0,2 m/s", 176, TC.hiz); sag(e(0.5, 0.62), "*m*·*v*² / *r* ≈ 0,04 N", 226, TC.ivme); sag(e(0.72, 0.85), "*N* ≈ *m*·*g*: fark hissedilmez.", 276, TC.konum); }
  yazi(ctx, { don: "Dönme dolap", ust: "En üst nokta", alt: "En alt nokta", grafik: "Bir tur boyunca", hizli: "Hızlı dönen dolap", yavas: "Gerçek dolaplar" }[f], 322, 48, { ag: 800 });
}
export const model = { normal };
