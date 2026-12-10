// `ohmLawSlope` sahnesi (10. sınıf Elektrik, Ohm Yasası): önce R = 4 Ω'luk dirençte V 0 → 8 V artarken V–I doğrusu (eğim = 4 Ω),
// sonra 6 Ω (1 A) ve 3 Ω (2 A) dirençlerinin 6 V altında eğim karşılaştırması.
// Swift: FizikKit/.../Animations/OhmLawSlope.swift (model) + .../Views/Animations/OhmLawSlopeView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, labZemini, kagitKarti, dik, daire, cizgi, kutu, eslem, eksenler, alfaRenk } from "./_elektrik.js";

// ---------- Model (OhmLawSlope.swift) ----------
const akim = (v, r) => (r > 0 && Number.isFinite(v) ? Math.max(0, v) / r : 0);
function durum(kare) {
  const setup = kare.ilerleme("setup"), sw = kare.ilerleme("sweep4"), cmp = kare.ilerleme("compareTwo");
  const v = 8 * sw;
  return { setup, v, i: akim(v, 4), karsilastir: cmp };
}

// ---------- Çizim (OhmLawSlopeView.swift) ----------
const r4 = R.hiz, r6 = R.yanlis, r3 = R.dogru;

function miniDirenc(ctx, cx, cy, etiket, renk) {
  const kutuR = dik(cx - 42, cy - 22, 84, 20);
  cizgi(ctx, [[kutuR.minX - 24, kutuR.midY], [kutuR.maxX + 24, kutuR.midY]], R.murekkep, 2.5);
  kutu(ctx, kutuR, 5, { dolgu: alfaRenk(renk, 0.20) });
  kutu(ctx, kutuR, 5, { cizgiRenk: renk, kalinlik: 2.2 });
  kalin(ctx, etiket, cx, kutuR.maxY + 6, "t", renk);
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  const kars = d.karsilastir > 0.05;
  if (kars) {
    kalin(ctx, "V = 6 V  ·  6 Ω → 1 A  ·  3 Ω → 2 A", pad, 8, "tl", R.murekkep);
  } else {
    kalin(ctx, "R = 4 Ω  ·  V = " + nicelik(d.v, "V", 1), pad, 8, "tl", r4);
    kalin(ctx, "I = " + nicelik(d.i, "A", 1), w - pad, 8, "tr", R.murekkep);
  }

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst şerit.
  const serit = dik(pad, 40, w - 2 * pad, 74);
  kagitKarti(ctx, serit, 12);
  if (kars) {
    const orta = serit.midX;
    miniDirenc(ctx, serit.minX + (orta - serit.minX) * 0.5, serit.midY, "6 Ω → 1 A", r6);
    miniDirenc(ctx, orta + (serit.maxX - orta) * 0.5, serit.midY, "3 Ω → 2 A", r3);
  } else {
    miniDirenc(ctx, serit.midX, serit.midY, "R = V / I = 4 Ω (sabit)", r4);
  }

  // Alt kart: V–I grafiği.
  const kartUst = serit.maxY + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 180));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 52, kart.minY + 32, Math.max(kart.w - 72, 20), Math.max(kart.h - 60, 20));
  const m = eslem(plot, [0, 2.3], [0, 9]);

  eksenler(ctx, plot);
  kalin(ctx, "*V* (V)", plot.minX + 6, plot.minY - 4, "bl", R.murekkep);
  duz(ctx, "*I* (A)", plot.maxX, plot.maxY + 4, "tr", R.murekkep);
  for (const vv of [4, 6, 8]) duz(ctx, sayi(vv, 0), plot.minX - 6, m.sy(vv), "r", R.ikincil);
  for (const iv of [1, 2]) duz(ctx, sayi(iv, 0), m.sx(iv), plot.maxY + 4, "t", R.ikincil);

  if (kars) {
    const p = yumusat(d.karsilastir);
    cizgi(ctx, [m.p(0, 6), m.p(2, 6)], alfaRenk(R.demirKenar, 0.6), 1.5, { kesik: [4, 4] });
    cizgi(ctx, [m.p(0, 0), m.p(1 * p, 6 * p)], r6, 3.6, { uc: "round" });
    daire(ctx, ...m.p(1 * p, 6 * p), 5, r6);
    cizgi(ctx, [m.p(0, 0), m.p(2 * p, 6 * p)], r3, 3.6, { uc: "round" });
    daire(ctx, ...m.p(2 * p, 6 * p), 5, r3);
    if (p > 0.65) {
      kalin(ctx, "6 Ω (dik)", ...m.p(0.95, 7.2), "b", r6);
      kalin(ctx, "3 Ω", ...m.p(2.05, 5.2), "t", r3);
    }
  } else if (d.i > 0.02) {
    cizgi(ctx, [m.p(0, 0), m.p(d.i, d.v)], r4, 3.6, { uc: "round" });
    daire(ctx, ...m.p(d.i, d.v), 5.5, r4);
    if (d.v > 4) kalin(ctx, "eğim = 4 Ω", plot.maxX, plot.minY - 4, "br", r4);
  }
  ctx.restore();
}

export const model = { akim, durum };
