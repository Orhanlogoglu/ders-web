// `coinCard` sahnesi (11. sınıf, Newton'ın Hareket Yasaları): bardak, kart ve bozuk para deneyi (eylemsizlik).
// Swift: FizikKit/.../Animations/CoinCard.swift (model) + FizikDers/.../Views/Animations/CoinCardView.swift (çizim).
import { RENK, ok as okCiz } from "../anim/cizim.js";
import { R, hex, pencere, yumusat, yaz, olc, dikGrad, yumusakGolge, grupCiz } from "./_kuvvet.js";

// ---------- Model (CoinCard.swift) ----------
const g = 10, CAM_DIS = 0.038, CAM_IC = 0.0345, CAM_YUK = 0.10, CAM_DIP = 0.008, KART_GEN = 0.09, KART_KAL = 0.001, PARA_YARI = 0.012, PARA_KAL = 0.0025;
const SURTUNME_KAT = 0.5, HIZLI_CEKIS = 200, YAVAS_CEKIS = 4, YAVAS_YOL = 0.05, ACIKLIK = 0.008;
const YAVASLATMA = 20, KURULUM = 2.5, CEKIS_GIRIS = 0.6, YAVAS_GIRIS = 0.8, BEKLEME = 0.6, IZ_ORNEK = 32;
const kartUstu = CAM_YUK + KART_KAL;
const paraKayma = SURTUNME_KAT * g;
const destekKaybi = Math.sqrt(KART_GEN / (HIZLI_CEKIS - paraKayma));
const paraBirakmaHizi = paraKayma * destekKaybi, paraBirakmaX = 0.5 * paraKayma * destekKaybi * destekKaybi;
const kartBirakmaHizi = HIZLI_CEKIS * destekKaybi;
const dusmeSuresi = Math.sqrt(2 * (kartUstu - CAM_DIP) / g);
const inisAni = destekKaybi + dusmeSuresi, inisX = paraBirakmaX + paraBirakmaHizi * dusmeSuresi;
const cekisSonu = destekKaybi + ACIKLIK;
const yavasCekisSuresi = Math.sqrt(2 * YAVAS_YOL / YAVAS_CEKIS), yavasSurtunmeOrani = YAVAS_CEKIS / g;
const cekisSuresi = CEKIS_GIRIS + cekisSonu * YAVASLATMA + BEKLEME;
const dusmeEvresi = (inisAni - cekisSonu) * YAVASLATMA + BEKLEME;
const yavasEvresi = YAVAS_GIRIS + yavasCekisSuresi * YAVASLATMA + BEKLEME;

const kisitHizli = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), inisAni) : 0);
function kartSol(zaman) {
  const t = kisitHizli(zaman), bas = -KART_GEN / 2, t1 = destekKaybi;
  if (t <= t1) return bas + 0.5 * HIZLI_CEKIS * t * t;
  return bas + 0.5 * HIZLI_CEKIS * t1 * t1 + kartBirakmaHizi * (t - t1);
}
function para(zaman) {
  const t = kisitHizli(zaman), t1 = destekKaybi;
  if (t <= t1) return { x: 0.5 * paraKayma * t * t, y: kartUstu };
  const tau = Math.min(t - t1, dusmeSuresi);
  return { x: paraBirakmaX + paraBirakmaHizi * tau, y: kartUstu - 0.5 * g * tau * tau };
}
function temas(zaman) {
  const t = kisitHizli(zaman);
  if (t <= 0) return "resting";
  if (t < destekKaybi) return "sliding";
  if (t < inisAni - 1e-12) return "falling";
  return "landed";
}
const iz = (zaman) => { const t = kisitHizli(zaman); return t > 0 ? Array.from({ length: IZ_ORNEK + 1 }, (_, i) => para(t * i / IZ_ORNEK)) : []; };
const yavasKayma = (zaman) => { const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), yavasCekisSuresi) : 0; return 0.5 * YAVAS_CEKIS * t * t; };

