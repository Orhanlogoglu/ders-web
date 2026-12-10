// `bulbVsResistorVI` sahnesi (10. sınıf Elektrik, Ohm Yasası): sabit 10 Ω direncin V–I grafiği doğru kalırken akkor lambanın teli
// ısındıkça direnci büyür ve grafik kıvrılır.
// Swift: FizikKit/.../Animations/BulbVsResistorVI.swift (model) + .../Views/Animations/BulbVsResistorVIView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, labZemini, kagitKarti, dik, daire, parlama, cizgi, kutu, eslem, eksenler, alfaRenk } from "./_elektrik.js";

// ---------- Model (BulbVsResistorVI.swift) ----------
const MAKS_V = 6, SABIT_R = 10;
const ORNEKLER = [[0, 0], [1, 0.25], [2, 0.33], [3, 0.39], [4, 0.44], [5, 0.48], [6, 0.50]]; // (V, I_lamba)
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const direncAkimi = (v) => sinir(Number.isFinite(v) ? v : 0, 0, MAKS_V) / SABIT_R;
function lambaAkimi(v) {
  const s = sinir(Number.isFinite(v) ? v : 0, 0, MAKS_V);
  for (let k = 0; k < ORNEKLER.length - 1; k++) {
    const [av, ai] = ORNEKLER[k], [bv, bi] = ORNEKLER[k + 1];
    if (s >= av && s <= bv) return ai + (bi - ai) * ((s - av) / Math.max(bv - av, 1e-9));
  }
  return ORNEKLER[ORNEKLER.length - 1][1];
}
function durum(kare) {
  const setup = kare.ilerleme("setup"), ramp = kare.ilerleme("rampVoltage"), cmp = kare.ilerleme("compare");
  const v = MAKS_V * ramp;
  return { setup, v, direnc: direncAkimi(v), lamba: lambaAkimi(v), isi: v / MAKS_V, karsilastir: cmp };
}

// ---------- Çizim (BulbVsResistorVIView.swift) ----------
const resRenk = R.hiz, lambaRenk = R.ivme;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  kalin(ctx, "V = " + nicelik(d.v, "V", 1), pad, 8, "tl", R.murekkep);
  kalin(ctx, "Direnç: düz · Lamba: eğri", w - pad, 8, "tr", lambaRenk);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst iki kart: sabit direnç ve ısınan akkor lamba.
  const ustY = 40, ustH = 112, ara = 12, w2 = (w - 2 * pad - ara) * 0.5;
  const resKart = dik(pad, ustY, w2, ustH), lambaKart = dik(pad + w2 + ara, ustY, w2, ustH);

  kagitKarti(ctx, resKart, 12);
  const rKutu = dik(resKart.midX - 38, resKart.minY + 12, 76, 22);
  kutu(ctx, rKutu, 5, { dolgu: alfaRenk(resRenk, 0.20) });
  kutu(ctx, rKutu, 5, { cizgiRenk: resRenk, kalinlik: 2.2 });
  kalin(ctx, "10 Ω sabit", resKart.midX, resKart.maxY - 64, "t", resRenk);
  duz(ctx, "I = " + nicelik(d.direnc, "A", 2), resKart.midX, resKart.maxY - 8, "b", R.murekkep);

  kagitKarti(ctx, lambaKart, 12);
  const bx = lambaKart.midX, by = lambaKart.minY + 24, isi = d.isi;
  if (isi > 0.05) parlama(ctx, bx, by, 28, [255, Math.round(255 * (0.55 + 0.35 * isi)), Math.round(255 * 0.15)], 0.8 * isi);
  daire(ctx, bx, by, 14, isi > 0.1 ? `rgb(255,${Math.round(255 * (0.80 + 0.18 * isi))},${Math.round(255 * (0.45 + 0.35 * isi))})` : "#FFFFFF");
  ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.strokeStyle = lambaRenk; ctx.lineWidth = 2.2; ctx.stroke();
  kalin(ctx, "Lamba (ısınır)", lambaKart.midX, lambaKart.maxY - 64, "t", lambaRenk);
  duz(ctx, "I = " + nicelik(d.lamba, "A", 2), lambaKart.midX, lambaKart.maxY - 8, "b", R.murekkep);

  // Alt kart: V–I grafiği.
  const kartUst = ustY + ustH + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 160));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 50, kart.minY + 30, Math.max(kart.w - 130, 20), Math.max(kart.h - 56, 20));
  const m = eslem(plot, [0, 0.66], [0, 6.8]);

  eksenler(ctx, plot);
  kalin(ctx, "*V* (V)", plot.minX + 6, plot.minY - 4, "bl", R.murekkep);
  duz(ctx, "*I* (A)", plot.maxX + 12, plot.maxY, "l", R.murekkep);
  for (const vv of [3, 6]) duz(ctx, sayi(vv, 0), plot.minX - 6, m.sy(vv), "r", R.ikincil);
  for (const iv of [0.3, 0.6]) duz(ctx, sayi(iv, 1), m.sx(iv), plot.maxY + 4, "t", R.ikincil);

  if (d.v > 0.05) {
    cizgi(ctx, [m.p(0, 0), m.p(d.direnc, d.v)], resRenk, 3.4, { uc: "round" });
    daire(ctx, ...m.p(d.direnc, d.v), 5, resRenk);
    const yol = [], adim = 30;
    for (let k = 0; k <= adim; k++) { const v = d.v * k / adim; yol.push(m.p(lambaAkimi(v), v)); }
    cizgi(ctx, yol, lambaRenk, 3.4, { uc: "round" });
    daire(ctx, ...m.p(d.lamba, d.v), 5, lambaRenk);
  }
  ctx.restore();
}

export const model = { direncAkimi, lambaAkimi, durum };
