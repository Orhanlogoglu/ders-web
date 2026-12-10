// `threeRunnersRace` sahnesi (10. sınıf, Sabit Hızlı Hareket): K (0 m, +4 m/s), L (10 m, +2 m/s), M (30 m, −3 m/s); kesişen x–t doğruları.
// Swift: FizikKit/.../Animations/ThreeRunnersRace.swift (model) + FizikDers/.../Views/Animations/ThreeRunnersRaceView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, kosucu,
  eksenOku, cizgi, daire, ustSatir,
} from "./_hareket.js";

// ---------- Model (ThreeRunnersRace.swift) ----------
const TOPLAM_ZAMAN = 6, ML_ZAMANI = 4, KL_ZAMANI = 5;
const sinir = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), TOPLAM_ZAMAN) : 0);
const kPos = (t) => 4 * sinir(t), lPos = (t) => 10 + 2 * sinir(t), mPos = (t) => 30 - 3 * sinir(t);

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), p1 = kare.ilerleme("toMLMeet"), p2 = kare.ilerleme("toKCatchL"), p3 = kare.ilerleme("finish");
  const t = p3 > 0 ? KL_ZAMANI + (TOPLAM_ZAMAN - KL_ZAMANI) * p3 : p2 > 0 ? ML_ZAMANI + (KL_ZAMANI - ML_ZAMANI) * p2 : ML_ZAMANI * p1;
  return {
    kurulum, zaman: t, k: kPos(t), l: lPos(t), m: mPos(t),
    mlVurgu: Math.min(Math.max((p1 - 0.85) / 0.15, 0), 1), klVurgu: Math.min(Math.max((p2 - 0.80) / 0.20, 0), 1),
  };
}

// ---------- Çizim (ThreeRunnersRaceView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare), kRenk = C.hiz, lRenk = C.dogru, mRenk = C.ivme;
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 20;

  ustSatir(ctx, w, `K (+4), L (+2), M (−3${" "}m/s)`, C.mürekkep, "t = " + nicelik(d.zaman, "s", 1), padX);

  katman(ctx, kurulum, () => {
    const pistSol = padX + 34, pistSag = w - padX - 24, pistGen = Math.max(pistSag - pistSol, 20);
    const tx = (m) => pistSol + (m / 30) * pistGen;
    const seritY = [66, 102, 138];
    const ogeler = [["K", d.k, 1, kRenk, d.k], ["L", d.l, 1, lRenk, d.l - 10], ["M", d.m, -1, mRenk, 30 - d.m]];
    ogeler.forEach(([ad, pos, yon, renk, mesafe], i) => {
      const y = seritY[i];
      ctx.save(); ctx.beginPath(); ctx.roundRect(pistSol - 4, y, pistGen + 8, 5, 2.5);
      ctx.globalAlpha *= 0.5; ctx.fillStyle = C.railBottom; ctx.fill(); ctx.restore();
      metin(ctx, ad, pistSol - 12, y - 8, "trailing", renk, kalin);
      kosucu(ctx, { ayakX: tx(pos), zeminY: y, boy: 28, bakis: yon, adimFazi: mesafe * 0.65, forma: renk });
    });
    for (const m of [0, 10, 20, 30]) metin(ctx, m === 30 ? `30${" "}m` : sayi(m, 0), tx(m), seritY[2] + 8, "top", C.ikincil, orta);

    // Alt kart: x–t grafiği.
    const kartUst = seritY[2] + 34, kart = dik(padX, kartUst, w - 2 * padX, Math.max(h - kartUst - 10, 140));
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 52, kart.minY + 30, Math.max(kart.w - 124, 20), Math.max(kart.h - 54, 20));
    const harf = harita(plot, [0, 6.5], [0, 33]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*x* (m)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.mürekkep, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const xv of [10, 20, 30]) {
      const y = harf.ekranY(xv);
      cizgi(ctx, [[plot.minX, y], [plot.maxX, y]], "rgba(125,133,143,0.32)", 1, { kesik: [3, 4] });
      metin(ctx, sayi(xv, 0), plot.minX - 6, y, "trailing", C.ikincil, orta);
    }
    for (const tv of [2, 4, 6]) metin(ctx, sayi(tv, 0), harf.ekranX(tv), plot.maxY + 4, "top", C.ikincil, orta);

    if (d.zaman > 0.01) {
      const dogru = (x0, x1, renk) => {
        cizgi(ctx, [p(0, x0), p(d.zaman, x1)], renk, 3.2, { uc: "round" });
        const [ux, uy] = p(d.zaman, x1); daire(ctx, ux, uy, 4.5, renk);
      };
      dogru(0, d.k, kRenk); dogru(10, d.l, lRenk); dogru(30, d.m, mRenk);
    }
    const halka = (px, py, renk) => { ctx.beginPath(); ctx.ellipse(px, py, 8, 8, 0, 0, Math.PI * 2); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke(); };
    if (d.mlVurgu > 0.05) {
      katman(ctx, yumusat(d.mlVurgu), () => {
        const [px, py] = p(4, 18); halka(px, py, mRenk);
        metin(ctx, `M–L: 4${" "}s`, plot.maxX - 110, plot.minY - 4, "bottomTrailing", mRenk, kalin);
      });
    }
    if (d.klVurgu > 0.05) {
      katman(ctx, yumusat(d.klVurgu), () => {
        const [px, py] = p(5, 20); halka(px, py, kRenk);
        metin(ctx, `K–L: 5${" "}s`, plot.maxX, plot.minY - 4, "bottomTrailing", kRenk, kalin);
      });
    }
  });
}

export const model = { kPos, lPos, mPos, durum };
