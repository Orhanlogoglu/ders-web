// Yatay, eğik ve düşey düzlemde sürtünme (11. sınıf, Sürtünme Kuvveti; web'e özel, 2026-12-23; öğretmen isteği). Ortak çizim;
// sahneler: `frictionHorizontal`, `frictionIncline`, `frictionVertical`. g = 10 m/s², katsayı k (statik ve kinetik eşit alınır).
import { TC, zemin, kalem, ok, kutu, etiket, yaz, saydam, alfaRenk, evre, akici, tebesirCiz } from "../anim/teknikCizim.js";
import { nicelikTR } from "../anim/cizim.js";

const G = 10, N_ = (v) => nicelikTR(v, "N", 0);
// ---------- Fizik ----------
/** Yatay: F kuvveti yatayla ±37° (yukarı +). */
export function yatay(m, k, F, yon) { const N = m * G - yon * F * 0.6, Fx = F * 0.8, sinir = k * N, kayar = Fx > sinir; return { N, Fx, sinir, f: kayar ? sinir : Fx, a: kayar ? (Fx - sinir) / m : 0 }; }
/** Eğik düzlem 37°. */
export function egik(m, k) { const p = m * G * 0.6, N = m * G * 0.8, sinir = k * N, kayar = p > sinir; return { p, N, sinir, f: kayar ? sinir : p, a: kayar ? (p - sinir) / m : 0, cikis: (p + sinir) / m }; }
export function dusey(m, k, F) { const w = m * G, sinir = k * F, kayar = w > sinir + 1e-9; return { w, N: F, sinir, f: kayar ? sinir : w, a: kayar ? (w - sinir) / m : 0 }; }

const PAN = { x: 372, y: 14, w: 199, h: 367 };
function pano(ctx, baslik, satirlar, q) {
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fillRect(PAN.x, PAN.y, PAN.w, PAN.h); ctx.beginPath(); ctx.rect(PAN.x, PAN.y, PAN.w, PAN.h); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 1.2);
  yaz(ctx, baslik, PAN.x + 14, PAN.y + 26, { ag: 700, renk: TC.cizgi });
  satirlar.forEach(([m, renk], i) => saydam(ctx, evre(q, i * 0.35, 0.4 + i * 0.35), () => yaz(ctx, m, PAN.x + 14, PAN.y + 68 + i * 38, { ag: 700, renk })));
}
function zeminCizgi(ctx, a, b, ic = 1) { // a→b yüzeyi; tarama yüzeyin altında
  kalem(ctx, [a, b], TC.cizgi, 2.4); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  for (let s = 6; s < L; s += 11) { const x = a[0] + ux * s, y = a[1] + uy * s; kalem(ctx, [[x, y], [x - ux * 7 - uy * 8 * ic, y - uy * 7 + ux * 8 * ic]], alfaRenk(TC.cizgi, 0.5), 1); }
}
function kutle(ctx, x, y, aci, b, h, m) { ctx.save(); ctx.translate(x, y); ctx.rotate(aci); kutu(ctx, -b / 2, -h / 2, b, h, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.22) }); ctx.restore(); if (m) etiket(ctx, m, x, y, TC.cizgi); }
/** (x,y)'den (dx,dy) yönünde kuvvet oku ve ucunda etiketi. */
function kuvvet(ctx, x, y, dx, dy, ad, renk = TC.kuvvet, kay = [0, 0], q = 1) {
  if (Math.hypot(dx, dy) * q < 5) return; const X = x + dx * q, Y = y + dy * q, L = Math.hypot(dx, dy); ok(ctx, x, y, X, Y, renk, 3.8);
  if (ad && q > 0.6) etiket(ctx, ad, X + dx / L * 16 + kay[0], Y + dy / L * 16 + kay[1], renk);
}

