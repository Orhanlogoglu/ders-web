// `slowStopReverse` sahnesi (10. sınıf, Sabit İvmeli Hareket): v₀ = +6 m/s, a = −2 m/s²; durup geri dönen otomobil, x–t ve v–t grafikleri.
// Swift: FizikKit/.../Animations/SlowStopReverse.swift (model) + FizikDers/.../Views/Animations/SlowStopReverseView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, asfaltYol, otomobil, otomobilTepesi,
  vektor, eksenOku, cizgi, daire, ustSatir,
} from "./_hareket.js";

// ---------- Model (SlowStopReverse.swift) ----------
const V0 = 6, IVME = -2, DONUS_ZAMANI = 3, TOPLAM_ZAMAN = 6;
const sinirZaman = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), TOPLAM_ZAMAN) : 0);
const hiz = (z) => V0 + IVME * sinirZaman(z);
const konum = (z) => { const t = sinirZaman(z); return V0 * t + 0.5 * IVME * t * t; };

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), yavasla = kare.ilerleme("slowDown"), don = kare.ilerleme("turnPoint"), geri = kare.ilerleme("reverse");
  const t = geri > 0 ? DONUS_ZAMANI + (TOPLAM_ZAMAN - DONUS_ZAMANI) * geri : DONUS_ZAMANI * yavasla;
  return { kurulum, zaman: t, konum: konum(t), hiz: hiz(t), donuste: kare.faz === "turnPoint", donusVurgu: don };
}

// ---------- Çizim (SlowStopReverseView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 20;
  const yolUstY = Math.max(122, h * 0.31), pistSol = padX + 38, pistSag = w - padX - 38, pistGen = Math.max(pistSag - pistSol, 20);
  const pistX = (m) => pistSol + (m / 10) * pistGen;

  let durumMetni, durumRenk;
  if (d.donuste) { durumMetni = `Durdu · v = 0, a = −2${" "}m/s²`; durumRenk = C.ivme; }
  else if (d.hiz > 0.05) { durumMetni = "Yavaşlıyor (v +, a −)"; durumRenk = C.hiz; }
  else if (d.hiz < -0.05) { durumMetni = "Geri hızlanıyor (v −, a −)"; durumRenk = C.konum; }
  else { durumMetni = `v₀ = +6${" "}m/s · a = −2${" "}m/s²`; durumRenk = C.mürekkep; }
  ustSatir(ctx, w, durumMetni, durumRenk, "t = " + nicelik(d.zaman, "s", 1), padX);

  katman(ctx, kurulum, () => {
    const buyuk = [0, 5, 9, 10].map(pistX), kucuk = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pistX);
    asfaltYol(ctx, { soldan: padX, sagdan: w - padX, yolUstY, yolYuk: 13, buyukCentik: buyuk, kucukCentik: kucuk, manzara: true });
    for (const m of [0, 5, 9]) metin(ctx, m === 9 ? `9${" "}m` : sayi(m, 0), pistX(m), yolUstY + 21, "top", m === 9 ? C.konum : C.ikincil, orta);

    const arabaX = pistX(d.konum), arabaUz = 68;
    const bakis = d.hiz < -0.05 ? -1 : 1, yavasliyor = d.hiz > 0.05;
    otomobil(ctx, { merkezX: arabaX, yolUstY, uzunluk: arabaUz, bakis, govde: C.konum, fren: yavasliyor });
    const tepe = otomobilTepesi(yolUstY, arabaUz), vY = Math.max(56, tepe - 10), aY = Math.max(36, vY - 20);
    const vUz = (d.hiz / V0) * 58;
    if (Math.abs(vUz) >= 8) {
      const sonX = Math.min(Math.max(arabaX + vUz, padX + 4), w - padX - 4);
      vektor(ctx, [arabaX, vY], [sonX, vY], C.hiz, 3.2);
    }
    const aSonX = Math.max(arabaX - 40, padX + 4);
    vektor(ctx, [arabaX, aY], [aSonX, aY], C.ivme, 2.8);
  });

  const kartlarUst = yolUstY + 46, kartlarYuk = Math.max(h - kartlarUst - 10, 130), bosluk = 12, kartGen = (w - 2 * padX - bosluk) / 2;
  konumGrafigi(ctx, dik(padX, kartlarUst, kartGen, kartlarYuk), d, kurulum);
  hizGrafigi(ctx, dik(padX + kartGen + bosluk, kartlarUst, kartGen, kartlarYuk), d, kurulum);
}

function konumGrafigi(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 40, kart.minY + 30, Math.max(kart.w - 106, 20), Math.max(kart.h - 56, 20));
    const harf = harita(plot, [0, 6.5], [0, 10.5]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*x* (m)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.konum, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    metin(ctx, "9", plot.minX - 6, harf.ekranY(9), "trailing", C.ikincil, orta);
    for (const t of [3, 6]) metin(ctx, sayi(t, 0), harf.ekranX(t), plot.maxY + 4, "top", C.ikincil, orta);
    if (d.zaman > 0.02) {
      const nk = [], adim = 36;
      for (let k = 0; k <= adim; k++) { const t = (d.zaman * k) / adim; nk.push(p(t, konum(t))); }
      cizgi(ctx, nk, C.konum, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, d.konum); daire(ctx, ux, uy, 5, C.konum);
    }
    if (d.donusVurgu > 0.05) { const [ux, uy] = p(3, 9); daire(ctx, ux, uy, 5.5, C.ivme); }
  });
}

function hizGrafigi(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 44, kart.minY + 30, Math.max(kart.w - 58, 20), Math.max(kart.h - 46, 20));
    const harf = harita(plot, [0, 6.5], [-7.5, 7.5]), p = harf.nokta, sifirY = harf.ekranY(0);
    eksenOku(ctx, [plot.minX, sifirY], [plot.maxX, sifirY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.hiz, kalin);
    metin(ctx, "*t* (s)", plot.maxX, sifirY - 6, "bottomTrailing", C.mürekkep, orta);
    for (const v of [6, -6]) metin(ctx, v > 0 ? "+6" : "−6", plot.minX - 6, harf.ekranY(v), "trailing", C.ikincil, orta);
    metin(ctx, "3", harf.ekranX(3), sifirY + 4, "top", C.ivme, orta);
    if (d.zaman > 0.02) {
      cizgi(ctx, [p(0, 6), p(d.zaman, d.hiz)], C.hiz, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, d.hiz); daire(ctx, ux, uy, 5, C.hiz);
    }
    if (d.donusVurgu > 0.05) { const [ux, uy] = p(3, 0); daire(ctx, ux, uy, 5.5, C.ivme); }
  });
}

export const model = { hiz, konum, durum };
