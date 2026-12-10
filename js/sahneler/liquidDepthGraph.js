// `liquidDepthGraph` sahnesi (9. sınıf Akışkanlar, "Sıvılarda Basınç": su ve yağ kabı, derinlik cetveli, P–h grafiği).
// Swift: FizikKit/.../Animations/LiquidDepthGraph.swift (model) + FizikDers/.../Views/Animations/LiquidDepthGraphView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1.
import { RENK, yumusat, sinirla, yazi, yaziGenisligi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, sayiTR as sayiGrupluTR } from "../anim/cizim.js";

// Swift TRFormat: 4 basamaklı tam kısım gruplanmaz (1000), 5+ basamak gruplanır. cizim.js sayiTR 1 000 verir.
const sayiTR = (v, o = 2) => sayiGrupluTR(v, o).replace(/^(−?\d) (\d{3})(?=,|$)/, "$1$2");
const nicelikTR = (v, birim, o = 2) => `${sayiTR(v, o)} ${birim}`;

// ---------- Model (LiquidDepthGraph.swift) ----------
const YERCEKIMI = 10, SU_YOGUNLUK = 1000, YAG_YOGUNLUK = 800, ADIM = 0.1, EN_DERIN = 0.4;
const DERINLIK_EKSEN = 0.4, DERINLIK_CENTIK = 0.1, BASINC_EKSEN = 4000, BASINC_CENTIK = 1000;
const basinc = (derinlik, yogunluk) => Math.max(derinlik, 0) * yogunluk * YERCEKIMI;
const CENTIKLER = [1, 2, 3, 4].map((k) => ADIM * k);
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

function tarama(ilerleme, bas, son) {
  const x = pencere(ilerleme, bas, son) * 4, k = Math.min(Math.floor(x), 3), f = x - k;
  return ADIM * k + ADIM * pencere(f, 0, 0.5);
}
function ulasilan(derinlik) {
  const n = CENTIKLER.filter((m) => derinlik >= m - 1e-9).length;
  return n > 0 ? n - 1 : null;
}