// ---------- Yatay düzlem: açılı kuvvet normal kuvveti değiştirir ----------
function yatayCiz(ctx, faz, sn, durgun) {
  const m = 10, k = 0.5, F = 50, yon = faz === "cek" ? 1 : faz === "bastir" ? -1 : 0, d = yon ? yatay(m, k, F, yon) : { N: 100, sinir: 50, Fx: 0, f: 0, a: 0 };
  if (faz === "ozet") return yatayOzet(ctx, sn);
  const Y0 = 292, B = 92, H = 66, t = durgun ? 0 : Math.max(sn - 2, 0), x = 150 + (yon > 0 ? Math.min(d.a * t * t / 2 * 40, 60) : 0), y = Y0 - H / 2, q = akici(sn / 0.8), P = 0.72;
  zeminCizgi(ctx, [14, Y0], [358, Y0]); kutle(ctx, x, y, 0, B, H);
  kuvvet(ctx, x, y + H / 2, 0, m * G * P * 0.72, "*m*·*g*", TC.kuvvet, [38, -22]); kuvvet(ctx, x, y - H / 2, 0, -d.N * P, "*N*", TC.konum, [0, 0], yon ? 1 : q);
  if (yon) {
    const fx = x + B / 2, dx = F * 0.8 * 1.7, dy = -yon * F * 0.6 * 1.7;
    if (yon > 0) { kuvvet(ctx, fx, y - 12, dx, dy, "*F*", TC.kuvvet, [0, 0], q); kalem(ctx, [[fx, y - 12], [fx + dx, y - 12]], alfaRenk(TC.cizgi, 0.5), 1.2, { kesik: [5, 4] }); etiket(ctx, "37°", fx + 62, y - 27, TC.cizgi); }
    else { const sx = x - B / 2 - dx, sy = y - 12 - dy; kalem(ctx, [[sx, y - 12], [x - B / 2, y - 12]], alfaRenk(TC.cizgi, 0.5), 1.2, { kesik: [5, 4] }); ok(ctx, sx, sy, sx + dx * q, sy + dy * q, TC.kuvvet, 3.8); etiket(ctx, "*F*", sx + 14, sy - 14, TC.kuvvet); etiket(ctx, "37°", x - B / 2 - 62, y + 5, TC.cizgi); }
    saydam(ctx, evre(sn, 1, 1.6), () => (yon > 0 ? kuvvet(ctx, x - B / 2, Y0 - 9, -d.f * 1.5, 0, "*f*", TC.surtunme, [0, -14]) : kuvvet(ctx, x + B / 2 + d.f * 1.5 + 4, Y0 - 9, -d.f * 1.5, 0, "", TC.surtunme)));
    if (yon < 0) saydam(ctx, evre(sn, 1, 1.6), () => etiket(ctx, "*f*", x + B / 2 + 78, Y0 - 24, TC.surtunme));
  }
  const s = yon > 0 ? [["*F* = " + N_(50), TC.kuvvet], ["*N* = 100 − 30", TC.konum], ["*N* = " + N_(70), TC.konum], ["*k*·*N* = " + N_(35), TC.surtunme], ["*F*ₓ = 40 > 35", TC.kuvvet], ["*a* = (40 − 35)/10", TC.ivme], ["*a* = " + nicelikTR(0.5, "m/s²", 1), TC.ivme]]
    : yon < 0 ? [["*F* = " + N_(50), TC.kuvvet], ["*N* = 100 + 30", TC.konum], ["*N* = " + N_(130), TC.konum], ["*k*·*N* = " + N_(65), TC.surtunme], ["*F*ₓ = 40 < 65", TC.kuvvet], ["*f* = " + N_(40), TC.surtunme], ["Kıpırdamaz", TC.cizgi]]
      : [["*m* = " + nicelikTR(10, "kg", 0), TC.cizgi], ["*k* = 0,5", TC.surtunme], ["*N* = *m*·*g*", TC.konum], ["*N* = " + N_(100), TC.konum], ["*f* en çok *k*·*N*", TC.surtunme], ["= " + N_(50), TC.surtunme]];
  pano(ctx, yon > 0 ? "Yukarı çekme" : yon < 0 ? "Aşağı itme" : "Yatay düzlem", s, sn - 0.4);
}
function yatayOzet(ctx, sn) {
  const L = [["Yukarı açılı çekme", 70, 35], ["Yatay kuvvet", 100, 50], ["Aşağı açılı itme", 130, 65]];
  yaz(ctx, "Aynı sandık, aynı yüzey", 26, 34, { ag: 700, renk: TC.cizgi }); etiket(ctx, "*N*", 420, 34, TC.konum); etiket(ctx, "*k*·*N*", 480, 34, TC.surtunme);
  L.forEach(([ad, n, f], i) => { const y = 92 + i * 100, q = evre(sn, 0.2 + i * 0.4, 1.1 + i * 0.4); yaz(ctx, ad, 26, y - 14, { ag: 600, renk: TC.cizgi });
    for (const [v, yy, r] of [[n, y + 14, TC.konum], [f, y + 42, TC.surtunme]]) { ctx.fillStyle = alfaRenk(r, 0.3); ctx.fillRect(26, yy - 9, v * 3.1 * q, 18); ctx.beginPath(); ctx.rect(26, yy - 9, Math.max(v * 3.1 * q, 1), 18); tebesirCiz(ctx, r, 1.8); saydam(ctx, q, () => yaz(ctx, N_(v), 36 + v * 3.1, yy, { ag: 700, renk: r })); } });
}

