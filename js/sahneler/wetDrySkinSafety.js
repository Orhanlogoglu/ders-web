// `wetDrySkinSafety` sahnesi (10. sınıf Elektrik, Elektrik Akımının Tehlikeleri): aynı gerilimde kuru deri (100 000 Ω) ile ıslak
// deriden (1000 Ω) geçen akım; 30 mA'de kaçak akım rölesi atar. Altta I (mA) – V (V) grafiği.
// Swift: FizikKit/.../Animations/WetDrySkinSafety.swift (model) + .../Views/Animations/WetDrySkinSafetyView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, labZemini, kagitKarti, dik, daire, cizgi, eslem, eksenler, alfaRenk } from "./_elektrik.js";

// ---------- Model (WetDrySkinSafety.swift) ----------
const ISLAK_R = 1000, KURU_R = 100000, TETIK_V = 30, SEBEKE_V = 220, ROLE_MA = 30;
const islakMA = (v) => 1000 * Math.max(0, Number.isFinite(v) ? v : 0) / ISLAK_R;
const kuruMA = (v) => 1000 * Math.max(0, Number.isFinite(v) ? v : 0) / KURU_R;

function durum(kare) {
  const setup = kare.ilerleme("setup"), pTrip = kare.ilerleme("toTrip"), pMains = kare.ilerleme("toMains");
  const v = pMains > 0 ? TETIK_V + (SEBEKE_V - TETIK_V) * pMains : TETIK_V * pTrip;
  const islak = islakMA(v);
  return { setup, v, islak, kuru: kuruMA(v), role: islak >= ROLE_MA - 0.1 };
}

// ---------- Çizim (WetDrySkinSafetyView.swift) ----------
const islakRenk = R.yanlis, kuruRenk = R.dogru, vRenk = R.hiz;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  kalin(ctx, "V = " + nicelik(Math.round(d.v), "V", 0), pad, 8, "tl", vRenk);
  kalin(ctx, d.role ? "Röle 30 mA'de kesti!" : "Röle sınırı: 30 mA", w - pad, 8, "tr", d.role ? islakRenk : R.ikincil);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst iki kart.
  const ustY = 40, ustH = 92, ara = 12, w2 = (w - 2 * pad - ara) * 0.5;
  const kuruKart = dik(pad, ustY, w2, ustH), islakKart = dik(pad + w2 + ara, ustY, w2, ustH);

  kagitKarti(ctx, kuruKart, 12);
  kalin(ctx, "Kuru deri (100 kΩ)", kuruKart.midX, kuruKart.minY + 12, "t", kuruRenk);
  kalin(ctx, "I = " + nicelik(d.kuru, "mA", 1), kuruKart.midX, kuruKart.maxY - 14, "b", R.murekkep);

  kagitKarti(ctx, islakKart, 12);
  kalin(ctx, "Islak deri (1 kΩ)", islakKart.midX, islakKart.minY + 12, "t", islakRenk);
  kalin(ctx, "I = " + nicelik(Math.round(d.islak), "mA", 0), islakKart.midX, islakKart.maxY - 14, "b", islakRenk);

  // Alt kart: I (mA) – V (V) grafiği.
  const kartUst = ustY + ustH + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 160));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 54, kart.minY + 30, Math.max(kart.w - 130, 20), Math.max(kart.h - 56, 20));
  const m = eslem(plot, [0, 235], [0, 275]);

  cizgi(ctx, [m.p(0, 30), m.p(220, 30)], alfaRenk(islakRenk, 0.65), 2, { kesik: [6, 5] });
  duz(ctx, "30 mA", plot.maxX, m.sy(30) - 4, "br", islakRenk);

  eksenler(ctx, plot);
  kalin(ctx, "*I* (mA)", plot.minX + 6, plot.minY - 4, "bl", R.murekkep);
  duz(ctx, "*V* (V)", plot.maxX + 12, plot.maxY, "l", R.murekkep);
  for (const yv of [100, 220]) duz(ctx, sayi(yv, 0), plot.minX - 6, m.sy(yv), "r", R.ikincil);
  for (const vv of [30, 220]) duz(ctx, sayi(vv, 0), m.sx(vv), plot.maxY + 4, "t", R.ikincil);

  if (d.v > 1) {
    cizgi(ctx, [m.p(0, 0), m.p(d.v, d.islak)], islakRenk, 3.5, { uc: "round" });
    daire(ctx, ...m.p(d.v, d.islak), 5, islakRenk);
    cizgi(ctx, [m.p(0, 0), m.p(d.v, d.kuru)], kuruRenk, 3.5, { uc: "round" });
    daire(ctx, ...m.p(d.v, d.kuru), 5, kuruRenk);
  }
  ctx.restore();
}

export const model = { islakMA, kuruMA, durum };
