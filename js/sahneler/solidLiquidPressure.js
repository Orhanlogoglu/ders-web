// `solidLiquidPressure` sahnesi (9. sınıf Akışkanlar, "Sıvılarda Basınç": katı ve sıvı basıncında ortak bağıntı P = F/A).
// Swift: FizikKit/.../Animations/SolidLiquidPressure.swift (model) + FizikDers/.../Views/Animations/SolidLiquidPressureView.swift (çizim).
// Birebir taşıma: 585×395'te u = 1; yükseklik oranları h ile çarpılır.
import { RENK, yumusat, sinirla, yaziGenisligi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, zenginYazi } from "../anim/cizim.js";

// ---------- Model (SolidLiquidPressure.swift) ----------
const BOY_CARPANI = 2, ALAN_CARPANI = 2;
const GOVDE_GEN = 0.5, GOVDE_YUK = 0.5, BASLIK_GEN = 1.5, BASLIK_YUK = 0.5, PIRAMIT_TABAN = 1.5, PIRAMIT_YUK = 1.0;
const T_HACIM = GOVDE_GEN * GOVDE_YUK + BASLIK_GEN * BASLIK_YUK;
const PIRAMIT_HACIM = 0.5 * PIRAMIT_TABAN * PIRAMIT_YUK;
const T_ORAN = T_HACIM / GOVDE_GEN, PIRAMIT_ORAN = PIRAMIT_HACIM / PIRAMIT_TABAN;
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

/** Kap genişliği (taban 1): tabandan ağıza 0…1. */
const KAPLAR = ["narrowTop", "cylinder", "wideTop"];
function kapGenisligi(kap, y) {
  if (kap === "cylinder") return 1;
  const ust = kap === "narrowTop" ? 0.4 : 1.8;
  const t = sinirla((y - 0.3) / 0.7);
  return 1 + (ust - 1) * t;
}