// ---------- Eğik düzlem ----------
const TH = Math.atan(0.75), EX = 26, EY = 340, EL = 400;
function egikCiz(ctx, faz, sn, durgun) {
  const m = 10, k = faz === "durur" ? 0.8 : 0.5, d = egik(m, k), c = 0.8, s = 0.6, P = (L, h) => [EX + L * c - h * s, EY - L * s - h * c], M = 34; // px/m
  let L = 205, v = 0; const t = durgun ? 0 : Math.max(sn - 1.4, 0) / 2; // yarı hız
  if (faz === "kayar") { const q = Math.min(t, 2.1); L = 280 - d.a * q * q / 2 * M; v = q < 2.1 && t > 0 ? -1 : 0; }
  if (faz === "yukari") { const v0 = 8, tc = v0 / d.cikis, tepe = v0 * v0 / (2 * d.cikis); if (t < tc) { L = 95 + (v0 * t - d.cikis * t * t / 2) * M; v = 1; } else { const q = t - tc; L = 95 + Math.max(tepe - d.a * q * q / 2, 0) * M; v = tepe - d.a * q * q / 2 > 0 ? -1 : 0; } if (durgun) { L = 150; v = 1; } }
  const [tx, ty] = P(EL, 0); zeminCizgi(ctx, [EX, EY], [tx, ty]); kalem(ctx, [[EX, EY], [tx, EY], [tx, ty]], alfaRenk(TC.cizgi, 0.7), 1.8);
  ctx.beginPath(); ctx.arc(EX, EY, 52, -TH, 0); tebesirCiz(ctx, TC.cizgi, 1.8); etiket(ctx, "37°", EX + 80, EY - 20, TC.cizgi);
  const [x, y] = P(L, 26), S = 0.85, q = akici(sn / 0.9); kutle(ctx, x, y, -TH, 70, 52);
  if (faz === "bilesen") {
    kuvvet(ctx, x, y, 0, 100 * S, "*m*·*g*", TC.kuvvet, [0, 0], q); const b = evre(sn, 0.9, 1.7);
    if (b > 0) { kuvvet(ctx, x, y, -d.p * S * c, d.p * S * s, "60", TC.ivme, [-6, 0], b); kuvvet(ctx, x, y, d.N * S * s, d.N * S * c, "80", TC.ivme, [8, 0], b); kalem(ctx, [[x - d.p * S * c, y + d.p * S * s], [x, y + 100 * S], [x + d.N * S * s, y + d.N * S * c]], alfaRenk(TC.cizgi, 0.5), 1.1, { kesik: [4, 4], oran: b }); }
    kuvvet(ctx, x, y, -d.N * S * s, -d.N * S * c, "*N*", TC.konum, [0, 0], evre(sn, 1.6, 2.2));
  } else {
    kuvvet(ctx, x, y, -d.N * S * 0.8 * s, -d.N * S * 0.8 * c, "*N*", TC.konum); const [ax, ay] = P(L - 38, 14), [bx, by] = P(L + 38, 14);
    kuvvet(ctx, ax, ay, -60 * S * c, 60 * S * s, "60", TC.ivme, [0, -12]);
    const yn = faz === "yukari" && v > 0 ? -1 : 1, f = d.f * S; if (yn > 0) kuvvet(ctx, bx, by, f * c, -f * s, "*f*", TC.surtunme, [0, 14]); else { const [gx, gy] = P(L - 38, 40); kuvvet(ctx, gx, gy, -f * c, f * s, "*f*", TC.surtunme, [-4, -12]); }
    if (v) { const [hx, hy] = P(L + 52, 62); ok(ctx, hx - v * 24 * c, hy + v * 24 * s, hx + v * 24 * c, hy - v * 24 * s, TC.hiz, 3.4); }
  }
  const R = { bilesen: ["Bileşenler", [["*m*·*g* = " + N_(100), TC.kuvvet], ["*m*·*g*·sin 37°", TC.ivme], ["= " + N_(60), TC.ivme], ["*N* = *m*·*g*·cos 37°", TC.konum], ["= " + N_(80), TC.konum]]],
    durur: ["*k* = 0,8", [["*k*·*N* = " + N_(64), TC.surtunme], ["60 < 64: durur", TC.cizgi], ["*f* = " + N_(60), TC.surtunme], ["net kuvvet 0", TC.cizgi]]],
    kayar: ["*k* = 0,5", [["*k*·*N* = " + N_(40), TC.surtunme], ["60 > 40: kayar", TC.cizgi], ["*a* = (60 − 40)/10", TC.ivme], ["*a* = " + nicelikTR(2, "m/s²", 0), TC.ivme]]],
    yukari: ["*k* = 0,5", [["Çıkarken:", TC.hiz], ["*a* = (60 + 40)/10", TC.ivme], ["= " + nicelikTR(10, "m/s²", 0), TC.ivme], ["İnerken:", TC.hiz], ["*a* = (60 − 40)/10", TC.ivme], ["= " + nicelikTR(2, "m/s²", 0), TC.ivme]]] }[faz];
  pano(ctx, R[0], R[1], sn - 0.4);
}

