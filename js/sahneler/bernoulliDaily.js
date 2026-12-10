// `bernoulliDaily` sahnesi (9. sınıf Akışkanlar, "Bernoulli İlkesi": günlük hayattan dört örnek, 2×2 panel).
// Swift: FizikKit/.../Animations/BernoulliDaily.swift (model) + FizikDers/.../Views/Animations/BernoulliDailyView.swift (çizim).
// Her panel 283×175 tasarım uzayından ölçeklenir. Evreler: spray, truck, sail, racecar.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model (BernoulliDaily.swift) ----------
const PANEL_G = 283, PANEL_Y = 175;
const YUKSEK_BASINC = 1.0, DUSUK_BASINC = 0.45, OK_BIRIMI = 32;
const okUzunlugu = (b) => OK_BIRIMI * b;
const YAVAS_HIZ = 30, HIZLI_HIZ = 60, YAVAS_CIZGI = 12, HIZLI_CIZGI = 24, YAVAS_SAYI = 3, HIZLI_SAYI = 5;
const hiz = (hizli) => hizli ? HIZLI_HIZ : YAVAS_HIZ;
const cizgiUzunlugu = (hizli) => hizli ? HIZLI_CIZGI : YAVAS_CIZGI;
const cizgiSayisi = (hizli) => hizli ? HIZLI_SAYI : YAVAS_SAYI;

function cizgi(sira, serit, hizli, saat, yolUzunlugu) {
  const kayma = sira / cizgiSayisi(hizli) + 0.31 * serit;
  let boyunca = (kayma + hiz(hizli) * saat / yolUzunlugu) % 1;
  if (boyunca < 0) boyunca += 1;
  const kenar = 0.08, sonuk = Math.min(Math.min(boyunca / kenar, (1 - boyunca) / kenar), 1);
  return { uzaklik: boyunca * yolUzunlugu, sonuk: Math.max(sonuk, 0) };
}

const Puskurtuc = {
  kapSol: 95, kapSag: 205, kapAgzi: 100, kapTaban: 168, duzey: 124,
  tupSol: 150, tupSag: 164, tupUst: 82, tupAlt: 160, enCokYukselme: 38,
  agizSol: 44, agizSag: 142, agizUst: 52, agizAlt: 80, pompa: { x: 26, y: 66 }, pompaYaricap: 20,
  seritY: [59, 66, 73], seritBasi: 50, seritSonu: 275, disOkX: [120, 190], icOkX: 157, icOkUcY: 52,
  puskurtuX: 168, puskurtuUzunluk: 100, puskurtuY: 66, damlaSayisi: 9, damlaHizi: 45,
  yayilma: [-1.0, 0.6, -0.3, 1.0, -0.8, 0.2, 0.9, -0.5, 0.4], enCokYayilma: 16,
};
Puskurtuc.seritUzunlugu = Puskurtuc.seritSonu - Puskurtuc.seritBasi;
Puskurtuc.kapDuzeyi = (yuk) => { const tup = Puskurtuc.tupSag - Puskurtuc.tupSol, kap = Puskurtuc.kapSag - Puskurtuc.kapSol; return Puskurtuc.duzey + tup * Puskurtuc.enCokYukselme * yuk / (kap - tup); };
Puskurtuc.tupYuzeyi = (yuk) => Puskurtuc.duzey - Puskurtuc.enCokYukselme * yuk;
Puskurtuc.damla = (sira, saat) => {
  let u = (sira / Puskurtuc.damlaSayisi + Puskurtuc.damlaHizi * saat / Puskurtuc.puskurtuUzunluk) % 1;
  if (u < 0) u += 1;
  const sonuk = Math.min(Math.min(u / 0.1, (1 - u) / 0.3), 1);
  return { u, ofsetY: Puskurtuc.yayilma[sira % Puskurtuc.yayilma.length] * Puskurtuc.enCokYayilma * u, sonuk: Math.max(sonuk, 0) };
};

const Tir = {
  yayaX: 170, yayaY: 58, itme: 6, yayaYari: 10,
  govdeSol: 30, govdeSag: 190, govdeUst: 122, kabinSag: 232, kabinUst: 132, alt: 160, tekerX: [62, 100, 205], tekerYaricap: 8,
  seritY: [103, 111], seritBasi: 270, seritSonu: 20, hizY: 146, hizBas: 238, hizSon: 276,
};
Tir.seritUzunlugu = Tir.seritBasi - Tir.seritSonu;
Tir.yayaMerkezY = (p) => Tir.yayaY + Tir.itme * p;
Tir.disUcY = (m) => m - Tir.yayaYari - 4;
Tir.icUcY = (m) => m + Tir.yayaYari + 4;

