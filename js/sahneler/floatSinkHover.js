// `floatSinkHover` sahnesi (9. sınıf Akışkanlar, "Yüzme, askıda kalma, batma"): üç kapta yüzen / askıda kalan / batan küp, sonra gemi ve denizaltı.
// Swift: FizikKit/.../Animations/FloatSinkHover.swift (model) + FizikDers/.../Views/Animations/FloatSinkHoverView.swift (çizim).
// Küplerin gerçek hareketi ×¼ yavaş oynar (yavaslatma = 0,25).
import { ok, yumusat, yuvarlakDikdortgen } from "../anim/cizim.js";
import {
  R, SIVI, pencere, zaman, sayi, DAR, yaz, cizgi, parcalar, grad, labZemini, yol,
  yumusakGolge, dalga, siviCiz, duvar, alfa, tamDuzen,
} from "./_kaldirma.js";

// ---------- Model (FloatSinkHover.swift) ----------
const G = 10, SU_YOGUNLUGU = 1.0, KUP_KENAR = 10, KUP_HACMI = 1000, SU_DERINLIGI = 28;
const YOGUNLUKLAR = [0.6, 1.0, 2.7], YAVASLATMA = 0.25, SONUM = 0.4;
const OMEGA = Math.sqrt(SU_YOGUNLUGU * 1000 * G / (YOGUNLUKLAR[0] * 1000 * (KUP_KENAR / 100)));
const agirlik = (i) => YOGUNLUKLAR[i] * 1000 * (KUP_HACMI * 1e-6) * G;
const batanHacim = (ust) => 100 * Math.min(Math.max(KUP_KENAR - ust, 0), KUP_KENAR);
const kaldirma = (ust) => batanHacim(ust) * 1e-6 * SU_YOGUNLUGU * 1000 * G;

function yuzerUst(tau) {
  const denge = KUP_KENAR * (1 - YOGUNLUKLAR[0] / SU_YOGUNLUGU);
  if (!(tau > 0)) return 0;
  const w = OMEGA, z = SONUM, wd = w * Math.sqrt(1 - z * z), sonme = Math.exp(-z * w * tau);
  return denge - denge * sonme * (Math.cos(wd * tau) + z / Math.sqrt(1 - z * z) * Math.sin(wd * tau));
}
const BATMA_IVMESI = (agirlik(2) - kaldirma(0)) / (YOGUNLUKLAR[2] * 1000 * KUP_HACMI * 1e-6);
const DIP_UST = -(SU_DERINLIGI - KUP_KENAR);
function batarUst(tau) {
  if (!(tau > 0)) return 0;
  return Math.max(-0.5 * BATMA_IVMESI * tau * tau * 100, DIP_UST);
}

const Z = {
  gemiBas: 16.0, floatBas: 3.0, hoverBas: 8.0, sinkBas: 12.0, introSon: 0.6,
  inmeBas: 0.8, inmeHiz: 6.0, basUst: 10.5, okSure: 0.5, cubukSure: 0.5, itmeHiz: 4.0, itmeDerinlik: 8.0,
};
Z.floatHareket = Z.floatBas + Z.okSure + Z.cubukSure;
Z.itmeBas = Z.hoverBas + Z.okSure;
Z.itmeSon = Z.itmeBas + Z.itmeDerinlik / Z.itmeHiz;
Z.sinkHareket = Z.sinkBas + Z.okSure + Z.cubukSure;
const ALT_KUVVET = 20, GEMI_KUVVETI = 20, ALT_BATMA_HIZI = 1.25, ALT_BATMA_DERINLIGI = 2.5;

