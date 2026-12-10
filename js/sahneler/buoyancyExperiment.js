// `buoyancyExperiment` sahnesi (9. sınıf Akışkanlar, "Kaldırma Kuvveti": deney, ölçümler, veriler).
// Swift: FizikKit/.../Animations/BuoyancyExperimentDemo.swift (model) + FizikDers/.../Views/Animations/BuoyancyExperimentView.swift (çizim).
// Solda dinamometreye asılı cisim, taşırma kabı ve ölçü kabı; sağda canlı "batan hacim – kaldırma kuvveti" grafiği.
import { ok, yumusat } from "../anim/cizim.js";
import {
  R, SATIR, SIVI, pencere, zaman, sayi, nicelik, DAR, EKSI, yaz, katman, sol, cizgi, parcalar, grad, daire, halka, labZemini,
  yumusakGolge, dalga, siviCiz, dinamometre, duvar, nokta, kunye, duzen, grafikIskele, alfa, yol,
} from "./_kaldirma.js";
import { yuvarlakDikdortgen } from "../anim/cizim.js";

// ---------- Model (BuoyancyExperimentDemo.swift) ----------
const G = 10, KESIT = 20, UST_DERINLIK = -1.25;
const YOGUNLUK = { aluminyum: 2700, demir: 7900 }, SIVI_YOGUNLUK = { su: 1000, yag: 800 };
const govde = (madde, hacim) => ({ madde, hacim, boy: hacim / KESIT, agirlik: hacim * 1e-6 * YOGUNLUK[madde] * G });
const AL100 = govde("aluminyum", 100), DEMIR100 = govde("demir", 100), AL200 = govde("aluminyum", 200);

const kaldirma = (batan, sivi) => batan * 1e-6 * SIVI_YOGUNLUK[sivi] * G;
const batan = (g, alt) => g.hacim * Math.min(Math.max(alt / g.boy, 0), 1);
const okuma = (g, sivi, alt) => g.agirlik - kaldirma(batan(g, alt), sivi);

function deneme(faz, bas, son, g, sivi, onHazirlik, yol_, sonucBas, sonucSon, yeniNokta) {
  const t = { faz, bas, son, govde: g, sivi, onHazirlik, yol: yol_, sonucBas, sonucSon, yeniNokta };
  t.sonDerinlik = yol_[yol_.length - 1][1];
  t.sonBatan = batan(g, t.sonDerinlik);
  t.hava = g.agirlik;
  t.kaldirma = kaldirma(t.sonBatan, sivi);
  t.batik = t.hava - t.kaldirma;
  return t;
}
const DENEMELER = [
  deneme("water", 0, 1, AL100, "su", 0, [[0.04, UST_DERINLIK], [0.46, 5.75]], 0.52, 0.72, true),
  deneme("material", 0, 1, DEMIR100, "su", 0.22, [[0.22, UST_DERINLIK], [0.66, 5.75]], 0.72, 0.9, false),
  deneme("volume", 0, 0.5, AL200, "su", 0.22, [[0.22, UST_DERINLIK], [0.7, 10.75]], 0.76, 0.92, true),
  deneme("volume", 0.5, 1, AL100, "su", 0.22, [[0.22, UST_DERINLIK], [0.55, 2.5]], 0.62, 0.82, true),
  deneme("oil", 0, 1, AL100, "yag", 0.22, [[0.22, UST_DERINLIK], [0.66, 5.75]], 0.72, 0.9, true),
  deneme("depth", 0, 1, AL100, "su", 0.22, [[0.22, UST_DERINLIK], [0.4, 5.75], [0.5, 5.75], [0.8, 11.25]], 0.43, 0.55, false),
];

function yolDerinligi(yol_, u) {
  const ilk = yol_[0], son = yol_[yol_.length - 1];
  if (u <= ilk[0]) return ilk[1];
  if (u >= son[0]) return son[1];
  for (let i = 1; i < yol_.length; i++) {
    if (u <= yol_[i][0]) {
      const a = yol_[i - 1], b = yol_[i];
      return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]);
    }
  }
  return son[1];
}

