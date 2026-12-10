// `buoyancyScale` sahnesi (9. sınıf Akışkanlar, "Kaldırma Kuvveti"): baskül, dinamometre, taşırma kabı ve ölçü kabı.
// Swift: FizikKit/.../Animations/BuoyancyScale.swift (model) + FizikDers/.../Views/Animations/BuoyancyScaleView.swift (çizim).
import { ok, yumusat, yuvarlakDikdortgen } from "../anim/cizim.js";
import {
  R, SIVI, pencere, zaman, sayi, nicelik, DAR, yaz, katman, sol, cizgi, grad, labZemini,
  yumusakGolge, dalga, siviCiz, dinamometre, duvar, alfa, tamDuzen,
} from "./_kaldirma.js";

// ---------- Model (BuoyancyScale.swift) ----------
const G = 10, SU_YOGUNLUGU = 1000, CISIM_KESITI = 20, KAP_KESITI = 100, TABAN_OKUMA = 20, DINLENME = 1.0;
const UST_DERINLIK = -1, TAM_DERINLIK = 8, OLCU_DOLU = 150, INIS_HIZ = 3, CIKIS_HIZ = 6;
const YOGUNLUK = { aluminyum: 2700, tahta: 600 };
const govde = (madde, hacim) => ({ madde, hacim, boy: hacim / CISIM_KESITI, agirlik: hacim * 1e-6 * YOGUNLUK[madde] * G });
const ALUMINYUM = govde("aluminyum", 100), TAHTA = govde("tahta", 100);
const kaldirma = (batan) => batan * 1e-6 * SU_YOGUNLUGU * G;
function batanKapta(bottom) {
  if (!(bottom > DINLENME)) return 0;
  return Math.min(CISIM_KESITI * (bottom - DINLENME) / (1 - CISIM_KESITI / KAP_KESITI), ALUMINYUM.hacim);
}
const batanTasirma = (g, bottom) => g.hacim * Math.min(Math.max(bottom / g.boy, 0), 1);
const yuzenBatan = (g) => g.hacim * YOGUNLUK[g.madde] / SU_YOGUNLUGU;

const INIS_BAS = 0.3, KUVVET = [3.3, 3.8], TOPLAM = [3.7, 4.2];
const TASMA_SOLMA = [0.0, 0.6], TASMA_DEGIS = [1.6, 2.4], TASMA_BAS = 2.6, TASMA_NOT = [5.6, 6.4];
const YUZME_SOLMA = [0.0, 0.6], YUZME_DEGIS = [1.6, 2.4], YUZME_BIRAK = 2.8, YUZME_NOT = [4.3, 5.1];

/** Evre içinde geçen saniye: gelmediyse 0, bittiyse süre (Swift `seconds`). */
const saniye = (kare, ad) => { const f = kare.fazlar.find((x) => x.name === ad); return f ? kare.ilerleme(ad) * f.duration : 0; };

