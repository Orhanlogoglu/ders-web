// `swimBladder` sahnesi (9. sınıf Akışkanlar, "Kaldırma Kuvveti": balıkların yüzme kesesi, köpek balığı).
// Swift: FizikKit/.../Animations/SwimBladder.swift (model) + FizikDers/.../Views/Animations/SwimBladderView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1.
import { RENK, yumusat, sinirla, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model (SwimBladder.swift) ----------
const NOTR = 0.5, SISIK = 0.7, SONUK = 0.2, BASLANGIC_DERINLIK = 100 + 75, HIZ_OLCEK = 100;
const KOPEK_KALDIRMA = 0.6, KOPEK_YUZGEC = 0.4;
const T = { sisBas: 3.0, sonBas: 7.5, yerBas: 12.5, kopekBas: 16.0, girisSon: 0.8, okBas: 1.0, okSon: 1.6, hukumBas: 1.8, hukumSon: 2.3 };
T.panelSon = T.kopekBas + 0.8; T.kopekOkBas = T.kopekBas + 1.0; T.kopekOkSon = T.kopekBas + 1.8;
T.kopekHukumBas = T.kopekBas + 2.2; T.kopekHukumSon = T.kopekBas + 2.8;
const SIS_SURE = T.sonBas - T.sisBas, SON_SURE = T.yerBas - T.sonBas, YER_SURE = T.kopekBas - T.yerBas;

const zaman = (kare) => {
  let t = 0;
  kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
};
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

function kese(t) {
  if (t <= T.sisBas) return NOTR;
  if (t <= T.sonBas) return NOTR + (SISIK - NOTR) * (t - T.sisBas) / SIS_SURE;
  if (t <= T.yerBas) return SISIK + (SONUK - SISIK) * (t - T.sonBas) / SON_SURE;
  if (t <= T.kopekBas) return SONUK + (NOTR - SONUK) * (t - T.yerBas) / YER_SURE;
  return NOTR;
}
function keseIntegrali(t) {
  const yukari = SISIK - NOTR, asagi = SONUK - NOTR;
  const i1 = yukari * SIS_SURE / 2;
  const egim2 = (asagi - yukari) / SON_SURE;
  const i2 = i1 + yukari * SON_SURE + egim2 * SON_SURE * SON_SURE / 2;
  const egim3 = -asagi / YER_SURE;
  const i3 = i2 + asagi * YER_SURE + egim3 * YER_SURE * YER_SURE / 2;
  if (t <= T.sisBas) return 0;
  if (t <= T.sonBas) { const s = t - T.sisBas; return yukari * s * s / (2 * SIS_SURE); }
  if (t <= T.yerBas) { const s = t - T.sonBas; return i1 + yukari * s + egim2 * s * s / 2; }
  if (t <= T.kopekBas) { const s = t - T.yerBas; return i2 + asagi * s + egim3 * s * s / 2; }
  return i3;
}
const derinlik = (t) => BASLANGIC_DERINLIK - HIZ_OLCEK * keseIntegrali(t);

/** SwimBladder.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const b = kese(t), oran = 1 + (b - NOTR);
  const hukum = Math.abs(oran - 1) < 1e-9 ? "hover" : (oran > 1 ? "rising" : "sinking");
  let gaz;
  if (t <= T.sisBas || t > T.kopekBas) gaz = "steady";
  else if (t <= T.sonBas) gaz = "growing";
  else if (t <= T.yerBas) gaz = "shrinking";
  else gaz = "growing";
  return {
    time: t, intro: pencere(t, 0, T.girisSon), bladder: b, ratio: oran, depth: derinlik(t),
    arrows: pencere(t, T.okBas, T.okSon), verdictText: pencere(t, T.hukumBas, T.hukumSon), verdict: hukum, gas: gaz,
    inset: 1 - pencere(t, T.kopekBas, T.kopekBas + 0.6), panel: pencere(t, T.kopekBas + 0.2, T.panelSon),
    sharkArrows: pencere(t, T.kopekOkBas, T.kopekOkSon), sharkText: pencere(t, T.kopekHukumBas, T.kopekHukumSon),
    sharkWeight: 1, sharkBuoyancy: KOPEK_KALDIRMA, sharkFin: KOPEK_YUZGEC,
    wave: 2 * Math.PI * saat / 2.4, tail: 2 * Math.PI * saat / 1.1, sharkFlap: 2 * Math.PI * saat / 0.9,
    streaks: (saat / 1.5) % 1,
  };
}

// ---------- Çizim (SwimBladderView.swift) ----------
const C = {
  suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2", baligUst: "#F0B04F", baligAlt: "#C9791F", yuzgec: "#D98B2B",
  kese: "#FBF6E6", kopekUst: "#8D959E", kopekAlt: "#4C545E", karaciger: "#E9C46A",
};
const SOL = 70, SAG = 400, CERCEVE = 30, YUZEY = 44, TABAN = 320, BALIK_X = 235, AGIRLIK_UZ = 44;
const KUTU_SOL = 417, KUTU_SAG = 575, KUTU_UST = 40, KUTU_ALT = 236, ETIKET_Y = 14, ALTYAZI_Y = [262, 288, 314], CETVEL_X = 46;

function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
const yz = (ctx, m, x, y, hiza, renk = RENK.ink, kalin = true) => yazi(ctx, m, x, y, { boyut: 20, kalin, renk, hiza, taban: "middle" });
const dalga = (x, w) => 1.1 * Math.sin(x / 11 - w) + 0.7 * Math.sin(x / 5 + 1.7 * w);

function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save();
  if ("filter" in ctx) ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function kagitKart(ctx, x, y, w, h, r) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = RENK.kagit; ctx.fill(); ctx.restore();
}
function cokgen(ctx, noktalar) { ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
function doldurKenar(ctx, dolgu, kalinlik = 2.5) {
  ctx.fillStyle = dolgu; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = kalinlik; ctx.lineJoin = "round"; ctx.stroke();
}
const elips = (ctx, x, y, w, h) => { ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); };

function suCiz(ctx, d) {
  const n = [];
  for (let x = SOL + 1; x < SAG - 1; x += 4) n.push([x, YUZEY + dalga(x, d.wave)]);
  n.push([SAG - 1, YUZEY + dalga(SAG - 1, d.wave)]);
  ctx.beginPath(); ctx.moveTo(SOL + 1, TABAN); n.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(SAG - 1, TABAN); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, YUZEY, TABAN, C.suUst, C.suAlt); ctx.fill();
  ctx.beginPath(); n.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}
function duvarCiz(ctx) {
  ctx.beginPath(); ctx.moveTo(SOL - 2.5, CERCEVE); ctx.lineTo(SOL - 2.5, TABAN); ctx.lineTo(SAG + 2.5, TABAN); ctx.lineTo(SAG + 2.5, CERCEVE);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}
function cetvelCiz(ctx) {
  for (let y = YUZEY; y <= TABAN; y += 46) {
    ctx.beginPath(); ctx.moveTo(CETVEL_X - 8, y); ctx.lineTo(CETVEL_X + 8, y);
    ctx.strokeStyle = RENK.ikincilYazi; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke();
  }
  ok(ctx, CETVEL_X, YUZEY, CETVEL_X, TABAN + 4, { renk: RENK.ink, kalinlik: 2.5 });
  yz(ctx, "derinlik", 8, ETIKET_Y, "left", RENK.ikincilYazi, false);
}

function balikCiz(ctx, cx, cy, kese, kuyruk) {
  const sc = 0.88 + 0.24 * kese;
  const q = (dx, dy) => [cx + dx * sc, cy + dy * sc];
  const eklem = [-52, 0], aci = 0.28 * Math.sin(kuyruk);
  const k = (dx, dy) => { const rx = dx - eklem[0], ry = dy - eklem[1]; return q(eklem[0] + rx * Math.cos(aci) - ry * Math.sin(aci), eklem[1] + rx * Math.sin(aci) + ry * Math.cos(aci)); };
  // Kuyruk
  let p0 = k(-50, 0), p1 = k(-86, -24), p2 = k(-86, 24), kc = k(-70, 0);
  ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.quadraticCurveTo(kc[0], kc[1], p2[0], p2[1]); ctx.closePath(); doldurKenar(ctx, C.yuzgec);
  cokgen(ctx, [q(-14, -23), q(-26, -40), q(16, -23)]); doldurKenar(ctx, C.yuzgec);
  cokgen(ctx, [q(-6, 23), q(-22, 38), q(14, 24)]); doldurKenar(ctx, C.yuzgec);
  // Gövde
  const gx = q(-55, 0)[0], gy = q(0, -25)[1];
  elips(ctx, gx, gy, 120 * sc, 50 * sc);
  const g = ctx.createLinearGradient(0, q(0, -25)[1], 0, q(0, 25)[1]); g.addColorStop(0, C.baligUst); g.addColorStop(1, C.baligAlt);
  ctx.fillStyle = g; ctx.fill();
  // Kese
  const kk = kese / NOTR, kx = q(-3, 0)[0] - 23 * kk * sc, ky = q(0, -3)[1] - 9 * kk * sc;
  elips(ctx, kx, ky, 46 * kk * sc, 18 * kk * sc); ctx.fillStyle = C.kese; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2; ctx.stroke();
  elips(ctx, gx, gy, 120 * sc, 50 * sc); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Solungaç ve göz
  const gc = q(34, 0);
  ctx.beginPath(); ctx.arc(gc[0], gc[1], 16 * sc, 110 * Math.PI / 180, 250 * Math.PI / 180, false);
  ctx.strokeStyle = alfaRenk(RENK.ink, 0.7); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke();
  const goz = q(46, -8); ctx.fillStyle = RENK.ink; ctx.beginPath(); ctx.arc(goz[0], goz[1], 3.5, 0, Math.PI * 2); ctx.fill();
}

function kuvvetleriCiz(ctx, d, cy) {
  const g = yumusat(d.arrows);
  if (!(g > 0.003)) return;
  const asagi = g * AGIRLIK_UZ, yukari = g * d.ratio * AGIRLIK_UZ;
  const gx = BALIK_X - 14, fx = BALIK_X + 14;
  ok(ctx, gx, cy, gx, cy + asagi, { renk: RENK.kuvvet, kalinlik: 4 });
  ok(ctx, fx, cy, fx, cy - yukari, { renk: RENK.kuvvet, kalinlik: 4 });
  ctx.save(); ctx.globalAlpha *= g;
  yz(ctx, "G", BALIK_X - 22, cy + asagi, "right", RENK.kuvvet);
  yz(ctx, "Fₖ", BALIK_X + 22, cy - yukari, "left", RENK.kuvvet);
  ctx.restore();
}

function haznesiCiz(ctx, d) {
  suCiz(ctx, d); cetvelCiz(ctx);
  yumusakGolge(ctx, (SOL + SAG) / 2, TABAN + 4, SAG - SOL + 24, 10, 0.22);
  balikCiz(ctx, BALIK_X, d.depth, d.bladder, d.tail);
  duvarCiz(ctx);
  kuvvetleriCiz(ctx, d, d.depth);
  katman(ctx, d.verdictText, () => {
    const s = { hover: "askıda: Fₖ = G", rising: "yükselir: Fₖ > G", sinking: "alçalır: Fₖ < G" }[d.verdict];
    yz(ctx, s, (SOL + SAG) / 2, ETIKET_Y, "center");
  });
}

function icKutuCiz(ctx, d) {
  const gen = KUTU_SAG - KUTU_SOL, yuk = KUTU_ALT - KUTU_UST, cx = (KUTU_SOL + KUTU_SAG) / 2;
  kagitKart(ctx, KUTU_SOL, KUTU_UST, gen, yuk, 10);
  const mx = cx, my = KUTU_UST + yuk / 2, r = Math.sqrt(d.bladder / SISIK) * 62;
  ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.fillStyle = C.kese; ctx.fill();
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.stroke();
  yz(ctx, "gaz", mx, my, "center"); yz(ctx, "yüzme kesesi", cx, ETIKET_Y, "center");
  katman(ctx, d.arrows, () => {
    const hacim = { steady: "hacim sabit", growing: "hacim büyür", shrinking: "hacim küçülür" }[d.gas];
    let kuvvet;
    if (d.gas === "growing" && (d.verdict === "rising" || d.verdict === "sinking")) kuvvet = "Fₖ büyür";
    else if (d.gas === "shrinking" && (d.verdict === "rising" || d.verdict === "sinking")) kuvvet = "Fₖ küçülür";
    else kuvvet = "Fₖ = G";
    yz(ctx, hacim, cx, ALTYAZI_Y[0], "center"); yz(ctx, kuvvet, cx, ALTYAZI_Y[1], "center", RENK.kuvvet);
  });
}

function kopekCiz(ctx, d) {
  const gen = KUTU_SAG - KUTU_SOL, yuk = KUTU_ALT - KUTU_UST, cxK = (KUTU_SOL + KUTU_SAG) / 2;
  const kutu = () => yuvarlakDikdortgen(ctx, KUTU_SOL, KUTU_UST, gen, yuk, 10);
  kutu(); ctx.fillStyle = dikeyGrad(ctx, KUTU_UST, KUTU_ALT, C.suUst, C.suAlt); ctx.fill();
  // Su çizgileri sola akar
  ctx.save(); kutu(); ctx.clip();
  const aralik = 54;
  [58, 72, 86, 230].forEach((y, sira) => {
    const kayma = ((d.streaks + sira * 0.37) % 1) * aralik;
    for (let x = KUTU_SAG + aralik - kayma; x > KUTU_SOL - 30; x -= aralik) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y);
      ctx.strokeStyle = alfaRenk(C.suCizgi, 0.55); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
    }
  });
  ctx.restore();
  const cx = 490, cy = 150, q = (dx, dy) => [cx + dx, cy + dy];
  const flap = 0.25 * Math.sin(d.sharkFlap), eklem = [-40, 0];
  const k = (dx, dy) => { const rx = dx - eklem[0], ry = dy - eklem[1]; return q(eklem[0] + rx * Math.cos(flap) - ry * Math.sin(flap), eklem[1] + rx * Math.sin(flap) + ry * Math.cos(flap)); };
  cokgen(ctx, [k(-38, 0), k(-66, -26), k(-58, 0), k(-66, 18)]); doldurKenar(ctx, C.kopekAlt);
  cokgen(ctx, [q(-14, -15), q(-6, -26), q(12, -15)]); doldurKenar(ctx, C.kopekAlt);
  const govde = () => {
    ctx.beginPath(); ctx.moveTo(...q(48, 2)); let c = q(5, -24), e = q(-42, -5); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]);
    ctx.lineTo(...q(-42, 5)); c = q(5, 24); e = q(48, 2); ctx.quadraticCurveTo(c[0], c[1], e[0], e[1]); ctx.closePath();
  };
  govde(); const g = ctx.createLinearGradient(0, cy - 17, 0, cy + 17); g.addColorStop(0, C.kopekUst); g.addColorStop(1, C.kopekAlt);
  ctx.fillStyle = g; ctx.fill();
  elips(ctx, cx + 2 - 20, cy + 3 - 5.5, 40, 11); ctx.fillStyle = C.karaciger; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 1.5; ctx.stroke();
  govde(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  const pec = 0.3 * Math.sin(d.sharkFlap + 1);
  cokgen(ctx, [q(16, 10), q(-6 + 14 * pec, 28), q(4, 11)]); doldurKenar(ctx, C.kopekAlt);
  const goz = q(36, -3); ctx.fillStyle = RENK.ink; ctx.beginPath(); ctx.arc(goz[0], goz[1], 3, 0, Math.PI * 2); ctx.fill();
  kutu(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 4; ctx.stroke();
  if (d.sharkArrows > 0.003) {
    const gg = yumusat(d.sharkArrows), olcek = 76 * gg, xs = [cx - 34, cx - 6, cx + 26];
    ok(ctx, xs[0], cy, xs[0], cy - olcek * d.sharkBuoyancy, { renk: RENK.kuvvet, kalinlik: 4 });
    ok(ctx, xs[1], cy, xs[1], cy + olcek * d.sharkWeight, { renk: RENK.kuvvet, kalinlik: 4 });
    ok(ctx, xs[2], cy, xs[2], cy - olcek * d.sharkFin, { renk: RENK.kuvvet, kalinlik: 4 });
    ctx.save(); ctx.globalAlpha *= gg;
    yz(ctx, "Fₖ", xs[0] - 8, cy - olcek * d.sharkBuoyancy, "right", RENK.kuvvet);
    yz(ctx, "G", xs[1] - 8, cy + olcek * d.sharkWeight, "right", RENK.kuvvet);
    yz(ctx, "yüzgeç", xs[2], cy - olcek * d.sharkFin - 14, "center", RENK.kuvvet);
    ctx.restore();
  }
  yz(ctx, "köpek balığı", cxK, ETIKET_Y, "center");
  katman(ctx, d.sharkText, () => {
    yz(ctx, "kese yok", cxK, ALTYAZI_Y[0], "center"); yz(ctx, "yağlı karaciğer", cxK, ALTYAZI_Y[1], "center"); yz(ctx, "sürekli yüzer", cxK, ALTYAZI_Y[2], "center");
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  katman(ctx, d.intro, () => haznesiCiz(ctx, d));
  katman(ctx, d.inset * d.intro, () => icKutuCiz(ctx, d));
  katman(ctx, d.panel, () => kopekCiz(ctx, d));
  yz(ctx, "Gösterim hızlandırılmıştır.", 8, h - 4 - 12, "left", RENK.ikincilYazi, false);
  ctx.restore();
}

export const model = { kese, keseIntegrali, derinlik, durum, T };
