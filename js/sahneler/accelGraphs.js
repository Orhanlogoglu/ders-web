// `accelGraphs` sahnesi (10. sınıf, Sabit İvmeli Hareket): v₀ = 2 m/s, a = 2 m/s² ile hızlanan otomobil; v–t (eğim, yamuk alan),
// x–t ve a–t grafikleri.
// Swift: FizikKit/.../Animations/AccelGraphs.swift (model) + FizikDers/.../Views/Animations/AccelGraphsView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, asfaltYol, otomobil, otomobilTepesi,
  vektor, eksenOku, cizgi, dolgu, daire, ustSatir, elipsDolgu,
} from "./_hareket.js";

// ---------- Model (AccelGraphs.swift) ----------
const V0 = 2, IVME = 2, TOPLAM_ZAMAN = 5;
const sinirZaman = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), TOPLAM_ZAMAN) : 0);
const hiz = (z) => V0 + IVME * sinirZaman(z);
const konum = (z) => { const t = sinirZaman(z); return V0 * t + 0.5 * IVME * t * t; };
const SON_HIZ = hiz(TOPLAM_ZAMAN), TOPLAM_YOL = konum(TOPLAM_ZAMAN);
const IZ_ZAMANLARI = [0, 1, 2, 3, 4, 5];

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), drive = kare.ilerleme("drive"), egim = kare.ilerleme("slope"),
    trap = kare.ilerleme("trapezoid"), hepsi = kare.ilerleme("allGraphs");
  const t = TOPLAM_ZAMAN * drive;
  const izler = drive > 0 ? IZ_ZAMANLARI.filter((x) => x <= t + 1e-9).map(konum) : [];
  return {
    kurulum, zaman: t, konum: konum(t), hiz: hiz(t), izler, egim,
    dikdortgen: Math.min(Math.max(trap / 0.45, 0), 1), ucgen: Math.min(Math.max((trap - 0.45) / 0.55, 0), 1), ekstra: hepsi,
  };
}

// ---------- Çizim (AccelGraphsView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 18;
  const yolUstY = Math.max(122, h * 0.31), pistSol = padX + 36, pistSag = w - padX - 36, pistGen = Math.max(pistSag - pistSol, 20);
  const pistX = (m) => pistSol + (m / TOPLAM_YOL) * pistGen;

  ustSatir(ctx, w, `v₀ = 2${" "}m/s  ·  a = 2${" "}m/s²`, C.mürekkep, "t = " + nicelik(d.zaman, "s", 1), padX);

  katman(ctx, kurulum, () => {
    const buyuk = [0, 15, 35].map(pistX), kucuk = [0, 5, 10, 15, 20, 25, 30, 35].map(pistX);
    asfaltYol(ctx, { soldan: padX, sagdan: w - padX, yolUstY, yolYuk: 13, buyukCentik: buyuk, kucukCentik: kucuk, manzara: true });
    for (const m of [0, 15, 35]) {
      metin(ctx, m === 35 ? `35${" "}m` : sayi(m, 0), pistX(m), yolUstY + 21, "top", C.ikincil, orta);
    }
    // Giderek açılan 1 s yol izleri.
    for (const iz of d.izler) elipsDolgu(ctx, dik(pistX(iz) - 4, yolUstY + 2.5, 8, 8), "rgb(255,214,77)");

    const arabaX = pistX(d.konum), arabaUz = 66;
    otomobil(ctx, { merkezX: arabaX, yolUstY, uzunluk: arabaUz, bakis: 1, govde: C.konum, fren: false });
    const tepe = otomobilTepesi(yolUstY, arabaUz), vY = Math.max(56, tepe - 10), aY = Math.max(36, vY - 20);
    const vUz = Math.min((d.hiz / SON_HIZ) * 66, w - padX - arabaX - 4);
    if (vUz > 8) vektor(ctx, [arabaX, vY], [arabaX + vUz, vY], C.hiz, 3.2);
    const aUz = Math.min(36, w - padX - arabaX - 4);
    if (aUz > 8) vektor(ctx, [arabaX, aY], [arabaX + aUz, aY], C.ivme, 2.8);
  });

  // Alt bölüm: solda büyük v–t kartı (%55), sağda üstte x–t, altta a–t.
  const kartlarUst = yolUstY + 46, kartlarYuk = Math.max(h - kartlarUst - 10, 140), bosluk = 12;
  const mevcutGen = w - 2 * padX - bosluk, solGen = mevcutGen * 0.55, sagGen = mevcutGen - solGen;
  const sagUstYuk = (kartlarYuk - bosluk) * 0.56, sagAltYuk = kartlarYuk - bosluk - sagUstYuk;
  hizKarti(ctx, dik(padX, kartlarUst, solGen, kartlarYuk), d, kurulum);
  konumKarti(ctx, dik(padX + solGen + bosluk, kartlarUst, sagGen, sagUstYuk), d, kurulum);
  ivmeKarti(ctx, dik(padX + solGen + bosluk, kartlarUst + sagUstYuk + bosluk, sagGen, sagAltYuk), d, kurulum);
}

