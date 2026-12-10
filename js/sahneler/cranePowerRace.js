// `cranePowerRace` sahnesi (10. sınıf Enerji, "İş, Enerji ve Güç"): iki vinç aynı yükü 10 m kaldırır (aynı iş, farklı güç).
// Swift: FizikKit/.../Animations/CranePowerRace.swift (model) + FizikDers/.../Views/Animations/CranePowerRaceView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, daire, yumusat, alfaRenk, ydDolgu, ydCizgi, cizgi, nicelik, yuvarla } from "./_enerji.js";

// ---------- Model (CranePowerRace.swift) ----------
const YUK_AGIRLIK = 2000, HEDEF_YUKSEKLIK = 10, A_SURE = 20, B_SURE = 40;
const yukseklikA = (t) => HEDEF_YUKSEKLIK * Math.min(Math.max(Number.isFinite(t) ? t : 0, 0), A_SURE) / A_SURE;
const yukseklikB = (t) => HEDEF_YUKSEKLIK * Math.min(Math.max(Number.isFinite(t) ? t : 0, 0), B_SURE) / B_SURE;
function durum(kare) {
  const setup = kare.ilerleme("setup"), p1 = kare.ilerleme("firstHalf"), p2 = kare.ilerleme("secondHalf"), cmp = kare.ilerleme("compare");
  const t = p2 > 0 ? A_SURE + (B_SURE - A_SURE) * p2 : A_SURE * p1;
  const hA = yukseklikA(t), hB = yukseklikB(t);
  return { setup, zaman: t, hA, hB, isA: YUK_AGIRLIK * hA, isB: YUK_AGIRLIK * hB, karsilastirma: cmp };
}

// ---------- Çizim (CranePowerRaceView.swift) ----------
function vinc(ctx, x, kolY, zeminY, aralik, yukseklik, ad, bitti, renk, dogruR) {
  const kuleX = x - 62;
  cizgi(ctx, [[kuleX, zeminY], [kuleX, kolY], [x + 28, kolY]], R.cartTop, 6, { uc: "round", birlesim: "round" });
  cizgi(ctx, [[kuleX, kolY + 26], [kuleX + 32, kolY]], R.railEdge, 3);
  daire(ctx, x, kolY + 4, 7, renk);

  const kasaW = 52, kasaH = 34;
  const oran = Math.min(Math.max(yukseklik / HEDEF_YUKSEKLIK, 0), 1);
  const kasaAlt = zeminY - oran * aralik, kasaUst = kasaAlt - kasaH;
  cizgi(ctx, [[x, kolY + 8], [x, kasaUst]], R.mürekkep, 2.2);
  ydDolgu(ctx, x - kasaW / 2, kasaUst, kasaW, kasaH, 5, alfaRenk(renk, 0.22));
  ydCizgi(ctx, x - kasaW / 2, kasaUst, kasaW, kasaH, 5, renk, 2.5);
  yaz(ctx, nicelik(yukseklik, "m", 1), x, kasaUst + kasaH / 2, { renk: R.mürekkep, kalin: false, bag: [0.5, 0.5] });
  yaz(ctx, bitti ? `${ad} ✓` : ad, x, kolY - 8, { renk: bitti ? dogruR : renk, bag: [0.5, 1] });
}

function ozetKarti(ctx, x, y, gen, yuk, baslik, alt, renk) {
  kagitKarti(ctx, x, y, gen, yuk, 10);
  yaz(ctx, baslik, x + gen / 2, y + 8, { renk, bag: [0.5, 0] });
  yaz(ctx, alt, x + gen / 2, y + yuk - 8, { renk: R.mürekkep, kalin: false, bag: [0.5, 1] });
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const aR = R.hiz, bR = R.ivme, dogruR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 18;

  yaz(ctx, "Yük: 2000 N  ·  h = 10 m", pad, 8, { renk: R.mürekkep });
  yaz(ctx, "t = " + nicelik(yuvarla(s.zaman), "s", 0), w - pad, 8, { renk: R.ikincil, bag: [1, 0] });

  katman(ctx, setup, () => {
    const zeminY = h - 86, kolY = 76, hedefY = kolY + 34, aralik = Math.max(zeminY - hedefY - 36, 80);
    ydDolgu(ctx, pad, zeminY, w - 2 * pad, 8, 3, R.railBottom);

    cizgi(ctx, [[pad + 10, hedefY + 34], [w - pad - 10, hedefY + 34]], alfaRenk(dogruR, 0.45), 2, { kesik: [6, 5] });
    yaz(ctx, "10 m", w * 0.5, hedefY + 30, { renk: dogruR, kalin: false, bag: [0.5, 1] });

    vinc(ctx, w * 0.27, kolY, zeminY, aralik, s.hA, "Vinç A", s.hA >= 9.95, aR, dogruR);
    vinc(ctx, w * 0.73, kolY, zeminY, aralik, s.hB, "Vinç B", s.hB >= 9.95, bR, dogruR);

    const kartY = zeminY + 16, kartH = Math.max(h - kartY - 10, 56), bosluk = 14, kartW = (w - 2 * pad - bosluk) * 0.5;
    ozetKarti(ctx, pad, kartY, kartW, kartH, "Vinç A · 1000 W", "W = " + nicelik(yuvarla(s.isA), "J", 0), aR);
    ozetKarti(ctx, pad + kartW + bosluk, kartY, kartW, kartH, "Vinç B · 500 W", "W = " + nicelik(yuvarla(s.isB), "J", 0), bR);
  });
}

export const model = { yukseklikA, yukseklikB, durum };