function okumaKarisim(onceki, oncekiSivi, g, sivi, alt, degisim) {
  const eski = okuma(onceki, oncekiSivi, alt), yeni = okuma(g, sivi, alt);
  return eski + (yeni - eski) * degisim;
}

/** BuoyancyExperimentDemo.state(frame, ambient:) */
function durum(kare, ortam) {
  const zamanSn = zaman(kare), saat = ortam ?? zamanSn;
  const intro = pencere(kare.ilerleme("air"), 0, 0.4);
  const us = DENEMELER.map((d) => pencere(kare.ilerleme(d.faz), d.bas, d.son));
  const noktalar = DENEMELER.map((d, i) => pencere(us[i], d.sonucBas, d.sonucSon));
  let etkin = -1;
  us.forEach((u, i) => { if (u > 0) etkin = i; });

  let onceki = AL100, g = AL100, oncekiSivi = "su", sivi = "su";
  let degisim = 1, karis = 1, alt = UST_DERINLIK, oku = AL100.agirlik, taşan = 0, kapSivisi = "su", akis = 0;
  let hesapGor = 0, hesapKaynak = 0, derinNot = 0, halkaDeger = 0;

  if (etkin >= 0) {
    const d = DENEMELER[etkin], u = us[etkin];
    const onc = etkin > 0 ? { govde: DENEMELER[etkin - 1].govde, sivi: DENEMELER[etkin - 1].sivi, derinlik: DENEMELER[etkin - 1].sonDerinlik, indeks: etkin - 1 } : null;
    g = d.govde; sivi = d.sivi;
    onceki = onc?.govde ?? g; oncekiSivi = onc?.sivi ?? sivi;
    const hazir = d.onHazirlik;
    if (u < hazir && onc) {
      const cikis = pencere(u, 0, 0.45 * hazir);
      alt = onc.derinlik + (UST_DERINLIK - onc.derinlik) * cikis;
      const sw = pencere(u, 0.75 * hazir, hazir);
      oku = okumaKarisim(onceki, oncekiSivi, g, oncekiSivi, alt, sw);
      degisim = sw;
      karis = pencere(u, 0.4 * hazir, 0.8 * hazir);
      const bosalt = pencere(u, 0.4 * hazir, 0.8 * hazir);
      taşan = batan(onceki, onc.derinlik) * (1 - bosalt);
      kapSivisi = oncekiSivi;
      hesapGor = 1 - pencere(u, 0, 0.4 * hazir);
      hesapKaynak = onc.indeks;
      halkaDeger = DENEMELER[onc.indeks].yeniNokta ? 0 : hesapGor;
    } else {
      degisim = 1; karis = 1; onceki = g; oncekiSivi = sivi;
      alt = yolDerinligi(d.yol, u);
      oku = okuma(g, sivi, alt);
      const simdi = batan(g, alt);
      taşan = simdi; kapSivisi = sivi;
      const ilk = d.yol.length > 1 ? d.yol[1] : d.yol[0];
      akis = (u > d.yol[0][0] && u < ilk[0] && simdi > 0.5 && simdi < d.sonBatan - 0.5) ? 1 : 0;
      hesapGor = pencere(u, d.sonucBas, d.sonucSon);
      hesapKaynak = etkin;
      if (d.yol.length > 3) derinNot = pencere(u, 0.78, 0.9);
      halkaDeger = d.yeniNokta ? 0 : hesapGor;
    }
  }
  const kaynak = DENEMELER[hesapKaynak];
  let suUzanti = 0, yagUzanti = 0;
  DENEMELER.forEach((d, i) => {
    const uz = d.sonBatan * noktalar[i];
    if (d.sivi === "su") suUzanti = Math.max(suUzanti, uz); else yagUzanti = Math.max(yagUzanti, uz);
  });
  return {
    intro, onceki, govde: g, degisim, oncekiSivi, sivi, karis, alt, okuma: oku,
    kaldirma: kaldirma(batan(degisim < 0.5 ? onceki : g, alt), karis < 0.5 ? oncekiSivi : sivi),
    taşan, taşanAgirlik: kaldirma(taşan, kapSivisi), kapSivisi, akis, akisKonum: saat * 46,
    hesapGor, hesapHava: kaynak.hava, hesapBatik: kaynak.batik, hesapKaldirma: kaynak.kaldirma, hesapSivi: kaynak.sivi, derinNot,
    noktalar, suUzanti, yagUzanti, halka: halkaDeger,
    nabiz: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6), dalga: 2 * Math.PI * saat / 2.4,
  };
}

