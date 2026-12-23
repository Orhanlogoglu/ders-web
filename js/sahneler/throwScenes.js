// Atış anlatımları (11. sınıf, İki Boyutta Sabit İvmeli Hareket; web'e özel, 2026-12-23): `rangeAngles`, `heightLaunch`, `vehicleThrow`, `inclineThrow`.
// Kaydırıcılı simülasyonların yerine geçti. Hava direnci yok, g = 10 m/s²; sin 37° = 0,6, cos 37° = 0,8 alınır.
import { TC, zemin, kalem, ok, kutu, top, etiket, yaz, saydam, alfaRenk, evre, akici, yorunge, yerCizgisi, tebesirCiz, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { nicelikTR, sayiTR } from "../anim/cizim.js";

const G = 10, N = (v, b, o = 0) => nicelikTR(v, b, o);
const SC = { 37: [0.6, 0.8], 53: [0.8, 0.6] }, sc = (a) => SC[a] ?? [Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)];
// ---------- Fizik ----------
export const atis = (v, a, h = 0) => { const [s, c] = sc(a), vx = v * c, vy = v * s, T = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; return { vx, vy, h, T, R: vx * T, H: h + vy * vy / (2 * G), yer: (t) => [vx * t, h + vy * t - G * t * t / 2] }; };

const yol = (a, P, t0, t1, n = 48) => Array.from({ length: n + 1 }, (_, i) => P(...a.yer(t0 + (t1 - t0) * i / n)));
function panel(ctx, p, baslik, satirlar, q) {
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fillRect(p.x, p.y, p.w, p.h); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 1.2);
  yaz(ctx, baslik, p.x + 12, p.y + 24, { ag: 700, renk: TC.cizgi });
  satirlar.forEach(([m, renk], i) => saydam(ctx, evre(q, i * 0.35, 0.4 + i * 0.35), () => yaz(ctx, m, p.x + 12, p.y + 62 + i * 35, { ag: 700, renk })));
}