/** FloatSinkHover.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const intro = pencere(t, 0, Z.introSon);
  const tanks = intro * (1 - pencere(t, Z.gemiBas, Z.gemiBas + 0.8));
  const indirilmis = Math.max(Z.basUst - Z.inmeHiz * Math.max(t - Z.inmeBas, 0), 0);
  const ust1 = t < Z.floatHareket ? indirilmis : yuzerUst((t - Z.floatHareket) * YAVASLATMA);
  const itilmis = Math.min(Math.max(t - Z.itmeBas, 0) * Z.itmeHiz, Z.itmeDerinlik);
  const ust2 = t < Z.itmeBas ? indirilmis : -itilmis;
  const ust3 = t < Z.sinkHareket ? indirilmis : batarUst((t - Z.sinkHareket) * YAVASLATMA);
  const kup = (i, ust, bas, cubuk, hukumAni) => ({
    yogunluk: YOGUNLUKLAR[i], ust, oklar: pencere(t, bas, bas + Z.okSure), cubuk: pencere(t, cubuk[0], cubuk[1]),
    agirlik: agirlik(i), kaldirma: kaldirma(ust), hukum: pencere(t, hukumAni, hukumAni + 0.5),
  });
  const kupler = [
    kup(0, ust1, Z.floatBas, [Z.floatBas + Z.okSure, Z.floatHareket], 7.0),
    kup(1, ust2, Z.hoverBas, [Z.itmeSon + 0.1, Z.itmeSon + 0.1 + Z.cubukSure], 11.2),
    kup(2, ust3, Z.sinkBas, [Z.sinkBas + Z.okSure, Z.sinkHareket], 14.0),
  ];
  const s = t - (Z.gemiBas + 1.0);
  let ballast;
  if (s < 0.4) ballast = 0; else if (s < 1.4) ballast = 0.5 * (s - 0.4); else if (s < 2.6) ballast = 0.5;
  else if (s < 3.2) ballast = 0.5 + 0.5 * (s - 2.6) / 0.6; else ballast = 1;
  const yogunluk = 0.8 + 0.4 * ballast;
  const altUst = s < 2.6 ? 1 - yogunluk : -Math.min(ALT_BATMA_HIZI * (s - 2.6), ALT_BATMA_DERINLIGI);
  const hukum = yogunluk < 0.999 ? "yuzer" : (yogunluk < 1.001 ? "askida" : "batar");
  const gemiler = {
    belirme: pencere(t, Z.gemiBas + 0.2, Z.gemiBas + 1.0), gemiKuvvet: GEMI_KUVVETI, ballast, yogunluk, ust: altUst,
    agirlik: ALT_KUVVET * yogunluk, kaldirma: ALT_KUVVET * Math.min(yogunluk, 1), hukum,
  };
  return { intro, tanks, kupler, gemiler, dalga: 2 * Math.PI * saat / 2.4 };
}

// ---------- Çizim (FloatSinkHoverView.swift) ----------
const NOKTA_CM = 6, KUP_YARI = 30, N_BASINA = 2.4;
const KAP_MERKEZ = [97.5, 292.5, 487.5], KAP_YARI = 75, AGIZ = 30, YUZEY = 66, TABAN = 234;
const SATIR_Y = [300, 324, 348], BASLIK_Y = 14;
const GEMI_MERKEZ = [148, 432], GEMI_YARI = 125, GEMI_AGIZ = 36, GEMI_YUZEY = 110, GEMI_TABAN = 250, GOVDE_YUKSEK = 40, GEMI_SATIR = [314, 340];
const C = {
  agacUst: "#E2BE8A", agacAlt: "#B98A55", koyuUst: "#7D858F", koyuAlt: "#3E454D",
  govdeUst: "#8D959E", govdeAlt: "#4C545E", oyuk: "#F4F6F8",
};

/** Mevcut saydamlıkla ÇARPAN katman (Swift: layer.opacity = context.opacity * a). */
function carp(ctx, a, cizici) {
  const y = yumusat(a);
  if (!(y > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= y;
  try { cizici(); } finally { ctx.restore(); }
}

function deger(v) {
  const yuvarlak = Math.round(v * 10) / 10;
  return sayi(yuvarlak, Math.abs(yuvarlak - Math.round(yuvarlak)) < 0.05 ? 0 : 1);
}

function kapCiz(ctx, L, sol_, sag, agiz, yuzey, taban, evre) {
  siviCiz(ctx, L.p, sol_, sag, yuzey, taban, (x) => dalga(x, evre) / L.u, [{ renkler: SIVI.su, alfa: 1 }]);
}
function kapDuvari(ctx, L, sol_, sag, agiz, taban) {
  duvar(ctx, [L.p(sol_ - 2.5, agiz), L.p(sol_ - 2.5, taban), L.p(sag + 2.5, taban), L.p(sag + 2.5, agiz)]);
}

function cubukCiz(ctx, L, x, kupUstY, kalkis) {
  if (!(kalkis < 0.999)) return;
  const son = kupUstY - kalkis * 70;
  if (!(son > 2)) return;
  ctx.save(); ctx.globalAlpha *= 1 - kalkis;
  cizgi(ctx, [L.p(x, 0), L.p(x, son)], alfa(R.mürekkep, 0.85), 3.5, { uc: "round" });
  ctx.restore();
}

function kupCiz(ctx, L, indeks, cx, ustY, yuzeyY) {
  const [x, y] = L.p(cx - KUP_YARI, ustY), kenar = 2 * KUP_YARI * L.u;
  const [c0, c1] = [[C.agacUst, C.agacAlt], [R.celikUst, R.celikAlt], [C.koyuUst, C.koyuAlt]][indeks];
  yuvarlakDikdortgen(ctx, x, y, kenar, kenar, 4 * L.u);
  ctx.fillStyle = grad(ctx, x, y, x + kenar, y + kenar, c0, c1); ctx.fill();
  const yz = L.p(0, yuzeyY)[1];
  if (y + kenar > yz) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x - 4, yz, kenar + 8, y + kenar - yz + 4); ctx.clip();
    yuvarlakDikdortgen(ctx, x, y, kenar, kenar, 4 * L.u);
    ctx.fillStyle = alfa(R.suAlt, 0.4); ctx.fill();
    ctx.restore();
  }
  yuvarlakDikdortgen(ctx, x, y, kenar, kenar, 4 * L.u);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
}

