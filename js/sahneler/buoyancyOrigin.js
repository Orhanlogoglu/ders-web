// `buoyancyOrigin` sahnesi (9. sınıf Akışkanlar, "Kaldırma kuvveti nereden gelir?"): suda batmış küp, yüzlerdeki kuvvetler, formül kartı.
// Swift: FizikKit/.../Animations/BuoyancyOrigin.swift (model) + FizikDers/.../Views/Animations/BuoyancyOriginView.swift (çizim).
import { ok, yumusat, yuvarlakDikdortgen } from "../anim/cizim.js";
import {
  R, SIVI, pencere, zaman, sayi, nicelik, DAR, EKSI, yaz, parcaliYaz, katman, sol, cizgi, parcalar, labZemini,
  yumusakGolge, dalga, siviCiz, duvar, duzen, kagitKarti, alfa, grad, SATIR,
} from "./_kaldirma.js";

// ---------- Model (BuoyancyOrigin.swift) ----------
const G = 10, YOGUNLUK = 1000, KUP = 10, YUZ_ALANI_SI = KUP * KUP * 1e-4, HACIM_SI = KUP ** 3 * 1e-6;
const UST_DERINLIK = 10, ALT_DERINLIK = UST_DERINLIK + KUP, DUVAR_DERINLIKLERI = [5, 10, 15, 20, 25];
const basinc = (derinlik) => derinlik / 100 * YOGUNLUK * G;
const kuvvet = (derinlik) => basinc(derinlik) * YUZ_ALANI_SI;
const UST_KUVVET = kuvvet(UST_DERINLIK), ALT_KUVVET = kuvvet(ALT_DERINLIK), YAN_KUVVET = kuvvet(UST_DERINLIK + KUP / 2);
const KALDIRMA = HACIM_SI * YOGUNLUK * G;