// ---------- Düşey düzlem (duvar) ----------
function duseyCiz(ctx, faz, sn, durgun) {
  const m = 2, k = 0.5, F = { durur: 60, cok: 80, kayar: 30, sinir: 40 }[faz], d = dusey(m, k, F), t = durgun ? 0 : Math.max(sn - 1.6, 0), X = 262, S = 1.5, x = X - 37, y = 150 + Math.min(d.a * t * t / 2 * 30, 85), q = akici(sn / 0.8);
  zeminCizgi(ctx, [X, 376], [X, 20], 1); kutle(ctx, x, y, 0, 72, 72);
  const uc = x - 38, L = F * S * q; ok(ctx, uc - L - 4, y, uc - 2, y, TC.kuvvet, 4.4); etiket(ctx, "*F*", uc - L / 2, y - 18, TC.kuvvet);
  kuvvet(ctx, X + 34, y + 20, -F * 0.42 - 34 + 20, 0, "", TC.konum); etiket(ctx, "*N*", X + 52, y + 20, TC.konum);
  kuvvet(ctx, x, y + 38, 0, d.w * 2.6, "*m*·*g*", TC.kuvvet); saydam(ctx, evre(sn, 0.6, 1.2), () => kuvvet(ctx, X - 8, y - 38, 0, -d.f * 2.6, "*f*", TC.surtunme, [-16, 12]));
  const R = { durur: ["*F* = " + N_(60), [["*N* = *F* = " + N_(60), TC.konum], ["*k*·*N* = " + N_(30), TC.surtunme], ["*m*·*g* = " + N_(20), TC.kuvvet], ["20 < 30: durur", TC.cizgi], ["*f* = *m*·*g* = " + N_(20), TC.surtunme]]],
    cok: ["*F* = " + N_(80), [["*N* = " + N_(80), TC.konum], ["*k*·*N* = " + N_(40), TC.surtunme], ["*f* yine " + N_(20), TC.surtunme], ["Sınır büyür,", TC.cizgi], ["*f* büyümez", TC.cizgi]]],
    kayar: ["*F* = " + N_(30), [["*k*·*N* = " + N_(15), TC.surtunme], ["20 > 15: kayar", TC.cizgi], ["*a* = (20 − 15)/2", TC.ivme], ["= " + nicelikTR(2.5, "m/s²", 1), TC.ivme]]],
    sinir: ["Düşmemesi için", [["*k*·*F* = *m*·*g*", TC.surtunme], ["*F* = 20 / 0,5", TC.kuvvet], ["*F* = " + N_(40), TC.kuvvet], ["en az", TC.cizgi]]] }[faz];
  pano(ctx, R[0], R[1], sn - 0.4);
}

const CIZ = { yatay: yatayCiz, egik: egikCiz, dusey: duseyCiz };
/** ortam yoksa (hareketi azaltılmış görünüm) cisim durgun, yazılar tam çizilir. */
export const cizici = (tur, ilk) => (ctx, w, h, kare, baslangic, ortam) => {
  const durgun = ortam == null, sn = durgun ? 99 : kare.gecen;
  zemin(ctx, w, h, kare.faz === ilk && !durgun ? Math.min(sn / 1, 1) : 1); CIZ[tur](ctx, kare.faz, sn, durgun);
};