// ---------- Çizim (BuoyancyExperimentView.swift) ----------
const NOKTA_CM = 8, EKSEN_X = 96, GOVDE_GEN = 36, TUP_BOY = 56, TUP_BASLANGIC = 28;
const KAP_SOL = 52, KAP_SAG = 140, KAP_AGZI = 180, YUZEY = 200, KAP_TABAN = 332, GAGA = [235, 214];
const OLCU_SOL = 200, OLCU_SAG = 270, OLCU_UST = 247, OLCU_TABAN = 332, OLCU_DOLU = 200;
const OK_N = 30, SUTUN_X = 146;
const HACIM_EN = 200, KUVVET_EN = 2;

const sivRenk = (s) => SIVI[s];
const maddeAdi = (m) => (m === "aluminyum" ? "alüminyum" : "demir");

function cisimCiz(ctx, L, g, altY, tupAlt, sivi) {
  const ust = altY - g.boy * NOKTA_CM;
  cizgi(ctx, [L.p(EKSEN_X, tupAlt), L.p(EKSEN_X, ust)], R.mürekkep, 2.5, { uc: "round" });
  const [x, y] = L.p(EKSEN_X - GOVDE_GEN / 2, ust), gen = GOVDE_GEN * L.u, yuk = (altY - ust) * L.u;
  const [c0, c1] = g.madde === "aluminyum" ? [R.celikUst, R.celikAlt] : ["#7A838F", "#4A525C"];
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.fillStyle = grad(ctx, x, y, x + gen, y + yuk, c0, c1); ctx.fill();
  const yuzeyY = L.p(0, YUZEY)[1];
  if (y + yuk > yuzeyY) {
    const ay = Math.max(y, yuzeyY);
    yuvarlakDikdortgen(ctx, x, ay, gen, y + yuk - ay, 2);
    ctx.fillStyle = alfa(sivRenk(sivi).alt, 0.35); ctx.fill();
  }
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
}

function sutunCiz(ctx, L, d) {
  const x = L.p(SUTUN_X, 0)[0];
  const yy = L.p(0, 36)[1];
  const yeni = yumusat(d.degisim);
  for (const [g, a] of [[d.onceki, 1 - yeni], [d.govde, yeni]]) {
    if (!(a > 0.003)) continue;
    katman(ctx, a, () => {
      yaz(ctx, maddeAdi(g.madde), x, yy);
      yaz(ctx, nicelik(g.hacim, "cm³", 0), x, yy + SATIR, { agirlik: 500 });
    });
  }
  for (const [s, a] of [[d.oncekiSivi, 1 - d.karis], [d.sivi, d.karis]]) {
    if (!(a > 0.003)) continue;
    katman(ctx, a, () => yaz(ctx, (s === "su" ? "su: 1" : "yağ: 0,8") + DAR + "g/cm³", x, yy + 2 * SATIR, { renk: sivRenk(s).cizgi, agirlik: 500 }));
  }
  sol(ctx, d.hesapGor, () => {
    const y = L.p(0, 128)[1];
    yaz(ctx, `${sayi(d.hesapHava, 1)} ${EKSI} ${sayi(d.hesapBatik, 1)}`, x, y, { renk: R.kuvvet });
    yaz(ctx, "= " + nicelik(d.hesapKaldirma, "N", 1), x, y + SATIR, { renk: R.kuvvet });
  });
  sol(ctx, d.derinNot, () => yaz(ctx, "derinde de", x, L.p(0, 128)[1] + 2 * SATIR + 4));
}

