// `parachuteFall` sahnesi (11. sınıf, Limit Hız): paraşütçü, kuvvet/hız/ivme okları, hız–zaman grafiği ve limit hız tablosu.
// Swift: FizikKit/.../Animations/ParachuteFall.swift (model) + FizikDers/.../Views/Animations/ParachuteFallView.swift (çizim).
import { RENK, ok as okCiz, sayiTR, nicelikTR } from "../anim/cizim.js";
import { R, hex, pencere, yumusat, yaz as yazT, olc as olcT, daire, okSekli, karisNokta, dikGrad, kagitKarti, grupCiz, yuvarla } from "./_kuvvet.js";

// ---------- Model (ParachuteFall.swift) ----------
const KUTLE = 80, g = 10, KAPALI_KA = 0.32, ACIK_KA = 32, ACILIS_BASI = 20, ACILIS_SURESI = 3;
const HIZLANMA_SONU = 12, ACILIS_EVRESI_SONU = 22, BITIS = 30, OYNATMA = 3, ACILIS_OYNATMA = 0.5, ATLAMA_SURESI = 2.5, YAZI_SOLMA = 0.3, RK_ADIM = 0.005, GRAFIK_ADIM = 0.05;
const agirlik = KUTLE * g, kapaliLimit = Math.sqrt(agirlik / KAPALI_KA), acikLimit = Math.sqrt(agirlik / ACIK_KA), acilisSonu = ACILIS_BASI + ACILIS_SURESI;
const parcalar = [["speedUp", 0, HIZLANMA_SONU, OYNATMA], ["terminal", HIZLANMA_SONU, ACILIS_BASI, OYNATMA], ["open", ACILIS_BASI, ACILIS_EVRESI_SONU, ACILIS_OYNATMA], ["newTerminal", ACILIS_EVRESI_SONU, BITIS, OYNATMA]];

const sutunAlani = (t) => {
  if (!Number.isFinite(t) || !(t > ACILIS_BASI)) return KAPALI_KA;
  const s = Math.min((t - ACILIS_BASI) / ACILIS_SURESI, 1);
  return KAPALI_KA + (ACIK_KA - KAPALI_KA) * s * s;
};
const acilmaOrani = (t) => (Number.isFinite(t) ? Math.min(Math.max((t - ACILIS_BASI) / ACILIS_SURESI, 0), 1) : 0);
const surtunme = (v, ka) => ka * v * v;
const ivmeHesap = (t, v) => g - surtunme(v, sutunAlani(t)) / KUTLE;
function serbestDusus(t) {
  const lim = kapaliLimit, x = t / (lim / g);
  const logCosh = x + Math.log1p(Math.exp(-2 * x)) - Math.log(2);
  return { hiz: lim * Math.tanh(x), yol: lim * lim / g * logCosh };
}
function acilisIntegral(t) {
  const d = serbestDusus(ACILIS_BASI), span = t - ACILIS_BASI;
  if (!(span > 0)) return d;
  const sayi = Math.max(1, Math.ceil(span / RK_ADIM - 1e-9)), h = span / sayi;
  let tt = ACILIS_BASI;
  for (let i = 0; i < sayi; i++) {
    const v = d.hiz;
    const k1 = ivmeHesap(tt, v), k2 = ivmeHesap(tt + h / 2, v + h / 2 * k1), k3 = ivmeHesap(tt + h / 2, v + h / 2 * k2), k4 = ivmeHesap(tt + h, v + h * k3);
    const x1 = v, x2 = v + h / 2 * k1, x3 = v + h / 2 * k2, x4 = v + h * k3;
    d.hiz = v + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
    d.yol += h / 6 * (x1 + 2 * x2 + 2 * x3 + x4);
    tt += h;
  }
  return d;
}
let _acilmis = null;
const acilmisHareket = () => (_acilmis ??= acilisIntegral(acilisSonu));
function acikDusus(t) {
  const bas = acilmisHareket(), lim = acikLimit, oran = g / lim, tau = Math.max(t - acilisSonu, 0);
  const c = 0.5 * Math.log((bas.hiz + lim) / (bas.hiz - lim));
  const x = oran * tau + c;
  const logOran = (x - c) + Math.log(-Math.expm1(-2 * x)) - Math.log(-Math.expm1(-2 * c));
  return { hiz: lim / Math.tanh(x), yol: bas.yol + lim * lim / g * logOran };
}
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), BITIS) : 0);
function hareket(zaman) {
  const t = kisit(zaman);
  if (t <= ACILIS_BASI) return serbestDusus(t);
  if (t <= acilisSonu) return acilisIntegral(t);
  return acikDusus(t);
}
let _grafik = null;
const grafikHizlari = () => (_grafik ??= Array.from({ length: Math.round(BITIS / GRAFIK_ADIM) + 1 }, (_, i) => hareket(i * GRAFIK_ADIM).hiz));
const gosterilenKuvvet = (f) => { if (!Number.isFinite(f)) return 0; const r = yuvarla(f / 10) * 10; return r === 0 ? 0 : r; };
const gosterilenIvme = (net) => gosterilenKuvvet(net) / KUTLE;

