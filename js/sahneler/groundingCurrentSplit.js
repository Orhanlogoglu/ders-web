// `groundingCurrentSplit` sahnesi (10. sınıf Elektrik, Topraklamanın Önemi): 220 V şebekede 99 Ω kaçak dirençli gövdeye dokunan
// 1100 Ω'luk insandan geçen akım, paralel topraklama teli direnci arttıkça büyür (1 Ω → ≈2 mA, 50 Ω → ≈65 mA, topraksız ≈183,5 mA).
// Swift: FizikKit/.../Animations/GroundingCurrentSplit.swift (model) + .../Views/Animations/GroundingCurrentSplitView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, labZemini, kagitKarti, dik, cizgi, kutu, eslem, eksenler, ok, alfaRenk } from "./_elektrik.js";

// ---------- Model (GroundingCurrentSplit.swift) ----------
const SEBEKE_V = 220, KACAK_R = 99, INSAN_R = 1100, TEHLIKE_MA = 30, MAKS_R = 100;
const topraksizMA = 1000 * SEBEKE_V / (KACAK_R + INSAN_R);
function insanMA(rT) {
  if (!Number.isFinite(rT) || rT < 0) return topraksizMA;
  if (rT === 0) return 0;
  const rPar = (rT * INSAN_R) / (rT + INSAN_R);
  const iToplam = SEBEKE_V / (KACAK_R + rPar);
  return 1000 * (iToplam * rPar) / INSAN_R;
}
function durum(kare) {
  const setup = kare.ilerleme("setup"), good = kare.ilerleme("goodGround"), poor = kare.ilerleme("poorGround"), none = kare.ilerleme("noGround");
  if (none > 0.2) return { setup, rT: MAKS_R, ma: topraksizMA, topraksiz: true, tehlike: true };
  const r = poor > 0 ? 1 + 99 * poor : 1 * Math.max(good, 0.01);
  const ma = insanMA(r);
  return { setup, rT: r, ma, topraksiz: false, tehlike: ma >= TEHLIKE_MA };
}

// ---------- Çizim (GroundingCurrentSplitView.swift) ----------
const guvenRenk = R.dogru, tehlikeRenk = R.yanlis, telRenk = R.hiz;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  const rMetin = d.topraksiz ? "Topraklama YOK" : "R_toprak = " + nicelik(Math.round(d.rT), "Ω", 0);
  const renk = d.tehlike ? tehlikeRenk : guvenRenk;
  kalin(ctx, rMetin, pad, 8, "tl", renk);
  kalin(ctx, "İnsan: " + nicelik(d.ma, "mA", 0), w - pad, 8, "tr", renk);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst şema.
  const ustY = 40, ustH = 104;
  const ust = dik(pad, ustY, w - 2 * pad, ustH);
  kagitKarti(ctx, ust, 12);

  const makine = dik(ust.minX + 20, ust.midY - 28, 58, 58);
  kutu(ctx, makine, 6, { dolgu: R.celikUst });
  kutu(ctx, makine, 6, { cizgiRenk: R.murekkep, kalinlik: 2 });
  ctx.beginPath(); ctx.arc(makine.midX, makine.midY + 4, 14, 0, Math.PI * 2); ctx.strokeStyle = telRenk; ctx.lineWidth = 2.2; ctx.stroke();

  const ayrimX = makine.maxX + 24, bitisX = ust.maxX - 200;
  const ustKolY = ust.minY + 30, altKolY = ust.maxY - 30;

  if (d.topraksiz) {
    cizgi(ctx, [[ayrimX, ustKolY], [bitisX, ustKolY]], alfaRenk(tehlikeRenk, 0.4), 2.5, { kesik: [5, 5] });
    kalin(ctx, "Topraklama yok!", bitisX + 10, ustKolY, "l", tehlikeRenk);
  } else {
    const kalinlikG = Math.max(2.2, 7 * (1 - Math.min(d.rT / 100, 0.8)));
    ok(ctx, ayrimX, ustKolY, bitisX, ustKolY, guvenRenk, kalinlikG);
    kalin(ctx, "Toprağa", bitisX + 10, ustKolY, "l", guvenRenk);
  }

  const insanKalinlik = d.tehlike ? 5.5 : 2.2;
  const hRenk = d.tehlike ? tehlikeRenk : R.ikincil;
  ok(ctx, ayrimX, altKolY, bitisX, altKolY, hRenk, insanKalinlik);
  kalin(ctx, d.tehlike ? "İnsan (TEHLİKE)" : "İnsan (2 mA)", bitisX + 10, altKolY, "l", hRenk);

  // Alt kart: İnsandan geçen akım (mA) – topraklama direnci (Ω).
  const kartUst = ustY + ustH + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 154));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 54, kart.minY + 30, Math.max(kart.w - 130, 20), Math.max(kart.h - 56, 20));
  const m = eslem(plot, [0, 105], [0, 125]);

  cizgi(ctx, [m.p(0, 30), m.p(100, 30)], alfaRenk(tehlikeRenk, 0.7), 2, { kesik: [6, 5] });
  duz(ctx, "30 mA sınırı", plot.maxX, m.sy(30) - 4, "br", tehlikeRenk);

  eksenler(ctx, plot);
  kalin(ctx, "I_insan (mA)", plot.minX + 6, plot.minY - 4, "bl", R.murekkep);
  duz(ctx, "R (Ω)", plot.maxX + 12, plot.maxY, "l", R.murekkep);
  for (const yv of [30, 100]) duz(ctx, sayi(yv, 0), plot.minX - 6, m.sy(yv), "r", R.ikincil);
  for (const rv of [50, 100]) duz(ctx, sayi(rv, 0), m.sx(rv), plot.maxY + 4, "t", R.ikincil);

  if (d.rT > 0.5) {
    const yol = [], adim = 36;
    for (let k = 0; k <= adim; k++) { const r = d.rT * k / adim; yol.push(m.p(r, insanMA(r))); }
    const cr = d.tehlike ? tehlikeRenk : guvenRenk;
    cizgi(ctx, yol, cr, 3.4, { uc: "round" });
    const curY = Math.min(insanMA(d.rT), 125);
    const [px, py] = m.p(d.rT, curY);
    ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fillStyle = cr; ctx.fill();
  }
  ctx.restore();
}

export const model = { insanMA, topraksizMA, durum };
