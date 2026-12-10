// `bernoulliIndustry` sahnesi (9. sınıf Akışkanlar, "Bernoulli İlkesi": sanayide ve havacılıkta Bernoulli, 2×2 panel).
// Swift: FizikKit/.../Animations/BernoulliIndustry.swift (model) + FizikDers/.../Views/Animations/BernoulliIndustryView.swift (çizim).
// Su jeti ve boya tabancası panelleri 283×175 tasarım uzayında; helikopter ve kanatçık panellerinde kanat kesiti
// `airfoilLift` geometrisiyle (aynı dizin, `model` dışa aktarımı) çizilir. Evreler: waterjet, spraygun, rotor, flap.
import { RENK, yumusat, yaziGenisligi, yazi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk } from "../anim/cizim.js";
import { model as KA } from "./airfoilLift.js";

// ---------- Model (BernoulliIndustry.swift) ----------
const PANEL_G = 283, PANEL_Y = 175;
const YUKSEK_BASINC = 1.0, DUSUK_BASINC = 0.45, OK_BIRIMI = 32;
const okUzunlugu = (b) => OK_BIRIMI * b;
const YAVAS_HIZ = 30, HIZLI_HIZ = 60, JET_HIZI = 120;
const SURELER = [5, 5, 5, 6];

function cizgi(sira, serit, sayi, hiz, saat, yolUzunlugu) {
  const kayma = sira / sayi + 0.31 * serit;
  let boyunca = (kayma + hiz * saat / yolUzunlugu) % 1;
  if (boyunca < 0) boyunca += 1;
  const kenar = 0.08, sonuk = Math.min(Math.min(boyunca / kenar, (1 - boyunca) / kenar), 1);
  return { uzaklik: boyunca * yolUzunlugu, sonuk: Math.max(sonuk, 0) };
}

const SuJeti = {
  pompaOkBasi: 6, pompaOkY: 100, boruSol: 40, genisSag: 120, agizX: 150, boruUst: 70, boruAlt: 130, eksenY: 100, agizYari: 4,
  yavasSeritY: [82, 100, 118], yavasBasi: 44, yavasSonu: 124, yavasCizgi: 12, yavasSayi: 3,
  jetBasi: 126, yuzX: 222, enCokOluk: 32, jetCizgi: 36, jetSayi: 4,
  blokSag: 272, blokUst: 64, blokAlt: 136, olukYari: 3,
};
SuJeti.yavasUzunluk = SuJeti.yavasSonu - SuJeti.yavasBasi;
SuJeti.jetUzunluk = SuJeti.yuzX + SuJeti.enCokOluk - SuJeti.jetBasi;
SuJeti.olukDerinligi = (k) => SuJeti.enCokOluk * k;
SuJeti.jetSonuX = (k) => SuJeti.yuzX + SuJeti.olukDerinligi(k);

const YAYILMA = [-1.0, 0.6, -0.3, 1.0, -0.8, 0.2, 0.9, -0.5, 0.4];
function damla(sira, saat, sayi, hiz, uzunluk, enCokYayilma) {
  let u = (sira / sayi + hiz * saat / uzunluk) % 1;
  if (u < 0) u += 1;
  const sonuk = Math.min(Math.min(u / 0.1, (1 - u) / 0.3), 1);
  return { u, ofsetY: YAYILMA[sira % YAYILMA.length] * enCokYayilma * u, sonuk: Math.max(sonuk, 0) };
}
const BoyaTabancasi = {
  genisUst: 34, genisAlt: 84, bogazUst: 46, bogazAlt: 72, kanalSol: 24, daralmaBasi: 78, bogazSol: 98, kanalSag: 150,
  yavasSeritY: [44, 59, 74], yavasBasi: 28, yavasSonu: 92, hizliSeritY: [50, 55], hizliBasi: 92, hizliSonu: 270,
  tupSol: 112, tupSag: 126, tupAlt: 160, kapSol: 64, kapSag: 174, kapAgzi: 110, kapTaban: 168, duzey: 128, enCokYukselme: 58,
  disOkX: [80, 158], bogazOkX: 119, bogazOkUcY: 70,
  puskurtuX: 150, puskurtuUzunluk: 120, puskurtuY: 53, damlaSayisi: 9, damlaHizi: 50, enCokYayilma: 14,
};
BoyaTabancasi.yavasUzunluk = BoyaTabancasi.yavasSonu - BoyaTabancasi.yavasBasi;
BoyaTabancasi.hizliUzunluk = BoyaTabancasi.hizliSonu - BoyaTabancasi.hizliBasi;
BoyaTabancasi.kapDuzeyi = (yuk) => { const tup = BoyaTabancasi.tupSag - BoyaTabancasi.tupSol, kap = BoyaTabancasi.kapSag - BoyaTabancasi.kapSol; return BoyaTabancasi.duzey + tup * BoyaTabancasi.enCokYukselme * yuk / (kap - tup); };
BoyaTabancasi.tupYuzeyi = (yuk) => BoyaTabancasi.duzey - BoyaTabancasi.enCokYukselme * yuk;