function durum(kare) {
  let zaman = 0;
  for (const [ad, bas, son] of parcalar) zaman += (son - bas) * kare.ilerleme(ad);
  zaman = kisit(zaman);
  const h = hareket(zaman), alan = sutunAlani(zaman), direnc = surtunme(h.hiz, alan), net = agirlik - direnc;
  const atlama = kare.ilerleme("jump");
  const gecen = (ad) => { const f = kare.fazlar.find((x) => x.name === ad); return f ? kare.ilerleme(ad) * f.duration : 0; };
  const yavasGir = kare.basladi("open") ? pencere(gecen("open"), 0, YAZI_SOLMA) : 0;
  const yavasCik = kare.basladi("newTerminal") ? pencere(gecen("newTerminal"), 0, YAZI_SOLMA) : 0;
  return {
    zaman, hiz: h.hiz, yol: h.yol, alan, direnc, net, ivme: net / KUTLE, acilma: acilmaOrani(zaman),
    gorunum: pencere(atlama, 0, 0.4), agirlikOku: pencere(atlama, 0.25, 0.6), ivmeOku: pencere(atlama, 0.5, 0.85),
    yavas: yavasGir * (1 - yavasCik),
    limitSatirlari: [pencere(kare.ilerleme("terminal"), 0.75, 1), pencere(kare.ilerleme("newTerminal"), 0.4, 0.7)],
  };
}

// ---------- Çizim (ParachuteFallView.swift) ----------
const P = {
  ink: R.ink, ikincil: R.ikincilYazi, hale: R.hale, kuvvet: RENK.kuvvet, hiz: RENK.vurgu, ivme: RENK.uyari,
  gokUst: "#C3D3E2", gokAlt: "#E9EFF4", bulut: "#FFFFFF", bulutGolge: "#D5DEE7", bulutOpak: 0.85,
  kanopiIsik: "#8C9277", kanopiKoyu: "#5D634C", kanopiKenar: "#3B402F", kanopiIc: "#3A3E30", dikis: "rgba(40,44,32,0.35)", ip: "rgba(52,58,66,0.85)",
  silUst: R.silUst, silAlt: R.silAlt, kagitIzgara: "#9CCBD6", kagitIzgaraBuyuk: "#6FB3C4",
};
const REF_YUKSEKLIK = 395, KENAR = 10, YAZI_ARA = 14, UST = 6, HALE_PAYI = 2.5, BOY = 74, GOVDE_BIRIM = 152;
const KUVVET_OLCEK = 50 / 800, KUVVET_TAVAN = 1000, HIZ_OLCEK = 2.6, IVME_OLCEK = 3, SERIT = 50;
const IP_UZUNLUK = 70, KUBBE_YUKSEKLIK = 40, KANOPI_GEN = 140, BAGLANTI_ARA = 8, DILIM = 6;
const BULUT_OLCEK = 0.9, BULUT_ARALIK = 55, BULUT_BULANIK = 3.2;
const PANEL_ARA = 12, KART_IC = 8, PANEL_PAY = 0.55, PANEL_FAZLA = 80, PANEL_KOSE = 14, KIRIK_ARA = 5, KIRIK_CIZGI = 2.5;
const BAS_YARI = 2.6 * 4;
const KART_YAN = 17, KART_UST = 4, KART_ALT = 10, HIZ_TIK_ARA = 12, ZAMAN_TIK_ARA = 6, EKSEN_TASMA = 12, HIZ_MAKS = 55, KAGIT_HUCRE = 12, GRAFIK_CIZGI = 4.5;
const TABLO_BASLIK_ARA = 14, TABLO_SUTUN_ARA = 16;
const satir = 24;
const DAR = " ";

const yaz = (c, m, x, y, o = {}) => yazT(c, m, x, y, { alt: false, ...o });
const olc = (c, m, o = {}) => olcT(c, m, { alt: false, ...o });
const W = (ctx, m, kalin = true) => olc(ctx, m, kalin ? {} : { kalin: false, agirlik: 500 }).g;
const duz = { kalin: false, agirlik: 500 };
const yariKalin = { kalin: false, agirlik: 600 };

