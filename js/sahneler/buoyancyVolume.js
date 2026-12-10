// `buoyancyVolume` sahnesi (9. sınıf Akışkanlar, "Kaldırma kuvveti ve batan hacim"): sıvıya batırılan blok ve canlı Fₖ–V grafiği.
// Swift: FizikKit/.../Animations/BuoyancyVolume.swift (model) + FizikDers/.../Views/Animations/BuoyancyVolumeView.swift (çizim).
import { ok, yumusat, yuvarlakDikdortgen } from "../anim/cizim.js";
import {
  R, SATIR, SIVI, pencere, zaman, sayi, nicelik, DAR, yaz, katman, sol, cizgi, parcalar, grad, halka, labZemini,
  yumusakGolge, dalga, siviCiz, duvar, nokta, kunye, duzen, grafikIskele, alfa,
} from "./_kaldirma.js";

// ---------- Model (BuoyancyVolume.swift) ----------
const G = 10, TABAN_ALANI = 100, BLOK_BOYU = 4, TAM_HACIM = TABAN_ALANI * BLOK_BOYU, UST_DERINLIK = -1, DERIN = 7;
const YOGUNLUK = { su: 1000, yag: 800 };
const batan = (derinlik) => TABAN_ALANI * Math.min(Math.max(derinlik, 0), BLOK_BOYU);
const kaldirma = (hacim, sivi) => hacim * 1e-6 * YOGUNLUK[sivi] * G;
const INIS = 3, CIKIS = 5, BEKLEME = 0.9;

const ZAMAN = (() => {
  const h = { keys: [{ t: 0, depth: UST_DERINLIK }], stops: [], swapFrom: 0, swapTo: 0 };
  const t = () => h.keys[h.keys.length - 1].t, derinlik = () => h.keys[h.keys.length - 1].depth;
  const tut = (son) => h.keys.push({ t: Math.max(son, t()), depth: derinlik() });
  const git = (hedef, hiz) => h.keys.push({ t: t() + Math.abs(hedef - derinlik()) / hiz, depth: hedef });
  const dur = (sivi, sure, not = null, nokta_ = true) => {
    const arrive = t();
    tut(t() + sure);
    h.stops.push({ arrive, leave: t(), depth: derinlik(), sivi, not, dot: nokta_ });
  };
  tut(0.6); git(1, INIS); dur("su", BEKLEME);
  for (const d of [2, 3]) { git(d, INIS); dur("su", BEKLEME); }
  git(4, INIS); dur("su", 6.0 - t());
  git(UST_DERINLIK, CIKIS);
  h.swapFrom = t(); tut(t() + 0.6); h.swapTo = t();
  git(1, INIS); dur("yag", BEKLEME);
  for (const d of [2, 3]) { git(d, INIS); dur("yag", BEKLEME); }
  git(4, INIS); dur("yag", 12.9 - t());
  git(2, INIS); dur("yag", BEKLEME, "half", false);
  git(DERIN, INIS); dur("yag", 17.8 - t(), "deep", false);
  git(UST_DERINLIK, CIKIS); dur("yag", 21.3 - t(), null, false);
  return h;
})();

function derinlikAni(t) {
  const k = ZAMAN.keys;
  if (t <= k[0].t) return k[0].depth;
  if (t >= k[k.length - 1].t) return k[k.length - 1].depth;
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i].t) {
      const a = k[i - 1], b = k[i];
      if (!(b.t > a.t)) return b.depth;
      return a.depth + (b.depth - a.depth) * (t - a.t) / (b.t - a.t);
    }
  }
  return k[k.length - 1].depth;
}