// ---------- Menzil ve atış açısı ----------
const RENK = { 15: TC.surtunme, 30: TC.hiz, 45: TC.konum, 60: TC.hiz, 75: TC.surtunme };
function menzilCiz(ctx, faz, sn, durgun) {
  if (faz === "karsilasma") return karsilasmaCiz(ctx, sn, durgun);
  const O = [26, 350], M = 12.6, P = (x, y) => [O[0] + x * M, O[1] - y * M]; yerCizgisi(ctx, 14, 571, O[1]);
  if (faz === "tumler") {
    for (const [a, renk, ux, uy] of [[37, TC.hiz, 250, -16], [53, TC.konum, 250, -16]]) {
      const k = atis(20, a), t = Math.min(Math.max(sn - 0.4, 0), k.T); yorunge(ctx, yol(k, P, 0, k.T), t > 0 ? yol(k, P, 0, t) : [], renk); top(ctx, ...P(...k.yer(t)), 9);
      const [tx, ty] = P(k.R / 2, k.H); saydam(ctx, evre(sn, 0.4 + k.T, 1 + k.T), () => { etiket(ctx, `${a}°: ${N(k.H, "m", 1)} yükseğe, ${N(k.T, "s", 1)}`, tx, ty - 20, renk); });
    }
    saydam(ctx, evre(sn, 3.6, 4.2), () => { olcuYatay(ctx, O[1] + 14, O[0], O[0] + 38.4 * M, TC.cizgi); etiket(ctx, `ikisi de ${N(38.4, "m", 1)}`, O[0] + 19.2 * M, O[1] + 28, TC.cizgi); });
    yaz(ctx, "37° + 53° = 90°", 26, 30, { ag: 700, renk: TC.cizgi }); return;
  }
  const neden = faz === "neden", L = neden ? [15, 45, 75] : [15, 75, 30, 60, 45];
  L.forEach((a, i) => {
    const k = atis(20, a), bas = neden ? 0.3 : 0.3 + i * 0.9, t = Math.min(Math.max((sn - bas) * (neden ? 1 : 2.4), 0), k.T), r = RENK[a]; if (sn < bas) return;
    yorunge(ctx, yol(k, P, 0, k.T), t > 0 ? yol(k, P, 0, t) : [], r); if (neden || t < k.T || a === 45) top(ctx, ...P(...k.yer(t)), 8);
    if (!neden) saydam(ctx, evre(sn, bas + 0.3, bas + 0.9), () => { const q = { 15: 0.62, 30: 0.5, 45: 0.5, 60: 0.5, 75: 0.5 }[a], [x, y] = P(...k.yer(k.T * q)); etiket(ctx, `${a}°`, x + (a === 15 ? 6 : 0), y - (a === 15 ? 14 : 16), r); });
  });
  yaz(ctx, "*v*₀ = " + N(20, "m/s"), 26, 30, { ag: 700, renk: TC.cizgi });
  if (!neden) saydam(ctx, evre(sn, 5, 5.8), () => { for (const [R, m, r] of [[20, "15° ve 75°", TC.surtunme], [34.6, "30° ve 60°", TC.hiz], [40, "45°", TC.konum]]) { const [x] = P(R, 0); etiket(ctx, `${N(R, "m", R % 1 ? 1 : 0)}`, x, O[1] + 26, r); } });
  else saydam(ctx, evre(sn, 0.8, 1.6), () => { const s = [["15°: hızlı, erken düşer", TC.surtunme], [`${sayiTR(19.3, 1)} · ${sayiTR(1.04, 2)} ≈ ${N(20, "m")}`, TC.surtunme], ["75°: yavaş, geç düşer", TC.surtunme], [`${sayiTR(5.2, 1)} · ${sayiTR(3.86, 2)} ≈ ${N(20, "m")}`, TC.surtunme], ["45°: ikisinin dengesi", TC.konum], [`${sayiTR(14.1, 1)} · ${sayiTR(2.83, 2)} ≈ ${N(40, "m")}`, TC.konum]]; s.forEach(([m, r], i) => yaz(ctx, m, 338, 34 + i * 25, { ag: 700, renk: r })); });
}
function karsilasmaCiz(ctx, sn, durgun) {
  const O = [50, 350], M = 24, P = (x, y) => [O[0] + x * M, O[1] - y * M], k = atis(20, 37), t = durgun ? 1 : Math.min(Math.max((sn - 1.6) / 4, 0), 1), d = 5 * t * t, [x, y] = k.yer(t);
  yerCizgisi(ctx, 14, 571, O[1]); kalem(ctx, [P(0, 0), P(17.4, 13.05)], alfaRenk(TC.cizgi, 0.7), 1.6, { kesik: [7, 5], oran: durgun ? 1 : evre(sn, 0.2, 1.4) }); etiket(ctx, "yer çekimi olmasa", ...P(5.2, 6.4), TC.cizgi);
  for (const q of [0.25, 0.5, 0.75, 1]) if (t >= q - 1e-6) { const [a, b] = k.yer(q); kalem(ctx, [P(a, b), P(a, b + 5 * q * q)], alfaRenk(TC.ivme, 0.8), 1.8); }
  yorunge(ctx, yol(k, P, 0, 1.6), t > 0 ? yol(k, P, 0, t) : [], TC.hiz); kalem(ctx, [P(16, 12), P(16, 12 - d)], TC.konum, 2);
  ctx.beginPath(); ctx.arc(...P(16, 12), 11, 0, 7); tebesirCiz(ctx, alfaRenk(TC.konum, 0.5), 1.4); top(ctx, ...P(x, y), 9); if (t < 1) { ctx.beginPath(); ctx.arc(...P(16, 12 - d), 11, 0, 7); tebesirCiz(ctx, TC.konum, 2.6); }
  if (t >= 1) saydam(ctx, durgun ? 1 : evre(sn, 5.6, 6.2), () => { olcuDusey(ctx, P(16, 0)[0] + 26, P(0, 12)[1], P(0, 7)[1], TC.ivme); etiket(ctx, "½·*g*·*t*² = " + N(5, "m"), P(16, 0)[0] + 36, P(0, 9.5)[1], TC.ivme, "leading"); etiket(ctx, "karşılaştılar: *t* = " + N(1, "s"), P(14, 0)[0], P(0, 5)[1], TC.konum); });
}