// Duruşlar (gövde çerçevesi)
const P_ = (x, y) => [x, y];
const KEMER = {
  bas: P_(-6, -66), boyun: [P_(1, -50), P_(-3, -59)],
  arkaKol: [P_(-4, -44), P_(-12, -54), P_(-28, -60)], onKol: [P_(0, -43), P_(-10, -57), P_(-32, -62)],
  arkaBacak: [P_(-2, 0), P_(3, 36), P_(-17, 60)], onBacak: [P_(2, 0), P_(7, 38), P_(-21, 58)],
  arkaAyak: [P_(-17, 60), P_(-20, 70)], onAyak: [P_(-21, 58), P_(-25, 67)],
};
const ASILI = {
  bas: P_(3, -68), boyun: [P_(1, -50), P_(2, -60)],
  arkaKol: [P_(-2, -44), P_(11, -58), P_(4, -83)], onKol: [P_(2, -43), P_(17, -56), P_(10, -82)],
  arkaBacak: [P_(-3, 0), P_(-1, 35), P_(-5, 66)], onBacak: [P_(3, 0), P_(7, 34), P_(3, 66)],
  arkaAyak: [P_(-5, 66), P_(5, 70)], onAyak: [P_(3, 66), P_(13, 70)],
};
function durus(t) {
  const lst = (a, b) => a.map((p, i) => karisNokta(p, b[i], t));
  const o = {};
  for (const k of Object.keys(KEMER)) o[k] = k === "bas" ? karisNokta(KEMER.bas, ASILI.bas, t) : lst(KEMER[k], ASILI[k]);
  return o;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), gorunum = yumusat(d.gorunum);
  const lineH = satir;

  // Düşey yerleşim
  const unit = Math.max(h, 1) / REF_YUKSEKLIK;
  const k = BOY * unit / GOVDE_BIRIM;
  const baglantiDusus = 80 * k + BAGLANTI_ARA * unit;
  const tavan = KUVVET_TAVAN * KUVVET_OLCEK * unit;
  const kanopiErisim = (KUBBE_YUKSEKLIK + IP_UZUNLUK) * unit;
  const govdeY = UST + HALE_PAYI + tavan + kanopiErisim + baglantiDusus;

  // Yatay yerleşim
  const serit = SERIT * unit;
  const hizGen = Math.max(W(ctx, "00" + DAR + "m/s"), W(ctx, "0,0" + DAR + "m/s"), W(ctx, "*v* = 0"));
  const direncGen = Math.max(W(ctx, "*F*ₕ = 0000" + DAR + "N"), W(ctx, "*F*ₕ = 0"));
  const ivmeGen = Math.max(W(ctx, "00" + DAR + "m/s²"), W(ctx, "0,0" + DAR + "m/s²"), W(ctx, "*a* = 0"));
  const agirlikMetni = "*m*·*g* = " + nicelikTR(agirlik, "N", 0);
  const agirlikGen = Math.max(W(ctx, agirlikMetni), W(ctx, "*F*ₙₑₜ = 0000" + DAR + "N ↑"));
  const baslikGen = Math.max(W(ctx, "*t* = 00,0" + DAR + "s"), W(ctx, "×" + sayiTR(OYNATMA, 2) + " hızlı", false), W(ctx, "×½ yavaş", false));
  let merkezX = Math.max(KENAR + hizGen + YAZI_ARA + serit, KENAR + direncGen + YAZI_ARA, KENAR + KANOPI_GEN * unit / 2 + 4);
  const icerik = Math.max(merkezX + serit + YAZI_ARA + ivmeGen, merkezX + YAZI_ARA + agirlikGen, merkezX + BAS_YARI + HALE_PAYI + 8 + baslikGen) + KENAR;
  const pay = (w - PANEL_ARA - KART_IC) * PANEL_PAY;
  const panelGen = Math.min(Math.max(icerik, pay), icerik + PANEL_FAZLA);
  merkezX += (panelGen - icerik) / 2;
  const hizX = merkezX - serit, ivmeX = merkezX + serit;
  const panel = { x: 0, y: 0, g: panelGen, h };
  const kart = { x: panel.g + PANEL_ARA, y: KART_IC, g: Math.max(w - panel.g - PANEL_ARA - KART_IC, 1), h: Math.max(h - 2 * KART_IC, 1) };

  // Gökyüzü ve bulutlar
  ctx.save();
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.g, panel.h, PANEL_KOSE); ctx.clip();
  ctx.fillStyle = dikGrad(ctx, 0, h, P.gokUst, P.gokAlt); ctx.fillRect(panel.x, panel.y, panel.g, panel.h);
  bulutlar(ctx, panel, govdeY, d.yol, unit);
  ctx.restore();
  kagitKarti(ctx, kart.x, kart.y, kart.g, kart.h);

  // Paraşütçü ve kanopi
  const acik = d.acilma, dik = yumusat((d.acilma - 0.08) / 0.42);
  const aci = Math.PI / 2 * (1 - dik);
  const govde = (p) => { const c = Math.cos(aci), s = Math.sin(aci); return [merkezX + k * (p[0] * c - p[1] * s), govdeY + k * (p[0] * s + p[1] * c)]; };
  const poz = durus(dik);
  const canta = govde([-18, -30]);
  const baglanti = karisNokta(canta, [merkezX, govdeY - baglantiDusus], dik);
  const uzat = yumusat(Math.min(acik / 0.2, 1));
  const tepe = baglanti[1] - kanopiErisim * uzat;
  const kanopi = { baglanti, cx: merkezX, tepe, h: Math.min(KUBBE_YUKSEKLIK * unit * (1 + 0.5 * (1 - acik)), (baglanti[1] - tepe) * 0.62), w: KANOPI_GEN * unit * Math.max(acik, 0.1) };
  ctx.save(); ctx.globalAlpha = gorunum;
  if (acik > 0) {
    if (kanopi.h >= 2) kanopiCiz(ctx, kanopi);
    ctx.beginPath();
    for (const o of [[-6, -47], [8, -47]]) { ctx.moveTo(...baglanti); ctx.lineTo(...govde(o)); }
    ctx.strokeStyle = P.silAlt; ctx.lineWidth = 1.8; ctx.lineCap = "butt"; ctx.stroke();
  }
  paraşutcu(ctx, merkezX, govdeY, k, aci, poz);
  ctx.restore();

  // Kuvvetler
  const kuvvetUz = KUVVET_OLCEK * unit;
  const agirlikGos = yumusat(d.agirlikOku);
  const netGosterilen = gosterilenKuvvet(d.net);
  const dragGosterilen = gosterilenKuvvet(d.direnc);
  if (agirlikGos > 0) {
    const kaynak = govdeY + 15 * k + 59 * k * dik, uzn = agirlik * kuvvetUz;
    okCiz(ctx, merkezX, kaynak, merkezX, kaynak + uzn * agirlikGos, { renk: P.kuvvet });
    const yy = kaynak + uzn - 10;
    const netMetni = netGosterilen === 0 ? "*F*ₙₑₜ = 0" : "*F*ₙₑₜ = " + nicelikTR(Math.abs(netGosterilen), "N", 0) + (netGosterilen > 0 ? " ↓" : " ↑");
    yaz(ctx, agirlikMetni, merkezX + YAZI_ARA, yy, { renk: P.kuvvet, bag: [0, 0.5], opaklik: agirlikGos });
    yaz(ctx, netMetni, merkezX + YAZI_ARA, yy + lineH + 2, { renk: P.kuvvet, bag: [0, 0.5], opaklik: agirlikGos });
  }
  const direncKaynak = acik > 0 ? tepe : govdeY - 15 * k;
  const direncUz = d.direnc * kuvvetUz;
  let direncUc = direncKaynak;
  if (direncUz > 0.5) {
    const gos = Math.min(direncUz, tavan);
    direncUc = direncKaynak - gos;
    if (direncUz > tavan) kirikOk(ctx, [merkezX, direncKaynak], [merkezX, direncUc], P.kuvvet, P.hale);
    else okCiz(ctx, merkezX, direncKaynak, merkezX, direncUc, { renk: P.kuvvet });
  }
  const direncYy = acik > 0 ? direncUc + 12 : Math.min(direncUc + 12, govdeY - 36 * unit);
  yaz(ctx, dragGosterilen === 0 ? "*F*ₕ = 0" : "*F*ₕ = " + nicelikTR(dragGosterilen, "N", 0), merkezX - YAZI_ARA, direncYy, { renk: P.kuvvet, bag: [1, 0.5], opaklik: gorunum });

  // Hız ve ivme
  const hizUz = d.hiz * HIZ_OLCEK * unit;
  if (hizUz > 0.5) okCiz(ctx, hizX, govdeY, hizX, govdeY + hizUz, { renk: P.hiz });
  const hizMetni = d.hiz < 0.05 ? "*v* = 0" : nicelikTR(d.hiz, "m/s", d.hiz >= 9.95 ? 0 : 1);
  yaz(ctx, hizMetni, hizX - YAZI_ARA, Math.max(govdeY + hizUz - 12, govdeY + 12), { renk: P.hiz, bag: [1, 0.5], opaklik: gorunum });
  const ivmeGos = yumusat(d.ivmeOku);
  if (ivmeGos > 0) {
    const a = gosterilenIvme(d.net), uz = a * IVME_OLCEK * unit;
    if (Math.abs(uz) > 0.5) okCiz(ctx, ivmeX, govdeY, ivmeX, govdeY + uz * ivmeGos, { renk: P.ivme });
    const yy = Math.abs(uz) > 24 ? govdeY + uz - (uz > 0 ? 12 : -12) : govdeY + (uz >= 0 ? 12 : -12);
    const aa = Math.abs(a);
    yaz(ctx, aa < 0.05 ? "*a* = 0" : nicelikTR(aa, "m/s²", aa >= 9.95 ? 0 : 1), ivmeX + (Math.abs(uz) > 0.5 ? YAZI_ARA : 0), yy, { renk: P.ivme, bag: [0, 0.5], opaklik: ivmeGos });
  }

  // Saat ve oynatma hızı
  const baslikX = panel.g - KENAR;
  const onda = (Math.max(d.zaman, 0) * 10);
  const onlar = Math.round(onda);
  yaz(ctx, `*t* = ${Math.floor(onlar / 10)},${onlar % 10}${DAR}s`, baslikX, UST, { renk: P.ink, bag: [1, 0], opaklik: gorunum });
  const yavas = Math.min(Math.max(d.yavas, 0), 1);
  yaz(ctx, "×" + sayiTR(OYNATMA, 2) + " hızlı", baslikX, UST + lineH, { ...duz, renk: P.ikincil, bag: [1, 0], opaklik: gorunum * Math.max(0, 1 - 2 * yavas) });
  yaz(ctx, "×½ yavaş", baslikX, UST + lineH, { ...duz, renk: P.ikincil, bag: [1, 0], opaklik: Math.max(0, 2 * yavas - 1) });

  grafik(ctx, kart, d, gorunum, lineH);
}