const TASIMA_BIRIMI = 180;
const tasimaUzunlugu = (ust, alt) => TASIMA_BIRIMI * (alt - ust);
/** Yüzeye dik basınç oku (kanat merkezine göre, y yukarı). */
function basincOku(taraf, x, ust, alt, seviye) {
  const yuzey = KA.KANAT.yuzey(taraf, x) ?? 0, n = KA.KANAT.normal(taraf, x), aralik = KA.OK_ARALIGI;
  const uc = { x: x + n.x * aralik, y: yuzey + n.y * aralik };
  const uz = KA.okUzunlugu(taraf === KA.UST ? ust : alt) * seviye;
  return { kuyruk: { x: uc.x + n.x * uz, y: uc.y + n.y * uz }, uc };
}

const Pervane = {
  merkez: { x: 232, y: 92 }, balonYaricap: 48, olcek: 0.25, ustBasinc: DUSUK_BASINC, altBasinc: YUKSEK_BASINC, okX: [-85, -50, 50, 85],
  yukselme: 8, gobekX: 95, pervaneY: 56, yariAcik: 62, govde: { x0: 55, y0: 82, x1: 135, y1: 118 }, zeminY: 140,
  gobekTasima: 22, agirlik: 16,
};
Pervane.tasimaUzunlugu = tasimaUzunlugu(Pervane.ustBasinc, Pervane.altBasinc);
Pervane.uc = (tasima) => ({ x: Pervane.gobekX + Pervane.yariAcik, y: Pervane.pervaneY - Pervane.yukselme * tasima });
Pervane.kilavuzlar = (tasima) => {
  const t = Pervane.uc(tasima), dx = Pervane.merkez.x - t.x, dy = Pervane.merkez.y - t.y;
  const uzaklik = Math.sqrt(dx * dx + dy * dy), taban = Math.atan2(dy, dx), yarim = Math.asin(Pervane.balonYaricap / uzaklik);
  const erisim = Math.sqrt(uzaklik * uzaklik - Pervane.balonYaricap * Pervane.balonYaricap);
  const nk = (a) => ({ x: t.x + erisim * Math.cos(a), y: t.y + erisim * Math.sin(a) });
  return { ust: nk(taban - yarim), alt: nk(taban + yarim) };
};
Pervane.kanatAcikligi = (saat) => 0.25 + 0.75 * Math.abs(Math.cos(2 * Math.PI * 1.5 * saat));
Pervane.uckayma = (saat) => Math.sin(2 * Math.PI * 1.5 * saat);

const Kanatcik = {
  olcek: 0.46, solMerkez: { x: 71, y: 92 }, sagMerkez: { x: 212, y: 92 }, mentese: 40, rampa: 10, aciDerece: 20,
  duz: { ust: 0.65, alt: 0.9 }, egik: { ust: 0.4, alt: 1.0 }, okX: [-60, -30, 25],
};
Kanatcik.basinclar = (egim) => ({
  ust: Kanatcik.duz.ust + (Kanatcik.egik.ust - Kanatcik.duz.ust) * egim,
  alt: Kanatcik.duz.alt + (Kanatcik.egik.alt - Kanatcik.duz.alt) * egim,
});
Kanatcik.tasimaUzunlugu = (egim) => { const p = Kanatcik.basinclar(egim); return tasimaUzunlugu(p.ust, p.alt); };
Kanatcik.egildi = (p, egim) => {
  const teta = Kanatcik.aciDerece * Math.PI / 180 * egim;
  const u = Math.min(Math.max((p.x - (Kanatcik.mentese - Kanatcik.rampa)) / (2 * Kanatcik.rampa), 0), 1);
  const a = teta * u * u * (3 - 2 * u);
  if (a === 0) return p;
  const ust = KA.KANAT.yuzey(KA.UST, Kanatcik.mentese) ?? 0, alt = KA.KANAT.yuzey(KA.ALT, Kanatcik.mentese) ?? 0, hy = (ust + alt) / 2;
  const dx = p.x - Kanatcik.mentese, dy = p.y - hy;
  return { x: Kanatcik.mentese + dx * Math.cos(a) + dy * Math.sin(a), y: hy - dx * Math.sin(a) + dy * Math.cos(a) };
};
Kanatcik.cerceve = (egim) => KA.KANAT.cerceve.map((p) => Kanatcik.egildi(p, egim));

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** BernoulliIndustry.state(frame, ambient:) */
function durum(kare, ortam) {
  const zaman = gercekZaman(kare), sn = (ad, i) => kare.ilerleme(ad) * SURELER[i];
  const jet = sn("waterjet", 0), gun = sn("spraygun", 1), rotor = sn("rotor", 2), flap = sn("flap", 3);
  return {
    zaman, saat: ortam ?? zaman,
    jetBelir: pencere(jet, 0, 0.8), jetAkis: pencere(jet, 0.6, 1.6), jetPompa: pencere(jet, 1.2, 2.2), jetDemet: pencere(jet, 1.8, 2.6), jetOluk: pencere(jet, 2.6, 4.6),
    tabBelir: pencere(gun, 0, 0.8), tabHava: pencere(gun, 0.6, 1.6), tabOk: pencere(gun, 1.6, 2.6), tabYuksel: pencere(gun, 2.6, 4.2), tabPuskurtu: pencere(gun, 3.8, 4.6),
    rotBelir: pencere(rotor, 0, 0.8), rotBalon: pencere(rotor, 0.4, 1.2), rotHava: pencere(rotor, 0.6, 1.6), rotOk: pencere(rotor, 1.6, 2.8), rotTasima: pencere(rotor, 2.8, 4.6),
    flBelir: pencere(flap, 0, 0.8), flHava: pencere(flap, 0.6, 1.6), flOk: pencere(flap, 1.6, 2.4), flTasima: pencere(flap, 2.4, 3.2), flEgim: pencere(flap, 3.4, 5.4),
  };
}