function kuvvetCiz(ctx, L, cx, merkezY, agirlik_, kaldirma_, buyume) {
  const g = yumusat(buyume);
  if (!(g > 0.003)) return;
  const wl = g * agirlik_ * N_BASINA * L.u, bl = g * kaldirma_ * N_BASINA * L.u;
  const y = L.p(0, merkezY)[1], gx = L.p(cx - 12, 0)[0], fx = L.p(cx + 12, 0)[0];
  ok(ctx, gx, y, gx, y + wl, { renk: R.kuvvet, kalinlik: 4 });
  ok(ctx, fx, y, fx, y - bl, { renk: R.kuvvet, kalinlik: 4 });
  ctx.save(); ctx.globalAlpha *= g;
  yaz(ctx, "G", L.p(cx - 20, 0)[0], y + wl, { renk: R.kuvvet, hiza: "right" });
  yaz(ctx, "Fₖ", L.p(cx + 20, 0)[0], y - bl, { renk: R.kuvvet });
  ctx.restore();
}

function kaplarCiz(ctx, L, d) {
  ctx.save(); ctx.globalAlpha *= yumusat(d.intro); // scene.opacity = easeInOut(intro) * context.opacity
  KAP_MERKEZ.forEach((cx, k) => {
    const kup = d.kupler[k];
    kapCiz(ctx, L, cx - KAP_YARI, cx + KAP_YARI, AGIZ, YUZEY, TABAN, d.dalga + k * 1.3);
    yumusakGolge(ctx, ...L.p(cx, TABAN + 4), (2 * KAP_YARI + 24) * L.u, 10);
    const ustY = YUZEY - kup.ust * NOKTA_CM;
    cubukCiz(ctx, L, cx, ustY, kup.cubuk);
    kupCiz(ctx, L, k, cx, ustY, YUZEY);
    kapDuvari(ctx, L, cx - KAP_YARI, cx + KAP_YARI, AGIZ, TABAN);
    kuvvetCiz(ctx, L, cx, ustY + KUP_YARI, kup.agirlik, kup.kaldirma, kup.oklar);
    carp(ctx, d.intro, () => yaz(ctx, "d = " + sayi(kup.yogunluk, 1) + DAR + "g/cm³", ...L.p(cx, SATIR_Y[0]), { hiza: "center" }));
    carp(ctx, kup.oklar, () => {
      yaz(ctx, "G = " + deger(kup.agirlik) + DAR + "N", ...L.p(cx, SATIR_Y[1]), { renk: R.kuvvet, hiza: "center" });
      yaz(ctx, "Fₖ = " + deger(kup.kaldirma) + DAR + "N", ...L.p(cx, SATIR_Y[2]), { renk: R.kuvvet, hiza: "center" });
    });
    carp(ctx, kup.hukum, () => yaz(ctx, ["yüzer: Fₖ = G", "askıda: Fₖ = G", "batar: Fₖ < G"][k], ...L.p(cx, BASLIK_Y), { hiza: "center" }));
  });
  ctx.restore();
}