function olcuKabiCiz(ctx, L, d) {
  const dolu = Math.min(Math.max(d.taşan / OLCU_DOLU, 0), 1);
  const seviye = OLCU_TABAN - (OLCU_TABAN - OLCU_UST) * dolu;
  const c = sivRenk(d.kapSivisi);
  if (d.taşan > 0.5) {
    const [x, y] = L.p(OLCU_SOL + 1, seviye), gen = (OLCU_SAG - OLCU_SOL - 2) * L.u, yuk = (OLCU_TABAN - seviye) * L.u;
    ctx.fillStyle = grad(ctx, 0, y, 0, L.p(0, OLCU_TABAN)[1], c.ust, c.alt); ctx.fillRect(x, y, gen, yuk);
    cizgi(ctx, [L.p(OLCU_SOL + 1, seviye), L.p(OLCU_SAG - 1, seviye)], c.cizgi, 3, { uc: "round" });
  }
  if (d.akis > 0.5) {
    cizgi(ctx, [L.p(GAGA[0], GAGA[1]), L.p(GAGA[0], Math.max(seviye, GAGA[1] + 6))], c.cizgi, 3, { uc: "round", kesik: [6, 5], kayma: -d.akisKonum });
  }
  duvar(ctx, [L.p(OLCU_SOL - 2.5, OLCU_UST - 6), L.p(OLCU_SOL - 2.5, OLCU_TABAN), L.p(OLCU_SAG + 2.5, OLCU_TABAN), L.p(OLCU_SAG + 2.5, OLCU_UST - 6)]);
}

function sahneCiz(ctx, L, d) {
  yumusakGolge(ctx, ...L.p((KAP_SOL + KAP_SAG) / 2, KAP_TABAN + 4), (KAP_SAG - KAP_SOL + 24) * L.u, 10);
  yumusakGolge(ctx, ...L.p((OLCU_SOL + OLCU_SAG) / 2, OLCU_TABAN + 4), (OLCU_SAG - OLCU_SOL + 20) * L.u, 10);

  // Taşırma kabının sıvısı
  siviCiz(ctx, L.p, KAP_SOL, KAP_SAG, YUZEY, KAP_TABAN, (x) => dalga(x, d.dalga) / L.u,
    [{ renkler: sivRenk(d.oncekiSivi), alfa: 1 }, { renkler: sivRenk(d.sivi), alfa: d.karis }]);
  olcuKabiCiz(ctx, L, d);

  const altY = YUZEY + d.alt * NOKTA_CM, tupTepe = TUP_BASLANGIC + (d.alt - UST_DERINLIK) * NOKTA_CM;
  cizgi(ctx, [L.p(EKSEN_X, 0), L.p(EKSEN_X, tupTepe - 6)], alfa(R.mürekkep, 0.85), 3.5, { uc: "round" });
  const t = dinamometre(ctx, L, EKSEN_X, tupTepe, d.okuma);
  yaz(ctx, nicelik(d.okuma, "N", 1), t.x - 8, t.y + t.h / 2, { hiza: "right" });

  const yeni = yumusat(d.degisim);
  if (yeni < 0.997) katman(ctx, 1 - yeni, () => cisimCiz(ctx, L, d.onceki, altY, tupTepe + TUP_BOY, d.oncekiSivi));
  if (yeni > 0.003) katman(ctx, yeni, () => cisimCiz(ctx, L, d.govde, altY, tupTepe + TUP_BOY, d.sivi));

  // Kaldırma kuvveti oku
  const uz = d.kaldirma * OK_N * L.u, okX = L.p(EKSEN_X + GOVDE_GEN / 2 + 12, 0)[0];
  const okY = L.p(0, Math.min(altY, KAP_TABAN - 2))[1];
  ok(ctx, okX, okY, okX, okY - uz, { renk: R.kuvvet, kalinlik: 4 });

  duvar(ctx, [L.p(KAP_SOL - 2.5, KAP_AGZI), L.p(KAP_SOL - 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, YUZEY + 6)]);
  duvar(ctx, [L.p(KAP_SAG + 2.5, KAP_AGZI), L.p(KAP_SAG + 2.5, YUZEY - 2), L.p(GAGA[0], GAGA[1])]);

  sutunCiz(ctx, L, d);

  sol(ctx, d.hesapGor, () => {
    const etiket = (d.hesapSivi === "su" ? "taşan su: " : "taşan yağ: ") + nicelik(d.hesapKaldirma, "N", 1);
    yaz(ctx, etiket, L.p((OLCU_SOL + OLCU_SAG) / 2 - 20, 0)[0], L.p(0, OLCU_TABAN)[1] + 6 + SATIR / 2 + 6, { hiza: "center" });
  });
}