/** BuoyancyScale.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const tAsil = saniye(kare, "hangObject"), tIndir = saniye(kare, "lower"), tTasma = saniye(kare, "overflow"), tYuz = saniye(kare, "float");
  let onceki = ALUMINYUM, g = ALUMINYUM, degis = 0, dinGor = 1, kapKaris = 0, bottom = UST_DERINLIK;
  let kapBatan = 0, tasBatan = 0, taşan = 0, akis = false;

  if (kare.basladi("float")) {
    kapKaris = 1;
    const yukselen = Math.max(TAM_DERINLIK - CIKIS_HIZ * tYuz, UST_DERINLIK);
    degis = pencere(tYuz, YUZME_DEGIS[0], YUZME_DEGIS[1]);
    dinGor = 1 - degis;
    g = degis > 0 ? TAHTA : ALUMINYUM; onceki = ALUMINYUM;
    if (tYuz < YUZME_DEGIS[0]) {
      bottom = yukselen; tasBatan = batanTasirma(ALUMINYUM, bottom);
    } else {
      const denge = yuzenBatan(TAHTA) / CISIM_KESITI;
      bottom = Math.min(UST_DERINLIK + INIS_HIZ * Math.max(tYuz - YUZME_BIRAK, 0), denge);
      tasBatan = batanTasirma(degis < 0.5 ? ALUMINYUM : TAHTA, bottom);
      akis = bottom > 0 && bottom < denge && tasBatan > 0.5;
    }
    taşan = tasBatan;
  } else if (kare.basladi("overflow")) {
    onceki = ALUMINYUM; g = ALUMINYUM;
    if (tTasma < TASMA_BAS) {
      bottom = Math.max(TAM_DERINLIK - CIKIS_HIZ * tTasma, UST_DERINLIK);
      kapKaris = pencere(tTasma, TASMA_DEGIS[0], TASMA_DEGIS[1]);
      kapBatan = batanKapta(bottom);
    } else {
      kapKaris = 1;
      bottom = Math.min(UST_DERINLIK + INIS_HIZ * (tTasma - TASMA_BAS), TAM_DERINLIK);
      tasBatan = batanTasirma(ALUMINYUM, bottom);
      taşan = tasBatan;
      akis = tasBatan > 0.5 && tasBatan < ALUMINYUM.hacim - 0.5;
    }
  } else {
    const yol_ = kare.basladi("lower") ? Math.max(tIndir - INIS_BAS, 0) : 0;
    bottom = Math.min(UST_DERINLIK + INIS_HIZ * yol_, TAM_DERINLIK);
    kapBatan = batanKapta(bottom);
  }
  const batan = kapBatan + tasBatan, kuvvet = kaldirma(batan), taşanAgirlik = kaldirma(taşan);
  const asili = tasBatan > 0 && degis >= 0.5 ? 0 : kuvvet;
  const solLower = 1 - pencere(tTasma, TASMA_SOLMA[0], TASMA_SOLMA[1]);
  const solTasma = 1 - pencere(tYuz, YUZME_SOLMA[0], YUZME_SOLMA[1]);
  return {
    intro: pencere(tAsil, 0, 1), onceki, govde: g, degis, dinGor, kapKaris, bottom, batan,
    kapYuzey: DINLENME - kapBatan / KAP_KESITI, tasmaYuzey: (taşan - tasBatan) / KAP_KESITI,
    dinamometre: ALUMINYUM.agirlik - asili, baskul: TABAN_OKUMA + kuvvet - taşanAgirlik, kaldirma: kuvvet,
    taşan, taşanAgirlik, akis, akisKonum: saat * 46, dalga: 2 * Math.PI * saat / 2.4,
    kuvvetGor: pencere(tIndir, KUVVET[0], KUVVET[1]) * solLower, toplamGor: pencere(tIndir, TOPLAM[0], TOPLAM[1]) * solLower,
    tasmaGor: pencere(tTasma, TASMA_NOT[0], TASMA_NOT[1]) * solTasma, yuzmeGor: pencere(tYuz, YUZME_NOT[0], YUZME_NOT[1]),
    sonucKuvvet: kaldirma(ALUMINYUM.hacim), sonucToplam: ALUMINYUM.agirlik + TABAN_OKUMA,
    sonucYuzenAgirlik: TAHTA.agirlik, sonucYuzenHacim: yuzenBatan(TAHTA),
  };
}

// ---------- Çizim (BuoyancyScaleView.swift) ----------
const NOKTA_CM = 8, EKSEN_X = 117, GOVDE_GEN = 36, GOVDE_BOY = 40, AGIZ = 158, TUP_BOY = 56, IP_BOYU = 38;
const KAP_SOL = 57, KAP_SAG = 177, KAP_UST = 118, KAP_TABAN = 262, GAGA = [265, 176];
const MASA_Y = 322, BASKUL_SOL = 12, BASKUL_SAG = 222, OLCU_SOL = 232, OLCU_SAG = 298, OLCU_UST = 214;
const OK_N = 30, SUTUN_X = 336;
const C = { agacUst: "#D2A769", agacAlt: "#A37A45", gosterge: "#1D2A33", gostergeYazi: "#DDF5E6" };

function baskulCiz(ctx, L, d) {
  const [x, y] = L.p(BASKUL_SOL, KAP_TABAN), gen = (BASKUL_SAG - BASKUL_SOL) * L.u, yuk = (MASA_Y - KAP_TABAN) * L.u;
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 6 * L.u);
  ctx.fillStyle = grad(ctx, x + gen / 2, y, x + gen / 2, y + yuk, R.celikUst, R.celikAlt); ctx.fill();
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  const dx = x + 10 * L.u, dy = y + 14 * L.u, dg = gen - 20 * L.u, dh = yuk - 28 * L.u;
  yuvarlakDikdortgen(ctx, dx, dy, dg, dh, 4 * L.u);
  ctx.fillStyle = C.gosterge; ctx.fill(); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 1.5; ctx.stroke();
  yaz(ctx, "Baskül: " + nicelik(d.baskul, "N", 1), dx + dg / 2, dy + dh / 2, { renk: C.gostergeYazi, hiza: "center" });
}

function suCiz(ctx, L, d, yuzey, opaklik) {
  if (!(opaklik > 0.003)) return;
  siviCiz(ctx, L.p, KAP_SOL, KAP_SAG, AGIZ + yuzey * NOKTA_CM, KAP_TABAN, (x) => dalga(x, d.dalga, 0.9, 0.6), [{ renkler: SIVI.su, alfa: opaklik }]);
}

function kapDuvarlari(ctx, L, karis) {
  if (karis < 0.997) {
    katman(ctx, 1 - karis, () => duvar(ctx, [L.p(KAP_SOL - 2.5, KAP_UST), L.p(KAP_SOL - 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_UST)]));
  }
  if (karis > 0.003) {
    katman(ctx, karis, () => duvar(ctx, [L.p(KAP_SOL - 2.5, KAP_UST), L.p(KAP_SOL - 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, AGIZ - 2), L.p(GAGA[0], GAGA[1])]));
  }
}

function olcuKabiCiz(ctx, L, d) {
  const dolu = Math.min(Math.max(d.taşan / OLCU_DOLU, 0), 1), seviye = MASA_Y - (MASA_Y - OLCU_UST) * dolu;
  if (d.taşan > 0.5) {
    const [x, y] = L.p(OLCU_SOL + 1, seviye);
    ctx.fillStyle = grad(ctx, 0, y, 0, L.p(0, MASA_Y)[1], R.suUst, R.suAlt);
    ctx.fillRect(x, y, (OLCU_SAG - OLCU_SOL - 2) * L.u, (MASA_Y - seviye) * L.u);
    cizgi(ctx, [L.p(OLCU_SOL + 1, seviye), L.p(OLCU_SAG - 1, seviye)], R.suCizgi, 3, { uc: "round" });
  }
  if (d.akis) cizgi(ctx, [L.p(GAGA[0], GAGA[1]), L.p(GAGA[0], Math.max(seviye, GAGA[1] + 6))], R.suCizgi, 3, { uc: "round", kesik: [6, 5], kayma: -d.akisKonum });
  duvar(ctx, [L.p(OLCU_SOL - 2.5, OLCU_UST - 6), L.p(OLCU_SOL - 2.5, MASA_Y), L.p(OLCU_SAG + 2.5, MASA_Y), L.p(OLCU_SAG + 2.5, OLCU_UST - 6)]);
}

function cisimCiz(ctx, L, g, altY, yuzeyY, ipBasi) {
  const ust = altY - GOVDE_BOY;
  if (ipBasi != null) cizgi(ctx, [L.p(EKSEN_X, ipBasi), L.p(EKSEN_X, ust)], R.mürekkep, 2.5, { uc: "round" });
  const [x, y] = L.p(EKSEN_X - GOVDE_GEN / 2, ust), gen = GOVDE_GEN * L.u, yuk = GOVDE_BOY * L.u;
  const [c0, c1] = g.madde === "aluminyum" ? [R.celikUst, R.celikAlt] : [C.agacUst, C.agacAlt];
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.fillStyle = grad(ctx, x, y, x + gen, y + yuk, c0, c1); ctx.fill();
  const suY = L.p(0, yuzeyY)[1];
  if (y + yuk > suY) {
    const ay = Math.max(y, suY);
    yuvarlakDikdortgen(ctx, x, ay, gen, y + yuk - ay, 2);
    ctx.fillStyle = alfa(R.suAlt, 0.35); ctx.fill();
  }
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
}

function sutunCiz(ctx, L, d) {
  const x = L.p(SUTUN_X, 0)[0];
  const koy = (metin, y, renk, agirlik, a) => {
    if (!(a > 0.003)) return;
    katman(ctx, a, () => yaz(ctx, metin, x, L.p(0, y)[1], { renk, agirlik }));
  };
  const dyn = yumusat(d.dinGor), swap = yumusat(d.degis);
  koy("Dinamometre: " + nicelik(d.dinamometre, "N", 1), 34, R.mürekkep, 700, dyn);
  koy("Ağırlığı: " + nicelik(d.sonucYuzenAgirlik, "N", 1), 34, R.mürekkep, 700, swap);
  koy("alüminyum, 100" + DAR + "cm³", 34 + 26, R.ikincil, 500, 1 - swap);
  koy("tahta, 100" + DAR + "cm³", 34 + 26, R.ikincil, 500, swap);

  const ust = 122, kv = yumusat(d.kuvvetGor);
  koy("Su cisme: " + nicelik(d.sonucKuvvet, "N", 1) + " ↑", ust, R.kuvvet, 700, kv);
  koy("Cisim suya: " + nicelik(d.sonucKuvvet, "N", 1) + " ↓", ust + 26, R.kuvvet, 700, kv);
  const top = yumusat(d.toplamGor);
  koy("Toplam: " + nicelik(d.sonucToplam, "N", 1), ust + 78, R.mürekkep, 700, top);
  koy("değişmedi", ust + 104, R.mürekkep, 700, top);
  const tas = yumusat(d.tasmaGor);
  koy("Artan " + nicelik(d.sonucKuvvet, "N", 1), ust, R.mürekkep, 700, tas);
  koy("taşan suyla gitti", ust + 26, R.mürekkep, 700, tas);
  koy("Baskül değişmedi", ust + 78, R.mürekkep, 700, tas);
  const yz = yumusat(d.yuzmeGor);
  koy("Batan hacim: " + sayi(d.sonucYuzenHacim, 0) + DAR + "cm³", ust, R.mürekkep, 700, yz);
  koy("taşan suyun ağırlığı", ust + 26, R.mürekkep, 700, yz);
  koy("= cismin ağırlığı", ust + 52, R.mürekkep, 700, yz);
}

function sahneCiz(ctx, L, d) {
  const karis = yumusat(d.kapKaris);
  // Masa çizgisi ve gölgeler
  cizgi(ctx, [L.p(4, MASA_Y + 2), L.p(320, MASA_Y + 2)], alfa(R.mürekkep, 0.55), 3, { uc: "round" });
  yumusakGolge(ctx, ...L.p((BASKUL_SOL + BASKUL_SAG) / 2, MASA_Y + 6), (BASKUL_SAG - BASKUL_SOL + 20) * L.u, 10);
  if (karis > 0.003) katman(ctx, karis, () => yumusakGolge(ctx, ...L.p((OLCU_SOL + OLCU_SAG) / 2, MASA_Y + 6), (OLCU_SAG - OLCU_SOL + 20) * L.u, 10));

  baskulCiz(ctx, L, d);
  if (karis > 0.003) katman(ctx, karis, () => olcuKabiCiz(ctx, L, d));
  suCiz(ctx, L, d, d.kapYuzey, 1 - karis);
  suCiz(ctx, L, d, d.tasmaYuzey, karis);

  const yuzeyCm = karis < 0.5 ? d.kapYuzey : d.tasmaYuzey, yuzeyY = AGIZ + yuzeyCm * NOKTA_CM;
  const altY = AGIZ + d.bottom * NOKTA_CM, dyn = yumusat(d.dinGor);
  const tupTepe = altY - GOVDE_BOY - IP_BOYU - TUP_BOY;
  if (dyn > 0.003) {
    katman(ctx, dyn, () => {
      cizgi(ctx, [L.p(EKSEN_X, 0), L.p(EKSEN_X, tupTepe - 6)], alfa(R.mürekkep, 0.85), 3.5, { uc: "round" });
      dinamometre(ctx, L, EKSEN_X, tupTepe, d.dinamometre);
    });
  }
  const yeni = yumusat(d.degis);
  if (yeni < 0.997) katman(ctx, 1 - yeni, () => cisimCiz(ctx, L, d.onceki, altY, yuzeyY, dyn > 0.003 ? tupTepe + TUP_BOY : null));
  if (yeni > 0.003) katman(ctx, yeni, () => cisimCiz(ctx, L, d.govde, altY, yuzeyY, null));

  // Etki-tepki okları
  const uz = d.kaldirma * OK_N;
  if (uz * L.u > 12) {
    const solX = EKSEN_X - GOVDE_GEN / 2 - 18, sagX = EKSEN_X + GOVDE_GEN / 2 + 18, alt = Math.min(altY, KAP_TABAN - 6);
    const a = L.p(solX, alt), b = L.p(solX, alt - uz), c = L.p(sagX, alt - uz), e = L.p(sagX, alt);
    ok(ctx, a[0], a[1], b[0], b[1], { renk: R.kuvvet, kalinlik: 4 });
    ok(ctx, c[0], c[1], e[0], e[1], { renk: R.kuvvet, kalinlik: 4 });
  }
  kapDuvarlari(ctx, L, karis);
  sutunCiz(ctx, L, d);

  const kap = yumusat(Math.max(d.tasmaGor, d.yuzmeGor));
  if (kap > 0.003) {
    katman(ctx, kap, () => yaz(ctx, "taşan su: " + nicelik(d.taşanAgirlik, "N", 1),
      L.p((OLCU_SOL + OLCU_SAG) / 2 + 16, 0)[0], L.p(0, MASA_Y)[1] + 8 + 24 / 2 + 6, { hiza: "center" }));
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = tamDuzen(w, h), d = durum(kare, ortam);
  ctx.save();
  labZemini(ctx, w, h);
  const giris = yumusat(d.intro);
  if (giris > 0.003) katman(ctx, giris, () => sahneCiz(ctx, L, d));
  ctx.restore();
}

// Sınama için (konsol)
export const model = { durum, batanKapta, batanTasirma, yuzenBatan, ALUMINYUM, TAHTA };