/** BuoyancyOrigin.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const bas = kare.ilerleme("pressure"), ust = kare.ilerleme("top"), alt = kare.ilerleme("bottom");
  const yan = kare.ilerleme("sides"), fark = kare.ilerleme("difference"), uyum = kare.ilerleme("agree");
  const duvar_ = DUVAR_DERINLIKLERI.map((_, k) => { const b = 0.18 + 0.11 * k; return pencere(bas, b, b + 0.22); });
  const yanBuyume = pencere(yan, 0, 0.3), yanOpaklik = 1 - pencere(yan, 0.6, 0.95);
  const satirlar = [
    pencere(bas, 0.75, 0.95), pencere(ust, 0.3, 0.55), pencere(ust, 0.65, 0.9), pencere(alt, 0.3, 0.55), pencere(alt, 0.55, 0.8),
    pencere(alt, 0.8, 1.0), pencere(fark, 0.1, 0.3), pencere(fark, 0.3, 0.5), pencere(fark, 0.55, 0.72), pencere(fark, 0.75, 0.92),
  ];
  return {
    intro: pencere(bas, 0, 0.18), duvarOklari: duvar_,
    ustOlcu: pencere(ust, 0, 0.3), altOlcu: pencere(alt, 0, 0.25),
    ustOk: pencere(ust, 0.15, 0.65), ustEtiket: pencere(ust, 0.5, 0.75),
    altOk: pencere(alt, 0.15, 0.65), altEtiket: pencere(alt, 0.5, 0.75),
    yanBuyume, yanOpaklik, yanEtiket: pencere(yan, 0.2, 0.4) * yanOpaklik,
    goturme: pencere(fark, 0, 0.3), net: pencere(fark, 0.2, 0.5), netEtiket: pencere(fark, 0.45, 0.65), hacimEtiket: pencere(fark, 0.5, 0.7),
    veri: 1 - pencere(uyum, 0, 0.3), uyumBasinc: pencere(uyum, 0.2, 0.5), uyumArsimet: pencere(uyum, 0.45, 0.75), halka: pencere(uyum, 0.6, 0.9),
    satirlar,
    dalga: 2 * Math.PI * saat / 2.4, nabiz: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6),
  };
}

// ---------- Çizim (BuoyancyOriginView.swift) ----------
const NOKTA_CM = 6, KAP_SOL = 52, KAP_SAG = 320, KAP_AGZI = 44, YUZEY = 72, KAP_TABAN = 272;
const KUP_X = 186, KUP_YARI = 30, N_BASINA = 3, PA_BASINA = 0.026, H1_X = 236, H2_X = 280;
const CETVEL_ETIKET = 34, CETVEL_BAS = 38, CETVEL_SON = 46, SATIR1 = 304, SATIR2 = 330;
const ustYuzY = YUZEY + UST_DERINLIK * NOKTA_CM, altYuzY = YUZEY + ALT_DERINLIK * NOKTA_CM;

const KART_SATIRLARI = [
  ["P = h·d·g", false], ["F₁ = h₁·d·g·A", false], ["= 10" + DAR + "N", true], ["F₂ = h₂·d·g·A", false], ["= 20" + DAR + "N", true],
  ["F₂ > F₁", false], ["F₂ " + EKSI + " F₁", false], ["= (h₂ " + EKSI + " h₁)·A·d·g", false], ["= V·d·g = Fₖ", false], ["= 10" + DAR + "N", true],
];
const GRUP_BASLARI = [1, 3, 6, 8];

function sahneCiz(ctx, L, d) {
  const u = L.u;
  yumusakGolge(ctx, ...L.p((KAP_SOL + KAP_SAG) / 2, KAP_TABAN + 4), (KAP_SAG - KAP_SOL + 24) * u, 10);
  siviCiz(ctx, L.p, KAP_SOL, KAP_SAG, YUZEY, KAP_TABAN, (x) => dalga(x, d.dalga) / u, [{ renkler: SIVI.su, alfa: 1 }]);
  cetvelCiz(ctx, L);

  // Duvar basınç okları: sağdan sola, boyu basınçla orantılı
  DUVAR_DERINLIKLERI.forEach((derinlik, k) => {
    const uz = yumusat(d.duvarOklari[k]) * basinc(derinlik) * PA_BASINA * u;
    if (!(uz > 9)) return;
    const y = L.p(0, YUZEY + derinlik * NOKTA_CM)[1], uc = L.p(KAP_SOL, 0)[0];
    ok(ctx, uc + uz, y, uc, y, { renk: R.kuvvet, kalinlik: 4 });
  });

  kupCiz(ctx, L, d);
  olculerCiz(ctx, L, d);
  kuvvetlerCiz(ctx, L, d);
  duvar(ctx, [L.p(KAP_SOL - 2.5, KAP_AGZI), L.p(KAP_SOL - 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_AGZI)]);
  satirlarCiz(ctx, L, d);
}

function cetvelCiz(ctx, L) {
  const cent = [];
  for (const derinlik of [0, 10, 20]) {
    const y = L.p(0, YUZEY + derinlik * NOKTA_CM)[1];
    cent.push([[L.p(CETVEL_BAS, 0)[0], y], [L.p(CETVEL_SON, 0)[0], y]]);
    yaz(ctx, sayi(derinlik, 0), L.p(CETVEL_ETIKET, 0)[0], y, { renk: R.ikincil, hiza: "right", agirlik: 500 });
  }
  parcalar(ctx, cent, alfa(R.mürekkep, 0.8), 1.6);
  yaz(ctx, "cm", L.p(CETVEL_ETIKET - 12, 0)[0], L.p(0, KAP_AGZI + 2)[1], { renk: R.ikincil, hiza: "center", agirlik: 500 });
}

function kupCiz(ctx, L, d) {
  const [x, y] = L.p(KUP_X - KUP_YARI, ustYuzY), gen = 2 * KUP_YARI * L.u, yuk = (altYuzY - ustYuzY) * L.u;
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.fillStyle = grad(ctx, x, y, x + gen, y + yuk, R.celikUst, R.celikAlt); ctx.fill();
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.fillStyle = alfa(R.suAlt, 0.4); ctx.fill();
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  sol(ctx, d.hacimEtiket, () => yaz(ctx, "V", x + gen / 2, y + yuk / 2, { hiza: "center" }));
}

function olculerCiz(ctx, L, d) {
  for (const [x, yuz, ad, a] of [[H1_X, ustYuzY, "h₁", d.ustOlcu], [H2_X, altYuzY, "h₂", d.altOlcu]]) {
    sol(ctx, a, () => {
      const parca = [[L.p(x, YUZEY), L.p(x, yuz)]];
      for (const y of [YUZEY, yuz]) parca.push([L.p(x - 6, y), L.p(x + 6, y)]);
      parcalar(ctx, parca, R.mürekkep, 2, "round");
      cizgi(ctx, [L.p(KUP_X + KUP_YARI + 3, yuz), L.p(x - 6, yuz)], alfa(R.mürekkep, 0.6), 1.6, { kesik: [4, 3] });
      yaz(ctx, ad, L.p(x + 8, 0)[0], L.p(0, (YUZEY + yuz) / 2)[1]);
    });
  }
}

function kuvvetlerCiz(ctx, L, d) {
  const u = L.u, eksen = L.p(KUP_X, 0)[0], ustY = L.p(0, ustYuzY)[1], altY = L.p(0, altYuzY)[1];
  const soluk = 1 - 0.65 * yumusat(d.goturme);
  const ustUz = yumusat(d.ustOk) * UST_KUVVET * N_BASINA * u, altUz = yumusat(d.altOk) * ALT_KUVVET * N_BASINA * u;
  katman(ctx, soluk, () => {
    ok(ctx, eksen, ustY - ustUz, eksen, ustY, { renk: R.kuvvet, kalinlik: 4 });
    ok(ctx, eksen, altY + altUz, eksen, altY, { renk: R.kuvvet, kalinlik: 4 });
  });
  // Yan yüzler
  if (d.yanBuyume > 0) {
    sol(ctx, d.yanOpaklik, () => {
      const uz = yumusat(d.yanBuyume) * YAN_KUVVET * N_BASINA * u, y = L.p(0, (ustYuzY + altYuzY) / 2)[1];
      const sl = L.p(KUP_X - KUP_YARI, 0)[0], sg = L.p(KUP_X + KUP_YARI, 0)[0];
      ok(ctx, sl - uz, y, sl, y, { renk: R.kuvvet, kalinlik: 4 });
      ok(ctx, sg + uz, y, sg, y, { renk: R.kuvvet, kalinlik: 4 });
    });
  }
  sol(ctx, d.yanEtiket, () => yaz(ctx, "yanlar dengelenir", ...L.p(KUP_X, 22), { hiza: "center" }));
  // Fark: Fₖ oku
  const netUz = yumusat(d.net) * KALDIRMA * N_BASINA * u;
  if (netUz > 9) ok(ctx, eksen, altY + netUz, eksen, altY, { renk: R.kuvvet, kalinlik: 5 });
  // Etiketler
  const lx = L.p(KUP_X + 10, 0)[0];
  sol(ctx, d.ustEtiket * soluk, () => yaz(ctx, "F₁", lx, L.p(0, ustYuzY - 15)[1], { renk: R.kuvvet }));
  sol(ctx, d.altEtiket * (1 - 0.4 * yumusat(d.goturme)), () => yaz(ctx, "F₂", lx, L.p(0, altYuzY + 45)[1], { renk: R.kuvvet }));
  sol(ctx, d.netEtiket, () => yaz(ctx, "Fₖ", lx, L.p(0, altYuzY + 15)[1], { renk: R.kuvvet }));
}

function satirlarCiz(ctx, L, d) {
  const x = L.p(KUP_X, 0)[0];
  sol(ctx, d.veri, () => {
    yaz(ctx, "su: 1" + DAR + "g/cm³", x, L.p(0, SATIR1)[1], { renk: R.suCizgi, hiza: "center", agirlik: 500 });
    yaz(ctx, "A = 100" + DAR + "cm²", x, L.p(0, SATIR2)[1], { hiza: "center", agirlik: 500 });
  });
  const sonuc = nicelik(KALDIRMA, "N", 0);
  sol(ctx, d.uyumBasinc, () => parcaliYaz(ctx, [["Basınç: ", R.mürekkep], ["Fₖ = " + sonuc, R.kuvvet]], x, L.p(0, SATIR1)[1]));
  sol(ctx, d.uyumArsimet, () => parcaliYaz(ctx, [["Arşimet: ", R.mürekkep], ["Fₖ = " + sonuc, R.kuvvet]], x, L.p(0, SATIR2)[1]));
}

function satirY(indeks, kart) {
  let y = kart.y + 16 + SATIR / 2 + SATIR * indeks;
  for (const b of GRUP_BASLARI) if (indeks >= b) y += 9;
  return y;
}

function kartCiz(ctx, L, d) {
  const k = L.kart;
  kagitKarti(ctx, k.x, k.y, k.w, k.h);
  const x = k.x + 16;
  KART_SATIRLARI.forEach(([metin, deger], i) => {
    sol(ctx, d.satirlar[i], () => yaz(ctx, metin, x, satirY(i, k), { renk: deger ? R.kuvvet : R.mürekkep }));
  });
  sol(ctx, d.halka, () => {
    const ust = satirY(8, k) - SATIR / 2 - 3, alt = satirY(9, k) + SATIR / 2 + 3;
    yuvarlakDikdortgen(ctx, k.x + 7, ust, k.w - 14, alt - ust, 8);
    ctx.strokeStyle = alfa(R.kuvvet, 0.7 + 0.3 * d.nabiz); ctx.lineWidth = 2 + 1.2 * d.nabiz; ctx.stroke();
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = duzen(w, h, 0.565, 330), d = durum(kare, ortam);
  ctx.save();
  labZemini(ctx, w, h);
  const giris = yumusat(d.intro);
  if (giris > 0.003) katman(ctx, giris, () => { sahneCiz(ctx, L, d); kartCiz(ctx, L, d); });
  yaz(ctx, "Sayılar örnek değerlerdir.", 8, L.notMerkez, { renk: R.ikincil, agirlik: 500 });
  ctx.restore();
}

// Sınama için (konsol)
export const model = { basinc, kuvvet, UST_KUVVET, ALT_KUVVET, YAN_KUVVET, KALDIRMA, durum };
