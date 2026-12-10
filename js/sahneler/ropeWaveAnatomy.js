// `ropeWaveAnatomy` sahnesi (10. sınıf Dalgalar, Dalgaların Temel Kavramları): λ = 2 m, A = 10 cm, T = 1 s ipte dalga; ölçüm ve bir periyot.
// Swift: FizikKit/.../Animations/RopeWaveAnatomy.swift (model) + .../Views/Animations/RopeWaveAnatomyView.swift (çizim).
import { easeInOut, nicelikTR, sayiTR, zenginYazi } from "../anim/cizim.js";
import { R, labArka, kagitKart, golgeliTop, cizgi, kalin, duz, vektor, harita } from "./_dalgalar.js";

// ---------- Model ----------
const DALGA_BOYU = 2, GENLIK_CM = 10, PERIYOT = 1, SURAT = 2, IP_UZUNLUGU = 4;
const otelenmeCM = (x, zaman) => GENLIK_CM * Math.sin(2 * Math.PI * (x / DALGA_BOYU - zaman / PERIYOT));

/** RopeWaveAnatomy.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), olcum = kare.ilerleme("measure"), ilerle = kare.ilerleme("advanceOnePeriod");
  const t = PERIYOT * ilerle;
  return { kurulum, olcum, zaman: t, tepeX: 0.5 + SURAT * t, boncukYCM: otelenmeCM(1.5, t) };
}

// ---------- Çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), pad = 18;
  ctx.save();
  labArka(ctx, w, h);
  kalin(ctx, "λ = 2 m  ·  A = 10 cm  ·  v = 2 m/s", pad, 10, "topLeading", R.mürekkep);
  duz(ctx, "t = " + nicelikTR(d.zaman, "s", 2), w - pad, 10, "topTrailing", R.ikincilMurekkep);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  const kart = { x: pad, y: 46, w: w - 2 * pad, h: Math.max(h - 58, 220) };
  kagitKart(ctx, kart.x, kart.y, kart.w, kart.h, 12);
  const cizim = { x: kart.x + 58, y: kart.y + 46, w: Math.max(kart.w - 58 - 112, 40), h: Math.max(kart.h - 84, 80) };
  const harit = harita(cizim, [0, 4.2], [-13, 14]);
  const sifirY = harit.ekranY(0);

  // Eksenler
  vektor(ctx, [cizim.x, sifirY], [cizim.x + cizim.w, sifirY], R.mürekkep, 2);
  vektor(ctx, [cizim.x, cizim.y + cizim.h], [cizim.x, cizim.y], R.mürekkep, 2);
  kalin(ctx, "y (cm)", cizim.x + 6, cizim.y - 4, "bottomLeading", R.mürekkep);
  ctx.save(); ctx.globalAlpha *= 1;
  zenginYazi(ctx, "*x* (m)", cizim.x + cizim.w + 12, sifirY, { boyut: 20, renk: R.mürekkep, taban: "middle" });
  ctx.restore();
  for (const yv of [10, -10]) duz(ctx, yv > 0 ? "+10" : "−10", cizim.x - 6, harit.ekranY(yv), "trailing", R.ikincilMurekkep);
  for (const xv of [1, 2, 3, 4]) duz(ctx, sayiTR(xv, 0), harit.ekranX(xv), cizim.y + cizim.h + 4, "top", R.ikincilMurekkep);

  // Sinüs dalgası
  const dalga = [];
  for (let k = 0; k <= 80; k++) { const x = IP_UZUNLUGU * k / 80; dalga.push(harit.nokta(x, otelenmeCM(x, d.zaman))); }
  cizgi(ctx, dalga, R.hiz, 4, { uc: "round" });

  // Boncuk (x = 1,5 m) ve izlenen tepe
  const [bx, by] = harit.nokta(1.5, d.boncukYCM); golgeliTop(ctx, bx, by, 7.5, R.yanlis);
  const [tx, ty] = harit.nokta(d.tepeX, 10); golgeliTop(ctx, tx, ty, 7.5, R.dogru);

  // Ölçüm: λ ve A
  if (d.olcum > 0.05) {
    ctx.save(); ctx.globalAlpha *= easeInOut(d.olcum);
    const c1 = harit.nokta(0.5, 10), c2 = harit.nokta(2.5, 10), lamY = c1[1] - 16;
    cizgi(ctx, [[c1[0], lamY + 8], [c1[0], lamY], [c2[0], lamY], [c2[0], lamY + 8]], R.dogru, 2.5);
    kalin(ctx, "λ = 2 m", (c1[0] + c2[0]) / 2, lamY - 4, "bottom", R.dogru);
    vektor(ctx, [c1[0], sifirY], [c1[0], c1[1] + 4], R.yanlis, 3);
    kalin(ctx, "A = 10 cm", cizim.x + 4, sifirY + 40, "topLeading", R.yanlis);
    ctx.restore();
  }
  ctx.restore();
}

export const model = { otelenmeCM, durum };
