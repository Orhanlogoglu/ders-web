// `liquidPressureExperiment` sahnesi (9. sınıf Akışkanlar, "Sıvılarda Basınç": zarlı huni, U borusu, derinlik–basınç grafiği).
// Swift: FizikKit/.../Animations/LiquidPressureDemo.swift (model) + FizikDers/.../Views/Animations/LiquidPressureExperimentView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1.
import { RENK, yumusat, sinirla, yazi, yaziGenisligi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, sayiTR as sayiGrupluTR } from "../anim/cizim.js";

// Swift TRFormat: 4 basamaklı tam kısım gruplanmaz (1000), 5+ basamak gruplanır (10 000). cizim.js sayiTR 1 000 verir.
const sayiTR = (v, o = 2) => sayiGrupluTR(v, o).replace(/^(−?\d)\u202f(\d{3})(?=,|$)/, "$1$2");
const nicelikTR = (v, birim, o = 2) => `${sayiTR(v, o)}\u202f${birim}`;

// ---------- Model (LiquidPressureDemo.swift) ----------
const YERCEKIMI = 10, SU_YOGUNLUK = 1000, TUZ_YOGUNLUK = 1200, DERINLIK_ADIMI = 10, EN_DERIN = 30, SINAMA_DERINLIGI = 20, KALDIRMA = -3;
const DERINLIK_EKSEN = 30, DERINLIK_CENTIK = 10, BASINC_EKSEN = 3000, BASINC_CENTIK = 1000, TUZ_CIZGI_SONU = 25;
const basinc = (derinlik, yogunluk) => Math.max(derinlik, 0) / 100 * yogunluk * YERCEKIMI;
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

function tuzDerinligi(t) {
  const kalk = 20 * sinirla(t, 0, 1.15);
  if (t < 1.9) return Math.max(SINAMA_DERINLIGI - kalk, KALDIRMA);
  return KALDIRMA + 20 * Math.min(t - 1.9, 1.15);
}

/** LiquidPressureDemo.state(frame, ambient:) */
function durum(kare, ortam) {
  const sure = (ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
  const zaman = (() => { let t = 0; kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; }); if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration; return t; })();
  const saat = ortam ?? zaman;
  const kurulum = kare.ilerleme("setup"), derinlikP = kare.ilerleme("depth"), yonP = kare.ilerleme("direction"), tuzP = kare.ilerleme("salt"), sonucP = kare.ilerleme("result");
  const td = derinlikP * sure("depth"), tr = yonP * sure("direction"), ts = tuzP * sure("salt");
  let derinlik, aci = 0, tuz = 0, yogunluk = SU_YOGUNLUK;
  if (tuzP > 0) {
    derinlik = tuzDerinligi(ts); tuz = pencere(ts, 1.15, 1.9); yogunluk = ts >= 1.5 ? TUZ_YOGUNLUK : SU_YOGUNLUK;
  } else if (yonP > 0) {
    derinlik = EN_DERIN - DERINLIK_ADIMI * pencere(tr, 0, 1.0);
    aci = 90 * pencere(tr, 1.3, 2.3) + 90 * pencere(tr, 3.1, 4.1) - 180 * pencere(tr, 4.8, 6.8);
  } else {
    derinlik = DERINLIK_ADIMI * pencere(td, 0.3, 1.3) + DERINLIK_ADIMI * pencere(td, 2.6, 3.6) + DERINLIK_ADIMI * pencere(td, 4.9, 5.9);
  }
  if (sonucP > 0) { tuz = 1; yogunluk = TUZ_YOGUNLUK; }
  const pa = basinc(derinlik, yogunluk);
  const suIzi = derinlikP > 0 && yonP <= 0 ? derinlik : (yonP > 0 || tuzP > 0 || sonucP > 0 ? EN_DERIN : 0);
  let tuzIzi;
  if (sonucP > 0) tuzIzi = SINAMA_DERINLIGI + (TUZ_CIZGI_SONU - SINAMA_DERINLIGI) * pencere(sonucP, 0.15, 0.75);
  else if (tuzP > 0 && ts >= 1.9) tuzIzi = Math.min(Math.max(derinlik, 0), SINAMA_DERINLIGI);
  else tuzIzi = 0;
  const suNoktalari = [1, 2, 3].map((k) => pencere(suIzi, DERINLIK_ADIMI * k - 0.5, DERINLIK_ADIMI * k));
  const halkaYuksel = pencere(tr, 1.3, 1.6);
  const halka = yonP > 0 ? halkaYuksel * (1 - pencere(tr, 6.8, 7)) : 0;
  return {
    time: zaman, intro: pencere(kurulum, 0, 0.6), card: pencere(kurulum, 0.5, 1), readout: pencere(kurulum, 0.7, 1),
    depth: derinlik, angle: aci, salt: tuz, density: yogunluk, pressure: pa, waterTrace: suIzi, saltTrace: tuzIzi,
    waterDots: suNoktalari, saltDot: pencere(tuzIzi, SINAMA_DERINLIGI - 0.5, SINAMA_DERINLIGI),
    cursor: derinlikP > 0 ? pencere(td, 0, 0.2) : 0, ring: halka,
    wave: 2 * Math.PI * saat / 2.4, pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6),
  };
}