/** LiquidDepthGraph.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = (() => { let t = 0; kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; }); if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration; return t; })();
  const saat = ortam ?? zaman;
  const w = kare.ilerleme("water"), o = kare.ilerleme("oil"), d = kare.ilerleme("double"), g = kare.ilerleme("origin");
  const suCizgisi = tarama(w, 0.25, 1), yagCizgisi = tarama(o, 0.2, 1);
  let prob, yogunluk;
  if (g > 0) { prob = 0.2 - 0.2 * pencere(g, 0.1, 0.4); yogunluk = SU_YOGUNLUK; }
  else if (d > 0) {
    const yukari = pencere(d, 0, 0.15);
    prob = 0.4 - 0.3 * yukari + 0.1 * pencere(d, 0.35, 0.55);
    yogunluk = YAG_YOGUNLUK + (SU_YOGUNLUK - YAG_YOGUNLUK) * yukari;
  } else if (o > 0) {
    const geri = pencere(o, 0, 0.18);
    prob = EN_DERIN * (1 - geri) + yagCizgisi; yogunluk = SU_YOGUNLUK - (SU_YOGUNLUK - YAG_YOGUNLUK) * geri;
  } else { prob = suCizgisi; yogunluk = SU_YOGUNLUK; }

  let hDerinlik = 0, hYogunluk = SU_YOGUNLUK, hGorunum = 0;
  if (g > 0) { hDerinlik = 0; hGorunum = pencere(g, 0.4, 0.5); }
  else if (d > 0) {
    if (d < 0.12) { hDerinlik = EN_DERIN; hYogunluk = YAG_YOGUNLUK; hGorunum = 1 - pencere(d, 0, 0.1); }
    else { const gor = pencere(d, 0.15, 0.2) * (1 - pencere(d, 0.6, 0.65)); hDerinlik = d >= 0.55 ? 0.2 : 0.1; hYogunluk = SU_YOGUNLUK; hGorunum = gor; }
  } else if (o > 0) {
    const m = ulasilan(yagCizgisi);
    if (m !== null) { hDerinlik = CENTIKLER[m]; hYogunluk = YAG_YOGUNLUK; hGorunum = 1; }
    else { hDerinlik = EN_DERIN; hYogunluk = SU_YOGUNLUK; hGorunum = 1 - pencere(o, 0, 0.1); }
  } else {
    const m = ulasilan(suCizgisi);
    if (m !== null) { hDerinlik = CENTIKLER[m]; hYogunluk = SU_YOGUNLUK; hGorunum = 1; }
  }
  const ikiKati = g > 0 ? 1 - pencere(g, 0, 0.1) : pencere(d, 0.65, 0.8);
  return {
    time: zaman, intro: pencere(w, 0, 0.12), fillWater: pencere(w, 0.1, 0.3), fillOil: pencere(o, 0, 0.2), oilKey: pencere(o, 0, 0.2),
    probe: prob, density: yogunluk, pressure: basinc(prob, yogunluk), cursor: pencere(w, 0.2, 0.3),
    waterLine: suCizgisi, oilLine: yagCizgisi,
    waterArrows: CENTIKLER.map((m) => pencere(suCizgisi, m - 0.03, m)), oilArrows: CENTIKLER.map((m) => pencere(yagCizgisi, m - 0.03, m)),
    waterDots: CENTIKLER.map((m) => pencere(suCizgisi, m - 0.01, m)), oilDots: CENTIKLER.map((m) => pencere(yagCizgisi, m - 0.01, m)),
    calcDepth: hDerinlik, calcDensity: hYogunluk, calcShown: hGorunum, doubleNote: ikiKati,
    ring1: pencere(d, 0.1, 0.2), ring2: pencere(d, 0.5, 0.6), originDot: pencere(g, 0.35, 0.45),
    wave: 2 * Math.PI * saat / 2.4, pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6),
  };
}

// ---------- Çizim (LiquidDepthGraphView.swift) ----------
const C = { suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2", yagCizgi: "#8A5A00", yagUst: "#F8E6A8", yagAlt: "#EBC96A", vurgu: RENK.vurgu, uyari: RENK.uyari };
const TASARIM_W = 238, CETVEL_ETIKET = 31, CETVEL_BAS = 35, CETVEL_SON = 42, IMLEC_UCU = 46;
const SU_SOL = 54, SU_SAG = 138, YAG_SOL = 150, YAG_SAG = 234, CERCEVE = 24, YUZEY = 44, TABAN = 236, NOKTA_M = 440, OK_PA = 0.0165, SATIR = 24;

function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
const yz = (ctx, m, x, y, hiza, renk = RENK.ink, kalin = true) => yazi(ctx, m, x, y, { boyut: 20, kalin, renk, hiza, taban: "middle" });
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
  const notUst = h - 4 - SATIR, bol = Math.round(0.44 * w);
  const kart = { x: bol, y: 6, w: w - 6 - bol, h: notUst - 12 };
  const eksenX = kart.x + 66, sag = kart.x + kart.w - 20, ust = kart.y + 50, alt = kart.y + kart.h - 58, ox = Math.max((bol - TASARIM_W) / 2, 0);
  return { w, h, kart, eksenX, sag, ust, alt, ox, p: (x, y) => [ox + x, y],
    px: (d) => eksenX + (sag - eksenX) * (d / DERINLIK_EKSEN), py: (b) => alt - (alt - ust) * (b / BASINC_EKSEN) };
}

function cetvelCiz(ctx, L, d) {
  ctx.beginPath();
  for (let k = 0; k <= 4; k++) {
    const y = YUZEY + k * 0.1 * NOKTA_M;
    ctx.moveTo(L.ox + CETVEL_BAS, y); ctx.lineTo(L.ox + CETVEL_SON, y);
  }
  ctx.strokeStyle = alfaRenk(RENK.ink, 0.8); ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
  for (let k = 0; k <= 4; k++) yz(ctx, sayiTR(k * 0.1, 1), L.ox + CETVEL_ETIKET, YUZEY + k * 0.1 * NOKTA_M, "right", RENK.ikincilYazi, false);
  yz(ctx, "m", L.ox + CETVEL_ETIKET - 8, CERCEVE - 8, "center", RENK.ikincilYazi, false);
  katman(ctx, d.cursor, () => {
    const y = YUZEY + d.probe * NOKTA_M, uc = L.ox + IMLEC_UCU;
    ctx.beginPath(); ctx.moveTo(uc, y); ctx.lineTo(uc - 12, y - 7); ctx.lineTo(uc - 12, y + 7); ctx.closePath(); ctx.fillStyle = C.suCizgi; ctx.fill();
  });
}

function kapCiz(ctx, L, sol, sag, dolum, ust, alt, cizgi, yogunluk, oklar, dalga, faz) {
  yumusakGolge(ctx, L.ox + (sol + sag) / 2, TABAN + 4, sag - sol + 20, 10, 0.22);
  if (yumusat(dolum) > 0.003) {
    const seviye = TABAN - (TABAN - YUZEY) * dolum, genlik = Math.min(dolum * 5, 1);
    const dl = (x) => 1.3 * Math.sin(x / 11 - dalga + faz) + 0.8 * Math.sin(x / 5 + 1.7 * dalga + faz);
    const n = [];
    for (let x = sol + 1; x < sag - 1; x += 4) n.push([L.ox + x, seviye + genlik * dl(x)]);
    n.push([L.ox + sag - 1, seviye + genlik * dl(sag - 1)]);
    ctx.beginPath(); ctx.moveTo(L.ox + sol + 1, TABAN); n.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(L.ox + sag - 1, TABAN); ctx.closePath();
    ctx.fillStyle = dikeyGrad(ctx, seviye, TABAN, ust, alt); ctx.fill();
    const uc = L.ox + sag - 2.5;
    CENTIKLER.forEach((m, k) => {
      const buyume = yumusat(oklar[k]), uz = buyume * basinc(m, yogunluk) * OK_PA;
      if (!(uz > 9)) return;
      const y = YUZEY + m * NOKTA_M;
      ok(ctx, uc - uz, y, uc, y, { renk: RENK.kuvvet, kalinlik: 4 });
    });
    ctx.beginPath(); n.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = cizgi; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(L.ox + sol - 2.5, CERCEVE); ctx.lineTo(L.ox + sol - 2.5, TABAN); ctx.lineTo(L.ox + sag + 2.5, TABAN); ctx.lineTo(L.ox + sag + 2.5, CERCEVE);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function sivIsmi(ctx, ad, yogunluk, cx, y, renk, opaklik) {
  katman(ctx, opaklik, () => {
    yz(ctx, ad, cx, y, "center", renk);
    yz(ctx, `${yogunluk} g/cm³`, cx, y + SATIR, "center", RENK.ink, false);
  });
}

function duzenekCiz(ctx, L, d) {
  cetvelCiz(ctx, L, d);
  const imlec = yumusat(d.cursor);
  if (imlec > 0.003) {
    const y = YUZEY + d.probe * NOKTA_M;
    ctx.beginPath(); ctx.moveTo(L.ox + IMLEC_UCU, y); ctx.lineTo(L.ox + YAG_SAG + 3, y);
    ctx.strokeStyle = alfaRenk(RENK.ink, 0.55 * imlec); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  }
  kapCiz(ctx, L, SU_SOL, SU_SAG, d.fillWater, C.suUst, C.suAlt, C.suCizgi, SU_YOGUNLUK, d.waterArrows, d.wave, 0);
  kapCiz(ctx, L, YAG_SOL, YAG_SAG, d.fillOil, C.yagUst, C.yagAlt, C.yagCizgi, YAG_YOGUNLUK, d.oilArrows, d.wave, 2.1);
  const adY = TABAN + 6 + SATIR * 0.5 + 6;
  sivIsmi(ctx, "su", "1", L.ox + (SU_SOL + SU_SAG) / 2 - 3, adY, C.vurgu, yumusat(d.fillWater));
  sivIsmi(ctx, "yağ", "0,8", L.ox + (YAG_SOL + YAG_SAG) / 2 + 3, adY, C.uyari, yumusat(d.oilKey));
  const cx = L.ox + (SU_SOL + YAG_SAG) / 2, satirY = adY + SATIR * 2 + 4;
  katman(ctx, d.calcShown, () => {
    const pa = basinc(d.calcDepth, d.calcDensity);
    yz(ctx, `${sayiTR(d.calcDepth, 1)}·${sayiTR(d.calcDensity, 0)}·10`, cx, satirY, "center");
    yz(ctx, "= " + nicelikTR(pa, "Pa", 0), cx, satirY + SATIR, "center", RENK.kuvvet);
  });
  katman(ctx, d.doubleNote, () => {
    yz(ctx, "Derinlik 2 katı", cx, satirY, "center");
    yz(ctx, "Basınç 2 katı", cx, satirY + SATIR, "center", RENK.kuvvet);
  });
}

function noktaCiz(ctx, x, y, renk, gorunum) {
  const a = yumusat(gorunum);
  if (!(a > 0.003)) return;
  daire(ctx, x, y, 8.5 * a, "#FFFFFF"); daire(ctx, x, y, 6.5 * a, renk);
}

function grafikCiz(ctx, L, d) {
  const k = L.kart, ax = L.eksenX, sag = L.sag, ust = L.ust, alt = L.alt;
  kagitKart(ctx, k.x, k.y, k.w, k.h, 12);
  const derinlikler = [0, 1, 2, 3, 4].map((i) => i * DERINLIK_CENTIK), basinclar = [0, 1, 2, 3, 4].map((i) => i * BASINC_CENTIK);
  ctx.beginPath();
  for (const m of [0.05, 0.15, 0.25, 0.35]) { ctx.moveTo(L.px(m), ust); ctx.lineTo(L.px(m), alt); }
  for (const p of [500, 1500, 2500, 3500]) { ctx.moveTo(ax, L.py(p)); ctx.lineTo(sag, L.py(p)); }
  ctx.strokeStyle = alfaRenk(RENK.kagitIzgara, 0.5); ctx.lineWidth = 0.6; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath();
  for (const m of derinlikler) { ctx.moveTo(L.px(m), ust); ctx.lineTo(L.px(m), alt); }
  for (const p of basinclar) { ctx.moveTo(ax, L.py(p)); ctx.lineTo(sag, L.py(p)); }
  ctx.strokeStyle = alfaRenk(RENK.kagitIzgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ax, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ax, alt); ctx.lineTo(ax, ust - 6);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(ax, ust - 10); ctx.lineTo(ax - 5, ust - 1); ctx.lineTo(ax + 5, ust - 1); ctx.closePath(); ctx.fillStyle = RENK.ink; ctx.fill();
  yz(ctx, "Basınç (Pa)", k.x + 12, k.y + 20, "left");
  for (const p of basinclar) yz(ctx, sayiTR(p, 0), ax - 14, L.py(p), "right", RENK.ikincilYazi, false);
  for (const m of derinlikler) yz(ctx, sayiTR(m, 1), L.px(m), alt + 14, "center", RENK.ikincilYazi, false);
  yz(ctx, "Derinlik (m)", sag, alt + 44, "right");
  // Kılavuz çizgiler (double)
  for (const [derinlik, gorunum] of [[0.1, d.ring1], [0.2, d.ring2]]) {
    katman(ctx, gorunum, () => {
      const x = L.px(derinlik), y = L.py(basinc(derinlik, SU_YOGUNLUK)), r = 13 + 2 * d.pulse;
      ctx.beginPath(); ctx.moveTo(ax, y); ctx.lineTo(x - r, y); ctx.moveTo(x, y + r); ctx.lineTo(x, alt);
      ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 3; ctx.stroke();
    });
  }
  for (const [yog, uzun, renk] of [[YAG_YOGUNLUK, d.oilLine, C.uyari], [SU_YOGUNLUK, d.waterLine, C.vurgu]]) {
    if (!(uzun > 0.0005)) continue;
    ctx.beginPath(); ctx.moveTo(L.px(0), L.py(0)); ctx.lineTo(L.px(uzun), L.py(basinc(uzun, yog)));
    ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
  }
  d.oilDots.forEach((g, i) => noktaCiz(ctx, L.px(CENTIKLER[i]), L.py(basinc(CENTIKLER[i], YAG_YOGUNLUK)), C.uyari, g));
  d.waterDots.forEach((g, i) => noktaCiz(ctx, L.px(CENTIKLER[i]), L.py(basinc(CENTIKLER[i], SU_YOGUNLUK)), C.vurgu, g));
  noktaCiz(ctx, L.px(0), L.py(0), RENK.ink, d.originDot);
  yz(ctx, "su", sag, alt - 8 - SATIR * 1.5, "right", C.vurgu);
  katman(ctx, d.oilKey, () => yz(ctx, "yağ", sag, alt - 8 - SATIR * 0.5, "right", C.uyari));
  katman(ctx, d.cursor, () => {
    const x = L.px(d.probe), y = L.py(d.pressure);
    daire(ctx, x, y, 9 + 3 * d.pulse, RENK.ink, 0.18); daire(ctx, x, y, 7, "#FFFFFF"); daire(ctx, x, y, 5, RENK.ink);
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  katman(ctx, d.intro, () => { duzenekCiz(ctx, L, d); grafikCiz(ctx, L, d); });
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, h - 4 - SATIR / 2, "left", RENK.ikincilYazi, false);
  ctx.restore();
}

export const model = { basinc, durum, tarama, ulasilan };