// ---- Bulutlar ----
function bulutlar(ctx, panel, govdeY, derinlik, unit) {
  const gurultu = (i, a, b) => { const x = Math.sin(i * a) * b; return x - Math.floor(x); };
  const olcek = BULUT_OLCEK * unit;
  const yukari = derinlik - govdeY / olcek - 120, asagi = derinlik + (panel.h - govdeY) / olcek + 120;
  const ilk = Math.floor(yukari / BULUT_ARALIK) - 1, son = Math.ceil(asagi / BULUT_ARALIK) + 1;
  grupCiz(ctx, panel.x, panel.y, panel.g, panel.h, P.bulutOpak, BULUT_BULANIK * unit, (c) => {
    const el = (cx, cy, rx, ry, renk) => { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = renk; c.fill(); };
    for (let i = ilk; i <= Math.max(ilk, son); i++) {
      const n = i;
      const dd = n * BULUT_ARALIK + (gurultu(n, 39.425, 24634.6345) - 0.5) * 25;
      const y = govdeY + (dd - derinlik) * olcek;
      const x = panel.x + (0.08 + 0.84 * gurultu(n, 12.9898, 43758.5453)) * panel.g;
      const ww = (46 + 60 * gurultu(n, 78.233, 12345.678)) * unit, hh = ww * 0.32;
      el(x, y, ww / 2, hh / 2, P.bulut);
      el(x - ww * 0.18, y - hh * 0.35, ww * 0.22, hh * 0.45, P.bulut);
      el(x + ww * 0.12, y - hh * 0.45, ww * 0.26, hh * 0.55, P.bulut);
      el(x, y + hh * 0.28, ww * 0.46, hh * 0.22, P.bulutGolge);
    }
  });
}