// ---------- Çizim (BernoulliIndustryView.swift) ----------
const R = {
  mürekkep: "#2A313B", sivi: "#BCDDF3", siviKenar: "#2F6FA8", cam: "#E6F1F9", mermer: "#E9E6E0", damar: "#B3AEA5",
  boya: "#E8A93A", boyaKenar: "#A66A12", kanat: "#D5DCE6", kanatGolge: "#AEB9C8", gok: "#EAF3FA", heliGovde: "#4C6A8A", heliCam: "#CFE4F5",
  labUst: "#F5F6F7", labAlt: "#E7E9EC", kagit: "#FBFAF4", vurgu: RENK.vurgu, kuvvet: RENK.kuvvet,
};
const OK_KALINLIGI = 4, AKIS_KALINLIGI = 3, OK_KAZANCI = 1.6;
const SATIR = 24; // SwiftUI 20 pt kalın satır yüksekliği ≈ 24
const FONT_ORTA = `500 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;

function panelYap(x, y, g, yy) {
  const s = Math.max(Math.min(g / PANEL_G, yy / PANEL_Y), 0.1), ox = x + g / 2 - PANEL_G * s / 2, oy = y + yy / 2 - PANEL_Y * s / 2;
  return { x, y, g, yy, maxX: x + g, maxY: y + yy, s, p: (a, b) => [ox + a * s, oy + b * s], len: (v) => v * s };
}
const kutuP = (P, x0, y0, x1, y1) => { const [a, b] = P.p(x0, y0); return [a, b, P.len(x1 - x0), P.len(y1 - y0)]; };
const dolgu = (ctx, [x, y, g, h], renk) => { ctx.fillStyle = renk; ctx.fillRect(x, y, g, h); };
function daire(ctx, [x, y], r, renk) { ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function cizgiCiz(ctx, noktalar, renk, kalinlik, uc = "round") {
  ctx.beginPath(); noktalar.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = "round"; ctx.stroke();
}
const polyP = (P, pts) => pts.map(([a, b]) => P.p(a, b));
const duvar = (P) => 3.5 * Math.max(P.s, 0.8);
function duvarCiz(ctx, P, renk = R.mürekkep) { ctx.strokeStyle = renk; ctx.lineWidth = duvar(P); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); }
function okP(ctx, P, a, b, renk) { const [x0, y0] = P.p(a[0], a[1]), [x1, y1] = P.p(b[0], b[1]); ok(ctx, x0, y0, x1, y1, { renk, kalinlik: OK_KALINLIGI }); }

function kutu(ctx, metin, [x, y], kenar) {
  const g = yaziGenisligi(ctx, metin, 20, true) + 14, yy = SATIR + 6;
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
  yazi(ctx, metin, x, y, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
}
/** Yarı saydam katman: Swift `var layer = context; layer.opacity = a` (mutlak). */
function katman(ctx, a, f) { ctx.save(); ctx.globalAlpha = a; f(); ctx.restore(); }

function seritCiz(ctx, P, serit, sayi, hiz, dash, yolUz, sinir, saat, belir, renk, nokta) {
  const t = yumusat(belir);
  if (!(t > 0.003)) return;
  for (let sira = 0; sira < sayi; sira++) {
    const m = cizgi(sira, serit, sayi, hiz, saat, yolUz), son = Math.min(Math.min(m.uzaklik + dash, yolUz), sinir ?? yolUz);
    if (!(m.sonuk > 0.003) || !(son > m.uzaklik)) continue;
    const pts = [];
    for (let i = 0; i <= 4; i++) pts.push(P.p(...nokta(m.uzaklik + (son - m.uzaklik) * i / 4)));
    cizgiCiz(ctx, pts, alfaRenk(renk, 0.9 * m.sonuk * t), AKIS_KALINLIGI * Math.max(P.s, 0.8));
  }
}

function suJetiCiz(ctx, P, d) {
  const J = SuJeti, k = d.jetOluk, ax = J.eksenY, nh = J.agizYari;
  const blok = kutuP(P, J.yuzX, J.blokUst, J.blokSag, J.blokAlt);
  const g = ctx.createLinearGradient(blok[0], blok[1], blok[0] + blok[2], blok[1] + blok[3]);
  g.addColorStop(0, R.mermer); g.addColorStop(1, alfaRenk(R.mermer, 0.85));
  yuvarlakDikdortgen(ctx, ...blok, 4); ctx.fillStyle = g; ctx.fill();
  cizgiCiz(ctx, polyP(P, [[236, J.blokUst + 3], [244, 84], [240, 92]]), R.damar, 1.5);
  cizgiCiz(ctx, polyP(P, [[250, 118], [258, 126], [264, 134]]), R.damar, 1.5);
  yuvarlakDikdortgen(ctx, ...blok, 4); duvarCiz(ctx, P);
  if (k > 0.003) dolgu(ctx, kutuP(P, J.yuzX - 1, ax - J.olukYari, J.jetSonuX(k), ax + J.olukYari), alfaRenk(R.mürekkep, 0.85));
  // Boru
  ctx.beginPath();
  [[J.boruSol, J.boruUst], [J.genisSag, J.boruUst], [J.agizX, ax - nh], [J.agizX + 8, ax - nh], [J.agizX + 8, ax + nh], [J.agizX, ax + nh], [J.genisSag, J.boruAlt], [J.boruSol, J.boruAlt]]
    .forEach(([a, b], i) => i === 0 ? ctx.moveTo(...P.p(a, b)) : ctx.lineTo(...P.p(a, b)));
  ctx.closePath(); ctx.fillStyle = R.sivi; ctx.fill();
  cizgiCiz(ctx, polyP(P, [[J.boruSol, J.boruUst], [J.genisSag, J.boruUst], [J.agizX, ax - nh], [J.agizX + 8, ax - nh]]), R.mürekkep, duvar(P));
  cizgiCiz(ctx, polyP(P, [[J.boruSol, J.boruAlt], [J.genisSag, J.boruAlt], [J.agizX, ax + nh], [J.agizX + 8, ax + nh]]), R.mürekkep, duvar(P));
  J.yavasSeritY.forEach((y, i) => seritCiz(ctx, P, i, J.yavasSayi, YAVAS_HIZ, J.yavasCizgi, J.yavasUzunluk, null, d.saat, d.jetAkis, R.siviKenar, (u) => [J.yavasBasi + u, y]));
  const pompa = yumusat(d.jetPompa);
  if (pompa > 0.003) { const uz = okUzunlugu(YUKSEK_BASINC) * pompa; okP(ctx, P, [J.pompaOkBasi, J.pompaOkY], [J.pompaOkBasi + uz, J.pompaOkY], R.kuvvet); }
  const demet = yumusat(d.jetDemet);
  if (demet > 0.003) {
    const son = J.jetSonuX(k);
    cizgiCiz(ctx, polyP(P, [[J.agizX + 8, ax], [son, ax]]), alfaRenk(R.siviKenar, 0.35 * demet), 2 * Math.max(P.s, 0.8));
    seritCiz(ctx, P, 0, J.jetSayi, JET_HIZI, J.jetCizgi, J.jetUzunluk, son - J.jetBasi, d.saat, d.jetDemet, R.siviKenar, (u) => [J.jetBasi + u, ax]);
    katman(ctx, demet, () => kutu(ctx, "çok hızlı", P.p(168, 52), R.vurgu));
  }
}

function boyaTabancasiCiz(ctx, P, d) {
  const G = BoyaTabancasi, yuk = d.tabYuksel, kapYuzey = G.kapDuzeyi(yuk), tupYuzey = G.tupYuzeyi(yuk);
  const boya = () => { const g = ctx.createLinearGradient(0, P.p(0, G.duzey)[1], 0, P.p(0, G.kapTaban)[1]); g.addColorStop(0, alfaRenk(R.boya, 0.8)); g.addColorStop(1, R.boya); return g; };
  dolgu(ctx, kutuP(P, G.kapSol, kapYuzey, G.kapSag, G.kapTaban), boya());
  ctx.beginPath(); ctx.moveTo(...P.p(G.kapSol, kapYuzey)); ctx.lineTo(...P.p(G.tupSol, kapYuzey)); ctx.moveTo(...P.p(G.tupSag, kapYuzey)); ctx.lineTo(...P.p(G.kapSag, kapYuzey));
  ctx.strokeStyle = R.boyaKenar; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  dolgu(ctx, kutuP(P, G.tupSol, tupYuzey, G.tupSag, G.tupAlt), boya());
  cizgiCiz(ctx, [P.p(G.tupSol, tupYuzey), P.p(G.tupSag, tupYuzey)], R.boyaKenar, 3);
  ctx.beginPath(); for (const x of [G.tupSol, G.tupSag]) { ctx.moveTo(...P.p(x, G.bogazAlt)); ctx.lineTo(...P.p(x, G.tupAlt)); }
  duvarCiz(ctx, P);
  ctx.beginPath(); ctx.moveTo(...P.p(G.kapSol, G.kapAgzi)); ctx.lineTo(...P.p(G.kapSol, G.kapTaban - 6));
  ctx.quadraticCurveTo(...P.p(G.kapSol, G.kapTaban), ...P.p(G.kapSol + 6, G.kapTaban)); ctx.lineTo(...P.p(G.kapSag - 6, G.kapTaban));
  ctx.quadraticCurveTo(...P.p(G.kapSag, G.kapTaban), ...P.p(G.kapSag, G.kapTaban - 6)); ctx.lineTo(...P.p(G.kapSag, G.kapAgzi));
  duvarCiz(ctx, P);
  // Hava kanalı
  ctx.beginPath();
  [[G.kanalSol, G.genisUst], [G.daralmaBasi, G.genisUst], [G.bogazSol, G.bogazUst], [G.kanalSag, G.bogazUst], [G.kanalSag, G.bogazAlt], [G.bogazSol, G.bogazAlt], [G.daralmaBasi, G.genisAlt], [G.kanalSol, G.genisAlt]]
    .forEach(([a, b], i) => i === 0 ? ctx.moveTo(...P.p(a, b)) : ctx.lineTo(...P.p(a, b)));
  ctx.closePath(); ctx.fillStyle = R.cam; ctx.fill();
  G.yavasSeritY.forEach((y, i) => seritCiz(ctx, P, i, 3, YAVAS_HIZ, 12, G.yavasUzunluk, null, d.saat, d.tabHava, R.vurgu, (u) => [G.yavasBasi + u, y]));
  G.hizliSeritY.forEach((y, i) => seritCiz(ctx, P, i, 6, HIZLI_HIZ, 24, G.hizliUzunluk, null, d.saat, d.tabHava, R.vurgu, (u) => [G.hizliBasi + u, y]));
  cizgiCiz(ctx, polyP(P, [[G.kanalSol, G.genisUst], [G.daralmaBasi, G.genisUst], [G.bogazSol, G.bogazUst], [G.kanalSag, G.bogazUst]]), R.mürekkep, duvar(P));
  cizgiCiz(ctx, polyP(P, [[G.kanalSol, G.genisAlt], [G.daralmaBasi, G.genisAlt], [G.bogazSol, G.bogazAlt], [G.tupSol, G.bogazAlt]]), R.mürekkep, duvar(P));
  cizgiCiz(ctx, polyP(P, [[G.tupSag, G.bogazAlt], [G.kanalSag, G.bogazAlt]]), R.mürekkep, duvar(P));
  const pus = yumusat(d.tabPuskurtu);
  if (pus > 0.003) for (let i = 0; i < G.damlaSayisi; i++) {
    const dm = damla(i, d.saat, G.damlaSayisi, G.damlaHizi, G.puskurtuUzunluk, G.enCokYayilma);
    if (!(dm.sonuk > 0.003)) continue;
    const c = P.p(G.puskurtuX + G.puskurtuUzunluk * dm.u, G.puskurtuY + dm.ofsetY);
    daire(ctx, c, 3.2 * P.s, alfaRenk(R.boya, pus * dm.sonuk));
    ctx.beginPath(); ctx.arc(c[0], c[1], 3.2 * P.s, 0, Math.PI * 2); ctx.strokeStyle = alfaRenk(R.boyaKenar, pus * dm.sonuk); ctx.lineWidth = 1.5; ctx.stroke();
  }
  const oklar = yumusat(d.tabOk);
  if (oklar > 0.003) {
    const buyuk = okUzunlugu(YUKSEK_BASINC) * oklar, kucuk = okUzunlugu(DUSUK_BASINC) * oklar, uc = kapYuzey - 3;
    for (const x of G.disOkX) okP(ctx, P, [x, uc - buyuk], [x, uc], R.kuvvet);
    okP(ctx, P, [G.bogazOkX, G.bogazOkUcY - kucuk], [G.bogazOkX, G.bogazOkUcY], R.kuvvet);
    katman(ctx, oklar, () => kutu(ctx, "hızlı", P.p(240, 22), R.vurgu));
  }
}

// Kanat kesiti alanı: (cx, cy) merkez, k ölçek
function kanatUzayi(P, cx, cy, k) { return { P, p: (x, y) => P.p(cx + k * x, cy - k * y) }; }

function kanatKesitiCiz(ctx, W, d, hava, kanatBelir, oklar, tasima, egim, basinc, tasimaUz, okX) {
  const P = W.P, t = yumusat(hava);
  if (t > 0.003) {
    for (const taraf of [KA.UST, KA.ALT]) for (let serit = 0; serit < KA.SERIT_UZAK.length; serit++) {
      const nokta = (x) => W.p(x, KA.seritY(taraf, serit, x, egim));
      ctx.beginPath(); let x = KA.X_MIN; ctx.moveTo(...nokta(x));
      while (x < KA.X_MAX) { x += 8; ctx.lineTo(...nokta(Math.min(x, KA.X_MAX))); }
      ctx.strokeStyle = alfaRenk(R.vurgu, 0.28 * t); ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      for (let sira = 0; sira < KA.PARCA_SAYISI; sira++) {
        const m = KA.parca(taraf, serit, sira, d.saat);
        if (!(m.sonuk > 0.003) || !(m.bas - m.kuyruk > 0.5)) continue;
        const parcalar = Math.max(Math.trunc((m.bas - m.kuyruk) / 8), 2);
        ctx.beginPath();
        for (let i = 0; i <= parcalar; i++) { const q = nokta(m.kuyruk + (m.bas - m.kuyruk) * i / parcalar); i === 0 ? ctx.moveTo(...q) : ctx.lineTo(...q); }
        ctx.strokeStyle = alfaRenk(R.vurgu, 0.95 * m.sonuk * t); ctx.lineWidth = AKIS_KALINLIGI * Math.max(P.s, 0.8); ctx.stroke();
      }
    }
  }
  const w = yumusat(kanatBelir);
  if (w > 0.003) katman(ctx, w, () => {
    ctx.beginPath(); Kanatcik.cerceve(egim).forEach((q, i) => i === 0 ? ctx.moveTo(...W.p(q.x, q.y)) : ctx.lineTo(...W.p(q.x, q.y))); ctx.closePath();
    const a = W.p(0, 30), b = W.p(0, -20), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
    g.addColorStop(0, R.kanat); g.addColorStop(1, R.kanatGolge);
    ctx.fillStyle = g; ctx.fill(); duvarCiz(ctx, P);
  });
  const seviye = yumusat(oklar);
  if (seviye > 0.003) for (const taraf of [KA.UST, KA.ALT]) for (const x of okX) {
    const a = basincOku(taraf, x, basinc.ust, basinc.alt, seviye);
    const kuyruk = { x: a.uc.x + (a.kuyruk.x - a.uc.x) * OK_KAZANCI, y: a.uc.y + (a.kuyruk.y - a.uc.y) * OK_KAZANCI };
    const [x0, y0] = W.p(kuyruk.x, kuyruk.y), [x1, y1] = W.p(a.uc.x, a.uc.y);
    ok(ctx, x0, y0, x1, y1, { renk: R.kuvvet, kalinlik: OK_KALINLIGI });
  }
  const l = yumusat(tasima);
  if (l > 0.003) { const [x0, y0] = W.p(0, 0), [x1, y1] = W.p(0, tasimaUz * OK_KAZANCI * l); ok(ctx, x0, y0, x1, y1, { renk: R.kuvvet, kalinlik: OK_KALINLIGI }); }
}

function helikopterCiz(ctx, P, d) {
  const H = Pervane, yuk = d.rotTasima, yuksel = H.yukselme * yuk, p = (x, y) => P.p(x, y - yuksel), b = H.govde, k = Math.max(P.s, 0.8);
  katman(ctx, yumusat(d.rotBelir), () => {
    cizgiCiz(ctx, [p(b.x1 - 8, 94), p(190, 84)], R.heliGovde, 7 * k);
    cizgiCiz(ctx, [p(190, 84), p(198, 66)], R.heliGovde, 5 * k);
    const [bx, by] = p(b.x0, b.y0), bg = P.len(b.x1 - b.x0), bh = P.len(b.y1 - b.y0);
    ctx.beginPath(); ctx.ellipse(bx + bg / 2, by + bh / 2, bg / 2, bh / 2, 0, 0, Math.PI * 2); ctx.fillStyle = R.heliGovde; ctx.fill();
    ctx.beginPath(); ctx.ellipse(bx + bg / 2, by + bh / 2, bg / 2, bh / 2, 0, 0, Math.PI * 2); duvarCiz(ctx, P);
    const [cx, cy] = p(b.x0 + 6, b.y0 + 5), cg = P.len(30), ch = P.len(18);
    ctx.beginPath(); ctx.ellipse(cx + cg / 2, cy + ch / 2, cg / 2, ch / 2, 0, 0, Math.PI * 2); ctx.fillStyle = R.heliCam; ctx.fill();
    // Kızak
    ctx.beginPath();
    ctx.moveTo(...p(b.x0 + 2, H.zeminY - 6)); ctx.lineTo(...p(b.x1 - 6, H.zeminY - 6));
    ctx.moveTo(...p(b.x0 + 18, b.y1 - 3)); ctx.lineTo(...p(b.x0 + 18, H.zeminY - 6));
    ctx.moveTo(...p(b.x1 - 22, b.y1 - 3)); ctx.lineTo(...p(b.x1 - 22, H.zeminY - 6));
    ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 3 * k; ctx.lineCap = "round"; ctx.stroke();
    // Mil, disk, çubuk, uç şeritleri
    const sol = H.gobekX - H.yariAcik, sag = H.gobekX + H.yariAcik;
    cizgiCiz(ctx, [p(H.gobekX, b.y0 + 2), p(H.gobekX, H.pervaneY)], R.mürekkep, 4 * k);
    const [dx, dy] = p(sol, H.pervaneY - 3), dg = P.len(2 * H.yariAcik), dh = P.len(6);
    ctx.beginPath(); ctx.ellipse(dx + dg / 2, dy + dh / 2, dg / 2, dh / 2, 0, 0, Math.PI * 2); ctx.fillStyle = alfaRenk(R.mürekkep, 0.14); ctx.fill();
    cizgiCiz(ctx, [p(sol, H.pervaneY), p(sag, H.pervaneY)], R.mürekkep, 4 * k);
    const kayma = 7 * H.uckayma(d.saat);
    for (const [uc, isaret] of [[sag, -1], [sol, 1]]) for (const [ddy, yon] of [[-3.5, 1], [3.5, -1]]) {
      const a = uc + isaret * (8 + 6 + kayma * yon);
      cizgiCiz(ctx, [p(a, H.pervaneY + ddy), p(a + isaret * 14, H.pervaneY + ddy)], alfaRenk(R.mürekkep, 0.5), 2 * k);
    }
    const l = yumusat(yuk);
    if (l > 0.003) {
      const ust = H.pervaneY - H.gobekTasima * l;
      let [x0, y0] = p(H.gobekX, H.pervaneY), [x1, y1] = p(H.gobekX, ust);
      ok(ctx, x0, y0, x1, y1, { renk: R.kuvvet, kalinlik: 3 });
      const bas = (b.y0 + b.y1) / 2 + 6;
      [x0, y0] = p(H.gobekX, bas); [x1, y1] = p(H.gobekX, bas + H.agirlik * l);
      ok(ctx, x0, y0, x1, y1, { renk: R.mürekkep, kalinlik: 3 });
    }
  });
}

function pervaneCiz(ctx, P, d) {
  const H = Pervane;
  katman(ctx, yumusat(d.rotBelir), () => cizgiCiz(ctx, polyP(P, [[6, H.zeminY], [277, H.zeminY]]), alfaRenk(R.mürekkep, 0.45), 2));
  helikopterCiz(ctx, P, d);
  const balon = yumusat(d.rotBalon);
  if (!(balon > 0.003)) return;
  katman(ctx, balon, () => {
    const uc = H.uc(d.rotTasima), g = H.kilavuzlar(d.rotTasima), c = P.p(H.merkez.x, H.merkez.y), r = P.len(H.balonYaricap);
    for (const q of [g.ust, g.alt]) cizgiCiz(ctx, [P.p(uc.x, uc.y), P.p(q.x, q.y)], alfaRenk(R.mürekkep, 0.6), 1.5);
    ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.fillStyle = R.gok; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.clip();
    const W = kanatUzayi(P, H.merkez.x, H.merkez.y, H.olcek);
    kanatKesitiCiz(ctx, W, d, d.rotHava, 1, d.rotOk, d.rotTasima, 0, { ust: H.ustBasinc, alt: H.altBasinc }, H.tasimaUzunlugu, H.okX);
    ctx.restore();
    ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); duvarCiz(ctx, P);
    if (d.rotHava > 0.003) katman(ctx, balon * yumusat(d.rotHava), () => kutu(ctx, "hızlı", P.p(H.merkez.x, 22), R.vurgu));
    ctx.font = FONT_ORTA; ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep;
    ctx.fillText("pervane kanadı (büyütülmüş)", P.maxX - 4, P.maxY - 3 - SATIR / 2);
  });
}

function kanatcikCiz(ctx, P, d) {
  const F = Kanatcik, ortaX = (F.solMerkez.x + F.sagMerkez.x) / 2;
  for (const [merkez, egim, etiket] of [[F.solMerkez, 0, "düz"], [F.sagMerkez, d.flEgim, "eğik"]]) {
    ctx.save();
    const sol = merkez.x < ortaX, om = P.p(ortaX, 0)[0];
    ctx.beginPath();
    ctx.rect(sol ? P.x : om, P.y, sol ? om - P.x : P.maxX - om, P.yy); ctx.clip();
    const W = kanatUzayi(P, merkez.x, merkez.y, F.olcek);
    kanatKesitiCiz(ctx, W, d, d.flHava, d.flBelir, d.flOk, d.flTasima, egim, F.basinclar(egim), F.tasimaUzunlugu(egim), F.okX);
    ctx.globalAlpha = yumusat(d.flBelir);
    yazi(ctx, etiket, ...P.p(merkez.x, 160), { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "center", taban: "middle" });
    ctx.restore();
  }
  ctx.beginPath(); ctx.moveTo(...P.p(ortaX, 34)); ctx.lineTo(...P.p(ortaX, 172));
  ctx.strokeStyle = alfaRenk(R.mürekkep, 0.25); ctx.lineWidth = 1.5; ctx.lineCap = "butt"; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
}

function efsaneCiz(ctx, w, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  ctx.font = FONT_ORTA;
  const m1 = "ok boyu: basınç", m2 = "uzun, sık çizgi: hızlı", isaret = 30, bosluk = 8, arasi = 24;
  const w1 = ctx.measureText(m1).width, w2 = ctx.measureText(m2).width;
  let x = (w - (isaret + bosluk + w1 + arasi + isaret + bosluk + w2)) / 2;
  ok(ctx, x, y, x + isaret, y, { renk: R.kuvvet, kalinlik: OK_KALINLIGI });
  x += isaret + bosluk;
  ctx.font = FONT_ORTA; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m1, x, y);
  x += w1 + arasi;
  cizgiCiz(ctx, [[x, y], [x + isaret, y]], R.vurgu, AKIS_KALINLIGI + 1);
  x += isaret + bosluk;
  ctx.font = FONT_ORTA; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = R.mürekkep; ctx.fillText(m2, x, y);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const kenar = 6, efsaneH = SATIR + 8, pg = (w - 3 * kenar) / 2, ph = (h - efsaneH - 3 * kenar) / 2;
  const kutuYap = (k, s) => [kenar + k * (pg + kenar), kenar + s * (ph + kenar), pg, ph];
  const ogeler = [
    [kutuYap(0, 0), d.jetBelir, "Su jeti", suJetiCiz], [kutuYap(1, 0), d.tabBelir, "Boya tabancası", boyaTabancasiCiz],
    [kutuYap(0, 1), d.rotBelir, "Helikopter", pervaneCiz], [kutuYap(1, 1), d.flBelir, "Kanatçık", kanatcikCiz],
  ];
  for (const [[x, y, g, yy], belir, baslik, govde] of ogeler) {
    if (!(belir > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = yumusat(belir);
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    yuvarlakDikdortgen(ctx, x, y, g, yy, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
    ctx.save(); yuvarlakDikdortgen(ctx, x, y, g, yy, 12); ctx.clip();
    govde(ctx, panelYap(x, y, g, yy), d);
    ctx.restore();
    yazi(ctx, baslik, x + 10, y + 6 + SATIR / 2, { boyut: 20, kalin: true, renk: R.mürekkep, hiza: "left", taban: "middle" });
    ctx.restore();
  }
  efsaneCiz(ctx, w, h - 4 - SATIR / 2, yumusat(d.jetBelir));
  ctx.restore();
}

// Sınama için (konsol): BernoulliIndustryTests ile karşılaştırılır.
export const model = { SuJeti, BoyaTabancasi, Pervane, Kanatcik, cizgi, tasimaUzunlugu, durum, okUzunlugu };