// ---------- Yüksekten açılı fırlatma: 8 m, 10 m/s, 37° ----------
function yuksekCiz(ctx, faz, sn, durgun) {
  const k = atis(10, 37, 8), O = [92, 350], M = 18.2, P = (x, y) => [O[0] + x * M, O[1] - y * M], q = akici(sn / 0.8);
  yerCizgisi(ctx, 14, 400, O[1]); kutu(ctx, 34, P(0, 8)[1], 58, 8 * M, { r: 1 }); olcuDusey(ctx, 22, P(0, 8)[1], O[1], TC.konum); etiket(ctx, N(8, "m"), 62, P(0, 4)[1], TC.konum);
  const t = faz === "bilesen" ? 0 : faz === "ucus" && !durgun ? Math.min(Math.max((sn - 0.3) / 2, 0), k.T) : k.T, [x, y] = P(...k.yer(t)), tum = yol(k, P, 0, k.T);
  if (faz !== "bilesen") { yorunge(ctx, tum, t > 0 ? yol(k, P, 0, t) : [], TC.cizgi); for (let i = 0; i * 0.2 <= t + 1e-6; i++) { ctx.beginPath(); ctx.arc(...P(...k.yer(i * 0.2)), 5, 0, 7); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.6), 1.2); } }
  if (faz === "karsilastir") { const a = atis(10, 37), z = durgun ? a.T : Math.min(Math.max((sn - 0.5) / 2, 0), a.T); yorunge(ctx, yol(a, P, 0, a.T), z > 0 ? yol(a, P, 0, z) : [], TC.konum); top(ctx, ...P(...a.yer(z)), 8); etiket(ctx, N(9.6, "m", 1), P(9.6, 0)[0], O[1] + 24, TC.konum); etiket(ctx, N(16, "m"), P(16, 0)[0], O[1] + 24, TC.cizgi); }
  top(ctx, x, y, 9); const V = 7.2, vy = k.vy - G * t;
  if (faz === "bilesen") { ok(ctx, x, y, x + 10 * 0.8 * V * q, y - 10 * 0.6 * V * q, TC.cizgi, 3.6); etiket(ctx, N(10, "m/s"), x + 78, y - 60, TC.cizgi); saydam(ctx, evre(sn, 0.9, 1.6), () => { ok(ctx, x, y, x + 8 * V, y, TC.hiz, 3.6); ok(ctx, x, y, x, y - 6 * V, TC.ivme, 3.6); etiket(ctx, "8", x + 34, y + 18, TC.hiz); etiket(ctx, "6", x - 14, y - 28, TC.ivme); }); }
  if (faz === "ucus" && t < k.T) { ok(ctx, x, y, x + 8 * V * 0.8, y, TC.hiz, 3.4); if (Math.abs(vy) > 0.5) ok(ctx, x, y, x, y - vy * V * 0.8, TC.ivme, 3.4); }
  if (faz === "sure") saydam(ctx, evre(sn, 0.2, 0.9), () => { const [tx, ty] = P(...k.yer(0.6)); kalem(ctx, [[tx, ty], [tx, O[1]]], alfaRenk(TC.cizgi, 0.5), 1.4, { kesik: [5, 4] }); top(ctx, tx, ty, 8, 0.6); etiket(ctx, "tepe", tx, ty - 20, TC.cizgi); etiket(ctx, N(9.8, "m", 1), tx + 34, (ty + O[1]) / 2, TC.ivme); });
  const R = { bilesen: ["Bileşenler", [["yatay 10·0,8", TC.hiz], ["= " + N(8, "m/s"), TC.hiz], ["düşey 10·0,6", TC.ivme], ["= " + N(6, "m/s"), TC.ivme]]],
    ucus: ["Uçuş", [["*t* = " + N(t, "s", 1), TC.cizgi], ["*v*ₓ = " + N(8, "m/s"), TC.hiz], ["*v*ᵧ = " + N(Math.round(vy * 10) / 10 || 0, "m/s", 0), TC.ivme], ["*x* = " + N(8 * t, "m", 1), TC.konum]]],
    sure: ["Süreyi bölelim", [["çıkış: 6/10", TC.ivme], ["= " + N(0.6, "s", 1), TC.ivme], ["iniş: 9,8 = 5·*t*²", TC.ivme], ["*t* = " + N(1.4, "s", 1), TC.ivme], ["toplam " + N(2, "s"), TC.cizgi], ["*x* = 8·2 = " + N(16, "m"), TC.konum]]],
    karsilastir: ["Yerden atılsa", [[N(1.2, "s", 1) + ", " + N(9.6, "m", 1), TC.konum], ["Yüksekten", TC.cizgi], [N(2, "s") + ", " + N(16, "m"), TC.cizgi]]] }[faz];
  panel(ctx, { x: 408, y: 14, w: 163, h: 290 }, R[0], R[1], faz === "ucus" ? 9 : sn - 0.4);
}

