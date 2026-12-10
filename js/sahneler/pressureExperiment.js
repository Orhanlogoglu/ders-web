// `pressureExperiment` sahnesi (9. sınıf Akışkanlar, "Basınç"): üç özdeş sünger, çelik bloklar, cetvel; ölçüm tablosu ve çökme–F/A grafiği.
// Swift: FizikKit/.../Animations/PressureExperiment.swift (model) + FizikDers/.../Views/Animations/PressureExperimentView.swift (çizim).
// Not: Swift `GraphicsContext.opacity` atanır (çarpılmaz); burada da `ctx.globalAlpha` atanarak aynı davranış korunur.
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, ok, alfaRenk, sayiTR, nicelikTR } from "../anim/cizim.js";

// ---------- Model ----------
const CUKME_ORANI = 40;
const olcum = (kuvvet, alan) => ({ force: kuvvet, area: alan, depth: CUKME_ORANI * kuvvet / alan, ratio: kuvvet / alan });
const OLCUMLER = [olcum(5, 50), olcum(10, 50), olcum(15, 50), olcum(10, 25), olcum(10, 100)];
const KUVVET_OLCUMLERI = [OLCUMLER[0], OLCUMLER[1], OLCUMLER[2]], ALAN_OLCUMLERI = [OLCUMLER[1], OLCUMLER[3], OLCUMLER[4]];
const ORAN_MAKS = 0.5, ORAN_ADIM = 0.1, CUKME_MAKS = 20, CUKME_ADIM = 4, DOGRU_SONU = 0.45;

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

function yap(indeks, trial, block, labels, press) {
  return { index: indeks, trial, block, labels, press, depth: press * trial.depth, reading: pencere(press, 0.7, 1) };
}
function sutun(indeks, force, area) {
  if (area <= 0) {
    return yap(indeks, KUVVET_OLCUMLERI[indeks], pencere(force, 0, 0.15), pencere(force, 0.05, 0.2), pencere(force, 0.2 + 0.15 * indeks, 0.5 + 0.15 * indeks));
  }
  if (area < 0.25) {
    return yap(indeks, KUVVET_OLCUMLERI[indeks], 1 - pencere(area, 0.1, 0.25), 1 - pencere(area, 0.05, 0.2), 1 - pencere(area, 0, 0.2));
  }
  return yap(indeks, ALAN_OLCUMLERI[indeks], pencere(area, 0.25, 0.4), pencere(area, 0.3, 0.45), pencere(area, 0.4 + 0.1 * indeks, 0.65 + 0.1 * indeks));
}

