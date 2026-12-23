// `crateOnTruck` sahnesi (11. sınıf, Sürtünme Kuvveti): pikap kasasındaki 10 kg'lık koli, sürtünmenin yönü.
// Swift: FizikKit/.../Animations/CrateOnTruck.swift (model) + FizikDers/.../Views/Animations/CrateOnTruckView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import { pencere, olc, satirYuksekligi, katman, grup, yumusat, alfaRenk, yuvarlakDikdortgen } from "./_dusme.js";
import { TC, TCR as R, tebesirCiz, yaz, zemin, acilisOrani, kutu, kalem, ok, yerCizgisi } from "../anim/teknikCizim.js";

// ---------- Model ----------
const KUTLE = 10, A_HIZ = 2, A_FREN = 3, T_EGILIM = 1, T_HIZLAN = 3, T_SABIT = 1.5, T_FREN = 1, OYNATMA = 0.5;
const KOLI_BOY = 0.5, KOLI_YUK = 0.4, KASA_ARKA = 1.25;
const HIZ_SON = A_HIZ * T_HIZLAN, FREN_BAS = T_HIZLAN + T_SABIT, SON = FREN_BAS + T_FREN;
const ARA = { egilim: 0.5, hizlan: 0.8, ok: 0.4, sabit: 0.5, fren: 0.5 };
const sik = (v, a, b) => (Number.isFinite(v) ? Math.min(Math.max(v, a), b) : a);
const hizF = (z) => { const t = sik(z, 0, SON); return t <= T_HIZLAN ? A_HIZ * t : t <= FREN_BAS ? HIZ_SON : HIZ_SON - A_FREN * (t - FREN_BAS); };
const yolF = (z) => {
  const t = sik(z, 0, SON), d = A_HIZ * T_HIZLAN * T_HIZLAN / 2;
  if (t <= T_HIZLAN) return A_HIZ * t * t / 2;
  if (t <= FREN_BAS) return d + HIZ_SON * (t - T_HIZLAN);
  const tau = t - FREN_BAS;
  return d + HIZ_SON * T_SABIT + HIZ_SON * tau - A_FREN * tau * tau / 2;
};
const hareket = (gec, ara, uz) => Math.min(Math.max(gec - ara, 0) * OYNATMA, uz);