function hizKarti(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 44, kart.minY + 32, Math.max(kart.w - 110, 20), Math.max(kart.h - 60, 20));
    const harf = harita(plot, [0, 5.5], [0, 14]), p = harf.nokta;

    // Yamuk alanı: önce dikdörtgen (10 m), sonra üçgen (25 m).
    if (d.dikdortgen > 0.01) {
      const tR = TOPLAM_ZAMAN * yumusat(d.dikdortgen);
      const x0 = harf.ekranX(0), x1 = harf.ekranX(tR), yUst = harf.ekranY(V0), yAlt = harf.ekranY(0);
      ctx.save(); ctx.fillStyle = "rgba(0,102,230,0.22)"; ctx.fillRect(x0, yUst, Math.max(x1 - x0, 0), Math.max(yAlt - yUst, 0)); ctx.restore();
    }
    if (d.ucgen > 0.01) {
      const tT = TOPLAM_ZAMAN * yumusat(d.ucgen);
      dolgu(ctx, [p(0, V0), p(tT, hiz(tT)), p(tT, V0)], "rgba(58,43,176,0.20)");
    }
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.hiz, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const y of [2, 12]) metin(ctx, sayi(y, 0), plot.minX - 6, harf.ekranY(y), "trailing", C.ikincil, orta);
    metin(ctx, "5", harf.ekranX(5), plot.maxY + 4, "top", C.ikincil, orta);

    if (d.zaman > 0.01) {
      cizgi(ctx, [p(0, V0), p(d.zaman, d.hiz)], C.hiz, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, d.hiz); daire(ctx, ux, uy, 5, C.hiz);
    }
    // Eğim üçgeni (1..2 s -> 4..6 m/s): alan aşaması başlayınca temiz kalır.
    if (d.egim > 0.01 && d.dikdortgen < 0.05) {
      katman(ctx, yumusat(d.egim), () => {
        const tri = [p(1, 4), p(2, 4), p(2, 6)];
        dolgu(ctx, tri, "rgba(166,90,0,0.24)");
        ctx.save(); ctx.beginPath(); tri.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
        ctx.strokeStyle = C.ivme; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        metin(ctx, "eğim = 2", plot.minX + 8, plot.minY + 12, "topLeading", C.ivme, kalin);
      });
    }
    if (d.dikdortgen > 0.7) {
      const etiket = d.ucgen > 0.7 ? `10 + 25 = 35${" "}m` : `Dikdörtgen: 10${" "}m`;
      metin(ctx, etiket, plot.minX + 10, plot.minY + 12, "topLeading", C.konum, kalin);
    }
  });
}

function ekstraKartPlot(kart) { return dik(kart.minX + 42, kart.minY + 26, Math.max(kart.w - 54, 20), Math.max(kart.h - 36, 20)); }

function konumKarti(ctx, kart, d, kurulum) {
  const gorunur = Math.max(kurulum * 0.35, yumusat(d.ekstra));
  katman(ctx, gorunur, () => {
    kagitKarti(ctx, kart, 12);
    const plot = ekstraKartPlot(kart), harf = harita(plot, [0, 5.5], [0, 40]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 1.8);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 1.8);
    metin(ctx, "*x* (m)", plot.minX + 6, plot.minY - 2, "bottomLeading", C.konum, kalin);
    metin(ctx, "35", plot.minX - 5, harf.ekranY(35), "trailing", C.ikincil, orta);
    const tMax = d.ekstra > 0 ? TOPLAM_ZAMAN * d.ekstra : d.zaman;
    if (tMax > 0.05) {
      const nk = [], adim = 28;
      for (let k = 0; k <= adim; k++) { const t = (tMax * k) / adim; nk.push(p(t, konum(t))); }
      cizgi(ctx, nk, C.konum, 3.2, { uc: "round" });
      const [ux, uy] = p(tMax, konum(tMax)); daire(ctx, ux, uy, 4.5, C.konum);
    }
  });
}

function ivmeKarti(ctx, kart, d, kurulum) {
  const gorunur = Math.max(kurulum * 0.35, yumusat(d.ekstra));
  katman(ctx, gorunur, () => {
    kagitKarti(ctx, kart, 12);
    const plot = ekstraKartPlot(kart), harf = harita(plot, [0, 5.5], [0, 3.2]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 1.8);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 1.8);
    metin(ctx, "*a* (m/s²)", plot.minX + 6, plot.minY - 2, "bottomLeading", C.ivme, kalin);
    metin(ctx, "2", plot.minX - 5, harf.ekranY(2), "trailing", C.ikincil, orta);
    const tMax = d.ekstra > 0 ? TOPLAM_ZAMAN * d.ekstra : d.zaman;
    if (tMax > 0.05) {
      cizgi(ctx, [p(0, 2), p(tMax, 2)], C.ivme, 3.2, { uc: "round" });
      const [ux, uy] = p(tMax, 2); daire(ctx, ux, uy, 4.5, C.ivme);
    }
  });
}

// Sınama için (konsol): AccelGraphsTests ile karşılaştırılır.
export const model = { hiz, konum, durum };