// ---- Paraşütçü silüeti ----
function paraşutcu(ctx, cx, cy, k, aci, poz) {
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(aci); ctx.scale(k, k);
  const sh = ctx.createLinearGradient(0, -80, 0, 72); sh.addColorStop(0, P.silUst); sh.addColorStop(1, P.silAlt);
  const uzuv = (pts, gen) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.strokeStyle = sh; ctx.lineWidth = gen; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  };
  uzuv(poz.arkaKol, 9); uzuv(poz.arkaBacak, 13); uzuv(poz.arkaAyak, 9);
  ctx.beginPath(); ctx.roundRect(-20, -44, 10, 31, 4); ctx.fillStyle = sh; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, -48); ctx.quadraticCurveTo(-15, -30, -11, -12); ctx.lineTo(-12, 2); ctx.quadraticCurveTo(0, 7, 13, 2);
  ctx.lineTo(12, -12); ctx.quadraticCurveTo(19, -30, 15, -49); ctx.quadraticCurveTo(1, -55, -12, -48); ctx.closePath();
  ctx.fillStyle = sh; ctx.fill();
  uzuv(poz.boyun, 9);
  ctx.beginPath(); ctx.ellipse(poz.bas[0], poz.bas[1], 9.5, 11.5, 0, 0, Math.PI * 2); ctx.fillStyle = sh; ctx.fill();
  uzuv(poz.onBacak, 14); uzuv(poz.onAyak, 9); uzuv(poz.onKol, 10);
  ctx.restore();
}