// ---------- Hareket eden araçtan fırlatma: 4 m/s, yukarı 5 m/s, T = 1 s ----------
/** Kaykaydaki kişi; (x, y): atan el. */
export function kaykayci(ctx, x, y, zeminY, donus = 0) {
  const gx = x - 26, ty = zeminY - 22; kutu(ctx, gx - 34, ty, 76, 7, { r: 3 }); for (const d of [-22, 30]) { ctx.beginPath(); ctx.arc(gx + d, zeminY - 8, 7.5, 0, 7); tebesirCiz(ctx, TC.cizgi, 2); kalem(ctx, [[gx + d, zeminY - 8], [gx + d + 6 * Math.cos(donus), zeminY - 8 + 6 * Math.sin(donus)]], TC.cizgi, 1.4); }
  kalem(ctx, [[gx - 8, ty], [gx, ty - 32], [gx + 10, ty]], TC.cizgi, 3); kalem(ctx, [[gx, ty - 32], [gx, ty - 66]], TC.cizgi, 3); kalem(ctx, [[gx, ty - 58], [gx + 12, ty - 44], [x, y + 10]], TC.cizgi, 2.6); ctx.beginPath(); ctx.arc(gx, ty - 77, 10, 0, 7); tebesirCiz(ctx, TC.cizgi, 2.4);
}
function aracCiz(ctx, faz, sn, durgun) {
  const ZY = 344, HY = 268, M = 72, ali = faz === "ali", iv = faz === "hizlan" ? 2 : faz === "yavas" ? -2 : 0, t = durgun ? 1 : Math.min(Math.max((sn - 0.8) / 3.2, 0), 1);
  const X0 = ali ? 292 : 100, ax = X0 + (ali ? 0 : (4 * t + iv * t * t / 2) * M), bx = X0 + (ali ? 0 : 4 * t * M), by = HY - (5 * t - 5 * t * t) * M;
  yerCizgisi(ctx, 14, 571, ZY); if (ali) for (let i = -1; i < 10; i++) { const x = 60 * i + 60 - (4 * t * M) % 60; if (x > 14 && x < 571) kalem(ctx, [[x, ZY + 4], [x, ZY + 16]], TC.cizgi, 2); }
  const tum = Array.from({ length: 41 }, (_, i) => { const z = i / 40; return [X0 + (ali ? 0 : 4 * z * M), HY - (5 * z - 5 * z * z) * M]; });
  yorunge(ctx, tum, tum.slice(0, Math.max(Math.round(t * 40) + 1, 1)), TC.konum); if (!ali && t > 0) saydam(ctx, 0.3, () => kaykayci(ctx, X0, HY, ZY));
  kaykayci(ctx, ax, HY, ZY, (ax - X0) / 7.5); top(ctx, bx, by, 9); const vy = 5 - 10 * t;
  if (t < 1) { if (!ali) ok(ctx, bx, by, bx + 48, by, TC.hiz, 3.4); if (Math.abs(vy) > 0.4) ok(ctx, bx, by, bx, by - vy * 11, TC.ivme, 3.4); if (!ali && !iv) ok(ctx, ax - 26, ZY - 128, ax + 22, ZY - 128, TC.hiz, 3.4); }
  yaz(ctx, { yer: "Yerdeki gözlemci", ali: "Ali'nin gözünden", hizlan: "Kaykay hızlanıyor: " + N(2, "m/s²"), yavas: "Kaykay yavaşlıyor: " + N(2, "m/s²") }[faz], 26, 32, { ag: 700, renk: TC.cizgi });
  yaz(ctx, "*t* = " + N(t, "s", 1), 26, 64, { ag: 700, renk: TC.konum });
  if (t >= 1) saydam(ctx, durgun ? 1 : evre(sn, 4, 4.6), () => {
    if (faz === "yer") { olcuYatay(ctx, ZY + 16, X0, bx, TC.hiz); etiket(ctx, "top da Ali de " + N(4, "m"), (X0 + bx) / 2, ZY + 32, TC.hiz); }
    if (ali) etiket(ctx, "düz çıkar, düz iner", X0 + 110, 150, TC.konum);
    if (iv) { olcuYatay(ctx, HY + 24, Math.min(ax, bx), Math.max(ax, bx), TC.ivme); etiket(ctx, N(1, "m") + (iv > 0 ? " arkaya" : " öne"), (ax + bx) / 2, ZY + 32, TC.ivme); }
  });
}