// ---------- Çizim (LiquidPressureExperimentView.swift) ----------
const C = { suCizgi: "#1F3A6E", boya: "#2E9E66", vurgu: RENK.vurgu, uyari: RENK.uyari };
const TASARIM_W = 316, SOL = 36, SAG = 160, CERCEVE = 92, YUZEY = 108, TABAN = 300, CM_PT = 5;
const HUNI_X = 98, AGIZ_YARI = 22, KONI = 26, SAP = 40, SAP_YARI = 5, HORTUM_UST = 40, HORTUM_BAS = 130;
const KOL_SOL = 196, KOL_SAG = 244, KOL_UST = 118, KOL_ALT = 290, KOL_EGRI = 335, DINLENME = 215, PA_BASINA_FARK = 0.03, PARANTEZ_X = 270;
const BOMBE_PA = 0.004, OK_PA = 0.011;
const SATIR_YUK = 24;

const mix = (a, b, t) => {
  const c = (v, s) => ((v >> s) & 255);
  const m = (s) => Math.round(c(a, s) + (c(b, s) - c(a, s)) * t);
  return `rgb(${m(16)},${m(8)},${m(0)})`;
};
const suUst = (tuz) => mix(0xD3E8FB, 0xA7C4E8, tuz), suAlt = (tuz) => mix(0xA9D0F2, 0x7C9FD3, tuz);