function durum(kare) {
  const kurulum = kare.ilerleme("setup");
  const cekisGecen = kare.ilerleme("pull") * cekisSuresi, dusmeGecen = kare.ilerleme("drop") * dusmeEvresi, yavasGecen = kare.ilerleme("slow") * yavasEvresi;
  const yavasBasladi = kare.basladi("slow");
  let zaman = 0;
  if (kare.basladi("drop")) zaman = cekisSonu + Math.min(Math.max(dusmeGecen / YAVASLATMA, 0), inisAni - cekisSonu);
  else if (kare.basladi("pull")) zaman = Math.min(Math.max((cekisGecen - CEKIS_GIRIS) / YAVASLATMA, 0), cekisSonu);
  const t = temas(zaman), kuvvetler = pencere(kurulum, 0.45, 0.8);
  const para1 = { gorunum: pencere(kurulum, 0.2, 0.45), konum: para(zaman), normal: t === "falling" ? 0 : kuvvetler, agirlik: kuvvetler, surtunme: t === "sliding" ? 1 : 0, surtunmeBoyu: SURTUNME_KAT, kartta: t === "resting" || t === "sliding" };
  const kart1 = { gorunum: pencere(kurulum, 0.1, 0.35), sol: kartSol(zaman), cekme: kare.basladi("pull") && zaman < destekKaybi ? pencere(cekisGecen, 0, CEKIS_GIRIS * 0.8) : 0 };
  const yavasZaman = yavasBasladi ? Math.min(Math.max((yavasGecen - YAVAS_GIRIS) / YAVASLATMA, 0), yavasCekisSuresi) : 0;
  const kayma = yavasKayma(yavasZaman);
  const para2 = { gorunum: yavasBasladi ? pencere(yavasGecen, 0.1, 0.4) : 0, konum: { x: kayma, y: kartUstu }, normal: yavasBasladi ? pencere(yavasGecen, 0.3, 0.6) : 0,
    agirlik: yavasBasladi ? pencere(yavasGecen, 0.3, 0.6) : 0, surtunme: yavasZaman > 0 ? 1 : 0, surtunmeBoyu: yavasSurtunmeOrani, kartta: true };
  const kart2 = { gorunum: yavasBasladi ? pencere(yavasGecen, 0, 0.3) : 0, sol: -KART_GEN / 2 + kayma, cekme: yavasBasladi ? pencere(yavasGecen, 0.4, YAVAS_GIRIS) : 0 };
  let net;
  if (yavasBasladi) net = yavasZaman > 0 ? "friction" : "zero";
  else net = t === "resting" || t === "landed" ? "zero" : t === "sliding" ? "friction" : "weight";
  return {
    cam: pencere(kurulum, 0, 0.3), kart: kart1, para: para1, yavasKart: kart2, yavasPara: para2, zaman, iz: iz(zaman),
    baslangicCercevesi: kare.basladi("pull") && zaman > 0 ? 1 : 0, net, netNotu: pencere(kurulum, 0.7, 1),
    yavasNotu: kare.basladi("pull") ? pencere(cekisGecen, 0, 0.5) : 0,
    hizliYazi: yavasBasladi ? 0 : kare.basladi("pull") ? pencere(cekisGecen, 0, 0.5) : 0,
    yavasYazi: yavasBasladi ? pencere(yavasGecen, 0.4, YAVAS_GIRIS) : 0,
  };
}