function durum(kare) {
  const sure = (ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
  const gec = (ad) => kare.ilerleme(ad) * sure(ad);
  const belirme = pencere(kare.ilerleme("rest"), 0, 0.6);
  const eg = gec("tendency"), hz = gec("accelerate"), sb = gec("cruise"), fr = gec("brake");
  const zaman = hareket(eg, ARA.egilim, T_EGILIM) + hareket(hz, ARA.hizlan, T_HIZLAN - T_EGILIM) + hareket(sb, ARA.sabit, T_SABIT) + hareket(fr, ARA.fren, T_FREN);
  const frenDe = kare.basladi("brake"), sabitte = kare.basladi("cruise");
  const okIvme = frenDe ? -A_FREN : A_HIZ;
  const sw = (b, g, ara) => (b ? pencere(g, 0, ara) : 0);
  const egS = sw(kare.basladi("tendency"), eg, ARA.egilim), sbS = sw(sabitte, sb, ARA.sabit), frS = sw(frenDe, fr, ARA.fren);
  const cikis = (s) => 1 - pencere(s, 0, 0.5), giris = (s) => pencere(s, 0.5, 1);
  const hizSifir = belirme * cikis(egS);
  const sifir = belirme * cikis(egS) + giris(sbS) * cikis(frS);
  const ivmeOku = giris(egS) * cikis(sbS) + giris(frS);
  const surtOkGor = kare.basladi("accelerate") ? pencere(hz, 0, ARA.ok) : 0;
  const surtOku = surtOkGor * cikis(sbS) + giris(frS);
  const hayaletSon = kare.basladi("accelerate") ? pencere(hz, ARA.ok, ARA.hizlan) : 0;
  return {
    belirme, zaman, yol: yolF(zaman), hiz: hizF(zaman), okIvme, okSurtunme: KUTLE * okIvme,
    ivmeOku, surtOku, hizSifir, ivmeSifir: sifir, surtSifir: sifir,
    hayalet: giris(egS) * (1 - hayaletSon), hayaletKayma: yolF(Math.min(zaman, T_EGILIM)),
    hizlanSatir: surtOkGor * cikis(sbS), sabitSatir: giris(sbS) * cikis(frS), frenSatir: giris(frS),
  };
}

// ---------- Çizim ----------
const T = {
  cizgi: TC.cizgi, hayaletCizgi: alfaRenk(TC.cizgi, 0.7), hayaletDolgu: alfaRenk(TC.cizgi, 0.08),
  hiz: TC.hiz, ivme: TC.ivme, surtunme: TC.surtunme,
};
const haleliOk = (ctx, x0, y0, x1, y1, renk) => ok(ctx, x0, y0, x1, y1, renk, 3.4);
const PL = { boy: 5.2, tepe: 1.8, lastikR: 0.35, jantR: 0.22, arkaDingil: 1.22, onDingil: 4.32, oyukR: 0.42, kasaUst: 1.0, kasaRay: 0.1, okOrigin: 2.6, rafUst: 1.76 };
const yay = (p0, c, p1, n = 6) => { const l = []; for (let k = 1; k <= n; k++) { const t = k / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t; l.push([a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]]); } return l; };
const yayCember = (m, r, bas, son, n = 18) => { const l = []; for (let k = 0; k <= n; k++) { const a = (bas + (son - bas) * k / n) * Math.PI / 180; l.push([m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]); } return l; };
const ON_BAS = Math.asin((0.40 - PL.lastikR) / PL.oyukR) * 180 / Math.PI, ON_SON = 180 - Math.asin((0.44 - PL.lastikR) / PL.oyukR) * 180 / Math.PI;
const OYUK = yayCember([PL.onDingil, PL.lastikR], PL.oyukR, ON_BAS, ON_SON);
const GOVDE = [[2.5, 0.44], [2.5, 1.69], ...yay([2.5, 1.69], [2.5, 1.8], [2.62, 1.8]), [3.28, 1.8], ...yay([3.28, 1.8], [3.37, 1.8], [3.41, 1.75]),
  [3.86, 1.2], [4.98, 1.09], ...yay([4.98, 1.09], [5.16, 1.07], [5.19, 0.97]), [5.21, 0.58], ...yay([5.21, 0.58], [5.22, 0.41], [5.1, 0.4]), ...OYUK];
const CAM = [[2.64, 1.2], [2.64, 1.66], ...yay([2.64, 1.66], [2.64, 1.74], [2.72, 1.74]), [3.26, 1.74], ...yay([3.26, 1.74], [3.31, 1.74], [3.34, 1.7]), [3.77, 1.21]];
const KAPI = [[2.58, 1.72], [2.58, 0.49], [3.8, 0.49], [3.79, 1.18]];
const AYNA = [[3.72, 1.2], [3.72, 1.3], [3.77, 1.33], [3.84, 1.32], [3.84, 1.2]];
const FAR = [[5.0, 1.05], [5.17, 1.025], [5.2, 0.91], [5.04, 0.92]];
const TAMPON = [[4.96, 0.6], [5.215, 0.6], [5.215, 0.48], [5.14, 0.4], [4.96, 0.4]];
const ARKA_CAMURLUK = (() => { const s = Math.asin((0.5 - PL.lastikR) / PL.oyukR) * 180 / Math.PI; return [[0.74, 0.85], [1.7, 0.85], [1.7, 0.5], ...yayCember([PL.arkaDingil, PL.lastikR], PL.oyukR, s, 180 - s), [0.74, 0.5]]; })();
const RAF_DIREK = [[2.26, PL.kasaUst, 0.04, PL.rafUst - PL.kasaUst], [2.38, PL.kasaUst, 0.04, PL.rafUst - PL.kasaUst]];
const RAF_CUBUK = [[2.26, PL.rafUst - 0.04, 0.16, 0.04], [2.3, 1.3, 0.08, 0.03], [2.3, 1.52, 0.08, 0.03]];