/** PressureExperiment.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = gercekZaman(kare), clock = ortam ?? time;
  const setup = kare.ilerleme("setup"), force = kare.ilerleme("force"), area = kare.ilerleme("area"), graph = kare.ilerleme("graph"), model = kare.ilerleme("model");
  return {
    time, stage: 1 - pencere(graph, 0, 0.15), sponges: pencere(setup, 0, 0.5),
    caption: pencere(setup, 0.5, 0.9) * (1 - pencere(force, 0, 0.15)),
    columns: [0, 1, 2].map((i) => sutun(i, force, area)), card: pencere(graph, 0.05, 0.3),
    points: [0, 1, 2, 3, 4].map((i) => pencere(graph, 0.3 + 0.1 * i, 0.4 + 0.1 * i)),
    line: pencere(model, 0, 0.45), callout: pencere(model, 0.4, 0.65), banner: pencere(model, 0.65, 0.9),
    pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * clock / 1.6),
  };
}

// ---------- Çizim ----------
const R = {
  ink: "#2A313B", ikincil: "#5B6470", kagit: RENK.kagit, halo: "#FFFFFF", force: RENK.kuvvet, accent: RENK.vurgu, warning: RENK.uyari,
  line: "#1F3A6E", spongeTop: "#F6DB78", spongeBottom: "#E3B93F", spongePore: "#B98A22", steelTop: RENK.celikUst, steelBottom: RENK.celikAlt,
  labTop: RENK.labUst, labBottom: RENK.labAlt, paperGrid: "#9CCBD6", paperGridMajor: "#6FB3C4",
};
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
const SATIR = 24;
const MM_NOKTA = 5, BLOK_YUKSEKLIGI = 36, SUNGER_YARI = 74, SUNGER_YUKSEKLIGI = 120, BLOK_ALAN = 1.15, OK_NEWTON = 5.4, CETVEL_BOSLUK = 4, CETVEL_GENISLIK = 14;
const GOZENEK = [[-0.62, 0.55, 3.2], [-0.15, 0.7, 2.6], [0.45, 0.62, 3.4], [0.7, 0.88, 2.4], [-0.5, 0.88, 2.8], [0.1, 0.92, 3.0], [-0.8, 0.3, 2.2], [0.82, 0.4, 2.6], [-0.3, 0.38, 2.0], [0.28, 0.45, 2.2]];

function yz(ctx, metin, x, y, { kalin = false, renk = R.ink, hiza = "left", italik = false } = {}) {
  ctx.font = `${italik ? "italic " : ""}${kalin ? "bold" : "500"} 20px ${FONT}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
function gen(ctx, metin, kalin = false, italik = false) { ctx.font = `${italik ? "italic " : ""}${kalin ? "bold" : "500"} 20px ${FONT}`; return ctx.measureText(metin).width; }
function disk(ctx, x, y, r, renk, alfa = 1) { ctx.fillStyle = alfa < 1 ? alfaRenk(renk, alfa) : renk; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); ctx.fill(); }
function kagitKart(ctx, x, y, w, h, r = 12) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
}
function yumusakGolge(ctx, cx, cy, genislik, yukseklik, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(yukseklik * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, genislik / 2, yukseklik / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
/** "F = 10 N": simge eğik, gerisi düz; sol kenara hizalı. */
function nicelik(ctx, simge, geri, sol, y, renk) {
  const g = gen(ctx, simge, true, true);
  yz(ctx, simge, sol, y, { kalin: true, renk, italik: true });
  yz(ctx, geri, sol + g, y, { kalin: true, renk });
}
const nicelikGenisligi = (ctx, simge, geri) => gen(ctx, simge, true, true) + gen(ctx, geri, true);

function yerlesim(w, h) {
  const u = Math.min(w / 585, h / 395), L = { w, h, u };
  L.noteCenter = h - 4 - SATIR / 2; L.noteTop = h - 4 - SATIR;
  L.surface = 4 + 2 * SATIR + 6 + (BLOK_YUKSEKLIGI + 15 * OK_NEWTON) * u;
  const split = Math.round(0.44 * w);
  L.table = { x: 6, y: 6, w: split - 10, h: L.noteTop - 12 };
  L.card = { x: split, y: 6, w: w - 6 - split, h: L.noteTop - 12 };
  L.axisX = L.card.x + 56; L.plotRight = L.card.x + L.card.w - 20; L.plotTop = L.card.y + 50; L.plotBottom = L.card.y + L.card.h - 58;
  L.columnCenter = (i) => w * (i + 0.5) / 3;
  return L;
}

function cetvelCiz(ctx, L, sol, dent, isaretGoster, pulse) {
  const u = L.u, ust = L.surface, genislik = CETVEL_GENISLIK * u, adim = MM_NOKTA * u;
  yuvarlakDikdortgen(ctx, sol, ust, genislik, 20 * adim, 2);
  ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill();
  const govde = () => yuvarlakDikdortgen(ctx, sol, ust, genislik, 20 * adim, 2);
  ctx.beginPath();
  for (let mm = 1; mm <= 19; mm++) { const y = ust + mm * adim, uz = (mm % 5 === 0 ? 0.62 : 0.34) * genislik; ctx.moveTo(sol, y); ctx.lineTo(sol + uz, y); }
  ctx.strokeStyle = alfaRenk(R.ink, 0.8); ctx.lineWidth = 1.2; ctx.lineCap = "butt"; ctx.stroke();
  govde(); ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.stroke();
  if (!isaretGoster || !(dent > 0.5)) return;
  const y = ust + dent;
  disk(ctx, sol + genislik / 2, y, 4 + 3 * pulse, R.force, 0.25);
  ctx.beginPath(); ctx.moveTo(sol - 3, y); ctx.lineTo(sol + genislik + 1, y);
  ctx.strokeStyle = R.force; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.stroke();
}