const Yelken = {
  luff: { x: 158, y: 70 }, kord: 90, yon: { x: 0.5, y: Math.sqrt(3) / 2 }, normal: { x: Math.sqrt(3) / 2, y: -0.5 },
  kavis: 14, sMin: -0.4, sMax: 1.25, riskliOfset: [24, 38], ruzgarOfset: [-42, -56], okS: 0.65, ilerleme: 12,
};
Yelken.seritUzunlugu = (Yelken.sMax - Yelken.sMin) * Yelken.kord;
Yelken.tümsek = (s) => s > 0 && s < 1 ? 4 * Yelken.kavis * s * (1 - s) : 0;
Yelken.nokta = (s, ofset) => {
  const boyunca = s * Yelken.kord, of = ofset + Yelken.tümsek(s);
  return [Yelken.luff.x + Yelken.yon.x * boyunca + Yelken.normal.x * of, Yelken.luff.y + Yelken.yon.y * boyunca + Yelken.normal.y * of];
};
Yelken.seritNoktasi = (uzaklik, ofset) => Yelken.nokta(Yelken.sMin + uzaklik / Yelken.kord, ofset);
Yelken.bomUcu = () => Yelken.nokta(1, 0);
Yelken.kontrol = () => { const m = Yelken.nokta(0.5, 0); return [m[0] + Yelken.normal.x * Yelken.kavis, m[1] + Yelken.normal.y * Yelken.kavis]; };
Yelken.kayma = (p) => -Yelken.ilerleme * p;

const Araba = {
  zemin: 160, govdeSol: 30, govdeSag: 230, govdeUst: 92, taban: 112, kabin: { sol: 120, sag: 165, ust: 78 },
  tekerX: [70, 190], tekerMerkezY: 144, tekerYaricap: 16, cokus: 4,
  yavasSeritY: [36, 44], hizliSeritY: [138, 146], seritBasi: 276, seritSonu: 10,
  ustOkX: [80, 108], altOkX: [110, 150], ustBosluk: 4, altBosluk: 3, hizY: 102, hizBas: 236, hizSon: 276,
  yolDonemi: 40, yolCizgisi: 20, yolY: 168,
};
Araba.seritUzunlugu = Araba.seritBasi - Araba.seritSonu;
Araba.yolOfseti = (saat) => { const o = (HIZLI_HIZ * saat) % Araba.yolDonemi; return o < 0 ? o + Araba.yolDonemi : o; };
Araba.govdeKaymasi = (p) => Araba.cokus * p;

const SURE = 5;
const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** BernoulliDaily.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = gercekZaman(kare);
  const sp = kare.ilerleme("spray") * SURE, tr = kare.ilerleme("truck") * SURE, sa = kare.ilerleme("sail") * SURE, ca = kare.ilerleme("racecar") * SURE;
  return {
    zaman, saat: ortam ?? zaman,
    spBelir: pencere(sp, 0, 0.8), spHava: pencere(sp, 0.6, 1.6), spOk: pencere(sp, 1.6, 2.6), spYuksel: pencere(sp, 2.6, 4.2), spPuskurtu: pencere(sp, 3.8, 4.6),
    trBelir: pencere(tr, 0, 0.8), trHava: pencere(tr, 0.6, 1.6), trOk: pencere(tr, 1.6, 2.6), trItme: pencere(tr, 2.6, 4.6),
    saBelir: pencere(sa, 0, 0.8), saHava: pencere(sa, 0.6, 1.6), saOk: pencere(sa, 1.6, 2.6), saIlerle: pencere(sa, 2.6, 5.0), saZikzak: pencere(sa, 3.4, 4.2),
    caBelir: pencere(ca, 0, 0.8), caHava: pencere(ca, 0.6, 1.6), caOk: pencere(ca, 1.6, 2.6), caBasma: pencere(ca, 2.6, 3.6),
  };
}