const KENAR = 12, UST = 8, GERI = 24, YOL_ALT = 46, YOL_UST = 14, SERIT_UZ = 2, SERIT_DONEM = 5, SERIT_DER = 20;
const DIREK_DONEM = 6, DIREK_OFS = 5.2, DIREK_ARA = 6, OK_YARI = 2.6 * 4 + 2.5, TAVAN_ARA = 8, SATIR_ARA = 30, ETIKET_ARA = 6, OK_ARA = 2;
const HIZ_OLCEK = 0.18, IVME_OLCEK = 0.30, SURT_OLCEK = 0.02, SURT_YUK = 7, SIFIR_YUK = 14;
const AG = { deger: 700, satir: 600, not: 500, hayalet: 600 };

const mkg = nicelikTR(KUTLE, "kg", 1), msi = (v) => nicelikTR(v, "m/s²", 1), nN = (v) => nicelikTR(v, "N", 1);
const SATIRLAR = [
  "*f*ₛ = *m*·*a* = " + mkg + " · " + msi(A_HIZ) + " = " + nN(KUTLE * A_HIZ), "*f* = *m*·*a* = 0",
  "*f*ₛ = *m*·*a* = " + mkg + " · " + msi(A_FREN) + " = " + nN(KUTLE * A_FREN),
];
const KISA = ["*f*ₛ = *m*·*a* = " + nN(KUTLE * A_HIZ), "*f* = *m*·*a* = 0", "*f*ₛ = *m*·*a* = " + nN(KUTLE * A_FREN)];

function poly(ctx, p, kapali = true) { ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (kapali) ctx.closePath(); }

function yolKenari(ctx, w, h, yer, direkUst, arkaRest, kayma, olcek, u) {
  // Geriye akan direkler (silik) ve yol çizgileri: hareket hissi
  const aralik = DIREK_DONEM * olcek;
  let k = Math.floor((kayma - arkaRest) / aralik - DIREK_OFS / DIREK_DONEM) - 1;
  for (;;) {
    const x = arkaRest + k * aralik + DIREK_OFS * olcek - kayma;
    if (x > w + 10) break;
    if (x > 8 && x < w - 8) kalem(ctx, [[x, direkUst], [x, yer]], alfaRenk(TC.cizgi, 0.22), 2);
    k++;
  }
  yerCizgisi(ctx, 6, w - 6, yer + 1, 7);
  const ad = SERIT_DONEM * olcek, gen = SERIT_UZ * olcek, sy = yer + SERIT_DER * u;
  for (let n = Math.floor((kayma - arkaRest) / ad) - 1; ; n++) {
    const x = arkaRest + n * ad - kayma;
    if (x > w - 8) break;
    if (x + gen > 8) kalem(ctx, [[Math.max(x, 8), sy], [Math.min(x + gen, w - 8), sy]], alfaRenk(TC.cizgi, 0.75), 3);
  }
}

