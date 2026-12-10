// `constantVelocityGraphs` sahnesi (10. sınıf, Sabit Hızlı Hareket): v = 5 m/s ile giden otomobil; x–t (eğim) ve v–t (alan = 40 m) grafikleri.
// Swift: FizikKit/.../Animations/ConstantVelocityGraphs.swift (model) + FizikDers/.../Views/Animations/ConstantVelocityGraphsView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kareliKagit, asfaltYol, otomobil, otomobilTepesi,
  vektor, eksenOku, cizgi, dolgu, daire, ustSatir, elipsDolgu, alfaRenk,
} from "./_hareket.js";

// ---------- Model (ConstantVelocityGraphs.swift) ----------
const HIZ = 5, TOPLAM_ZAMAN = 8;
const sinirZaman = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), TOPLAM_ZAMAN) : 0);
const konum = (z) => HIZ * sinirZaman(z);
const alan = (z) => HIZ * sinirZaman(z);
const TOPLAM_YOL = konum(TOPLAM_ZAMAN);
const IZ_ZAMANLARI = [0, 2, 4, 6, 8];

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), drive = kare.ilerleme("drive"), egim = kare.ilerleme("slope"), a = kare.ilerleme("area");
  const t = TOPLAM_ZAMAN * drive;
  const izler = drive > 0 ? IZ_ZAMANLARI.filter((x) => x <= t + 1e-9).map(konum) : [];
  const alanDolgu = Math.min(Math.max(a / 0.78, 0), 1), alanEtiket = Math.min(Math.max((a - 0.72) / 0.25, 0), 1);
  return { kurulum, zaman: t, konum: konum(t), izler, egim, alanZamani: TOPLAM_ZAMAN * alanDolgu, alan: alanDolgu, alanEtiket };
}

// ---------- Çizim (ConstantVelocityGraphsView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 20;
  const yolUstY = Math.max(116, h * 0.30), pistSol = padX + 38, pistSag = w - padX - 38, pistGen = Math.max(pistSag - pistSol, 20);
  const pistX = (m) => pistSol + (m / TOPLAM_YOL) * pistGen;

  metin(ctx, `v = 5${" "}m/s (sabit)`, padX, 8, "topLeading", C.hiz, kalin);
  metin(ctx, "t = " + nicelik(d.zaman, "s", 1), w - padX, 8, "topTrailing", C.ikincil, orta);

  katman(ctx, kurulum, () => {
    const buyuk = [0, 10, 20, 30, 40].map(pistX), kucuk = [0, 5, 10, 15, 20, 25, 30, 35, 40].map(pistX);
    asfaltYol(ctx, { soldan: padX, sagdan: w - padX, yolUstY, yolYuk: 13, buyukCentik: buyuk, kucukCentik: kucuk, manzara: false });
    for (const m of [0, 10, 20, 30, 40]) metin(ctx, m === 40 ? `40${" "}m` : sayi(m, 0), pistX(m), yolUstY + 21, "top", C.ikincil, orta);
    for (const iz of d.izler) elipsDolgu(ctx, dik(pistX(iz) - 4, yolUstY + 2.5, 8, 8), "rgb(255,214,77)");
  });

  // Alan evresinde yolun üstünde uzanan yer değiştirme ayracı (kurulum katmanının dışında).
  if (d.alan > 0.01) {
    const x0 = pistX(0), x1 = pistX(alan(d.alanZamani)), by = yolUstY - 46;
    cizgi(ctx, [[x0, by + 6], [x0, by], [x1, by], [x1, by + 6]], C.konum, 2.5, { birlesim: "round" });
    if (d.alanEtiket > 0.05) katman(ctx, yumusat(d.alanEtiket), () => metin(ctx, `Δx = 40${" "}m`, (x0 + x1) / 2, by - 4, "bottom", C.konum, kalin));
  }

  katman(ctx, kurulum, () => {
    const arabaX = pistX(d.konum), arabaUz = 68;
    otomobil(ctx, { merkezX: arabaX, yolUstY, uzunluk: arabaUz, bakis: 1, govde: C.konum, fren: false });
    if (d.alan < 0.05) {
      const okY = otomobilTepesi(yolUstY, arabaUz) - 10, okUz = Math.min(56, Math.max(36, w * 0.09));
      vektor(ctx, [arabaX, okY], [Math.min(arabaX + okUz, w - padX - 4), okY], C.hiz, 3.2);
    }
  });

  const kartlarUst = yolUstY + 46, kartlarYuk = Math.max(h - kartlarUst - 10, 130), bosluk = 12, kartGen = (w - 2 * padX - bosluk) / 2;
  konumGrafigi(ctx, dik(padX, kartlarUst, kartGen, kartlarYuk), d, kurulum);
  hizGrafigi(ctx, dik(padX + kartGen + bosluk, kartlarUst, kartGen, kartlarYuk), d, kurulum);
}