// ---- Kanopi ----
function kanopiCiz(ctx, c) {
  const cx = c.cx, tepe = c.tepe, etek = tepe + c.h, h = c.h, w = c.w;
  const bag = Array.from({ length: DILIM + 1 }, (_, j) => [cx - 0.46 * w + 0.92 * w * j / DILIM, etek]);
  ctx.beginPath();
  for (const p of bag) { ctx.moveTo(...p); ctx.lineTo(...c.baglanti); }
  ctx.strokeStyle = P.ip; ctx.lineWidth = 0.9; ctx.lineCap = "butt"; ctx.stroke();
  const ic = Math.max(0.09 * h, 1);
  ctx.beginPath(); ctx.ellipse(cx, etek, 0.46 * w, ic, 0, 0, Math.PI * 2); ctx.fillStyle = P.kanopiIc; ctx.fill();
  const yol = () => {
    ctx.beginPath(); ctx.moveTo(cx - 0.46 * w, etek);
    ctx.bezierCurveTo(cx - 0.5 * w, etek - 0.08 * h, cx - 0.52 * w, etek - 0.55 * h, cx - 0.4 * w, etek - 0.8 * h);
    ctx.bezierCurveTo(cx - 0.28 * w, tepe + 0.02 * h, cx - 0.12 * w, tepe, cx, tepe);
    ctx.bezierCurveTo(cx + 0.12 * w, tepe, cx + 0.28 * w, tepe + 0.02 * h, cx + 0.4 * w, etek - 0.8 * h);
    ctx.bezierCurveTo(cx + 0.52 * w, etek - 0.55 * h, cx + 0.5 * w, etek - 0.08 * h, cx + 0.46 * w, etek);
    for (let j = DILIM; j > 0; j--) { const x0 = bag[j][0], x1 = bag[j - 1][0]; ctx.quadraticCurveTo((x0 + x1) / 2, etek - 0.1 * h, x1, etek); }
    ctx.closePath();
  };
  yol();
  const gr = ctx.createLinearGradient(cx - 0.5 * w, tepe, cx + 0.5 * w, etek); gr.addColorStop(0, P.kanopiIsik); gr.addColorStop(1, P.kanopiKoyu);
  ctx.fillStyle = gr; ctx.fill();
  yol(); ctx.strokeStyle = P.kanopiKenar; ctx.lineWidth = 0.9; ctx.lineJoin = "round"; ctx.stroke();
  ctx.beginPath();
  for (let j = 1; j < DILIM; j++) { const x = bag[j][0]; ctx.moveTo(cx, tepe + 0.5); ctx.quadraticCurveTo(cx + (x - cx) * 1.05, tepe + 0.15 * h, x, etek - 0.06 * h); }
  ctx.strokeStyle = P.dikis; ctx.lineWidth = 0.9; ctx.stroke();
}