/** Pikap: teknik resim konturu; dolgu zemin rengi (arkadaki direkleri örter). */
function pikap(ctx, tp, donus) {
  const { x, y, s } = tp, P = (l) => l.map(([a, b]) => [x(a), y(b)]);
  const boya = (kal = 1.6, ic = 0.1) => { ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(TC.cizgi, ic); ctx.fill(); ctx.lineJoin = "round"; tebesirCiz(ctx, T.cizgi, kal); };
  const dik = (a, b, w_, h_, kal = 1.4, ic = 0.12, r = 1) => { yuvarlakDikdortgen(ctx, x(a), y(b + h_), w_ * s, h_ * s, r); boya(kal, ic); };
  dik(0.22, 0.62, 2.3, 0.08);
  for (const a of [0.4, 1.98]) dik(a, 0.7, 0.07, 0.15);
  dik(0.03, 0.85, 2.36, 0.05);
  poly(ctx, P(ARKA_CAMURLUK)); boya(1.4);
  dik(0.04, 0.68, 0.09, 0.15, 1.4, 0.5);
  poly(ctx, P(GOVDE)); boya(2.2, 0.12);
  poly(ctx, P(KAPI), false); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.65), 1.2);
  dik(2.7, 1.06, 0.16, 0.04, 1.2, 0.4);
  poly(ctx, P(CAM)); boya(1.6, 0.24);
  kalem(ctx, [[x(2.82), y(1.3)], [x(3.2), y(1.66)]], alfaRenk(TC.cizgi, 0.5), 1.2);
  poly(ctx, P(AYNA)); boya(1.2, 0.2);
  poly(ctx, P(FAR)); boya(1.2, 0.5);
  poly(ctx, P(TAMPON)); boya(1.4);
  dik(0, PL.kasaUst - PL.kasaRay, 2.4, PL.kasaRay, 1.8, 0.3);
  for (const [a, b, w_, h_] of [...RAF_DIREK, ...RAF_CUBUK]) dik(a, b, w_, h_, 1.2, 0.3);
  for (const dg of [PL.arkaDingil, PL.onDingil]) {
    const cx = x(dg), cy = y(PL.lastikR), d = (r, kal, ic) => { ctx.beginPath(); ctx.arc(cx, cy, r * s, 0, Math.PI * 2); boya(kal, ic); };
    d(PL.lastikR, 2.2, 0.06); d(PL.jantR, 1.6, 0.14);
    ctx.beginPath();
    for (let k = 0; k < 5; k++) { const a = donus + k * 2 * Math.PI / 5; ctx.moveTo(cx, cy); ctx.lineTo(cx + PL.jantR * Math.cos(a) * s, cy + PL.jantR * Math.sin(a) * s); }
    tebesirCiz(ctx, T.cizgi, 1.3);
    d(0.06, 1.2, 0.5);
  }
}

