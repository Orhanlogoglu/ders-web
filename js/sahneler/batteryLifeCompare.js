// `batteryLifeCompare` sahnesi (10. sınıf Elektrik, Üreteçlerin Bağlanması): özdeş pillerle kurulu üç devrede kalan enerji (%):
// iki pil seri 2 sa, tek pil 4 sa, iki pil paralel 8 sa'te tükenir.
// Swift: FizikKit/.../Animations/BatteryLifeCompare.swift (model) + .../Views/Animations/BatteryLifeCompareView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, labZemini, kagitKarti, dik, daire, cizgi, kutu, eslem, eksenler, alfaRenk } from "./_elektrik.js";

// ---------- Model (BatteryLifeCompare.swift) ----------
const SERI = 2, TEK = 4, PARALEL = 8;
const kalanYuzde = (t, omur) => (omur > 0 && Number.isFinite(t) ? Math.max(0, 100 * (1 - Math.max(0, t) / omur)) : 0);
function durum(kare) {
  const setup = kare.ilerleme("setup"), p2 = kare.ilerleme("toTwo"), p4 = kare.ilerleme("toFour"), p8 = kare.ilerleme("toEight");
  const sa = p8 > 0 ? 4 + 4 * p8 : p4 > 0 ? 2 + 2 * p4 : 2 * p2;
  return { setup, sa, seri: kalanYuzde(sa, SERI), tek: kalanYuzde(sa, TEK), paralel: kalanYuzde(sa, PARALEL) };
}

// ---------- Çizim (BatteryLifeCompareView.swift) ----------
const seriRenk = R.yanlis, tekRenk = R.hiz, paralelRenk = R.dogru;

function bosalmaCizgisi(ctx, m, saSimdi, omur, renk) {
  const tSon = Math.min(saSimdi, omur), ySon = kalanYuzde(tSon, omur);
  cizgi(ctx, [m.p(0, 100), m.p(tSon, ySon)], renk, 3.4, { uc: "round" });
  daire(ctx, ...m.p(tSon, ySon), 5, renk);
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  kalin(ctx, "Pillerin tükenme süresi", pad, 8, "tl", R.murekkep);
  kalin(ctx, "t = " + nicelik(d.sa, "sa", 1), w - pad, 8, "tr", R.ikincil);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst: 3 canlı pil göstergesi.
  const ustY = 42, ustH = 104, ara = 10, kolW = (w - 2 * pad - 2 * ara) / 3;
  const ogeler = [
    ["2 pil seri", d.seri, seriRenk, "2 sa"],
    ["Tek pil", d.tek, tekRenk, "4 sa"],
    ["2 pil paralel", d.paralel, paralelRenk, "8 sa"],
  ];
  ogeler.forEach(([ad, yuzde, renk, sure], i) => {
    const kart = dik(pad + i * (kolW + ara), ustY, kolW, ustH);
    kagitKarti(ctx, kart, 10);
    kalin(ctx, ad, kart.midX, kart.minY + 8, "t", renk);

    const bw = Math.min(kolW - 32, 108), bh = 28, bx = kart.midX - bw * 0.5 - 3, by = kart.midY - 14;
    const kabuk = dik(bx, by, bw, bh);
    kutu(ctx, kabuk, 5, { cizgiRenk: R.murekkep, kalinlik: 2 });
    kutu(ctx, dik(kabuk.maxX, by + 7, 6, bh - 14), 2, { dolgu: R.murekkep });

    const dolW = Math.max(0, (bw - 6) * (yuzde / 100));
    if (dolW > 1) kutu(ctx, dik(bx + 3, by + 3, dolW, bh - 6), 3, { dolgu: alfaRenk(renk, 0.85) });

    const metin = yuzde < 0.5 ? `Bitti (${sure})` : `%${Math.round(yuzde)}`;
    duz(ctx, metin, kart.midX, kart.maxY - 6, "b", yuzde < 0.5 ? renk : R.murekkep);
  });

  // Alt kart: kalan enerji (%) – zaman (sa).
  const kartUst = ustY + ustH + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 154));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 54, kart.minY + 30, Math.max(kart.w - 130, 20), Math.max(kart.h - 56, 20));
  const m = eslem(plot, [0, 8.6], [0, 112]);

  eksenler(ctx, plot);
  kalin(ctx, "Enerji (%)", plot.minX + 6, plot.minY - 4, "bl", R.murekkep);
  duz(ctx, "Saat", plot.maxX + 12, plot.maxY, "l", R.murekkep);
  for (const yv of [50, 100]) duz(ctx, sayi(yv, 0), plot.minX - 6, m.sy(yv), "r", R.ikincil);
  for (const tv of [2, 4, 8]) duz(ctx, sayi(tv, 0), m.sx(tv), plot.maxY + 4, "t", R.ikincil);

  if (d.sa > 0.05) {
    bosalmaCizgisi(ctx, m, d.sa, 2, seriRenk);
    bosalmaCizgisi(ctx, m, d.sa, 4, tekRenk);
    bosalmaCizgisi(ctx, m, d.sa, 8, paralelRenk);
  }
  ctx.restore();
}

export const model = { kalanYuzde, durum };
