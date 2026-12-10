// `tsunamiDepthSpeed` sahnesi (10. sınıf Dalgalar, Dalgaların Yayılma Sürati): derinden sığa tsunami; sürat–derinlik grafiği.
// Swift: FizikKit/.../Animations/TsunamiDepthSpeed.swift (model) + .../Views/Animations/TsunamiDepthSpeedView.swift (çizim).
import { easeInOut, nicelikTR, sayiTR, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
import { R, labArka, kagitKart, daire, cizgi, kalin, duz, vektor, harita } from "./_dalgalar.js";

// ---------- Model ----------
const ORNEKLER = [[0, 0], [10, 36], [50, 80], [100, 113], [500, 252], [1000, 356], [2000, 504], [4000, 713]]; // (m, km/h)

/** Verilen derinlikte (m) yaklaşık tsunami sürati (km/h). */
function suratKmh(derinlik) {
  const d = Math.min(Math.max(Number.isFinite(derinlik) ? derinlik : 0, 0), 4000);
  for (let i = 0; i < ORNEKLER.length - 1; i++) {
    const [ad, av] = ORNEKLER[i], [bd, bv] = ORNEKLER[i + 1];
    if (d >= ad && d <= bd) return av + (bv - av) * ((d - ad) / Math.max(bd - ad, 1e-9));
  }
  return ORNEKLER[ORNEKLER.length - 1][1];
}

/** TsunamiDepthSpeed.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), derin = kare.ilerleme("deepOcean"), sig = kare.ilerleme("shoaling");
  const p = sig > 0 ? 0.45 + 0.55 * sig : 0.45 * derin;
  let derinlik;
  if (p <= 0.45) derinlik = 4000 - 2500 * (p / 0.45);
  else { const q = (p - 0.45) / 0.55; derinlik = 1500 * Math.pow(10 / 1500, q); }
  const gorecelYuk = 0.25 + 0.75 * Math.pow(Math.max(0, (p - 0.35) / 0.65), 1.4);
  return { kurulum, ilerleme: p, derinlik, surat: suratKmh(derinlik), gorecelYuk };
}

// ---------- Çizim ----------
const KUM = "rgb(217,189,143)", GOKYUZU = "rgb(224,240,252)"; // (0,85/0,74/0,56) ve (0,88/0,94/0,99)

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), pad = 18;
  const uyari = d.ilerleme > 0.6 ? R.yanlis : R.hiz;
  ctx.save();
  labArka(ctx, w, h);
  kalin(ctx, "Derinlik: " + nicelikTR(Math.round(d.derinlik), "m", 0), pad, 8, "topLeading", R.mürekkep);
  kalin(ctx, "v = " + nicelikTR(Math.round(d.surat), "km/h", 0), w - pad, 8, "topTrailing", uyari);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  // Üst kesit
  const okyanus = { x: pad, y: 40, w: w - 2 * pad, h: Math.max(124, h * 0.33) };
  yuvarlakDikdortgen(ctx, okyanus.x, okyanus.y, okyanus.w, okyanus.h, 12); ctx.fillStyle = GOKYUZU; ctx.fill();
  const yuzeyY = okyanus.y + okyanus.h * 0.44;
  const dalgaX = okyanus.x + 34 + d.ilerleme * Math.max(okyanus.w - 78, 40);
  const dalgaH = d.gorecelYuk * (okyanus.h * 0.36), sigma = 34 - 16 * d.ilerleme;
  // Su + tsunami tepesi
  ctx.beginPath(); ctx.moveTo(okyanus.x, okyanus.y + okyanus.h);
  for (let k = 0; k <= 60; k++) {
    const x = okyanus.x + (k / 60) * okyanus.w, dx = x - dalgaX;
    ctx.lineTo(x, yuzeyY - dalgaH * Math.exp(-(dx * dx) / (2 * sigma * sigma)));
  }
  ctx.lineTo(okyanus.x + okyanus.w, okyanus.y + okyanus.h); ctx.closePath();
  ctx.fillStyle = alfaRenk(R.hiz, 0.45); ctx.fill();
  // Deniz tabanı
  const alt = okyanus.y + okyanus.h, sag = okyanus.x + okyanus.w;
  ctx.beginPath(); ctx.moveTo(okyanus.x, alt); ctx.lineTo(okyanus.x, alt - 14); ctx.lineTo(okyanus.x + okyanus.w * 0.48, alt - 18);
  ctx.lineTo(sag - 24, yuzeyY + 6); ctx.lineTo(sag, yuzeyY - 10); ctx.lineTo(sag, alt); ctx.closePath();
  ctx.fillStyle = KUM; ctx.fill();
  yuvarlakDikdortgen(ctx, okyanus.x, okyanus.y, okyanus.w, okyanus.h, 12); ctx.strokeStyle = alfaRenk(R.railEdge, 0.6); ctx.lineWidth = 1.5; ctx.stroke();
  duz(ctx, "Derin (4000 m)", okyanus.x + 12, alt - 22, "bottomLeading", R.mürekkep);
  kalin(ctx, "Sığ kıyı", sag - 10, okyanus.y + 8, "topTrailing", R.yanlis);

  // Alt kart: Sürat–Derinlik grafiği
  const kartUst = alt + 12;
  const kart = { x: pad, y: kartUst, w: w - 2 * pad, h: Math.max(h - kartUst - 10, 152) };
  kagitKart(ctx, kart.x, kart.y, kart.w, kart.h, 12);
  const cizim = { x: kart.x + 58, y: kart.y + 30, w: Math.max(kart.w - 58 - 140, 20), h: Math.max(kart.h - 56, 20) };
  const harit = harita(cizim, [0, 4200], [0, 780]);
  const taban = cizim.y + cizim.h;
  vektor(ctx, [cizim.x, taban], [cizim.x + cizim.w, taban], R.mürekkep, 2);
  vektor(ctx, [cizim.x, taban], [cizim.x, cizim.y], R.mürekkep, 2);
  kalin(ctx, "Sürat (km/h)", cizim.x + 6, cizim.y - 4, "bottomLeading", R.hiz);
  duz(ctx, "Derinlik (m)", cizim.x + cizim.w + 14, taban + 2, "bottomLeading", R.mürekkep);
  for (const vv of [350, 700]) duz(ctx, sayiTR(vv, 0), cizim.x - 6, harit.ekranY(vv), "trailing", R.ikincilMurekkep);
  for (const dv of [1000, 4000]) duz(ctx, sayiTR(dv, 0), harit.ekranX(dv), taban + 4, "top", R.ikincilMurekkep);
  cizgi(ctx, ORNEKLER.map(([dd, vv]) => harit.nokta(dd, vv)), alfaRenk(R.hiz, 0.32), 2.5, { kesik: [5, 4] });
  const izli = [];
  for (let k = 0; k <= 32; k++) { const dd = 4000 - (4000 - d.derinlik) * k / 32; izli.push(harit.nokta(dd, suratKmh(dd))); }
  cizgi(ctx, izli, R.hiz, 3.6, { uc: "round" });
  const [px, py] = harit.nokta(d.derinlik, d.surat); daire(ctx, px, py, 6, uyari);
  ctx.restore();
}

export const model = { suratKmh, durum };