function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
const yz = (ctx, m, x, y, hiza, renk = RENK.ink, kalin = true) => yazi(ctx, m, x, y, { boyut: 20, kalin, renk, hiza, taban: "middle" });
function sembol(ctx, simge, geri, merkezX, y, renk) {
  const s = (i) => { ctx.font = `${i ? "italic " : ""}bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; };
  s(true); const w1 = ctx.measureText(simge).width; s(false); const w2 = ctx.measureText(geri).width;
  const sol = merkezX - (w1 + w2) / 2;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  s(true); ctx.fillText(simge, sol, y); s(false); ctx.fillText(geri, sol + w1, y);
}
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save();
  if ("filter" in ctx) ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function kagitKart(ctx, x, y, w, h, r) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = RENK.kagit; ctx.fill(); ctx.restore();
}
const daire = (ctx, x, y, r, renk, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };

function yerlesim(w, h) {
  const notUst = h - 4 - SATIR_YUK, bol = Math.round(0.54 * w);
  const kart = { x: bol, y: 6, w: w - 6 - bol, h: notUst - 12 };
  const eksenX = kart.x + 66, sag = kart.x + kart.w - 20, ust = kart.y + 50, alt = kart.y + kart.h - 58;
  return {
    w, h, kart, eksenX, sag, ust, alt, ox: Math.max((bol - TASARIM_W) / 2, 0),
    p: (x, y) => [Math.max((bol - TASARIM_W) / 2, 0) + x, y],
    px: (d) => eksenX + (sag - eksenX) * (d / DERINLIK_EKSEN), py: (b) => alt - (alt - ust) * (b / BASINC_EKSEN),
  };
}

function yuzeyNoktalari(L, dalga) {
  const n = [];
  for (let x = SOL + 1; x < SAG; x += 5) n.push(L.p(x, YUZEY + 1.3 * Math.sin(x / 11 - dalga) + 0.8 * Math.sin(x / 5 + 1.7 * dalga)));
  n.push(L.p(SAG - 1, YUZEY + 1.3 * Math.sin(SAG / 11 - dalga)));
  return n;
}
function suYolu(ctx, L, dalga) {
  const n = yuzeyNoktalari(L, dalga);
  ctx.beginPath(); ctx.moveTo(...L.p(SOL + 1, TABAN)); n.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(...L.p(SAG - 1, TABAN)); ctx.closePath();
}

function huniGeometri(membran, aci) {
  const yuz = [Math.sin(aci), Math.cos(aci)], govde = [-Math.sin(aci), -Math.cos(aci)], teget = [Math.cos(aci), -Math.sin(aci)];
  return { membran, yuz, govde, teget, nokta: (x, y) => [membran[0] + teget[0] * x + govde[0] * y, membran[1] + teget[1] * x + govde[1] * y] };
}

function cetvelCiz(ctx, L, d, opaklik) {
  katman(ctx, opaklik, () => {
    ctx.beginPath();
    for (let k = 0; k <= 6; k++) { const y = YUZEY + k * 5 * CM_PT, uzun = k % 2 === 0; ctx.moveTo(...L.p(uzun ? 26 : 30, y)); ctx.lineTo(...L.p(34, y)); }
    ctx.strokeStyle = alfaRenk(RENK.ink, 0.8); ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
    for (let k = 0; k <= 3; k++) yz(ctx, String(k * 10), L.p(24, 0)[0], YUZEY + k * 10 * CM_PT, "right", RENK.ikincilYazi, false);
    yz(ctx, "cm", L.p(16, 0)[0], YUZEY - 26, "center", RENK.ikincilYazi, false);
    const y = YUZEY + Math.max(d.depth, 0) * CM_PT, x = L.p(34, 0)[0];
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 11, y - 7); ctx.lineTo(x - 11, y + 7); ctx.closePath(); ctx.fillStyle = C.suCizgi; ctx.fill();
  });
}

function huniCiz(ctx, f, pa) {
  const n = f.nokta;
  const govde = () => { ctx.beginPath(); ctx.moveTo(...n(-AGIZ_YARI, 0)); ctx.lineTo(...n(AGIZ_YARI, 0)); ctx.lineTo(...n(SAP_YARI, KONI)); ctx.lineTo(...n(SAP_YARI, SAP)); ctx.lineTo(...n(-SAP_YARI, SAP)); ctx.lineTo(...n(-SAP_YARI, KONI)); ctx.closePath(); };
  govde();
  const a = n(0, 0), b = n(0, SAP), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, RENK.celikUst); g.addColorStop(1, RENK.celikAlt);
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
  const bombe = pa * BOMBE_PA, c = n(0, 2 * bombe), e = n(AGIZ_YARI, 0);
  ctx.beginPath(); ctx.moveTo(...n(-AGIZ_YARI, 0)); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function hortumCiz(ctx, L, f) {
  const son = f.nokta(0, SAP);
  const ilk = [son[0] + f.govde[0] * 8, son[1] + f.govde[1] * 8];
  const salinim = 52 * Math.max(f.govde[1], 0);
  const k1 = [ilk[0] + f.govde[0] * 10 + salinim, ilk[1] + f.govde[1] * 10 + 8 * Math.max(f.govde[1], 0)];
  const tepe = L.p(HORTUM_BAS, HORTUM_UST), k2 = [tepe[0] - 36, tepe[1]];
  const kose = L.p(KOL_SOL - 14, HORTUM_UST), kol = L.p(KOL_SOL, HORTUM_UST + 14), kk = L.p(KOL_SOL, HORTUM_UST);
  const yol = () => {
    ctx.beginPath(); ctx.moveTo(...son); ctx.lineTo(...ilk); ctx.bezierCurveTo(k1[0], k1[1], k2[0], k2[1], tepe[0], tepe[1]);
    ctx.lineTo(...kose); ctx.quadraticCurveTo(kk[0], kk[1], kol[0], kol[1]); ctx.lineTo(...L.p(KOL_SOL, KOL_UST));
  };
  ctx.lineCap = "butt"; ctx.lineJoin = "round";
  yol(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 9; ctx.stroke();
  yol(); ctx.strokeStyle = RENK.celikUst; ctx.lineWidth = 5; ctx.stroke();
}

function basincOklari(ctx, f, pa) {
  const uz = pa * OK_PA;
  if (!(uz > 8)) return;
  for (const o of [-14, 0, 14]) {
    const b = f.nokta(o, 0);
    ok(ctx, b[0] + f.yuz[0] * (uz + 3), b[1] + f.yuz[1] * (uz + 3), b[0] + f.yuz[0] * 3, b[1] + f.yuz[1] * 3, { renk: RENK.kuvvet, kalinlik: 4 });
  }
}

function uBorusuCiz(ctx, L, d) {
  const yol = () => {
    ctx.beginPath(); ctx.moveTo(...L.p(KOL_SOL, KOL_UST)); ctx.lineTo(...L.p(KOL_SOL, KOL_ALT));
    const c1 = L.p(KOL_SOL, KOL_EGRI), c2 = L.p(KOL_SAG, KOL_EGRI), e = L.p(KOL_SAG, KOL_ALT);
    ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]); ctx.lineTo(...L.p(KOL_SAG, KOL_UST));
  };
  ctx.lineCap = "butt"; ctx.lineJoin = "round";
  yol(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 26; ctx.stroke();
  yol(); ctx.strokeStyle = "rgba(255,255,255,0.94)"; ctx.lineWidth = 20.5; ctx.stroke();
  const fark = d.pressure * PA_BASINA_FARK, solSeviye = DINLENME + fark / 2, sagSeviye = DINLENME - fark / 2;
  const orta = L.p((KOL_SOL + KOL_SAG) / 2, 0)[0];
  ctx.save(); ctx.beginPath(); ctx.rect(0, solSeviye, orta, L.h); ctx.rect(orta, sagSeviye, L.w - orta, L.h); ctx.clip();
  yol(); ctx.strokeStyle = C.boya; ctx.lineWidth = 20.5; ctx.stroke(); ctx.restore();
  yuvarlakDikdortgen(ctx, L.p(KOL_SOL, 0)[0] - 15, KOL_UST - 9, 30, 10, 3); ctx.fillStyle = RENK.ink; ctx.fill();
  const parantez = L.p(PARANTEZ_X, 0)[0], gorunen = sinirla((fark - 10) / 20);
  if (!(gorunen > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= gorunen;
  ctx.beginPath(); ctx.moveTo(L.p(KOL_SOL, 0)[0] + 13, solSeviye); ctx.lineTo(parantez + 6, solSeviye);
  ctx.moveTo(L.p(KOL_SAG, 0)[0] + 13, sagSeviye); ctx.lineTo(parantez + 6, sagSeviye);
  ctx.strokeStyle = alfaRenk(RENK.ink, 0.75); ctx.lineWidth = 1.8; ctx.lineCap = "butt"; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  const orta2 = (solSeviye + sagSeviye) / 2;
  ok(ctx, parantez, orta2, parantez, sagSeviye, { renk: RENK.ink, kalinlik: 3 });
  ok(ctx, parantez, orta2, parantez, solSeviye, { renk: RENK.ink, kalinlik: 3 });
  const dg = yaziGenisligi(ctx, "Δ", 20, true);
  yz(ctx, "Δ", parantez + 10, orta2, "left");
  ctx.font = 'italic bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = RENK.ink;
  ctx.fillText("h", parantez + 10 + dg, orta2);
  ctx.restore();
}

function duzenekCiz(ctx, L, d) {
  const okunan = yumusat(d.readout);
  cetvelCiz(ctx, L, d, d.readout);
  yumusakGolge(ctx, L.p((SOL + SAG) / 2, 0)[0], TABAN + 4, SAG - SOL + 24, 10, 0.22);
  suYolu(ctx, L, d.wave);
  ctx.fillStyle = dikeyGrad(ctx, YUZEY, TABAN, suUst(d.salt), suAlt(d.salt)); ctx.fill();
  const membran = L.p(HUNI_X, YUZEY + d.depth * CM_PT), f = huniGeometri(membran, d.angle * Math.PI / 180);
  hortumCiz(ctx, L, f); huniCiz(ctx, f, d.pressure);
  suYolu(ctx, L, d.wave); ctx.fillStyle = suAltAlfa(d.salt, 0.30); ctx.fill();
  const yn = yuzeyNoktalari(L, d.wave);
  ctx.beginPath(); yn.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  basincOklari(ctx, f, d.pressure);
  ctx.beginPath(); ctx.moveTo(...L.p(SOL, CERCEVE)); ctx.lineTo(...L.p(SOL, TABAN)); ctx.lineTo(...L.p(SAG, TABAN)); ctx.lineTo(...L.p(SAG, CERCEVE));
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  uBorusuCiz(ctx, L, d);
  if (okunan > 0.003) {
    ctx.save(); ctx.globalAlpha *= okunan;
    const ust = 4 + SATIR_YUK / 2;
    sembol(ctx, "h", " = " + nicelikTR(Math.max(d.depth, 0), "cm", 0), L.p(HUNI_X, 0)[0], ust, RENK.ink);
    sembol(ctx, "P", " = " + nicelikTR(d.pressure, "Pa", 0), L.p((KOL_SOL + KOL_SAG) / 2, 0)[0], ust, RENK.kuvvet);
    const tuzlu = d.density > SU_YOGUNLUK, cx = L.p(HUNI_X, 0)[0], adY = TABAN + 6 + SATIR_YUK * 0.5 + 6;
    yz(ctx, tuzlu ? "tuzlu su" : "su", cx, adY, "center");
    sembol(ctx, "d", " = " + nicelikTR(d.density / 1000, "g/cm³", 1), cx, adY + SATIR_YUK, RENK.ink);
    ctx.restore();
  }
}
function suAltAlfa(tuz, a) { const m = suAlt(tuz).match(/\d+/g); return `rgba(${m[0]},${m[1]},${m[2]},${a})`; }

function noktaCiz(ctx, L, derinlik, pa, renk, gorunum) {
  const a = yumusat(gorunum);
  if (!(a > 0.003)) return;
  const cx = L.px(derinlik), cy = L.py(pa);
  ctx.save(); ctx.globalAlpha *= a;
  daire(ctx, cx, cy, 10.5 * a, "#FFFFFF"); daire(ctx, cx, cy, 8 * a, renk);
  const m = sayiTR(pa, 0), g = yaziGenisligi(ctx, m, 20, true);
  yz(ctx, m, Math.max(cx - 14 - g, L.eksenX + 6), cy - 18, "left", renk);
  ctx.restore();
}
function kunyeCiz(ctx, L, metin, y, renk, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= opaklik;
  const g = yaziGenisligi(ctx, metin, 20, true);
  yz(ctx, metin, L.sag, y, "right", renk); daire(ctx, L.sag - g - 14, y, 7, renk);
  ctx.restore();
}

function grafikCiz(ctx, L, d) {
  const k = L.kart, ax = L.eksenX, sag = L.sag, ust = L.ust, alt = L.alt;
  kagitKart(ctx, k.x, k.y, k.w, k.h, 12);
  const kucuk = [], buyuk = [];
  for (let i = 0; i <= 6; i++) { const x = L.px(i * DERINLIK_CENTIK / 2); (i % 2 === 0 ? buyuk : kucuk).push([x, ust, x, alt]); }
  for (let i = 0; i <= 6; i++) { const y = L.py(i * BASINC_CENTIK / 2); (i % 2 === 0 ? buyuk : kucuk).push([ax, y, sag, y]); }
  const ciz = (liste, renk, lw) => { ctx.beginPath(); liste.forEach(([a, b, c, e]) => { ctx.moveTo(a, b); ctx.lineTo(c, e); }); ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.stroke(); };
  ciz(kucuk, alfaRenk(RENK.kagitIzgara, 0.5), 0.6); ciz(buyuk, alfaRenk(RENK.kagitIzgaraKoyu, 0.7), 1);
  ctx.beginPath(); ctx.moveTo(ax, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ax, alt); ctx.lineTo(ax, ust - 6);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(ax, ust - 10); ctx.lineTo(ax - 5, ust - 1); ctx.lineTo(ax + 5, ust - 1); ctx.closePath(); ctx.fillStyle = RENK.ink; ctx.fill();
  for (let v = 0; v <= BASINC_EKSEN; v += BASINC_CENTIK) yz(ctx, sayiTR(v, 0), ax - 12, L.py(v), "right", RENK.ikincilYazi, false);
  for (let v = 0; v <= DERINLIK_EKSEN; v += DERINLIK_CENTIK) yz(ctx, sayiTR(v, 0), L.px(v), alt + 14, "center", RENK.ikincilYazi, false);
  yz(ctx, "Basınç (Pa)", k.x + 12, k.y + 20, "left");
  yz(ctx, "Derinlik (cm)", sag, alt + 44, "right");
  for (const [yog, uzun, renk] of [[SU_YOGUNLUK, d.waterTrace, C.vurgu], [TUZ_YOGUNLUK, d.saltTrace, C.uyari]]) {
    if (!(uzun > 0.01)) continue;
    ctx.beginPath(); ctx.moveTo(L.px(0), L.py(0)); ctx.lineTo(L.px(uzun), L.py(basinc(uzun, yog)));
    ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
  }
  d.waterDots.forEach((g, i) => { const dr = DERINLIK_ADIMI * (i + 1); noktaCiz(ctx, L, dr, basinc(dr, SU_YOGUNLUK), C.vurgu, g); });
  noktaCiz(ctx, L, SINAMA_DERINLIGI, basinc(SINAMA_DERINLIGI, TUZ_YOGUNLUK), C.uyari, d.saltDot);
  katman(ctx, d.ring, () => {
    const cx = L.px(SINAMA_DERINLIGI), cy = L.py(basinc(SINAMA_DERINLIGI, SU_YOGUNLUK)), r = 16 + 3 * d.pulse;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 3.2; ctx.stroke();
    yz(ctx, "aynı", cx + r + 4, cy + 4, "left", C.suCizgi);
  });
  katman(ctx, d.cursor, () => {
    const x = L.px(sinirla(d.depth, 0, DERINLIK_EKSEN)), y = L.py(d.pressure);
    daire(ctx, x, y, 9 + 3 * d.pulse, RENK.ink, 0.18); daire(ctx, x, y, 7, "#FFFFFF"); daire(ctx, x, y, 5, RENK.ink);
  });
  kunyeCiz(ctx, L, "su", alt - 8 - SATIR_YUK * 1.5, C.vurgu, 1);
  kunyeCiz(ctx, L, "tuzlu su", alt - 8 - SATIR_YUK * 0.5, C.uyari, yumusat(d.salt));
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  katman(ctx, d.intro, () => duzenekCiz(ctx, L, d));
  katman(ctx, d.card, () => grafikCiz(ctx, L, d));
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, h - 4 - SATIR_YUK / 2, "left", RENK.ikincilYazi, false);
  ctx.restore();
}

export const model = { basinc, durum, tuzDerinligi };