function konumGrafigi(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kareliKagit(ctx, kart);
    const plot = dik(kart.minX + 44, kart.minY + 32, Math.max(kart.w - 110, 20), Math.max(kart.h - 60, 20));
    const harf = harita(plot, [0, 8.6], [0, 44]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*x* (m)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.konum, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const t of [4, 8]) metin(ctx, sayi(t, 0), harf.ekranX(t), plot.maxY + 4, "top", C.ikincil, orta);
    for (const y of [20, 40]) metin(ctx, sayi(y, 0), plot.minX - 6, harf.ekranY(y), "trailing", C.ikincil, orta);
    if (d.zaman > 0.01) {
      cizgi(ctx, [p(0, 0), p(d.zaman, d.konum)], C.konum, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, d.konum); daire(ctx, ux, uy, 5, C.konum);
    }
    if (d.egim > 0.01) {
      katman(ctx, yumusat(d.egim), () => {
        const tri = [p(2, 10), p(4, 10), p(4, 20)];
        dolgu(ctx, tri, alfaRenk(C.ivme, 0.22));
        ctx.save(); ctx.beginPath(); tri.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
        ctx.strokeStyle = C.ivme; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore();
        metin(ctx, "eğim = 5", plot.minX + 8, plot.minY + 12, "topLeading", C.ivme, kalin);
      });
    }
  });
}

function hizGrafigi(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kareliKagit(ctx, kart);
    const plot = dik(kart.minX + 44, kart.minY + 32, Math.max(kart.w - 110, 20), Math.max(kart.h - 60, 20));
    const harf = harita(plot, [0, 8.6], [0, 7.5]), p = harf.nokta;
    if (d.alan > 0.01) {
      const x0 = harf.ekranX(0), x1 = harf.ekranX(d.alanZamani), yUst = harf.ekranY(HIZ), yAlt = harf.ekranY(0);
      const gen = Math.max(x1 - x0, 0), yuk = Math.max(yAlt - yUst, 0);
      ctx.save(); ctx.fillStyle = alfaRenk(C.konum, 0.22); ctx.fillRect(x0, yUst, gen, yuk); ctx.restore();
      if (d.alanEtiket > 0.05) katman(ctx, yumusat(d.alanEtiket), () => metin(ctx, `40${" "}m`, x0 + gen / 2, yUst + yuk / 2, "center", C.konum, kalin));
    }
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.hiz, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const t of [4, 8]) metin(ctx, sayi(t, 0), harf.ekranX(t), plot.maxY + 4, "top", C.ikincil, orta);
    metin(ctx, "5", plot.minX - 6, harf.ekranY(5), "trailing", C.ikincil, orta);
    if (d.zaman > 0.01) {
      cizgi(ctx, [p(0, 5), p(d.zaman, 5)], C.hiz, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, 5); daire(ctx, ux, uy, 5, C.hiz);
    }
  });
}

export const model = { konum, durum };