function grafikCiz(ctx, L, d) {
  const hacimler = [0, 100, 200], kuvvetler = [0, 0.5, 1, 1.5, 2];
  const g = grafikIskele(ctx, L, { hacimEn: HACIM_EN, kuvvetEn: KUVVET_EN, buyukHacim: hacimler, kucukHacim: [50, 150], kuvvetler });
  for (const f of kuvvetler) yaz(ctx, f === 0 ? "0" : sayi(f, 1), g.axisX - 12, g.py(f), { renk: R.ikincil, hiza: "right", agirlik: 500 });
  for (const v of hacimler) yaz(ctx, sayi(v, 0), g.px(v), g.alt + 14, { renk: R.ikincil, hiza: "center", agirlik: 500 });

  // Doğrular: önce yağ, sonra su
  for (const [sivi, uzanti, renk] of [["yag", d.yagUzanti, R.uyari], ["su", d.suUzanti, R.vurgu]]) {
    if (!(uzanti > 0.05)) continue;
    cizgi(ctx, [[g.px(0), g.py(0)], [g.px(uzanti), g.py(kaldirma(uzanti, sivi))]], renk, 5, { uc: "round" });
  }
  // Halka
  sol(ctx, d.halka, () => halka(ctx, g.px(100), g.py(1.0), 12 + 1.5 * d.nabiz, R.mürekkep, 3));
  // Noktalar: yağ, sonra su
  DENEMELER.forEach((t, k) => { if (t.yeniNokta && t.sivi === "yag") nokta(ctx, g.px(t.sonBatan), g.py(t.kaldirma), R.uyari, d.noktalar[k]); });
  DENEMELER.forEach((t, k) => { if (t.yeniNokta && t.sivi === "su") nokta(ctx, g.px(t.sonBatan), g.py(t.kaldirma), R.vurgu, d.noktalar[k]); });
  // Künye
  kunye(ctx, "su", R.vurgu, g.sag, g.alt - 8 - SATIR * 1.5, 1);
  kunye(ctx, "yağ", R.uyari, g.sag, g.alt - 8 - SATIR * 0.5, d.noktalar[4] > 0 ? 1 : 0);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = duzen(w, h, 0.56, 330), d = durum(kare, ortam);
  ctx.save();
  labZemini(ctx, w, h);
  const giris = yumusat(d.intro);
  if (giris > 0.003) {
    katman(ctx, giris, () => { sahneCiz(ctx, L, d); grafikCiz(ctx, L, d); });
  }
  yaz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.notMerkez, { renk: R.ikincil, agirlik: 500 });
  ctx.restore();
}

// Sınama için (konsol): model sayıları BuoyancyExperimentDemoTests ile karşılaştırılır.
export const model = { DENEMELER, durum, okuma, kaldirma, batan, AL100, DEMIR100, AL200 };