function koli(ctx, r, olcek) {
  kutu(ctx, r.x, r.y, r.w, r.h, { r: 2, dolgu: alfaRenk(TC.konum, 0.22), renk: TC.konum });
  const bw = 0.07 * olcek;
  for (const [ust, pay] of [[true, 0.26], [false, 0.18]]) {
    const hh = r.h * pay, yy = ust ? r.y : r.y + r.h - hh;
    ctx.beginPath(); ctx.rect(r.x + r.w / 2 - bw / 2, yy, bw, hh); tebesirCiz(ctx, TC.konum, 1.2);
  }
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare), sy = satirYuksekligi(), u = Math.min(Math.max(Math.min(w / 585, h / 395), 0.9), 1.6);
  const belirme = yumusat(d.belirme), yaziH = sy;
  const lag = GERI * u, yer = h - YOL_ALT * u, ustBant = UST + yaziH + 8;
  const ustu = TAVAN_ARA + OK_YARI + SATIR_ARA + Math.max(OK_YARI, yaziH / 2);
  const olcek = Math.max(Math.min((w - 2 * KENAR - lag) / PL.boy, (yer - ustu - ustBant) / PL.tepe), 1);
  const arkaRest = (w - PL.boy * olcek - lag) / 2, yol = d.yol * olcek;
  const otele = yol > 0 ? lag * (1 - Math.exp(-yol / lag)) : 0, kayma = yol - otele;
  const tp = { x: (m) => arkaRest + otele + m * olcek, y: (m) => yer - m * olcek, s: olcek, yer };

  zemin(ctx, w, h, acilisOrani(kare));
  yolKenari(ctx, w, h, yer, ustBant + DIREK_ARA, arkaRest, kayma, olcek, u);
  grup(ctx, belirme, (c) => pikap(c, tp, d.yol / PL.lastikR));

  const kasaY = tp.y(PL.kasaUst), kx = tp.x(KASA_ARKA), kw = KOLI_BOY * olcek, kh = KOLI_YUK * olcek;
  const kr = { x: kx, y: kasaY - kh, w: kw, h: kh };
  const hay = yumusat(d.hayalet);
  if (hay > 0) katman(ctx, hay, () => {
    const gx = kr.x - d.hayaletKayma * olcek;
    ctx.fillStyle = T.hayaletDolgu; ctx.fillRect(gx, kr.y, kr.w, kr.h);
    ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.rect(gx, kr.y, kr.w, kr.h); tebesirCiz(ctx, T.hayaletCizgi, 1.6); ctx.setLineDash([]);
  });
  grup(ctx, belirme, (c) => koli(c, kr, olcek));

  // Sürtünme
  const sY = kasaY - SURT_YUK, so = yumusat(d.surtOku);
  if (so > 0) katman(ctx, so, () => {
    const f = d.okSurtunme, bas = f >= 0 ? kr.x + kr.w + OK_ARA : kr.x - OK_ARA, son = bas + f * SURT_OLCEK * olcek;
    haleliOk(ctx, bas, sY, son, sY, T.surtunme);
    yaz(ctx, "*f*ₛ", (bas + son) / 2, sY - OK_YARI - OK_ARA - yaziH / 2, { ag: AG.deger, renk: T.surtunme, capa: "center" });
  });
  const sz = yumusat(d.surtSifir);
  if (sz > 0) katman(ctx, sz, () => yaz(ctx, "*f* = 0", kr.x - ETIKET_ARA, kasaY - SIFIR_YUK, { ag: AG.deger, renk: T.surtunme, capa: "trailing" }));

  // Kütle ve hayalet yazısı
  const kutleY = kr.y - ETIKET_ARA - yaziH / 2;
  katman(ctx, belirme, () => yaz(ctx, mkg, kr.x + kr.w / 2, kutleY, { ag: AG.deger, renk: R.mürekkep, capa: "center" }));
  if (hay > 0) katman(ctx, hay, () => yaz(ctx, "sürtünme olmasaydı", tp.x(0.03), kutleY - yaziH - 4, { ag: AG.hayalet, renk: R.mürekkep, capa: "leading" }));

  // Hız ve ivme
  const hizY = tp.y(PL.tepe) - TAVAN_ARA - OK_YARI, ivmeY = hizY - SATIR_ARA, ox = tp.x(PL.okOrigin);
  if (d.hiz > 0) katman(ctx, belirme * Math.min(d.hiz / 0.3, 1), () => {
    const uc = ox + d.hiz * HIZ_OLCEK * olcek;
    haleliOk(ctx, ox, hizY, uc, hizY, T.hiz);
    yaz(ctx, nicelikTR(d.hiz, "m/s", 1), uc + ETIKET_ARA, hizY, { ag: AG.deger, renk: T.hiz, capa: "leading" });
  });
  const hs = yumusat(d.hizSifir);
  if (hs > 0) katman(ctx, hs, () => yaz(ctx, "*v* = 0", ox, hizY, { ag: AG.deger, renk: T.hiz, capa: "leading" }));
  const io = yumusat(d.ivmeOku);
  if (io > 0) katman(ctx, io, () => {
    const v = d.okIvme, uc = ox + v * IVME_OLCEK * olcek;
    haleliOk(ctx, ox, ivmeY, uc, ivmeY, T.ivme);
    yaz(ctx, msi(Math.abs(v)), v >= 0 ? uc + ETIKET_ARA : uc - ETIKET_ARA, ivmeY, { ag: AG.deger, renk: T.ivme, capa: v >= 0 ? "leading" : "trailing" });
  });
  const isf = yumusat(d.ivmeSifir);
  if (isf > 0) katman(ctx, isf, () => yaz(ctx, "*a* = 0", ox, ivmeY, { ag: AG.deger, renk: T.ivme, capa: "leading" }));

  // Bilgi satırı ve "×½ yavaş"
  const satY = UST + yaziH / 2, yavas = "×½ yavaş", yg = olc(ctx, yavas, AG.not);
  const tam = Math.max(...SATIRLAR.map((s) => olc(ctx, s, AG.satir)));
  const satirlar = tam + 16 + yg <= w - 2 * KENAR ? SATIRLAR : KISA;
  [d.hizlanSatir, d.sabitSatir, d.frenSatir].forEach((g, k) => {
    const a = yumusat(g);
    if (a > 0) katman(ctx, a, () => yaz(ctx, satirlar[k], KENAR, satY, { ag: AG.satir, renk: T.surtunme, capa: "leading" }));
  });
  katman(ctx, belirme, () => yaz(ctx, yavas, w - KENAR, satY, { ag: AG.not, renk: TC.soluk, capa: "trailing" }));
}

export const model = { durum, hizF, yolF };