// ---------- Çizim (BernoulliDailyView.swift) ----------
const R = {
  mürekkep: "#2A313B", sivi: "#BCDDF3", siviKenar: "#2F6FA8", cam: "#E6F1F9", lastik: "#8C98A6", kaldirim: "#E4E1D6", yol: "#B9BEC6", yolCizgi: "#FFFFFF",
  tir: "#F4F6F8", tirKabin: "#4C6A8A", insan: "#D9822B", su: "#DCEBF6", tekne: "#F3EBDC", yelken: "#FFFFFF", araba: "#D9822B", lastikKoyu: "#20262D",
  labUst: "#F5F6F7", labAlt: "#E7E9EC", kagit: "#FBFAF4", siluetUst: "#3B4450", poyra: "#8D959E",
  vurgu: RENK.vurgu, kuvvet: RENK.kuvvet,
};
const OK_KALINLIGI = 4, AKIS_KALINLIGI = 3;
const SATIR = 24; // SwiftUI 20 pt kalın satır yüksekliği ≈ 24

function panelYap(x, y, g, yy) {
  const s = Math.max(Math.min(g / PANEL_G, yy / PANEL_Y), 0.1), ox = x + g / 2 - PANEL_G * s / 2, oy = y + yy / 2 - PANEL_Y * s / 2;
  return { x, y, g, yy, s, p: (a, b) => [ox + a * s, oy + b * s], len: (v) => v * s };
}
const kutuP = (P, x0, y0, x1, y1) => { const [a, b] = P.p(x0, y0); return [a, b, P.len(x1 - x0), P.len(y1 - y0)]; };

function dolguDikdortgen(ctx, [x, y, g, h], renk) { ctx.fillStyle = renk; ctx.fillRect(x, y, g, h); }
function daire(ctx, [x, y], r, renk) { ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function cizgiCiz(ctx, noktalar, renk, kalinlik, uc = "round") {
  ctx.beginPath(); noktalar.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = "round"; ctx.stroke();
}
const duvar = (P) => 3.5 * Math.max(P.s, 0.8);
function duvarCiz(ctx, P, renk = R.mürekkep) { ctx.strokeStyle = renk; ctx.lineWidth = duvar(P); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); }

function okP(ctx, P, a, b, renk) { const [x0, y0] = P.p(...a), [x1, y1] = P.p(...b); ok(ctx, x0, y0, x1, y1, { renk, kalinlik: OK_KALINLIGI }); }