// ---------- Eğik düzleme atış: 37°, yatay 10 m/s ----------
function egikCiz(ctx, faz, sn, durgun) {
  const O = [40, 74], M = 20.5, P = (x, y) => [O[0] + x * M, O[1] + y * M], T = 1.5, q = akici(sn / 0.8), t = faz === "eksen" ? 0 : faz === "ucus" && !durgun ? Math.min(Math.max((sn - 0.4) / 2.6, 0), T) : T;
  const yer = (z) => P(10 * z, 5 * z * z), L = P(15, 11.25), U = P(16.4, 12.3); kalem(ctx, [O, [O[0], U[1]], U], alfaRenk(TC.cizgi, 0.6), 1.8); kalem(ctx, [O, U], TC.cizgi, 2.6);
  for (let i = 1; i < 30; i++) { const x = O[0] + (U[0] - O[0]) * i / 30, y = O[1] + (U[1] - O[1]) * i / 30; kalem(ctx, [[x, y], [x - 9, y + 4]], alfaRenk(TC.cizgi, 0.45), 1); }
  ctx.beginPath(); ctx.arc(...U, 48, Math.PI, Math.PI + Math.atan(0.75)); tebesirCiz(ctx, TC.cizgi, 1.6); etiket(ctx, "37°", U[0] - 72, U[1] - 20, TC.cizgi); etiket(ctx, "K", O[0] - 16, O[1] - 12, TC.konum);
  const tum = Array.from({ length: 49 }, (_, i) => yer(T * i / 48)); if (faz !== "eksen") yorunge(ctx, tum, t > 0 ? Array.from({ length: 49 }, (_, i) => yer(t * i / 48)) : [], TC.cizgi); const [x, y] = yer(t);
  if (faz === "eksen") {
    ok(ctx, ...O, O[0] + 100 * q, O[1], TC.cizgi, 3.6); etiket(ctx, N(10, "m/s"), O[0] + 128, O[1] - 16, TC.cizgi);
    saydam(ctx, evre(sn, 0.9, 1.6), () => { ok(ctx, ...O, O[0] + 64, O[1] + 48, TC.hiz, 3.6); ok(ctx, ...O, O[0] + 36, O[1] - 48, TC.hiz, 3.6); etiket(ctx, "8", O[0] + 82, O[1] + 40, TC.hiz); etiket(ctx, "6", O[0] + 48, O[1] - 52, TC.hiz); });
    const C = P(12.2, 3.2); saydam(ctx, evre(sn, 1.8, 2.5), () => { ok(ctx, ...C, C[0], C[1] + 90, TC.kuvvet, 3.6); etiket(ctx, "*g*", C[0] + 14, C[1] + 98, TC.kuvvet); ok(ctx, ...C, C[0] + 43, C[1] + 32, TC.ivme, 3.4); ok(ctx, ...C, C[0] - 43, C[1] + 58, TC.ivme, 3.4); etiket(ctx, "6", C[0] + 56, C[1] + 34, TC.ivme); etiket(ctx, "8", C[0] - 55, C[1] + 62, TC.ivme); });
  } else etiket(ctx, "L", L[0] + 16, L[1] - 14, TC.konum);
  if (faz === "dik" || faz === "boyunca") { const z = durgun ? 0.75 : Math.min(Math.max((sn - 0.4) / 2.6, 0), T), [a, b] = yer(z), boy = 8 * z + 3 * z * z, [c, d] = P(boy * 0.8, boy * 0.6); kalem(ctx, [[a, b], [c, d]], TC.ivme, 2.2, { kesik: [5, 4] }); kalem(ctx, [O, [c, d]], TC.hiz, faz === "boyunca" ? 5 : 2); top(ctx, a, b, 9); ctx.beginPath(); ctx.arc(c, d, 5, 0, 7); ctx.fillStyle = TC.hiz; ctx.fill(); } else top(ctx, x, y, 9);
  if (faz === "boyunca") etiket(ctx, "KL = " + N(18.75, "m", 2), P(4.6, 6.6)[0], P(4.6, 6.6)[1], TC.hiz);
  const R = { eksen: ["Eğik eksenler", [["Hız: boyunca 8,", TC.hiz], ["dik " + N(6, "m/s"), TC.hiz], ["İvme: boyunca 6,", TC.ivme], ["dik " + N(8, "m/s²"), TC.ivme]]],
    ucus: ["Uçuş", [["*t* = " + N(t, "s", 1), TC.cizgi], ["L'de düzleme", TC.konum], ["çarpar", TC.konum]]],
    dik: ["Düzleme dik", [["6'dan 0'a: 6/8 s", TC.ivme], ["geri dönüş aynı", TC.ivme], ["*t* = 2·6/8", TC.cizgi], ["= " + N(1.5, "s", 1), TC.cizgi]]],
    boyunca: ["Düzlem boyunca", [["8·1,5 = " + N(12, "m"), TC.hiz], ["½·6·1,5²", TC.ivme], ["= " + N(6.75, "m", 2), TC.ivme], ["toplam 18,75 m", TC.konum]]] }[faz];
  panel(ctx, { x: 388, y: 14, w: 183, h: 200 }, R[0], R[1], faz === "ucus" ? 9 : sn - 0.4);
}

const CIZ = { menzil: menzilCiz, yuksek: yuksekCiz, arac: aracCiz, egik: egikCiz };
export const cizici = (tur, ilk) => (ctx, w, h, kare, baslangic, ortam) => {
  const durgun = ortam == null, sn = durgun ? 99 : kare.gecen; zemin(ctx, w, h, kare.faz === ilk && !durgun ? Math.min(sn, 1) : 1); CIZ[tur](ctx, kare.faz, sn, durgun);
};