/** BuoyancyVolume.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const derinlik = derinlikAni(t), hacim = batan(derinlik);
  const karis = pencere(t, ZAMAN.swapFrom, ZAMAN.swapTo);
  const oncekiSivi = "su", sivi = t < ZAMAN.swapFrom ? "su" : "yag";
  const etkin = karis < 0.5 ? oncekiSivi : sivi;

  let hesapGor = 0, hesapHacim = 0, hesapKuvvet = 0, hesapSivi = "su", not = null;
  const simdiki = [...ZAMAN.stops].reverse().find((s) => s.arrive <= t);
  if (simdiki) {
    const v = batan(simdiki.depth);
    hesapHacim = v; hesapSivi = simdiki.sivi; hesapKuvvet = kaldirma(v, simdiki.sivi); not = simdiki.not;
    hesapGor = pencere(t, simdiki.arrive + 0.05, simdiki.arrive + 0.3) * (1 - pencere(t, simdiki.leave, simdiki.leave + 0.25));
  }
  const su = [], yag = [];
  let orijin = 0;
  for (const s of ZAMAN.stops) {
    const belirme = pencere(t, s.arrive + 0.05, s.arrive + 0.35);
    if (s.dot) (s.sivi === "su" ? su : yag).push(belirme);
    else if (batan(s.depth) === 0) orijin = belirme;
  }
  const sonYag = [...ZAMAN.stops].reverse().find((s) => s.sivi === "yag" && s.dot);
  const yagTam = sonYag ? sonYag.arrive : Infinity;
  const sonSu = [...ZAMAN.stops].reverse().find((s) => s.sivi === "su");
  const suTam = sonSu ? sonSu.arrive : Infinity;
  return {
    intro: pencere(t, 0, 0.6), derinlik, hacim, kaldirma: kaldirma(hacim, etkin),
    oncekiSivi, sivi, karis,
    hesapGor, hesapHacim, hesapSivi, hesapKuvvet, not,
    suNoktalar: su, yagNoktalar: yag, orijinNokta: orijin,
    suUzanti: t >= suTam ? TAM_HACIM : hacim,
    yagUzanti: t >= yagTam ? TAM_HACIM : (karis >= 0.5 ? hacim : 0),
    isaret: pencere(hacim, 0, 10),
    nabiz: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6), dalga: 2 * Math.PI * saat / 2.4,
  };
}

// ---------- Çizim (BuoyancyVolumeView.swift) ----------
const NOKTA_CM = 10, EKSEN_X = 120, BLOK_GEN = 100;
const KAP_SOL = 20, KAP_SAG = 300, KAP_AGZI = 140, YUZEY = 160, KAP_TABAN = 270;
const OK_X = 50, OK_N = 28, HESAP_X = 130, HESAP_Y = 28, CUBUK_UST = 292, CUBUK_ALT = 308, CUBUK_ETIKET = 334;

const seri = (s) => (s === "su" ? R.vurgu : R.uyari);
const renkler = (s) => SIVI[s];

function sahneCiz(ctx, L, d) {
  yumusakGolge(ctx, ...L.p((KAP_SOL + KAP_SAG) / 2, KAP_TABAN + 4), (KAP_SAG - KAP_SOL + 24) * L.u, 10);
  siviCiz(ctx, L.p, KAP_SOL, KAP_SAG, YUZEY, KAP_TABAN, (x) => dalga(x, d.dalga) / L.u,
    [{ renkler: renkler(d.oncekiSivi), alfa: 1 }, { renkler: renkler(d.sivi), alfa: d.karis }]);

  const altY = YUZEY + d.derinlik * NOKTA_CM, ustY = altY - BLOK_BOYU * NOKTA_CM;
  cizgi(ctx, [L.p(EKSEN_X, 0), L.p(EKSEN_X, ustY)], alfa(R.mürekkep, 0.85), 3.5, { uc: "round" });
  blokCiz(ctx, L, d, ustY, altY);

  const uz = d.kaldirma * OK_N * L.u, tabanY = L.p(0, Math.min(altY, KAP_TABAN - 4))[1], okX = L.p(OK_X, 0)[0];
  ok(ctx, okX, tabanY, okX, tabanY - uz, { renk: R.kuvvet, kalinlik: 4 });

  duvar(ctx, [L.p(KAP_SOL - 2.5, KAP_AGZI), L.p(KAP_SOL - 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_TABAN), L.p(KAP_SAG + 2.5, KAP_AGZI)]);
  // Kabın sol altında sıvının yoğunluğu
  for (const [s, a] of [[d.oncekiSivi, 1 - d.karis], [d.sivi, d.karis]]) {
    if (!(a > 0.003)) continue;
    katman(ctx, a, () => yaz(ctx, (s === "su" ? "su: 1" : "yağ: 0,8") + DAR + "g/cm³", L.p(KAP_SOL + 8, 0)[0], L.p(0, KAP_TABAN - 18)[1], { renk: renkler(s).cizgi, agirlik: 500 }));
  }
  cubukCiz(ctx, L, d);
  hesapCiz(ctx, L, d);
}

function blokCiz(ctx, L, d, ustY, altY) {
  const [x, y] = L.p(EKSEN_X - BLOK_GEN / 2, ustY), gen = BLOK_GEN * L.u, yuk = (altY - ustY) * L.u;
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.fillStyle = grad(ctx, x, y, x + gen, y + yuk, R.celikUst, R.celikAlt); ctx.fill();
  const yuzeyY = L.p(0, YUZEY)[1];
  if (y + yuk > yuzeyY) {
    const ay = Math.max(y, yuzeyY), tur = d.karis < 0.5 ? d.oncekiSivi : d.sivi;
    yuvarlakDikdortgen(ctx, x, ay, gen, y + yuk - ay, 2);
    ctx.fillStyle = alfa(renkler(tur).alt, 0.4); ctx.fill();
  }
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, 4 * L.u);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
}

function cubukCiz(ctx, L, d) {
  const sol_ = L.p(KAP_SOL, 0)[0], gen = (KAP_SAG - KAP_SOL) * L.u, ust = L.p(0, CUBUK_UST)[1], yuk = (CUBUK_ALT - CUBUK_UST) * L.u;
  const tur = d.karis < 0.5 ? d.oncekiSivi : d.sivi;
  const pay = Math.min(Math.max(d.hacim / TAM_HACIM, 0), 1);
  ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(sol_, ust, gen, yuk);
  if (pay > 0.001) { ctx.fillStyle = alfa(seri(tur), 0.85); ctx.fillRect(sol_, ust, gen * pay, yuk); }
  parcalar(ctx, [1, 2, 3].map((k) => [[sol_ + gen * k / 4, ust], [sol_ + gen * k / 4, ust + yuk]]), alfa(R.mürekkep, 0.7), 1.5);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.strokeRect(sol_, ust, gen, yuk);
  yaz(ctx, "batan hacim: " + nicelik(Math.round(d.hacim), "cm³", 0), sol_ + gen / 2, L.p(0, CUBUK_ETIKET)[1], { hiza: "center" });
}

function hesapCiz(ctx, L, d) {
  sol(ctx, d.hesapGor, () => {
    const x = L.p(HESAP_X, 0)[0], y = L.p(0, HESAP_Y)[1];
    const m3 = d.hesapHacim * 1e-6, yog = YOGUNLUK[d.hesapSivi];
    yaz(ctx, "V = " + nicelik(m3, "m³", 4), x, y);
    yaz(ctx, `${sayi(m3, 4)}·${yog}·10`, x, y + SATIR, { renk: R.kuvvet });
    yaz(ctx, "= " + nicelik(d.hesapKuvvet, "N", 1), x, y + 2 * SATIR, { renk: R.kuvvet });
    if (d.not) yaz(ctx, d.not === "half" ? "yarısı batık" : "derinde aynı", x, y + 3 * SATIR + 4);
  });
}

function grafikCiz(ctx, L, d) {
  const buyuk = [0, 200, 400], kuvvetler = [0, 1, 2, 3, 4];
  const g = grafikIskele(ctx, L, { hacimEn: 400, kuvvetEn: 4, buyukHacim: buyuk, kucukHacim: [100, 300], kuvvetler });
  yaz(ctx, "0", g.axisX - 18, g.alt + 16, { renk: R.ikincil, hiza: "right", agirlik: 500 });
  for (const f of kuvvetler) if (f > 0) yaz(ctx, sayi(f, 0), g.axisX - 12, g.py(f), { renk: R.ikincil, hiza: "right", agirlik: 500 });
  for (const v of buyuk) if (v > 0) yaz(ctx, sayi(v, 0), g.px(v), g.alt + 14, { renk: R.ikincil, hiza: "center", agirlik: 500 });

  for (const [sivi, uz] of [["yag", d.yagUzanti], ["su", d.suUzanti]]) {
    if (!(uz > 0.05)) continue;
    cizgi(ctx, [[g.px(0), g.py(0)], [g.px(uz), g.py(kaldirma(uz, sivi))]], seri(sivi), 5, { uc: "round" });
  }
  d.yagNoktalar.forEach((a, k) => nokta(ctx, g.px((k + 1) * 100), g.py(kaldirma((k + 1) * 100, "yag")), R.uyari, a));
  d.suNoktalar.forEach((a, k) => nokta(ctx, g.px((k + 1) * 100), g.py(kaldirma((k + 1) * 100, "su")), R.vurgu, a));
  const yaricap = 11 + 1.5 * d.nabiz, o = [g.px(0), g.py(0)];
  nokta(ctx, o[0], o[1], R.mürekkep, d.orijinNokta);
  sol(ctx, d.orijinNokta, () => halka(ctx, o[0], o[1], yaricap, R.mürekkep, 3));
  sol(ctx, d.isaret, () => halka(ctx, g.px(d.hacim), g.py(d.kaldirma), yaricap, R.mürekkep, 3));
  kunye(ctx, "su", R.vurgu, g.sag, g.alt - 8 - SATIR * 1.5, 1);
  kunye(ctx, "yağ", R.uyari, g.sag, g.alt - 8 - SATIR * 0.5, d.yagUzanti > 0.05 ? 1 : 0);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = duzen(w, h, 0.56, 330), d = durum(kare, ortam);
  ctx.save();
  labZemini(ctx, w, h);
  const giris = yumusat(d.intro);
  if (giris > 0.003) katman(ctx, giris, () => { sahneCiz(ctx, L, d); grafikCiz(ctx, L, d); });
  yaz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.notMerkez, { renk: R.ikincil, agirlik: 500 });
  ctx.restore();
}

// Sınama için (konsol)
export const model = { ZAMAN, durum, derinlikAni, batan, kaldirma };