// ---------- Çizim (CoinCardView.swift) ----------
const C = {
  kuvvet: RENK.kuvvet, ink: R.ink, ikincil: R.ikincilYazi, hale: R.hale,
  cam: "#B7CDD8", camKenar: "#6F8794", kart: "#FBFAF4", kartKenar: "#7D858F", paraUst: "#D9B866", paraAlt: "#A07F3A", paraKenar: "#6E5626",
};
const KENAR = 10, OK_YARI_YUK = 2.6 * 4 + 2.5, AGIRLIK_UZ = 0.03, CEKME_ARA = 4, CEKME_UZ = 40, CEKME_KALINLIK = 3;
const YAZI_ARA = 8, YAZI_BOYUNCA = 0.62, SURTUNME_YUKSELT = 14, SURTUNME_ARA = 3, MIN_PARA = 8, MIN_KART = 3, YAZI_TEMIZ = 14, TIRTIL = 3.2;
const satir = 24;

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  ctx.fillStyle = dikGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);

  // Ölçek ve yerleşim
  const yavasMetni = "20 kat yavaş", hizliMetni = "Kart hızla çekilir", yavasCekMetni = "Kart yavaşça çekilir";
  const yaziGen = Math.max(...[yavasMetni, hizliMetni, yavasCekMetni].map((m) => olc(ctx, m, { kalin: false, agirlik: 500 }).g));
  const yUst = kartUstu + PARA_KAL + AGIRLIK_UZ, yAlt = CAM_DIP - AGIRLIK_UZ;
  const xSol = -KART_GEN / 2, xSag = YAVAS_YOL + KART_GEN / 2;
  const ekstra = CEKME_ARA + CEKME_UZ + 4;
  const olcekY = (h - 2 * KENAR - 2 * OK_YARI_YUK) / (yUst - yAlt);
  const olcekX = (w - 2 * KENAR - ekstra) / (xSag - xSol);
  const olcek = Math.max(Math.min(olcekX, olcekY), 1);
  let orijinX = KENAR + (w - 2 * KENAR - ekstra - (xSag - xSol) * olcek) / 2 - xSol * olcek;
  orijinX = Math.max(orijinX, KENAR + yaziGen + YAZI_TEMIZ);
  const kullanilanYuk = (yUst - yAlt) * olcek + 2 * OK_YARI_YUK;
  const ust = KENAR + OK_YARI_YUK + Math.max((h - 2 * KENAR - kullanilanYuk) / 2, 0);
  const sx = (x) => orijinX + x * olcek, sy = (y) => ust + (yUst - y) * olcek;
  const paraR = PARA_YARI * olcek, paraKalinlik = Math.max(PARA_KAL * olcek, MIN_PARA), kartKalinlik = Math.max(KART_KAL * olcek, MIN_KART);
  const agirlikPt = AGIRLIK_UZ * olcek;

  // Masa ve bardak
  const camGos = yumusat(d.cam);
  if (camGos > 0) {
    const ciz1 = (c) => {
      masa(c, w, h, sy(0));
      camArka(c, [sx(-CAM_DIS), sx(CAM_DIS)], [sx(-CAM_IC), sx(CAM_IC)], sy(CAM_YUK), sy(CAM_DIP), sy(0));
    };
    if (camGos < 1) grupCiz(ctx, 0, 0, w, h, camGos, 0, ciz1); else ciz1(ctx);
  }

  // Başlangıç yeri ve düşüş yolu
  if (d.baslangicCercevesi > 0) {
    ctx.beginPath(); ctx.roundRect(sx(0) - paraR, sy(kartUstu) - paraKalinlik, 2 * paraR, paraKalinlik, 1.5);
    ctx.strokeStyle = C.ikincil; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
  }
  if (d.iz.length > 1) {
    ctx.beginPath();
    d.iz.forEach((p, k) => { const x = sx(p.x), y = sy(p.y) - paraKalinlik / 2; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = C.ikincil; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
  }

  // Kartlar ve çekme okları
  for (const kt of [d.kart, d.yavasKart]) {
    const gos = yumusat(kt.gorunum);
    if (!(gos > 0)) continue;
    const sol = sx(kt.sol), sag = sx(kt.sol + KART_GEN);
    if (!(sol < w)) continue;
    ctx.save(); ctx.globalAlpha = gos;
    ctx.fillStyle = C.kart; ctx.fillRect(sol, sy(kartUstu), sag - sol, kartKalinlik);
    ctx.strokeStyle = C.kartKenar; ctx.lineWidth = 0.8; ctx.strokeRect(sol, sy(kartUstu), sag - sol, kartKalinlik);
    ctx.restore();
    const cek = yumusat(kt.cekme);
    if (cek > 0) {
      ctx.save(); ctx.globalAlpha = cek;
      const y = sy(kartUstu) + kartKalinlik / 2;
      okCiz(ctx, sag + CEKME_ARA, y, sag + CEKME_ARA + CEKME_UZ, y, { renk: C.ink, kalinlik: CEKME_KALINLIK });
      ctx.restore();
    }
  }

  // Kuvvetler, sonra paralar
  const etiket = (metin, x, y, bag, opak) => {
    const o = olc(ctx, metin), kx = x - bag * o.g;
    ctx.save(); ctx.globalAlpha = opak;
    ctx.beginPath(); ctx.roundRect(kx - 3, y - o.y / 2, o.g + 6, o.y, 5); ctx.fillStyle = hex(C.hale, 0.85); ctx.fill();
    ctx.restore();
    yaz(ctx, metin, x, y, { renk: C.kuvvet, bag: [bag, 0.5], opaklik: opak });
  };
  for (const p of [d.para, d.yavasPara]) {
    if (!(yumusat(p.gorunum) > 0)) continue;
    const x = sx(p.konum.x), alt = sy(p.konum.y), ustP = alt - paraKalinlik;
    const normal = yumusat(p.normal);
    if (normal > 0) {
      ctx.save(); ctx.globalAlpha = normal;
      okCiz(ctx, x, ustP, x, ustP - agirlikPt, { renk: C.kuvvet });
      ctx.restore();
      etiket("*N*", x + YAZI_ARA, ustP - YAZI_BOYUNCA * agirlikPt, 0, normal);
    }
    const agirlik = yumusat(p.agirlik);
    if (agirlik > 0) {
      ctx.save(); ctx.globalAlpha = agirlik;
      okCiz(ctx, x, alt, x, alt + agirlikPt, { renk: C.kuvvet });
      ctx.restore();
      etiket("*m*·*g*", x + YAZI_ARA, alt + YAZI_BOYUNCA * agirlikPt, 0, agirlik);
    }
    const surt = yumusat(p.surtunme);
    if (surt > 0) {
      const bas = x + paraR + SURTUNME_ARA, uz = p.surtunmeBoyu * agirlikPt;
      ctx.save(); ctx.globalAlpha = surt;
      okCiz(ctx, bas, alt, bas + uz, alt, { renk: C.kuvvet });
      ctx.restore();
      etiket("*f*", bas + uz / 2, alt - paraKalinlik - SURTUNME_YUKSELT, 0.5, surt);
    }
  }
  for (const p of [d.para, d.yavasPara]) {
    const gos = yumusat(p.gorunum);
    if (gos > 0) paraCiz(ctx, sx(p.konum.x), sy(p.konum.y), paraR, paraKalinlik, gos);
  }

  // Yazılar
  const ilkY = KENAR + satir / 2;
  yaz(ctx, yavasMetni, KENAR, ilkY, { kalin: false, agirlik: 500, renk: C.ikincil, bag: [0, 0.5], opaklik: yumusat(d.yavasNotu) });
  yaz(ctx, hizliMetni, KENAR, ilkY + satir, { kalin: false, agirlik: 500, renk: C.ink, bag: [0, 0.5], opaklik: yumusat(d.hizliYazi) });
  yaz(ctx, yavasCekMetni, KENAR, ilkY + satir, { kalin: false, agirlik: 500, renk: C.ink, bag: [0, 0.5], opaklik: yumusat(d.yavasYazi) });
  const net = d.net === "zero" ? "*F*ₙₑₜ = 0" : d.net === "friction" ? "*F*ₙₑₜ = *f*" : "*F*ₙₑₜ = *m*·*g*";
  yaz(ctx, net, w - KENAR, ilkY, { renk: C.kuvvet, bag: [1, 0.5], opaklik: yumusat(d.netNotu) });
}

function masa(c, w, h, ustY) {
  c.fillStyle = dikGrad(c, ustY, h, R.rayUst, R.rayAlt); c.fillRect(0, ustY, w, Math.max(h - ustY, 0));
  c.beginPath(); c.moveTo(0, ustY); c.lineTo(w, ustY); c.strokeStyle = R.rayKenar; c.lineWidth = 1; c.lineCap = "butt"; c.stroke();
}

function camArka(c, dis, ic, agizY, dipY, tabanY) {
  yumusakGolge(c, (dis[0] + dis[1]) / 2, tabanY + 2, (dis[1] - dis[0]) * 1.05, 8, 0.18);
  c.fillStyle = hex(C.cam, 0.18); c.fillRect(ic[0], agizY, ic[1] - ic[0], dipY - agizY);
  const k = 3;
  c.beginPath();
  c.moveTo(dis[0], agizY); c.lineTo(dis[0], tabanY - k); c.quadraticCurveTo(dis[0], tabanY, dis[0] + k, tabanY);
  c.lineTo(dis[1] - k, tabanY); c.quadraticCurveTo(dis[1], tabanY, dis[1], tabanY - k); c.lineTo(dis[1], agizY);
  c.lineTo(ic[1], agizY); c.lineTo(ic[1], dipY); c.lineTo(ic[0], dipY); c.lineTo(ic[0], agizY); c.closePath();
  c.fillStyle = hex(C.cam, 0.55); c.fill();
  c.strokeStyle = C.camKenar; c.lineWidth = 1; c.lineJoin = "miter"; c.stroke();
}

function paraCiz(c, merkez, alt, r, kal, opak) {
  c.save(); c.globalAlpha = opak;
  const x = merkez - r, y = alt - kal, gen = 2 * r;
  c.beginPath(); c.roundRect(x, y, gen, kal, 1.5);
  c.fillStyle = dikGrad(c, y, y + kal, C.paraUst, C.paraAlt); c.fill();
  const say = Math.max(Math.floor(gen / TIRTIL), 2);
  c.beginPath();
  for (let i = 1; i < say; i++) { const xx = x + i * gen / say; c.moveTo(xx, y + 1); c.lineTo(xx, y + kal - 1); }
  c.strokeStyle = hex(C.paraKenar, 0.45); c.lineWidth = 0.6; c.stroke();
  c.beginPath(); c.roundRect(x, y, gen, kal, 1.5); c.strokeStyle = C.paraKenar; c.lineWidth = 0.8; c.stroke();
  c.restore();
}

export const model = { destekKaybi, paraBirakmaHizi, paraBirakmaX, dusmeSuresi, inisAni, inisX, yavasCekisSuresi, cekisSuresi, dusmeEvresi, yavasEvresi, para, kartSol, durum };