// ---- Kırık ok ----
function kirikOk(ctx, bas, son, renk, hale) {
  const lw = 4, dx = son[0] - bas[0], dy = son[1] - bas[1], uz = Math.hypot(dx, dy);
  if (!(uz > lw * 2)) return;
  const ux = dx / uz, uy = dy / uz, bl = Math.min(4.5 * lw, uz * 0.6);
  const taban = [son[0] - ux * bl, son[1] - uy * bl], orta = [(bas[0] + taban[0]) / 2, (bas[1] + taban[1]) / 2];
  const sekil = okSekli(bas, son, lw);
  const govde = () => { ctx.beginPath(); ctx.moveTo(...bas); ctx.lineTo(orta[0] - ux * KIRIK_ARA, orta[1] - uy * KIRIK_ARA); ctx.moveTo(orta[0] + ux * KIRIK_ARA, orta[1] + uy * KIRIK_ARA); ctx.lineTo(...taban); };
  const ox = -uy * 9 + ux * 4, oy = ux * 9 + uy * 4;
  const izler = () => { ctx.beginPath(); for (const s of [-1, 1]) { const c = [orta[0] + ux * KIRIK_ARA * s, orta[1] + uy * KIRIK_ARA * s]; ctx.moveTo(c[0] - ox, c[1] - oy); ctx.lineTo(c[0] + ox, c[1] + oy); } };
  const bas3 = () => { ctx.beginPath(); ctx.moveTo(...sekil.bas3[0]); ctx.lineTo(...sekil.bas3[1]); ctx.lineTo(...sekil.bas3[2]); ctx.closePath(); };
  ctx.save(); ctx.lineCap = "round";
  govde(); ctx.strokeStyle = hale; ctx.lineWidth = lw + 5; ctx.stroke();
  izler(); ctx.strokeStyle = hale; ctx.lineWidth = KIRIK_CIZGI + 4; ctx.stroke();
  bas3(); ctx.fillStyle = hale; ctx.fill(); ctx.strokeStyle = hale; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
  govde(); ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.stroke();
  izler(); ctx.strokeStyle = renk; ctx.lineWidth = KIRIK_CIZGI; ctx.stroke();
  bas3(); ctx.fillStyle = renk; ctx.fill();
  ctx.restore();
}