function gemilerCiz(ctx, L, d) {
  const u = L.u, g = d.gemiler;
  GEMI_MERKEZ.forEach((cx, k) => {
    kapCiz(ctx, L, cx - GEMI_YARI, cx + GEMI_YARI, GEMI_AGIZ, GEMI_YUZEY, GEMI_TABAN, d.dalga + k * 1.3);
    yumusakGolge(ctx, ...L.p(cx, GEMI_TABAN + 4), (2 * GEMI_YARI + 24) * u, 10);
  });
  // Gemi
  const sx = GEMI_MERKEZ[0], güverte = GEMI_YUZEY - 22;
  yol(ctx, [L.p(sx - 75, güverte), L.p(sx + 75, güverte), L.p(sx + 55, güverte + 44), L.p(sx - 55, güverte + 44)], true);
  ctx.fillStyle = grad(ctx, 0, L.p(0, güverte)[1], 0, L.p(0, güverte + 44)[1], C.govdeUst, C.govdeAlt); ctx.fill();
  yol(ctx, [L.p(sx - 66, güverte + 6), L.p(sx + 66, güverte + 6), L.p(sx + 49, güverte + 36), L.p(sx - 49, güverte + 36)], true);
  ctx.fillStyle = C.oyuk; ctx.fill();
  const [kx, ky] = L.p(sx + 30, güverte - 18);
  yuvarlakDikdortgen(ctx, kx, ky, 30 * u, 18 * u, 3 * u); ctx.fillStyle = C.govdeUst; ctx.fill();
  yuvarlakDikdortgen(ctx, kx, ky, 30 * u, 18 * u, 3 * u); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2; ctx.stroke();
  yol(ctx, [L.p(sx - 75, güverte), L.p(sx + 75, güverte), L.p(sx + 55, güverte + 44), L.p(sx - 55, güverte + 44)], true);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineJoin = "miter";
  kapDuvari(ctx, L, sx - GEMI_YARI, sx + GEMI_YARI, GEMI_AGIZ, GEMI_TABAN);
  kuvvetCiz(ctx, L, sx - 20, güverte + 22, g.gemiKuvvet, g.gemiKuvvet, g.belirme);

  // Denizaltı
  const bx = GEMI_MERKEZ[1], ustY = GEMI_YUZEY - g.ust * GOVDE_YUKSEK;
  const [gx, gy] = L.p(bx - 70, ustY), gg = 140 * u, gh = GOVDE_YUKSEK * u;
  const [tx, ty] = L.p(bx + 8, ustY - 12);
  yuvarlakDikdortgen(ctx, tx, ty, 22 * u, 16 * u, 3 * u); ctx.fillStyle = C.govdeUst; ctx.fill();
  yuvarlakDikdortgen(ctx, tx, ty, 22 * u, 16 * u, 3 * u); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2; ctx.stroke();
  yuvarlakDikdortgen(ctx, gx, gy, gg, gh, 18 * u);
  ctx.fillStyle = grad(ctx, 0, gy, 0, gy + gh, C.govdeUst, C.govdeAlt); ctx.fill();
  const [dx, dy] = L.p(bx - 44, ustY + 8), dg = 88 * u, dh = 24 * u;
  yuvarlakDikdortgen(ctx, dx, dy, dg, dh, 3 * u); ctx.fillStyle = C.oyuk; ctx.fill();
  const suYuk = dh * g.ballast;
  ctx.fillStyle = R.suAlt; ctx.fillRect(dx, dy + dh - suYuk, dg, suYuk);
  yuvarlakDikdortgen(ctx, dx, dy, dg, dh, 3 * u); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2; ctx.stroke();
  yuvarlakDikdortgen(ctx, gx, gy, gg, gh, 18 * u); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  kapDuvari(ctx, L, bx - GEMI_YARI, bx + GEMI_YARI, GEMI_AGIZ, GEMI_TABAN);
  kuvvetCiz(ctx, L, bx, ustY + GOVDE_YUKSEK / 2, g.agirlik, g.kaldirma, g.belirme);

  // Başlıklar ve satırlar
  yaz(ctx, "Gemi (içi boş)", ...L.p(sx, BASLIK_Y), { hiza: "center" });
  yaz(ctx, "Denizaltı", ...L.p(bx, BASLIK_Y), { hiza: "center" });
  yaz(ctx, "ortalama d < 1" + DAR + "g/cm³", ...L.p(sx, GEMI_SATIR[0]), { hiza: "center" });
  yaz(ctx, "Fₖ = G", ...L.p(sx, GEMI_SATIR[1]), { renk: R.kuvvet, hiza: "center" });
  yaz(ctx, "ortalama d = " + sayi(g.yogunluk, 1) + DAR + "g/cm³", ...L.p(bx, GEMI_SATIR[0]), { hiza: "center" });
  const soz = { yuzer: "yüzer: Fₖ = G", askida: "askıda: Fₖ = G", batar: "batar: Fₖ < G" }[g.hukum];
  yaz(ctx, soz, ...L.p(bx, GEMI_SATIR[1]), { renk: R.kuvvet, hiza: "center" });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = tamDuzen(w, h), d = durum(kare, ortam);
  ctx.save();
  labZemini(ctx, w, h);
  carp(ctx, d.tanks, () => kaplarCiz(ctx, L, d));
  carp(ctx, d.gemiler.belirme, () => gemilerCiz(ctx, L, d));
  yaz(ctx, d.tanks > 0.5 ? "Hareket ×¼ yavaş." : "Sayılar örnek değerlerdir.", 8, L.notMerkez, { renk: R.ikincil, agirlik: 500 });
  ctx.restore();
}

// Sınama için (konsol)
export const model = { durum, yuzerUst, batarUst, agirlik, kaldirma, OMEGA, BATMA_IVMESI, DIP_UST };