function kutu(ctx, metin, [x, y], kenar) {
  const g = yaziGenisligi(ctx, metin, 20, true) + 14, yy = SATIR + 6;
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
  yazi(ctx, metin, x, y, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}

function seritCiz(ctx, P, serit, hizli, yolUz, saat, belir, nokta) {
  const t = yumusat(belir);
  if (!(t > 0.003)) return;
  const dash = cizgiUzunlugu(hizli);
  for (let sira = 0; sira < cizgiSayisi(hizli); sira++) {
    const m = cizgi(sira, serit, hizli, saat, yolUz), son = Math.min(m.uzaklik + dash, yolUz);
    if (!(m.sonuk > 0.003) || !(son > m.uzaklik)) continue;
    const pts = [];
    for (let i = 0; i <= 4; i++) pts.push(P.p(...nokta(m.uzaklik + (son - m.uzaklik) * i / 4)));
    cizgiCiz(ctx, pts, alfaRenk(R.vurgu, 0.9 * m.sonuk * t), AKIS_KALINLIGI * Math.max(P.s, 0.8));
  }
}

function puskurtucCiz(ctx, P, d) {
  const S = Puskurtuc, yuk = d.spYuksel, kapYuzey = S.kapDuzeyi(yuk), tupYuzey = S.tupYuzeyi(yuk);
  const sivi = () => { const g = ctx.createLinearGradient(0, P.p(0, S.duzey)[1], 0, P.p(0, S.kapTaban)[1]); g.addColorStop(0, alfaRenk(R.sivi, 0.8)); g.addColorStop(1, R.sivi); return g; };
  dolguDikdortgen(ctx, kutuP(P, S.kapSol, kapYuzey, S.kapSag, S.kapTaban), sivi());
  ctx.beginPath(); ctx.moveTo(...P.p(S.kapSol, kapYuzey)); ctx.lineTo(...P.p(S.tupSol, kapYuzey)); ctx.moveTo(...P.p(S.tupSag, kapYuzey)); ctx.lineTo(...P.p(S.kapSag, kapYuzey));
  ctx.strokeStyle = R.siviKenar; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  dolguDikdortgen(ctx, kutuP(P, S.tupSol, tupYuzey, S.tupSag, S.tupAlt), sivi());
  cizgiCiz(ctx, [P.p(S.tupSol, tupYuzey), P.p(S.tupSag, tupYuzey)], R.siviKenar, 3);
  ctx.beginPath(); for (const x of [S.tupSol, S.tupSag]) { ctx.moveTo(...P.p(x, S.tupUst)); ctx.lineTo(...P.p(x, S.tupAlt)); }
  duvarCiz(ctx, P);
  ctx.beginPath(); ctx.moveTo(...P.p(S.kapSol, S.kapAgzi)); ctx.lineTo(...P.p(S.kapSol, S.kapTaban - 6));
  ctx.quadraticCurveTo(...P.p(S.kapSol, S.kapTaban), ...P.p(S.kapSol + 6, S.kapTaban)); ctx.lineTo(...P.p(S.kapSag - 6, S.kapTaban));
  ctx.quadraticCurveTo(...P.p(S.kapSag, S.kapTaban), ...P.p(S.kapSag, S.kapTaban - 6)); ctx.lineTo(...P.p(S.kapSag, S.kapAgzi));
  duvarCiz(ctx, P);
  // Hava borusu ve pompa
  dolguDikdortgen(ctx, kutuP(P, S.agizSol, S.agizUst, S.agizSag, S.agizAlt), R.cam);
  const pc = P.p(S.pompa.x, S.pompa.y), pr = P.len(S.pompaYaricap);
  daire(ctx, pc, pr, R.lastik);
  ctx.beginPath(); ctx.arc(pc[0], pc[1], pr, 0, Math.PI * 2); duvarCiz(ctx, P);
  S.seritY.forEach((y, i) => seritCiz(ctx, P, i, true, S.seritUzunlugu, d.saat, d.spHava, (u) => [S.seritBasi + u, y]));
  ctx.beginPath(); ctx.moveTo(...P.p(S.agizSol, S.agizUst)); ctx.lineTo(...P.p(S.agizSag, S.agizUst)); ctx.moveTo(...P.p(S.agizSol, S.agizAlt)); ctx.lineTo(...P.p(S.agizSag, S.agizAlt));
  duvarCiz(ctx, P);
  // Püskürtü
  const pus = yumusat(d.spPuskurtu);
  if (pus > 0.003) {
    for (let i = 0; i < S.damlaSayisi; i++) {
      const dm = S.damla(i, d.saat);
      if (!(dm.sonuk > 0.003)) continue;
      const c = P.p(S.puskurtuX + S.puskurtuUzunluk * dm.u, S.puskurtuY + dm.ofsetY);
      daire(ctx, c, 3.2 * P.s, alfaRenk(R.sivi, pus * dm.sonuk));
      ctx.beginPath(); ctx.arc(c[0], c[1], 3.2 * P.s, 0, Math.PI * 2); ctx.strokeStyle = alfaRenk(R.siviKenar, pus * dm.sonuk); ctx.lineWidth = 1.5; ctx.stroke();
    }
  }
  const oklar = yumusat(d.spOk);
  if (oklar > 0.003) {
    const buyuk = okUzunlugu(YUKSEK_BASINC) * oklar, kucuk = okUzunlugu(DUSUK_BASINC) * oklar, uc = kapYuzey - 3;
    for (const x of S.disOkX) okP(ctx, P, [x, uc - buyuk], [x, uc], R.kuvvet);
    okP(ctx, P, [S.icOkX, S.icOkUcY - kucuk], [S.icOkX, S.icOkUcY], R.kuvvet);
    ctx.save(); ctx.globalAlpha = oklar; kutu(ctx, "hızlı", P.p(236, 30), R.vurgu); ctx.restore();
  }
}

function tirCiz(ctx, P, d) {
  const T = Tir, bordur = 98;
  dolguDikdortgen(ctx, kutuP(P, 0, 0, PANEL_G, bordur), R.kaldirim);
  dolguDikdortgen(ctx, kutuP(P, 0, bordur, PANEL_G, PANEL_Y), R.yol);
  cizgiCiz(ctx, [P.p(0, bordur), P.p(PANEL_G, bordur)], alfaRenk(R.mürekkep, 0.55), 2.5, "butt");
  const govde = kutuP(P, T.govdeSol, T.govdeUst, T.govdeSag, T.alt), kabin = kutuP(P, T.govdeSag, T.kabinUst, T.kabinSag, T.alt);
  yuvarlakDikdortgen(ctx, ...govde, 4); ctx.fillStyle = R.tir; ctx.fill();
  yuvarlakDikdortgen(ctx, ...kabin, 6); ctx.fillStyle = R.tirKabin; ctx.fill();
  for (const x of T.tekerX) for (const y of [T.govdeUst - 4, T.alt - 2]) {
    yuvarlakDikdortgen(ctx, ...kutuP(P, x - 10, y, x + 10, y + 6), 2); ctx.fillStyle = R.mürekkep; ctx.fill();
  }
  yuvarlakDikdortgen(ctx, ...govde, 4); duvarCiz(ctx, P);
  yuvarlakDikdortgen(ctx, ...kabin, 6); duvarCiz(ctx, P);
  T.seritY.forEach((y, i) => seritCiz(ctx, P, i, true, T.seritUzunlugu, d.saat, d.trHava, (u) => [T.seritBasi - u, y]));
  const cy = T.yayaMerkezY(d.trItme);
  const omuz = kutuP(P, T.yayaX - 19, cy - 8, T.yayaX + 19, cy + 8);
  ctx.beginPath(); ctx.ellipse(omuz[0] + omuz[2] / 2, omuz[1] + omuz[3] / 2, omuz[2] / 2, omuz[3] / 2, 0, 0, Math.PI * 2); ctx.fillStyle = R.insan; ctx.fill();
  ctx.beginPath(); ctx.ellipse(omuz[0] + omuz[2] / 2, omuz[1] + omuz[3] / 2, omuz[2] / 2, omuz[3] / 2, 0, 0, Math.PI * 2); duvarCiz(ctx, P);
  daire(ctx, P.p(T.yayaX, cy), 6.5 * P.s, R.siluetUst);
  const oklar = yumusat(d.trOk);
  if (oklar > 0.003) {
    const buyuk = okUzunlugu(YUKSEK_BASINC) * oklar, kucuk = okUzunlugu(DUSUK_BASINC) * oklar, dis = T.disUcY(cy), ic = T.icUcY(cy);
    okP(ctx, P, [T.yayaX, dis - buyuk], [T.yayaX, dis], R.kuvvet);
    okP(ctx, P, [T.yayaX, ic + kucuk], [T.yayaX, ic], R.kuvvet);
    ctx.save(); ctx.globalAlpha = oklar; kutu(ctx, "hızlı", P.p(72, 80), R.vurgu); ctx.restore();
  }
  const hava = yumusat(d.trHava);
  if (hava > 0.003) okP(ctx, P, [T.hizBas, T.hizY], [T.hizBas + (T.hizSon - T.hizBas) * hava, T.hizY], R.vurgu);
}

function yelkenCiz(ctx, P, d) {
  const L = Yelken;
  dolguDikdortgen(ctx, kutuP(P, 0, 0, PANEL_G, PANEL_Y), R.su);
  ctx.save();
  ctx.translate(0, P.len(L.kayma(d.saIlerle)));
  const x0 = L.luff.x;
  ctx.beginPath(); ctx.moveTo(...P.p(x0, 44));
  ctx.quadraticCurveTo(...P.p(x0 + 13, 56), ...P.p(x0 + 15, 76)); ctx.lineTo(...P.p(x0 + 15, 138));
  ctx.quadraticCurveTo(...P.p(x0 + 15, 156), ...P.p(x0 + 8, 158)); ctx.lineTo(...P.p(x0 - 8, 158));
  ctx.quadraticCurveTo(...P.p(x0 - 15, 156), ...P.p(x0 - 15, 138)); ctx.lineTo(...P.p(x0 - 15, 76));
  ctx.quadraticCurveTo(...P.p(x0 - 13, 56), ...P.p(x0, 44));
  ctx.fillStyle = R.tekne; ctx.fill(); duvar(P); duvarCiz(ctx, P);
  L.riskliOfset.forEach((of, i) => seritCiz(ctx, P, i, true, L.seritUzunlugu, d.saat, d.saHava, (u) => L.seritNoktasi(u, of)));
  L.ruzgarOfset.forEach((of, i) => seritCiz(ctx, P, i + 2, false, L.seritUzunlugu, d.saat, d.saHava, (u) => L.seritNoktasi(u, of)));
  const c = L.kontrol(), e = L.bomUcu();
  ctx.beginPath(); ctx.moveTo(...P.p(L.luff.x, L.luff.y)); ctx.quadraticCurveTo(...P.p(...c), ...P.p(...e));
  ctx.lineCap = "round"; ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 9 * Math.max(P.s, 0.8); ctx.stroke();
  ctx.strokeStyle = R.yelken; ctx.lineWidth = 5 * Math.max(P.s, 0.8); ctx.stroke();
  daire(ctx, P.p(L.luff.x, L.luff.y), 4.5 * P.s, R.mürekkep);
  const oklar = yumusat(d.saOk);
  if (oklar > 0.003) {
    const buyuk = okUzunlugu(YUKSEK_BASINC) * oklar, kucuk = okUzunlugu(DUSUK_BASINC) * oklar, s = L.okS;
    okP(ctx, P, L.nokta(s, -3 - buyuk), L.nokta(s, -3), R.kuvvet);
    okP(ctx, P, L.nokta(s, 3 + kucuk), L.nokta(s, 3), R.kuvvet);
  }
  const hizOk = Math.min(d.saIlerle * 6, 1);
  if (hizOk > 0.003) okP(ctx, P, [x0, 40], [x0, 40 - 30 * hizOk], R.vurgu);
  ctx.restore();
  if (oklar > 0.003) {
    ctx.save(); ctx.globalAlpha = oklar;
    kutu(ctx, "hızlı", P.p(246, 36), R.vurgu); kutu(ctx, "yavaş", P.p(50, 52), R.vurgu);
    ctx.restore();
  }
  const zig = yumusat(d.saZikzak);
  if (zig > 0.003) {
    ctx.save(); ctx.globalAlpha = zig;
    const pts = [[14, 166], [38, 140], [62, 166], [86, 140]].map(([a, b]) => P.p(a, b));
    cizgiCiz(ctx, pts, "#FFFFFF", 8); cizgiCiz(ctx, pts, R.vurgu, 4);
    yazi(ctx, "zikzak", ...P.p(50, 118), { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
    ctx.restore();
  }
}

function arabaCiz(ctx, P, d) {
  const A = Araba;
  dolguDikdortgen(ctx, kutuP(P, 0, A.zemin, PANEL_G, PANEL_Y), R.yol);
  ctx.beginPath(); ctx.moveTo(...P.p(0, A.zemin)); ctx.lineTo(...P.p(PANEL_G, A.zemin)); duvarCiz(ctx, P);
  const ofset = A.yolOfseti(d.saat);
  ctx.beginPath();
  for (let x = -A.yolDonemi - ofset; x < PANEL_G; x += A.yolDonemi) {
    const a = Math.max(x, 0), b = Math.min(x + A.yolCizgisi, PANEL_G);
    if (b > a) { ctx.moveTo(...P.p(a, A.yolY)); ctx.lineTo(...P.p(b, A.yolY)); }
  }
  ctx.strokeStyle = R.yolCizgi; ctx.lineWidth = 3 * Math.max(P.s, 0.8); ctx.lineCap = "butt"; ctx.stroke();
  A.yavasSeritY.forEach((y, i) => seritCiz(ctx, P, i, false, A.seritUzunlugu, d.saat, d.caHava, (u) => [A.seritBasi - u, y]));
  A.hizliSeritY.forEach((y, i) => seritCiz(ctx, P, i, true, A.seritUzunlugu, d.saat, d.caHava, (u) => [A.seritBasi - u, y]));
  for (const wx of A.tekerX) { daire(ctx, P.p(wx, A.tekerMerkezY), A.tekerYaricap * P.s, R.lastikKoyu); daire(ctx, P.p(wx, A.tekerMerkezY), 6 * P.s, R.poyra); }
  const cokus = A.govdeKaymasi(d.caBasma);
  ctx.save(); ctx.translate(0, P.len(cokus));
  ctx.beginPath(); ctx.moveTo(...P.p(A.govdeSol, A.taban)); ctx.lineTo(...P.p(A.govdeSol, A.govdeUst)); ctx.lineTo(...P.p(A.kabin.sol, A.govdeUst));
  ctx.lineTo(...P.p(A.kabin.sol + 8, A.kabin.ust)); ctx.lineTo(...P.p(A.kabin.sag - 7, A.kabin.ust)); ctx.lineTo(...P.p(A.kabin.sag, A.govdeUst));
  ctx.lineTo(...P.p(200, A.govdeUst)); ctx.lineTo(...P.p(A.govdeSag, 106)); ctx.lineTo(...P.p(A.govdeSag, A.taban)); ctx.closePath();
  ctx.fillStyle = R.araba; ctx.fill(); duvarCiz(ctx, P);
  dolguDikdortgen(ctx, kutuP(P, 42, 72, 48, A.govdeUst), R.mürekkep);
  yuvarlakDikdortgen(ctx, ...kutuP(P, A.govdeSol, 66, 62, 72), 2); ctx.fillStyle = R.mürekkep; ctx.fill();
  ctx.restore();
  const oklar = yumusat(d.caOk);
  if (oklar > 0.003) {
    const buyuk = okUzunlugu(YUKSEK_BASINC) * oklar, kucuk = okUzunlugu(DUSUK_BASINC) * oklar;
    const ustUc = A.govdeUst - A.ustBosluk + cokus, altUc = A.taban + A.altBosluk + cokus;
    for (const ax of A.ustOkX) okP(ctx, P, [ax, ustUc - buyuk], [ax, ustUc], R.kuvvet);
    for (const ax of A.altOkX) okP(ctx, P, [ax, altUc + kucuk], [ax, altUc], R.kuvvet);
    ctx.save(); ctx.globalAlpha = oklar; kutu(ctx, "yavaş", P.p(240, 66), R.vurgu); ctx.restore();
  }
  const hava = yumusat(d.caHava);
  if (hava > 0.003) okP(ctx, P, [A.hizBas, A.hizY], [A.hizBas + (A.hizSon - A.hizBas) * hava, A.hizY], R.vurgu);
}

function efsaneCiz(ctx, w, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const f = (m) => { ctx.font = `500 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; return ctx.measureText(m).width; };
  const m1 = "ok boyu: basınç", m2 = "uzun, sık çizgi: hızlı hava", isaret = 30, bosluk = 8, arasi = 24;
  const w1 = f(m1), w2 = f(m2), toplam = isaret + bosluk + w1 + arasi + isaret + bosluk + w2;
  let x = (w - toplam) / 2;
  ok(ctx, x, y, x + isaret, y, { renk: R.kuvvet, kalinlik: OK_KALINLIGI });
  x += isaret + bosluk;
  ctx.font = `500 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m1, x, y);
  x += w1 + arasi;
  cizgiCiz(ctx, [[x, y], [x + isaret, y]], R.vurgu, AKIS_KALINLIGI + 1);
  x += isaret + bosluk;
  ctx.font = `500 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m2, x, y);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const kenar = 6, efsaneH = SATIR + 8, pg = (w - 3 * kenar) / 2, ph = (h - efsaneH - 3 * kenar) / 2;
  const kutuYap = (k, s) => [kenar + k * (pg + kenar), kenar + s * (ph + kenar), pg, ph];
  const ogeler = [
    [kutuYap(0, 0), d.spBelir, "Püskürtücü", puskurtucCiz], [kutuYap(1, 0), d.trBelir, "Tır ve yaya", tirCiz],
    [kutuYap(0, 1), d.saBelir, "Yelkenli", yelkenCiz], [kutuYap(1, 1), d.caBelir, "Yarış arabası", arabaCiz],
  ];
  for (const [[x, y, g, yy], belir, baslik, govde] of ogeler) {
    if (!(belir > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = yumusat(belir);
    // Kâğıt kart (gölgeli)
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    yuvarlakDikdortgen(ctx, x, y, g, yy, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
    ctx.save(); yuvarlakDikdortgen(ctx, x, y, g, yy, 12); ctx.clip();
    govde(ctx, panelYap(x, y, g, yy), d);
    ctx.restore();
    yazi(ctx, baslik, x + 10, y + 6 + SATIR / 2, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "left", taban: "middle" });
    ctx.restore();
  }
  efsaneCiz(ctx, w, h - 4 - SATIR / 2, yumusat(d.spBelir));
  ctx.restore();
}

// Sınama için (konsol): BernoulliDailyTests ile karşılaştırılır.
export const model = { Puskurtuc, Tir, Yelken, Araba, cizgi, durum, okUzunlugu };