// ---- Grafik ----
function grafik(ctx, kart, d, gorunum, lineH) {
  const tikH = satir, zamanTikleri = [0, 10, 20, 30], hizTikleri = [0, 10, 20, 30, 40, 50];
  const tikGen = Math.max(...hizTikleri.map((v) => W(ctx, sayiTR(v, 0), false)));
  const baslikH = satir;
  const solC = kart.x + KART_YAN + tikGen + HIZ_TIK_ARA, sagC = kart.x + kart.g - KART_YAN;
  const ustC = kart.y + KART_UST + baslikH + KART_UST;
  const altC = kart.y + kart.h - KART_ALT - 3 * lineH - tikH - ZAMAN_TIK_ARA;
  const cizim = { x: solC, y: ustC, g: Math.max(sagC - solC, 40), h: Math.max(altC - ustC, 40) };
  const sx = (t) => cizim.x + cizim.g * (t / BITIS);
  const sy = (v) => cizim.y + cizim.h - cizim.h * (v / HIZ_MAKS);
  const nk = (t, v) => [sx(t), sy(v)];
  const satirUst = cizim.y + cizim.h + ZAMAN_TIK_ARA + tikH;

  // Kareli kağıt
  const adim = (b) => (b > 1 ? b / Math.max(2, Math.round(b / KAGIT_HUCRE)) : b);
  const zamanAdim = Math.max(adim(sx(10) - sx(0)), 1), hizAdim = Math.max(adim(sy(0) - sy(10)), 1);
  ctx.lineCap = "butt";
  ctx.beginPath();
  for (let gx = cizim.x; gx <= cizim.x + cizim.g + 0.5; gx += zamanAdim) { ctx.moveTo(gx, cizim.y); ctx.lineTo(gx, cizim.y + cizim.h); }
  for (let gy = cizim.y + cizim.h; gy >= cizim.y - 0.5; gy -= hizAdim) { ctx.moveTo(cizim.x, gy); ctx.lineTo(cizim.x + cizim.g, gy); }
  ctx.strokeStyle = hex(P.kagitIzgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of zamanTikleri) if (t !== 0) { ctx.moveTo(sx(t), cizim.y); ctx.lineTo(sx(t), cizim.y + cizim.h); }
  for (const v of hizTikleri) if (v !== 0) { ctx.moveTo(cizim.x, sy(v)); ctx.lineTo(cizim.x + cizim.g, sy(v)); }
  ctx.strokeStyle = hex(P.kagitIzgaraBuyuk, 0.7); ctx.lineWidth = 1; ctx.stroke();

  // Eksenler
  ctx.save(); ctx.globalAlpha = gorunum;
  okCiz(ctx, cizim.x, cizim.y + cizim.h, cizim.x, cizim.y - EKSEN_TASMA, { renk: P.ink, kalinlik: 2.5, hale: false });
  okCiz(ctx, cizim.x, cizim.y + cizim.h, cizim.x + cizim.g + EKSEN_TASMA, cizim.y + cizim.h, { renk: P.ink, kalinlik: 2.5, hale: false });
  ctx.restore();
  for (const v of hizTikleri) yaz(ctx, sayiTR(v, 0), cizim.x - HIZ_TIK_ARA, sy(v), { ...duz, renk: P.ikincil, bag: [1, 0.5], opaklik: gorunum });
  for (const t of zamanTikleri) yaz(ctx, sayiTR(t, 0), sx(t), cizim.y + cizim.h + ZAMAN_TIK_ARA, { ...duz, renk: P.ikincil, bag: [0.5, 0], opaklik: gorunum });
  const baslikX = cizim.x + 10;
  yaz(ctx, "*v* (m/s)", baslikX, cizim.y - KART_UST, { ...yariKalin, renk: P.ink, bag: [0, 1], opaklik: gorunum });
  const baslikGen = W(ctx, "*v* (m/s)", false), isaret = "aşağı +", isaretGen = olc(ctx, isaret, yariKalin).g;
  if (kart.x + kart.g - 12 - isaretGen >= baslikX + baslikGen + 8) yaz(ctx, isaret, kart.x + kart.g - 12, cizim.y - KART_UST, { ...yariKalin, renk: P.ikincil, bag: [1, 1], opaklik: gorunum });
  else yaz(ctx, isaret, cizim.x + cizim.g - 6, sy(30), { ...yariKalin, renk: P.ikincil, bag: [1, 0.5], opaklik: gorunum });
  yaz(ctx, "*t* (s)", cizim.x + cizim.g + 6, satirUst - 4, { ...yariKalin, renk: P.ink, bag: [1, 0], opaklik: gorunum });

  // Eğri
  if (d.zaman > 0) {
    const ornek = grafikHizlari(), say = Math.min(Math.floor(d.zaman / GRAFIK_ADIM), ornek.length - 1);
    ctx.beginPath(); ctx.moveTo(...nk(0, ornek[0]));
    for (let i = 1; i <= say; i++) ctx.lineTo(...nk(i * GRAFIK_ADIM, ornek[i]));
    ctx.lineTo(...nk(d.zaman, d.hiz));
    ctx.strokeStyle = P.hiz; ctx.lineWidth = GRAFIK_CIZGI; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineCap = "butt";
  }
  if (gorunum > 0) {
    const s = nk(d.zaman, d.hiz);
    ctx.save(); ctx.globalAlpha = gorunum;
    daire(ctx, s[0], s[1], 8.5); ctx.fillStyle = P.hale; ctx.fill();
    daire(ctx, s[0], s[1], 7); ctx.fillStyle = P.hiz; ctx.fill();
    ctx.restore();
  }

  // Tablo
  const satirlar = d.limitSatirlari.map(yumusat);
  if (!satirlar.some((v) => v > 0)) return;
  const bas1 = "*v*ₗᵢₘ", bas2 = "*F*ₕ";
  const limitMetinleri = [nicelikTR(kapaliLimit, "m/s", 0), nicelikTR(acikLimit, "m/s", 0)], limitDirenc = nicelikTR(agirlik, "N", 0);
  const baslikGen2 = Math.max(W(ctx, bas1), W(ctx, bas2));
  const degerGen = limitMetinleri.map((s) => Math.max(W(ctx, s), W(ctx, limitDirenc)));
  const oda = kart.x + kart.g - KART_YAN - (kart.x + KART_YAN) - baslikGen2 - degerGen.reduce((a, b) => a + b, 0);
  const sikis = Math.min(1, Math.max(0.3, oda / (TABLO_BASLIK_ARA + TABLO_SUTUN_ARA)));
  const sol = kart.x + KART_YAN;
  const sutunlar = [sol + baslikGen2 + TABLO_BASLIK_ARA * sikis, sol + baslikGen2 + TABLO_BASLIK_ARA * sikis + degerGen[0] + TABLO_SUTUN_ARA * sikis];
  const hizY = satirUst + lineH, direncY = satirUst + 2 * lineH;
  if (satirlar[0] > 0) {
    yaz(ctx, bas1, sol, hizY, { renk: P.ink, bag: [0, 0], opaklik: satirlar[0] });
    yaz(ctx, bas2, sol, direncY, { renk: P.ink, bag: [0, 0], opaklik: satirlar[0] });
  }
  satirlar.forEach((gos, i) => {
    if (!(gos > 0)) return;
    yaz(ctx, limitMetinleri[i], sutunlar[i], hizY, { renk: P.hiz, bag: [0, 0], opaklik: gos });
    yaz(ctx, limitDirenc, sutunlar[i], direncY, { renk: P.kuvvet, bag: [0, 0], opaklik: gos });
  });
}

export const model = { agirlik, kapaliLimit, acikLimit, hareket, durum, grafikHizlari, acilmisHareket };