function sutunCiz(ctx, L, c, sungerler, pulse) {
  const u = L.u, xc = L.columnCenter(c.index), yuzey = L.surface, yari = SUNGER_YARI * u, boy = SUNGER_YUKSEKLIGI * u, dent = c.depth * MM_NOKTA * u;
  if (sungerler > 0.003) {
    yumusakGolge(ctx, xc, yuzey + boy + 3, 2 * yari + 10, 10, 0.25 * sungerler);
    ctx.save(); ctx.globalAlpha = sungerler;
    const blokYari = c.trial.area * BLOK_ALAN * u / 2, omuz = Math.max(Math.min(6 * u + 0.3 * dent, yari - blokYari - 1), 0), alt = yuzey + boy;
    const govde = () => {
      ctx.beginPath(); ctx.moveTo(xc - yari, alt); ctx.lineTo(xc - yari, yuzey); ctx.lineTo(xc - blokYari - omuz, yuzey);
      ctx.bezierCurveTo(xc - blokYari - omuz * 0.45, yuzey, xc - blokYari, yuzey + dent * 0.4, xc - blokYari, yuzey + dent);
      ctx.lineTo(xc + blokYari, yuzey + dent);
      ctx.bezierCurveTo(xc + blokYari, yuzey + dent * 0.4, xc + blokYari + omuz * 0.45, yuzey, xc + blokYari + omuz, yuzey);
      ctx.lineTo(xc + yari, yuzey); ctx.lineTo(xc + yari, alt); ctx.closePath();
    };
    govde(); ctx.fillStyle = dikeyGrad(ctx, yuzey, alt, R.spongeTop, R.spongeBottom); ctx.fill();
    ctx.save(); govde(); ctx.clip();
    for (const [px, py, pr] of GOZENEK) {
      ctx.beginPath(); ctx.ellipse(xc + px * yari, yuzey + py * boy, pr * u, pr * 0.7 * u, 0, 0, Math.PI * 2);
      ctx.fillStyle = alfaRenk(R.spongePore, 0.55); ctx.fill();
    }
    ctx.restore();
    govde(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
    if (dent > 0.5) {
      ctx.beginPath(); ctx.moveTo(xc - yari - 2, yuzey); ctx.lineTo(xc + yari + CETVEL_BOSLUK * u + CETVEL_GENISLIK * u, yuzey);
      ctx.strokeStyle = alfaRenk(R.ink, 0.75); ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    }
    cetvelCiz(ctx, L, xc + yari + CETVEL_BOSLUK * u, dent, c.block > 0.003 || c.depth > 0, pulse);
    ctx.restore();
  }
  const blok = yumusat(c.block);
  if (blok > 0.003) {
    ctx.save(); ctx.globalAlpha = blok;
    const blokYari = c.trial.area * BLOK_ALAN * u / 2, ust = yuzey - BLOK_YUKSEKLIGI * u + dent;
    yuvarlakDikdortgen(ctx, xc - blokYari, ust, 2 * blokYari, BLOK_YUKSEKLIGI * u, 4);
    ctx.fillStyle = dikeyGrad(ctx, ust, ust + BLOK_YUKSEKLIGI * u, R.steelTop, R.steelBottom); ctx.fill();
    ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.stroke();
    const uzunluk = c.trial.force * OK_NEWTON * u;
    ok(ctx, xc, ust - uzunluk, xc, ust - 2, { renk: R.force, kalinlik: 4 });
    ctx.restore();
  }
  const yaz = yumusat(c.labels);
  if (yaz > 0.003) {
    ctx.save(); ctx.globalAlpha = yaz;
    const f = " = " + nicelikTR(c.trial.force, "N", 0), a = " = " + nicelikTR(c.trial.area, "cm²", 0);
    nicelik(ctx, "F", f, xc - nicelikGenisligi(ctx, "F", f) / 2, 4 + SATIR / 2, R.force);
    nicelik(ctx, "A", a, xc - nicelikGenisligi(ctx, "A", a) / 2, 4 + SATIR * 1.5, R.ink);
    ctx.restore();
  }
  const oku = yumusat(c.reading);
  if (oku > 0.003) {
    ctx.save(); ctx.globalAlpha = oku;
    yz(ctx, "çökme " + nicelikTR(c.trial.depth, "mm", 0), xc, yuzey + boy + 8 + SATIR / 2, { kalin: true, hiza: "center" });
    ctx.restore();
  }
}

function tabloCiz(ctx, L, d) {
  const gor = yumusat(d.card);
  if (!(gor > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gor;
  const T = L.table, lh = SATIR, satirH = lh + 3, baslikUst = T.y + 8, satirlarUst = baslikUst + 2 * lh + 6, tabloAlt = satirlarUst + 5 * satirH + 6;
  kagitKart(ctx, T.x, T.y, T.w, tabloAlt - T.y, 12);
  const k = Math.min(1, (T.w - 8) / 247), sut = { dot: T.x + 16 * k, force: T.x + 82 * k, area: T.x + 146 * k, depth: T.x + 232 * k };
  for (const [m, x] of [["F", sut.force], ["A", sut.area], ["çökme", sut.depth]]) yz(ctx, m, x, baslikUst + lh / 2, { kalin: true, hiza: "right" });
  for (const [m, x] of [["N", sut.force], ["cm²", sut.area], ["mm", sut.depth]]) yz(ctx, m, x, baslikUst + lh * 1.5, { renk: R.ikincil, hiza: "right" });
  const vurgu = yumusat(d.callout);
  OLCUMLER.forEach((t, i) => {
    const y = satirlarUst + (i + 0.5) * satirH;
    if (vurgu > 0.003 && (i === 0 || i === 4)) {
      yuvarlakDikdortgen(ctx, T.x + 4, y - satirH / 2, T.w - 8, satirH, 6);
      ctx.fillStyle = alfaRenk(R.warning, vurgu * (0.16 + 0.10 * d.pulse)); ctx.fill();
    }
    const isaret = yumusat(d.points[i]);
    if (isaret > 0.003) disk(ctx, sut.dot, y, 7 * isaret, R.accent);
    for (const [v, x] of [[t.force, sut.force], [t.area, sut.area], [t.depth, sut.depth]]) yz(ctx, sayiTR(v, 0), x, y, { kalin: true, hiza: "right" });
  });
  const afis = yumusat(d.banner);
  if (afis > 0.003) {
    ctx.globalAlpha = gor * afis;
    const kx = T.x, ky = tabloAlt + 10, kw = T.w, kh = 2 * lh + 14, orta = kx + kw / 2;
    yuvarlakDikdortgen(ctx, kx, ky, kw, kh, 10); ctx.fillStyle = R.kagit; ctx.fill();
    ctx.strokeStyle = R.accent; ctx.lineWidth = 2.5; ctx.stroke();
    const oranG = nicelikGenisligi(ctx, "F", "/") + nicelikGenisligi(ctx, "A", " oranına"), sol = orta - oranG / 2;
    nicelik(ctx, "F", "/", sol, ky + 7 + lh / 2, R.ink);
    nicelik(ctx, "A", " oranına", sol + nicelikGenisligi(ctx, "F", "/"), ky + 7 + lh / 2, R.ink);
    yz(ctx, "basınç denir.", orta, ky + 7 + lh * 1.5, { kalin: true, renk: R.accent, hiza: "center" });
  }
  ctx.restore();
}

function grafikCiz(ctx, L, d) {
  const gor = yumusat(d.card);
  if (!(gor > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gor;
  const C = L.card, { axisX, plotRight: sag, plotTop: ust, plotBottom: alt } = L, lh = SATIR;
  const px = (r) => axisX + (sag - axisX) * (r / ORAN_MAKS), py = (c) => alt - (alt - ust) * (c / CUKME_MAKS);
  kagitKart(ctx, C.x, C.y, C.w, C.h, 12);
  const kucuk = [], buyuk = [];
  for (let k = 0; k <= 10; k++) { const x = px(k * ORAN_ADIM / 2); (k % 2 === 0 ? buyuk : kucuk).push([x, ust, x, alt]); }
  for (let k = 0; k <= 10; k++) { const y = py(k * CUKME_ADIM / 2); (k % 2 === 0 ? buyuk : kucuk).push([axisX, y, sag, y]); }
  const ciz = (liste, renk, lw) => { ctx.beginPath(); for (const [a, b, c, e] of liste) { ctx.moveTo(a, b); ctx.lineTo(c, e); } ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.stroke(); };
  ciz(kucuk, alfaRenk(R.paperGrid, 0.5), 0.6); ciz(buyuk, alfaRenk(R.paperGridMajor, 0.7), 1);
  ctx.beginPath(); ctx.moveTo(axisX, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(axisX, alt); ctx.lineTo(axisX, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(axisX, ust - 10); ctx.lineTo(axisX - 5, ust - 1); ctx.lineTo(axisX + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();
  for (let v = 0; v <= CUKME_MAKS; v += CUKME_ADIM) yz(ctx, sayiTR(v, 0), axisX - 14, py(v), { renk: R.ikincil, hiza: "right" });
  for (let k = 0; k <= 5; k++) { const v = k * ORAN_ADIM; yz(ctx, sayiTR(v, k === 0 ? 0 : 1), px(v), alt + 14, { renk: R.ikincil, hiza: "center" }); }
  yz(ctx, "Çökme (mm)", C.x + 12, C.y + 20, { kalin: true });
  const parcalar = [["F", true], ["/", false], ["A", true], [" (N/cm²)", false]];
  const gens = parcalar.map(([m, it]) => gen(ctx, m, true, it));
  let x = sag - gens.reduce((a, b) => a + b, 0);
  parcalar.forEach(([m, it], i) => { yz(ctx, m, x, alt + 44, { kalin: true, italik: it }); x += gens[i]; });

  const dogru = yumusat(d.line);
  if (dogru > 0.003) {
    const son = DOGRU_SONU * dogru;
    ctx.beginPath(); ctx.moveTo(px(0), py(0)); ctx.lineTo(px(son), py(CUKME_ORANI * son));
    ctx.strokeStyle = R.line; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  OLCUMLER.forEach((t, k) => {
    const a = yumusat(d.points[k]);
    if (!(a > 0.003)) return;
    ctx.save(); ctx.globalAlpha = gor * a;
    disk(ctx, px(t.ratio), py(t.depth), 10.5 * a, "#FFFFFF"); disk(ctx, px(t.ratio), py(t.depth), 8 * a, R.accent);
    ctx.restore();
  });
  const vurgu = yumusat(d.callout);
  if (vurgu > 0.003) {
    ctx.globalAlpha = gor * vurgu;
    const hedef = OLCUMLER[0], cx = px(hedef.ratio), cy = py(hedef.depth), r = 15 + 3 * d.pulse;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = R.warning; ctx.lineWidth = 3.2; ctx.stroke();
    const yazUst = ust + 6, yazAlt = yazUst + 2 * lh;
    ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, yazAlt + 4);
    ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    let imlec = axisX + 8;
    for (const [s, g] of [["F", "/"], ["A", " aynı,"]]) { nicelik(ctx, s, g, imlec, yazUst + lh / 2, R.warning); imlec += nicelikGenisligi(ctx, s, g); }
    yz(ctx, "çökme aynı", axisX + 8, yazUst + lh * 1.5, { kalin: true, renk: R.warning });
  }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labTop, R.labBottom); ctx.fillRect(0, 0, w, h);
  const sahne = yumusat(d.stage);
  if (sahne > 0.003) {
    ctx.save(); ctx.globalAlpha = sahne;
    const baslik = yumusat(d.caption);
    if (baslik > 0.003) {
      ctx.save(); ctx.globalAlpha = baslik;
      yz(ctx, "Üç özdeş sünger", w / 2, 4 + SATIR / 2, { kalin: true, hiza: "center" });
      yz(ctx, "Çökmeyi cetvelle ölçeceğiz.", w / 2, 4 + SATIR * 1.5, { renk: R.ikincil, hiza: "center" });
      ctx.restore();
    }
    for (const c of d.columns) sutunCiz(ctx, L, c, yumusat(d.sponges), d.pulse);
    ctx.restore();
  }
  tabloCiz(ctx, L, d);
  grafikCiz(ctx, L, d);
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteCenter, { renk: R.ikincil });
  ctx.restore();
}

export const model = { durum, OLCUMLER };