/** SolidLiquidPressure.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = (() => { let t = 0; kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; }); if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration; return t; })();
  const saat = ortam ?? zaman;
  const a = kare.ilerleme("prism"), b = kare.ilerleme("prismDouble"), c = kare.ilerleme("irregular"), d = kare.ilerleme("liquid"), e = kare.ilerleme("liquidForce"), f = kare.ilerleme("compare");
  const h = 1 + (BOY_CARPANI - 1) * pencere(b, 0.05, 0.4), alan = 1 + (ALAN_CARPANI - 1) * pencere(b, 0.55, 0.9);
  const belir = (p) => pencere(p, 0.1, 0.3), ayril = (p) => pencere(p, 0, 0.1);
  return {
    time: zaman, wave: 2 * Math.PI * saat / 2.4,
    prismAlpha: pencere(a, 0, 0.15) * (1 - ayril(c)), irregularAlpha: belir(c) * (1 - ayril(d)),
    liquidAlpha: belir(d) * (1 - ayril(f)), compareAlpha: belir(f),
    gArrow: pencere(a, 0.15, 0.35), relG: pencere(a, 0.3, 0.5), relPA: pencere(a, 0.5, 0.7), relP: pencere(a, 0.7, 0.85),
    pArrows: pencere(a, 0.55, 0.75), relNote: pencere(a, 0.85, 1), relVisible: 1 - pencere(b, 0, 0.1), factors: pencere(b, 0.05, 0.2),
    hFactor: h, areaFactor: alan, weightFactor: h * alan, pressureFactor: h,
    irregularArrows: pencere(c, 0.35, 0.6), irregularNote: pencere(c, 0.65, 0.9),
    fill: pencere(d, 0.25, 0.55), depthMark: pencere(d, 0.55, 0.7), liquidP: pencere(d, 0.7, 0.9),
    liquidF: pencere(e, 0.05, 0.4), liquidNote: pencere(e, 0.5, 0.8),
    compareTitle: pencere(f, 0.1, 0.25), columns: [pencere(f, 0.2, 0.4), pencere(f, 0.4, 0.6), pencere(f, 0.6, 0.8)],
  };
}

// ---------- Çizim (SolidLiquidPressureView.swift) ----------
const C = { suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2", zeminUst: "#D3D8DD", zeminAlt: "#A3ABB4", vurgu: RENK.vurgu };
const BIRIM_GEN = 84, BIRIM_YUK = 80, ZEMIN_YUK = 64, AGIRLIK_BIRIM = 18, BASINC_BIRIM = 24, KAP_DERINLIK = 110, KAP_DUVAR = 126, SATIR = 24;

function yerlesim(w, h) {
  const zeminUst = 0.68 * h, zeminAlt = zeminUst + ZEMIN_YUK;
  return { w, h, zeminUst, zeminAlt, row1: zeminAlt + 6 + SATIR / 2, not: h - 4 - SATIR / 2, x: (f) => f * w, y: (f) => f * h };
}
function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
/** Swift `put`: *eğik* simgeli yazı; anchor "center" | "leading" | "trailing". */
function koy(ctx, metin, x, y, hiza, renk, kalin = true, opaklik = 1) {
  const a = yumusat(opaklik);
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a;
  zenginYazi(ctx, metin, x, y, { boyut: 20, kalin, renk, hiza: hiza === "leading" ? "left" : hiza === "trailing" ? "right" : "center", taban: "middle" });
  ctx.restore();
}
function zenginGenislik(ctx, metin) {
  let t = 0;
  for (const p of String(metin).split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2;
    ctx.font = `${i ? "italic " : ""}bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
    t += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return t;
}
function kagitKart(ctx, x, y, w, h, r) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = RENK.kagit; ctx.fill(); ctx.restore();
}

function zeminCiz(ctx, L) {
  ctx.fillStyle = dikeyGrad(ctx, L.zeminUst, L.zeminAlt, C.zeminUst, C.zeminAlt); ctx.fillRect(0, L.zeminUst, L.w, L.zeminAlt - L.zeminUst);
  ctx.beginPath(); ctx.moveTo(0, L.zeminUst); ctx.lineTo(L.w, L.zeminUst); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.6; ctx.lineCap = "butt"; ctx.stroke();
}
/** Çelik cisim: yol çizici + sınır kutusunun üst/alt y'si. */
function katiCiz(ctx, yol, ustY, altY) {
  yol(); ctx.fillStyle = dikeyGrad(ctx, ustY, altY, RENK.celikUst, RENK.celikAlt); ctx.fill();
  yol(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
}
const cokgen = (ctx, n) => { ctx.beginPath(); n.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
function asagiOk(ctx, x, y, uzunluk, renk, kalinlik = 4) { ok(ctx, x, y, x, y + uzunluk, { renk, kalinlik }); }
function olcu(ctx, a, b, renk) {
  ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b);
  const dikey = Math.abs(a[0] - b[0]) < 0.5;
  for (const p of [a, b]) {
    if (dikey) { ctx.moveTo(p[0] - 5, p[1]); ctx.lineTo(p[0] + 5, p[1]); } else { ctx.moveTo(p[0], p[1] - 5); ctx.lineTo(p[0], p[1] + 5); }
  }
  ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.stroke();
}
function carpanYazisi(v) {
  const r = Math.round(v * 10) / 10;
  if (Math.abs(r - Math.round(r)) < 0.001) return String(Math.round(r));
  return String(r).replace(".", ",");
}

function prizmaCiz(ctx, L, d) {
  const ink = RENK.ink, cx = L.x(0.27), gen = BIRIM_GEN * d.areaFactor, yuk = BIRIM_YUK * d.hFactor;
  const sol = cx - gen / 2, ust = L.zeminUst - yuk;
  zeminCiz(ctx, L);
  katiCiz(ctx, () => yuvarlakDikdortgen(ctx, sol, ust, gen, yuk, 3), ust, ust + yuk);
  olcu(ctx, [sol - 16, ust], [sol - 16, L.zeminUst], ink);
  koy(ctx, "*h*", sol - 28, ust + yuk / 2, "trailing", ink);
  olcu(ctx, [sol, ust - 14], [sol + gen, ust - 14], ink);
  koy(ctx, "*A*", cx, ust - 14 - 6 - SATIR / 2, "center", ink);
  const orta = ust + yuk / 2, g = d.weightFactor * AGIRLIK_BIRIM * yumusat(d.gArrow);
  asagiOk(ctx, cx, orta, g, RENK.kuvvet);
  koy(ctx, "*G*", cx + 9, orta + g / 2, "leading", RENK.kuvvet, true, d.gArrow);
  const p = d.pressureFactor * BASINC_BIRIM * yumusat(d.pArrows);
  for (const k of [-0.3, 0, 0.3]) asagiOk(ctx, cx + k * gen, L.zeminUst + 3, p, C.vurgu);
  koy(ctx, "*P*", sol + gen + 10, L.zeminUst + 17, "leading", C.vurgu, true, d.pArrows);
  const sol2 = L.x(0.55), rel = d.relVisible;
  koy(ctx, "*G* = *d*·*A*·*h*·*g*", sol2, L.y(0.14), "leading", RENK.kuvvet, true, d.relG * rel);
  koy(ctx, "*P* = *G* / *A*", sol2, L.y(0.29), "leading", ink, true, d.relPA * rel);
  const kutuYazi = "*P* = *h*·*d*·*g*", kutuGen = zenginGenislik(ctx, kutuYazi), kutuA = d.relP * rel;
  if (kutuA > 0.003) {
    ctx.save(); ctx.globalAlpha *= yumusat(kutuA);
    const bx = sol2 - 8, by = L.y(0.44) - SATIR / 2 - 4, bw = kutuGen + 16, bh = SATIR + 8;
    yuvarlakDikdortgen(ctx, bx, by, bw, bh, 8); ctx.fillStyle = alfaRenk(C.vurgu, 0.13); ctx.fill();
    ctx.strokeStyle = C.vurgu; ctx.lineWidth = 2; ctx.stroke();
    zenginYazi(ctx, kutuYazi, sol2, L.y(0.44), { boyut: 20, kalin: true, renk: C.vurgu, hiza: "left", taban: "middle" });
    ctx.restore();
  }
  koy(ctx, "düzgün cisim için", sol2, L.y(0.44) + SATIR + 10, "leading", RENK.ikincilYazi, false, d.relNote * rel);
  const f = d.factors;
  koy(ctx, "*P* = *h*·*d*·*g*", sol2, L.y(0.12), "leading", C.vurgu, true, f);
  koy(ctx, "(*d* ve *g* sabit)", sol2, L.y(0.21), "leading", RENK.ikincilYazi, false, f);
  [["*h*", d.hFactor, ink], ["*A*", d.areaFactor, ink], ["*G*", d.weightFactor, RENK.kuvvet], ["*P*", d.pressureFactor, C.vurgu]].forEach((s, i) => {
    koy(ctx, `${s[0]}:  ×${carpanYazisi(s[1])}`, sol2, L.y(0.32 + 0.10 * i), "leading", s[2], true, f);
  });
}

function bozukCiz(ctx, L, d) {
  const ink = RENK.ink, taban = L.zeminUst, tx = L.x(0.28), px = L.x(0.66);
  zeminCiz(ctx, L);
  const govde = GOVDE_GEN * BIRIM_GEN / 2, baslik = BASLIK_GEN * BIRIM_GEN / 2, yari = BIRIM_YUK / 2;
  katiCiz(ctx, () => cokgen(ctx, [[tx - govde, taban], [tx - govde, taban - yari], [tx - baslik, taban - yari], [tx - baslik, taban - 2 * yari], [tx + baslik, taban - 2 * yari], [tx + baslik, taban - yari], [tx + govde, taban - yari], [tx + govde, taban]]), taban - 2 * yari, taban);
  const pir = PIRAMIT_TABAN * BIRIM_GEN / 2;
  katiCiz(ctx, () => cokgen(ctx, [[px - pir, taban], [px, taban - 2 * yari], [px + pir, taban]]), taban - 2 * yari, taban);
  const gT = T_HACIM * AGIRLIK_BIRIM;
  asagiOk(ctx, tx, taban - 2 * yari + 8, gT, RENK.kuvvet);
  koy(ctx, "*G*", tx + 9, taban - 2 * yari + 8 + gT / 2, "leading", RENK.kuvvet);
  const gP = PIRAMIT_HACIM * AGIRLIK_BIRIM;
  asagiOk(ctx, px, taban - 36, gP, RENK.kuvvet);
  koy(ctx, "*G*", px + 9, taban - 36 + gP / 2, "leading", RENK.kuvvet);
  const seviye = taban + BASINC_BIRIM + 3;
  ctx.beginPath(); ctx.moveTo(12, seviye); ctx.lineTo(L.w - 12, seviye); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
  koy(ctx, "*h*·*d*·*g*", L.w - 10, seviye - 14 - 2, "trailing", RENK.ikincilYazi, false, d.irregularArrows);
  const oklar = yumusat(d.irregularArrows);
  const lenT = T_ORAN * BASINC_BIRIM * oklar;
  for (const k of [-0.25, 0.25]) asagiOk(ctx, tx + k * 2 * govde, taban + 3, lenT, C.vurgu);
  const lenP = PIRAMIT_ORAN * BASINC_BIRIM * oklar;
  for (const k of [-0.3, 0, 0.3]) asagiOk(ctx, px + k * 2 * pir, taban + 3, lenP, C.vurgu);
  koy(ctx, "Aynı *h*, aynı *d*", L.w / 2, L.y(0.09), "center", ink);
  koy(ctx, "*P* = *F* / *A*,  *F* = *G*", L.w / 2, L.y(0.19), "center", ink, true, d.irregularArrows);
  koy(ctx, "*P* > *h*·*d*·*g*", tx, L.row1, "center", C.vurgu, true, d.irregularArrows);
  koy(ctx, "*P* < *h*·*d*·*g*", px, L.row1, "center", C.vurgu, true, d.irregularArrows);
  koy(ctx, "*h*·*d*·*g* yalnız düzgün cisimde.", L.w / 2, L.not, "center", ink, true, d.irregularNote);
}

function duvarNoktalari(kap, cx, taban, olcek, oran) {
  const adim = 12, sol = [], sag = [];
  for (let i = 0; i <= adim; i++) {
    const y = oran * i / adim, w = kapGenisligi(kap, Math.min(y, 1)) * BIRIM_GEN * olcek / 2, py = taban - y * KAP_DERINLIK * olcek;
    sol.push([cx - w, py]); sag.push([cx + w, py]);
  }
  return { sol, sag };
}

function kapCiz(ctx, L, kap, cx, dolum, dalga) {
  const taban = L.zeminUst, duvarOrani = KAP_DUVAR / KAP_DERINLIK, seviye = Math.max(dolum, 0.001);
  const su = duvarNoktalari(kap, cx, taban, 1, seviye);
  if (dolum > 0.003) {
    const yuzeyY = su.sol[su.sol.length - 1][1], xl = su.sol[su.sol.length - 1][0], xr = su.sag[su.sag.length - 1][0], n = 16;
    const yz = (i) => { const s = i / n; return [xl + (xr - xl) * s, yuzeyY + 1.2 * Math.sin(dalga + s * 5.5)]; };
    ctx.beginPath(); su.sol.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    for (let i = 0; i <= n; i++) ctx.lineTo(...yz(i));
    [...su.sag].reverse().forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath();
    ctx.fillStyle = dikeyGrad(ctx, yuzeyY, taban, C.suUst, C.suAlt); ctx.fill();
    ctx.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = yz(i); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.stroke();
  }
  const duvar = duvarNoktalari(kap, cx, taban, 1, duvarOrani);
  ctx.beginPath(); ctx.moveTo(...duvar.sol[duvar.sol.length - 1]);
  [...duvar.sol].reverse().forEach(([x, y]) => ctx.lineTo(x, y)); duvar.sag.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 4.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function sivCiz(ctx, L, d) {
  const ink = RENK.ink, merkezler = [L.x(0.18), L.x(0.5), L.x(0.82)];
  zeminCiz(ctx, L);
  KAPLAR.forEach((k, i) => kapCiz(ctx, L, k, merkezler[i], d.fill, d.wave));
  const yuzeyY = L.zeminUst - KAP_DERINLIK * d.fill;
  katman(ctx, d.depthMark, () => {
    ctx.beginPath(); ctx.moveTo(14, yuzeyY); ctx.lineTo(L.w - 14, yuzeyY);
    ctx.strokeStyle = alfaRenk(C.suCizgi, 0.75); ctx.lineWidth = 1.8; ctx.lineCap = "butt"; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
    olcu(ctx, [18, yuzeyY], [18, L.zeminUst], ink);
    zenginYazi(ctx, "*h*", 30, (yuzeyY + L.zeminUst) / 2, { boyut: 20, kalin: true, renk: ink, hiza: "left", taban: "middle" });
  });
  const p = 34 * yumusat(d.liquidP), fU = 52 * yumusat(d.liquidF);
  for (const cx of merkezler) {
    for (const k of [-0.3, 0, 0.3]) asagiOk(ctx, cx + k * BIRIM_GEN, L.zeminUst - 3 - p, p, C.vurgu);
    asagiOk(ctx, cx, L.zeminUst + 4, fU, RENK.kuvvet, 6);
    koy(ctx, "*F*", cx + 16, L.zeminUst + 26, "leading", RENK.kuvvet, true, d.liquidF);
    koy(ctx, "*P* = *h*·*d*·*g*", cx, L.row1, "center", C.vurgu, true, d.liquidP);
  }
  koy(ctx, "Aynı sıvı, aynı derinlik", L.w / 2, L.y(0.07), "center", ink, true, d.depthMark);
  koy(ctx, "Taban alanı *A* aynı", L.w / 2, L.y(0.17), "center", ink, true, d.liquidF);
  koy(ctx, "*F* = *P*·*A*: su miktarı farklı, *F* aynı", L.w / 2, L.not, "center", ink, true, d.liquidNote);
}

function ozetCiz(ctx, L, d) {
  const ink = RENK.ink;
  koy(ctx, "Ortak: *P* = *F* / *A*", L.w / 2, L.y(0.07), "center", C.vurgu, true, d.compareTitle);
  const merkezler = [L.x(0.17), L.x(0.5), L.x(0.83)], kartGen = L.x(0.32);
  const basliklar = ["Düzgün katı", "Bozuk katı", "Sıvı (taban)"], s1 = ["*P* = *h*·*d*·*g*", "*P* = *F* / *A*", "*P* = *h*·*d*·*g*"], s2 = ["*F* = *G*", "*F* = *G*", "*F* = *P*·*A*"];
  const zemin = L.y(0.40);
  for (let i = 0; i < 3; i++) {
    const a = d.columns[i];
    if (!(a > 0.003)) continue;
    ctx.save(); ctx.globalAlpha *= yumusat(a);
    const kx = merkezler[i] - kartGen / 2, ky = L.y(0.14), kh = L.y(0.95) - L.y(0.14), cx = merkezler[i];
    kagitKart(ctx, kx, ky, kartGen, kh, 12);
    ctx.beginPath(); ctx.moveTo(kx + 12, zemin); ctx.lineTo(kx + kartGen - 12, zemin); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.lineCap = "butt"; ctx.stroke();
    const s = 0.75;
    if (i === 0) {
      katiCiz(ctx, () => yuvarlakDikdortgen(ctx, cx - BIRIM_GEN * s / 2, zemin - BIRIM_YUK * s, BIRIM_GEN * s, BIRIM_YUK * s, 2), zemin - BIRIM_YUK * s, zemin);
    } else if (i === 1) {
      const govde = GOVDE_GEN * BIRIM_GEN * s / 2, baslik = BASLIK_GEN * BIRIM_GEN * s / 2, yari = BIRIM_YUK * s / 2;
      katiCiz(ctx, () => cokgen(ctx, [[cx - govde, zemin], [cx - govde, zemin - yari], [cx - baslik, zemin - yari], [cx - baslik, zemin - 2 * yari], [cx + baslik, zemin - 2 * yari], [cx + baslik, zemin - yari], [cx + govde, zemin - yari], [cx + govde, zemin]]), zemin - 2 * yari, zemin);
    } else {
      const w = duvarNoktalari("wideTop", cx, zemin, s, 1);
      cokgen(ctx, [...w.sol, ...[...w.sag].reverse()]); ctx.fillStyle = C.suAlt; ctx.fill(); ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 2; ctx.lineJoin = "miter"; ctx.stroke();
      const dis = duvarNoktalari("wideTop", cx, zemin, s, KAP_DUVAR / KAP_DERINLIK);
      ctx.beginPath(); ctx.moveTo(...dis.sol[dis.sol.length - 1]); [...dis.sol].reverse().forEach(([x, y]) => ctx.lineTo(x, y)); dis.sag.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.strokeStyle = ink; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
    zenginYazi(ctx, basliklar[i], cx, L.y(0.52), { boyut: 20, kalin: true, renk: ink, hiza: "center", taban: "middle" });
    zenginYazi(ctx, s1[i], cx, L.y(0.66), { boyut: 20, kalin: true, renk: C.vurgu, hiza: "center", taban: "middle" });
    zenginYazi(ctx, s2[i], cx, L.y(0.80), { boyut: 20, kalin: true, renk: i === 2 ? C.vurgu : RENK.kuvvet, hiza: "center", taban: "middle" });
    ctx.restore();
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  katman(ctx, d.prismAlpha, () => prizmaCiz(ctx, L, d));
  katman(ctx, d.irregularAlpha, () => bozukCiz(ctx, L, d));
  katman(ctx, d.liquidAlpha, () => sivCiz(ctx, L, d));
  katman(ctx, d.compareAlpha, () => ozetCiz(ctx, L, d));
  ctx.restore();
}

export const model = { durum, kapGenisligi, T_ORAN, PIRAMIT_ORAN };
