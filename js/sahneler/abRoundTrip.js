// `abRoundTrip` sahnesi (10. sınıf, Sabit Hızlı Hareket): 1. koşucu A→B, 2. koşucu A→B→A; artı/eksi alanlı v–t grafiği.
// Swift: FizikKit/.../Animations/ABRoundTrip.swift (model) + FizikDers/.../Views/Animations/ABRoundTripView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, kosucu,
  vektor, eksenOku, cizgi, daire, alfaRenk, ustSatir,
} from "./_hareket.js";

// ---------- Model (ABRoundTrip.swift) ----------
const SURAT = 5, PIST = 100, ETAP = 20;

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), go = kare.ilerleme("goToB"), ret = kare.ilerleme("returnToA"), cmp = kare.ilerleme("compare");
  const t = ret > 0 ? ETAP + ETAP * ret : ETAP * go;
  return {
    kurulum, zaman: t,
    k1: PIST * go, v1: go > 0 && ret === 0 ? SURAT : 0,
    k2: ret > 0 ? PIST * (1 - ret) : PIST * go, v2: ret > 0 ? -SURAT : go > 0 ? SURAT : 0,
    gidis: go, donus: ret, karsilastirma: cmp,
  };
}

// ---------- Çizim (ABRoundTripView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 20;

  ustSatir(ctx, w, "1: A → B   ·   2: A → B → A", C.mürekkep, "t = " + nicelik(d.zaman, "s", 0), padX);

  const pistSol = padX + 46, pistSag = w - padX - 44, pistGen = Math.max(pistSag - pistSol, 20);
  const tx = (m) => pistSol + (m / PIST) * pistGen;
  const sirit1 = Math.max(84, h * 0.22), sirit2 = Math.max(144, h * 0.39);

  katman(ctx, kurulum, () => {
    // A ve B dikey kılavuz çizgileri.
    for (const [m, ad] of [[0, `A (0${" "}m)`], [100, `B (100${" "}m)`]]) {
      const x = tx(m);
      cizgi(ctx, [[x, sirit1 - 34], [x, sirit2 + 8]], alfaRenk(C.railEdge, 0.45), 1.5, { kesik: [4, 4] });
      metin(ctx, ad, x, sirit2 + 12, "top", C.ikincil, orta);
    }
    seritCiz(ctx, sirit1, pistSol, pistSag, "1.", tx(d.k1), d.k1, d.v1, C.hiz);
    const r2Renk = d.donus > 0 ? C.ivme : C.hiz, r2Mesafe = d.donus > 0 ? 200 - d.k2 : d.k2;
    seritCiz(ctx, sirit2, pistSol, pistSag, "2.", tx(d.k2), r2Mesafe, d.v2, r2Renk);

    // Alt kart: 2. koşucunun artı/eksi alanlı v–t grafiği.
    const kartUst = sirit2 + 42;
    const kart = dik(padX, kartUst, w - 2 * padX, Math.max(h - kartUst - 10, 126));
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 52, kart.minY + 30, Math.max(kart.w - 70, 20), Math.max(kart.h - 46, 20));
    const harf = harita(plot, [0, 43], [-7, 7.5]), p = harf.nokta, sifirY = harf.ekranY(0);

    if (d.gidis > 0.01) {
      const tSon = ETAP * d.gidis, x0 = harf.ekranX(0), x1 = harf.ekranX(tSon), yUst = harf.ekranY(5);
      const gen = Math.max(x1 - x0, 0), yuk = Math.max(sifirY - yUst, 0);
      ctx.save(); ctx.fillStyle = alfaRenk(C.hiz, 0.20); ctx.fillRect(x0, yUst, gen, yuk); ctx.restore();
      if (d.gidis > 0.55) metin(ctx, `+100${" "}m`, x0 + gen / 2, yUst + yuk / 2, "center", C.hiz, kalin);
    }
    if (d.donus > 0.01) {
      const tSon = ETAP + ETAP * d.donus, x0 = harf.ekranX(20), x1 = harf.ekranX(tSon), yAlt = harf.ekranY(-5);
      const gen = Math.max(x1 - x0, 0), yuk = Math.max(yAlt - sifirY, 0);
      ctx.save(); ctx.fillStyle = alfaRenk(C.ivme, 0.22); ctx.fillRect(x0, sifirY, gen, yuk); ctx.restore();
      if (d.donus > 0.55) metin(ctx, `−100${" "}m`, x0 + gen / 2, sifirY + yuk / 2, "center", C.ivme, kalin);
    }

    eksenOku(ctx, [plot.minX, sifirY], [plot.maxX, sifirY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.hiz, kalin);
    metin(ctx, "*t* (s)", plot.maxX, sifirY - 6, "bottomTrailing", C.mürekkep, orta);
    for (const v of [5, -5]) metin(ctx, v > 0 ? "+5" : "−5", plot.minX - 6, harf.ekranY(v), "trailing", C.ikincil, orta);
    for (const t of [20, 40]) metin(ctx, sayi(t, 0), harf.ekranX(t), sifirY + 4, "top", C.ikincil, orta);

    if (d.gidis > 0.01) cizgi(ctx, [p(0, 5), p(ETAP * d.gidis, 5)], C.hiz, 3.5, { uc: "round" });
    if (d.donus > 0.01) {
      const tSon = ETAP + ETAP * d.donus;
      cizgi(ctx, [p(20, 5), p(20, -5)], C.ikincil, 1.5, { kesik: [4, 4] });
      cizgi(ctx, [p(20, -5), p(tSon, -5)], C.ivme, 3.5, { uc: "round" });
      const [ux, uy] = p(tSon, -5); daire(ctx, ux, uy, 5, C.ivme);
    }
    if (d.karsilastirma > 0.05) {
      katman(ctx, yumusat(d.karsilastirma), () => metin(ctx, `1: +100${" "}m  ·  2: Δx = 0`, plot.maxX, plot.minY - 4, "bottomTrailing", C.dogru, kalin));
    }
  });
}

function seritCiz(ctx, y, sol, sag, etiket, konumX, mesafe, hiz, renk) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(sol - 6, y, sag - sol + 12, 7, 3);
  ctx.fillStyle = "rgba(199,112,87,0.68)"; ctx.fill(); ctx.restore(); // (0.78, 0.44, 0.34)
  metin(ctx, etiket, sol - 16, y - 10, "trailing", C.mürekkep, kalin);
  const bakis = hiz < -0.1 ? -1 : 1;
  kosucu(ctx, { ayakX: konumX, zeminY: y, boy: 34, bakis, adimFazi: mesafe * 0.45, forma: renk });
  if (Math.abs(hiz) > 0.1) {
    const yon = hiz > 0 ? 1 : -1, ay = y - 24, baslaX = konumX + yon * 12;
    const sonX = Math.min(Math.max(baslaX + yon * 32, sol), sag);
    if (Math.abs(sonX - baslaX) > 10) vektor(ctx, [baslaX, ay], [sonX, ay], renk, 2.8);
  }
}

export const model = { durum };
