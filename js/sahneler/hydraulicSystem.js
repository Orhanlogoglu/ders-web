// `hydraulicSystem` sahnesi (9. sınıf Akışkanlar, "Sıvılarda Basınç": hidrolik kriko ve araç freni).
// Swift: FizikKit/.../Animations/HydraulicSystem.swift (model) + FizikDers/.../Views/Animations/HydraulicSystemView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1 (sahne ortalanır). Sürekli hareket yok (ortam saati kullanılmaz).
import { RENK, yumusat, sinirla, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, yazi, sayiTR as sayiGrupluTR } from "../anim/cizim.js";

// Swift TRFormat: 4 basamaklı tam kısım gruplanmaz (1000), 5+ basamak gruplanır ("100 000"). cizim.js sayiTR 1 000 verir.
const sayiTR = (v, o = 2) => sayiGrupluTR(v, o).replace(/^(−?\d) (\d{3})(?=,|$)/, "$1$2");
const nicelikTR = (v, birim, o = 2) => `${sayiTR(v, o)} ${birim}`;

// ---------- Model (HydraulicSystem.swift) ----------
const KUCUK_ALAN = 10, BUYUK_ALAN = 100, GIRIS_KUVVET = 100, KUCUK_YOL = 10;
const basincHesapla = (kuvvet, alan) => kuvvet / (alan / 10000);
const kuvvetHesapla = (basinc, alan) => basinc * alan / 10000;
const buyukYol = (kucuk) => kucuk * KUCUK_ALAN / BUYUK_ALAN;
const G = {
  W: 585, H: 395,
  kucukTup: { left: 70, right: 120 }, buyukTup: { left: 215, right: 373 }, tupUst: 205, kanalUst: 300, taban: 350, seviye: 240,
  cmBasina: 4, plakaKalinlik: 12, kolUzunluk: 28, plakaPayi: 3,
  okPa: 0.00025, okKalinlik: 2.5, buyukOkSayisi: 10, buyukOkAralik: 15.4, kuvvetOkN: 0.28, kuvvetOkKalinlik: 4, cikisOkUzunluk: 56,
  govde: { left: 239, right: 349, top: 186, bottom: 212 }, kabin: { left: 257, right: 333, top: 164 }, tekerYaricap: 11, tekerX: { front: 326, rear: 262 }, cikisOkX: 228,
  pedalEksen: { x: 60, y: 40 }, pedalDinlenme: { x: 84, y: 215 }, pedalYol: 47, itmeY: 130, anaPistonYol: 24,
  anaSol: 150, anaSag: 290, anaUst: 108, anaAlt: 152, anaPistonDinlenme: 160, pistonGen: 8, boruY: 130, boruYari: 13, boruSag: 420,
  dalX: 350, dalAlt: 285, diskSol: 480, diskSag: 494, diskUst: 92, diskAlt: 330,
  kaliperUst: 100, kaliperAlt: 160, solArka: 420, sagArka: 554, balataGen: 10, balataAralik: 12, koprUst: 70, frenOkUzunluk: 18, frenOkKalinlik: 2.5,
};
G.buyukMerkez = (G.buyukTup.left + G.buyukTup.right) / 2; G.kucukMerkez = (G.kucukTup.left + G.kucukTup.right) / 2;
const buyukOkX = (k) => G.buyukMerkez + (k - (G.buyukOkSayisi - 1) / 2) * G.buyukOkAralik;
const basincOkUzunlugu = (basinc) => Math.max(basinc, 0) * G.okPa;
const girisOkUzunlugu = (kuvvet) => Math.max(kuvvet, 0) * G.kuvvetOkN;
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

/** HydraulicSystem.state(frame) */
function durum(kare) {
  const sure = (ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
  const zaman = (() => { let t = 0; kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; }); if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration; return t; })();
  const brakeP = kare.ilerleme("brake"), noteP = kare.ilerleme("note");
  const tj = kare.ilerleme("jack") * sure("jack"), tf = kare.ilerleme("force") * sure("force"), td = kare.ilerleme("distance") * sure("distance");
  const tb = brakeP * sure("brake"), tn = noteP * sure("note");
  const kuvvet = GIRIS_KUVVET * pencere(tf, 0.4, 1.6), basinc = basincHesapla(kuvvet, KUCUK_ALAN), inis = KUCUK_YOL * pencere(td, 0.6, 4.6);
  let kriko, fren;
  if (brakeP === 0) { kriko = pencere(tj, 0, 1.6); fren = 0; }
  else if (noteP === 0) { kriko = 1 - pencere(tb, 0, 0.8); fren = pencere(tb, 0.4, 1.2); }
  else { kriko = pencere(tn, 0.6, 1.4); fren = 1 - pencere(tn, 0, 0.8); }
  return {
    time: zaman, jack: kriko, labels: pencere(tj, 1.6, 2.6), force: kuvvet, pressure: basinc, largeForce: kuvvetHesapla(basinc, BUYUK_ALAN),
    smallDrop: inis, largeRise: buyukYol(inis), distanceMarks: pencere(td, 0, 0.6), brake: fren,
    footForce: pencere(tb, 1.0, 1.8), pedal: pencere(tb, 1.6, 3.4), brakePressure: pencere(tb, 2.0, 3.0), pads: pencere(tb, 2.4, 4.4), table: pencere(tn, 1.2, 2.4),
  };
}

// ---------- Çizim (HydraulicSystemView.swift) ----------
const C = { suUst: "#D3E8FB", suAlt: "#A9D0F2", balata: "#4A4038", balataKenar: "#241E19", cam: "#CFE0EC",
  arabaUst: "#4C545E", arabaAlt: "#262B31", arabaKenar: "#15181C", teker: "#15181C", goben: "#8D959E" };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
function cokgen(ctx, n, kapali = false) { ctx.beginPath(); n.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (kapali) ctx.closePath(); }
const kuvvetOku = (ctx, x0, y0, x1, y1, kalinlik) => ok(ctx, x0, y0, x1, y1, { renk: RENK.kuvvet, kalinlik });
function nicelik(ctx, simge, geri, x, y, oran, renk) {
  const f = (i) => { ctx.font = `${i ? "italic " : ""}bold 20px ${FONT}`; };
  f(true); const w1 = ctx.measureText(simge).width; f(false); const w2 = ctx.measureText(geri).width;
  const sol = x - (w1 + w2) * oran;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  f(true); ctx.fillText(simge, sol, y); f(false); ctx.fillText(geri, sol + w1, y);
}
const etiketYaz = (ctx, m, x, y, orta, renk) => yazi(ctx, m, x, y, { boyut: 20, kalin: true, renk, hiza: orta ? "center" : "left", taban: "middle" });
/** Çelik parça: gradyanlı dolgu + kontur. (x1,y1)-(x2,y2) köşeleri. */
function parca(ctx, x1, y1, x2, y2, r = 2, kalinlik = 2.2) {
  yuvarlakDikdortgen(ctx, x1, y1, x2 - x1, y2 - y1, r);
  ctx.fillStyle = dikeyGrad(ctx, y1, y2, RENK.celikUst, RENK.celikAlt); ctx.fill();
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = kalinlik; ctx.lineJoin = "round"; ctx.stroke();
}
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save();
  if ("filter" in ctx) ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
const duvar = (ctx) => { ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); };
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };

function arabaCiz(ctx, plakaUst) {
  const g = G.govde, k = G.kabin, kayma = plakaUst - (G.seviye - G.plakaKalinlik), y = (v) => v + kayma;
  yumusakGolge(ctx, G.buyukMerkez, plakaUst, 126, 8, 0.25);
  const kabinYol = () => cokgen(ctx, [[k.left, y(g.top + 1)], [k.left + 12, y(k.top)], [k.right - 16, y(k.top)], [k.right, y(g.top + 1)]], true);
  const govdeYol = () => { yuvarlakDikdortgen(ctx, g.left, y(g.top), g.right - g.left, g.bottom - g.top, 7); };
  const grad = dikeyGrad(ctx, y(k.top), y(g.bottom), C.arabaUst, C.arabaAlt);
  for (const yol of [kabinYol, govdeYol]) { yol(); ctx.fillStyle = grad; ctx.fill(); ctx.strokeStyle = C.arabaKenar; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); }
  const orta = (k.left + k.right - 4) / 2, camUst = k.top + 7;
  for (const [x1, x2] of [[k.left + 9, orta - 2], [orta + 2, k.right - 9]]) {
    cokgen(ctx, [[x1, y(g.top - 3)], [x1 + 5, y(camUst)], [x2 - 5, y(camUst)], [x2, y(g.top - 3)]], true); ctx.fillStyle = C.cam; ctx.fill();
  }
  for (const x of [G.tekerX.rear, G.tekerX.front]) {
    const cy = plakaUst - G.tekerYaricap;
    daire(ctx, x, cy, G.tekerYaricap); ctx.fillStyle = C.teker; ctx.fill(); ctx.strokeStyle = C.arabaKenar; ctx.lineWidth = 1.6; ctx.stroke();
    daire(ctx, x, cy, G.tekerYaricap * 0.38); ctx.fillStyle = C.goben; ctx.fill();
  }
}

function yolOlculeri(ctx, dusus, yukselis) {
  const dusY = dusus * G.cmBasina, yukY = yukselis * G.cmBasina, xs = 128;
  ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.strokeStyle = RENK.ink;
  for (const y of [G.seviye, G.seviye + dusY]) { cokgen(ctx, [[xs - 5, y], [xs + 5, y]]); ctx.stroke(); }
  if (dusY > 22) {
    ok(ctx, xs, G.seviye + 1, xs, G.seviye + dusY - 1, { renk: RENK.ink, kalinlik: 2 });
    ok(ctx, xs, G.seviye + dusY - 1, xs, G.seviye + 1, { renk: RENK.ink, kalinlik: 2 });
  }
  etiketYaz(ctx, nicelikTR(Math.round(dusus * 10) / 10, "cm", 1), xs + 9, G.seviye + dusY / 2, false, RENK.ink);
  const xl = G.buyukTup.right;
  ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.strokeStyle = RENK.ink;
  for (const y of [G.seviye, G.seviye - yukY]) { cokgen(ctx, [[xl + 6, y], [xl + 22, y]]); ctx.stroke(); }
  etiketYaz(ctx, nicelikTR(Math.round(yukselis * 10) / 10, "cm", 1), xl + 30, G.seviye - yukY / 2, false, RENK.ink);
}

function krikoCiz(ctx, d) {
  const kc = G.kucukTup, bu = G.buyukTup;
  const yS = G.seviye + d.smallDrop * G.cmBasina, yB = G.seviye - d.largeRise * G.cmBasina;
  ctx.beginPath(); ctx.rect(kc.left, yS, kc.right - kc.left, G.taban - yS); ctx.rect(kc.left, G.kanalUst, bu.right - kc.left, G.taban - G.kanalUst); ctx.rect(bu.left, yB, bu.right - bu.left, G.taban - yB);
  ctx.fillStyle = dikeyGrad(ctx, G.seviye, G.taban, C.suUst, C.suAlt); ctx.fill();
  const uz = basincOkUzunlugu(d.pressure), kal = G.okKalinlik;
  if (uz > 8) {
    kuvvetOku(ctx, G.kucukMerkez, yS + 3 + uz, G.kucukMerkez, yS + 3, kal);
    for (let k = 0; k < G.buyukOkSayisi; k++) { const x = buyukOkX(k); kuvvetOku(ctx, x, yB + 3 + uz, x, yB + 3, kal); }
    for (const x of [95, 160, 255, 335]) kuvvetOku(ctx, x, G.taban - 3 - uz, x, G.taban - 3, kal);
  }
  cokgen(ctx, [[kc.left, G.tupUst], [kc.left, G.taban], [bu.right, G.taban], [bu.right, G.tupUst]]); duvar(ctx);
  cokgen(ctx, [[kc.right, G.tupUst], [kc.right, G.kanalUst], [bu.left, G.kanalUst], [bu.left, G.tupUst]]); duvar(ctx);
  const piston = (x1, x2, alt) => {
    const px = x1 + G.plakaPayi, pw = x2 - x1 - 2 * G.plakaPayi, py = alt - G.plakaKalinlik;
    parca(ctx, px, py, px + pw, alt);
    ctx.beginPath(); ctx.ellipse(px + pw / 2, py, pw / 2, 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = RENK.celikUst; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 1.8; ctx.stroke();
  };
  piston(kc.left, kc.right, yS); piston(bu.left, bu.right, yB);
  const plakaUstSol = yS - G.plakaKalinlik, tutamakY = plakaUstSol - G.kolUzunluk;
  parca(ctx, G.kucukMerkez - 4, tutamakY, G.kucukMerkez + 4, plakaUstSol - 3);
  parca(ctx, G.kucukMerkez - 24, tutamakY - 8, G.kucukMerkez + 24, tutamakY);
  const k1 = girisOkUzunlugu(d.force);
  if (k1 > 6) kuvvetOku(ctx, G.kucukMerkez, tutamakY - 10 - k1, G.kucukMerkez, tutamakY - 10, G.kuvvetOkKalinlik);
  const plakaUstSag = yB - G.plakaKalinlik;
  arabaCiz(ctx, plakaUstSag);
  if (d.largeForce > 20) {
    const uc = plakaUstSag - 4 - G.cikisOkUzunluk * Math.min(d.largeForce / GIRIS_KUVVET / 10, 1);
    kuvvetOku(ctx, G.cikisOkX, plakaUstSag - 4, G.cikisOkX, uc, G.kuvvetOkKalinlik);
  }
  katman(ctx, d.distanceMarks, () => yolOlculeri(ctx, d.smallDrop, d.largeRise));
  const okunan = sinirla(d.force / 20);
  if (okunan > 0.003) {
    ctx.save(); ctx.globalAlpha *= okunan;
    nicelik(ctx, "F", "₁ = " + nicelikTR(Math.round(d.force), "N", 0), 20, 128, 0, RENK.kuvvet);
    nicelik(ctx, "F", "₂ = " + nicelikTR(Math.round(d.largeForce), "N", 0), 220, 140, 0, RENK.kuvvet);
    nicelik(ctx, "P", " = " + nicelikTR(Math.round(d.pressure / 1000) * 1000, "Pa", 0), 385, 320, 0, RENK.kuvvet);
    ctx.restore();
  }
  katman(ctx, d.labels, () => {
    nicelik(ctx, "A", "₁ = " + nicelikTR(KUCUK_ALAN, "cm²", 0), G.kucukMerkez, 378, 0.5, RENK.ink);
    nicelik(ctx, "A", "₂ = " + nicelikTR(BUYUK_ALAN, "cm²", 0), G.buyukMerkez, 378, 0.5, RENK.ink);
  });
}

const itmeX = (pedal) => {
  const yol = G.pedalDinlenme.x - G.pedalEksen.x + G.pedalYol * pedal;
  return G.pedalEksen.x + (G.itmeY - G.pedalEksen.y) / (G.pedalDinlenme.y - G.pedalEksen.y) * yol;
};

function frenOklari(ctx, d, pistonX, solPiston, sagPiston) {
  const uz = G.frenOkUzunluk * d.brakePressure;
  if (!(uz > 8)) return;
  const kal = G.frenOkKalinlik, ciz = (a, b) => kuvvetOku(ctx, a[0], a[1], b[0], b[1], kal);
  const yuz = pistonX + G.pistonGen + 2;
  ciz([yuz + uz, G.boruY], [yuz, G.boruY]);
  ciz([205, G.anaAlt - 3 - uz], [205, G.anaAlt - 3]);
  ciz([245, G.anaUst + 3 + uz], [245, G.anaUst + 3]);
  const ust = G.boruY - G.boruYari + 3, alt = G.boruY + G.boruYari - 3;
  for (const x of [312, 388]) ciz([x, ust + uz], [x, ust]);
  for (const x of [330, 406]) ciz([x, alt - uz], [x, alt]);
  for (const y of [G.kaliperUst + 14, G.kaliperAlt - 14]) {
    ciz([solPiston - 2 - uz, y], [solPiston - 2, y]);
    ciz([sagPiston + 2 + uz, y], [sagPiston + 2, y]);
  }
  ciz([G.solArka + 3 + uz, G.boruY], [G.solArka + 3, G.boruY]);
  ciz([G.sagArka - 3 - uz, G.boruY], [G.sagArka - 3, G.boruY]);
}

function frenCiz(ctx, d) {
  const boruUst = G.boruY - G.boruYari, boruAlt = G.boruY + G.boruYari;
  const pistonX = G.anaPistonDinlenme + G.anaPistonYol * d.pedal, ileri = G.balataAralik * d.pads;
  const solPiston = G.solArka + 30 + ileri, sagPiston = G.sagArka - 30 - ileri, pg = G.pistonGen;
  const yuzSol = G.diskSol, yuzSag = G.diskSag;
  ctx.beginPath();
  ctx.rect(pistonX + pg, G.anaUst, G.anaSag - (pistonX + pg), G.anaAlt - G.anaUst);
  ctx.rect(G.anaSag, boruUst, G.solArka + 1 - G.anaSag, boruAlt - boruUst);
  ctx.rect(G.dalX - 8, boruAlt - 1, 16, G.dalAlt - (boruAlt - 1));
  ctx.rect(G.solArka, G.koprUst, G.sagArka - G.solArka, 84 - G.koprUst);
  ctx.rect(G.solArka, G.koprUst, solPiston - G.solArka, G.kaliperAlt - G.koprUst);
  ctx.rect(sagPiston, G.koprUst, G.sagArka - sagPiston, G.kaliperAlt - G.koprUst);
  ctx.fillStyle = dikeyGrad(ctx, 70, 160, C.suUst, C.suAlt); ctx.fill();
  // Disk ve göbek
  parca(ctx, yuzSol, G.diskUst, yuzSag, G.diskAlt, 1.5);
  parca(ctx, yuzSol - 12, G.diskAlt - 40, yuzSag + 12, G.diskAlt + 14, 4);
  for (const y of [G.diskAlt - 22, G.diskAlt - 2]) { daire(ctx, (yuzSol + yuzSag) / 2, y, 3); ctx.fillStyle = C.goben; ctx.fill(); }
  // Balatalar ve fren pistonları
  const bSolX = yuzSol - G.balataAralik + ileri - G.balataGen, bSagX = yuzSag + G.balataAralik - ileri;
  for (const x of [bSolX, bSagX]) {
    yuvarlakDikdortgen(ctx, x, G.kaliperUst, G.balataGen, G.kaliperAlt - G.kaliperUst, 1.5);
    ctx.fillStyle = C.balata; ctx.fill(); ctx.strokeStyle = C.balataKenar; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
  }
  parca(ctx, bSolX - pg, G.kaliperUst, bSolX, G.kaliperAlt);
  parca(ctx, bSagX + G.balataGen, G.kaliperUst, bSagX + G.balataGen + pg, G.kaliperAlt);
  // Kaliper gövdesi
  parca(ctx, G.solArka + 20, 84, G.sagArka - 20, 97);
  cokgen(ctx, [[G.solArka, G.boruY - G.boruYari], [G.solArka, G.koprUst], [G.sagArka, G.koprUst], [G.sagArka, G.kaliperAlt], [G.sagArka - 52, G.kaliperAlt]]); duvar(ctx);
  cokgen(ctx, [[G.solArka, G.boruY + G.boruYari], [G.solArka, G.kaliperAlt], [G.solArka + 52, G.kaliperAlt]]); duvar(ctx);
  // Boru, dal ve ana silindir duvarları
  cokgen(ctx, [[G.anaSag, boruUst], [G.solArka, boruUst]]); duvar(ctx);
  cokgen(ctx, [[G.anaSag, boruAlt], [G.dalX - 8, boruAlt]]); duvar(ctx);
  cokgen(ctx, [[G.dalX + 8, boruAlt], [G.solArka, boruAlt]]); duvar(ctx);
  cokgen(ctx, [[G.dalX - 8, boruAlt], [G.dalX - 8, G.dalAlt]]); duvar(ctx);
  cokgen(ctx, [[G.dalX + 8, boruAlt], [G.dalX + 8, G.dalAlt]]); duvar(ctx);
  cokgen(ctx, [[G.anaSol, G.anaUst], [G.anaSag, G.anaUst], [G.anaSag, boruUst]]); duvar(ctx);
  cokgen(ctx, [[G.anaSol, G.anaAlt], [G.anaSag, G.anaAlt], [G.anaSag, boruAlt]]); duvar(ctx);
  cokgen(ctx, [[G.dalX - 8, G.dalAlt], [G.dalX + 8, G.dalAlt]]);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.setLineDash([3, 5]); ctx.stroke(); ctx.setLineDash([]);
  // Ana silindirin pistonu ve itme çubuğu
  parca(ctx, itmeX(d.pedal), G.itmeY - 3, pistonX, G.itmeY + 3, 1.5, 1.8);
  parca(ctx, pistonX, G.anaUst + 2, pistonX + pg, G.anaAlt - 2);
  // Pedal
  const ayak = [G.pedalDinlenme.x + G.pedalYol * d.pedal, G.pedalDinlenme.y], eksen = [G.pedalEksen.x, G.pedalEksen.y];
  ctx.lineCap = "round";
  cokgen(ctx, [eksen, ayak]); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 11; ctx.stroke();
  cokgen(ctx, [eksen, ayak]); ctx.strokeStyle = RENK.celikUst; ctx.lineWidth = 7; ctx.stroke();
  const dx = ayak[0] - eksen[0], dy = ayak[1] - eksen[1], n = Math.hypot(dx, dy), bx = dx / n, by = dy / n;
  const ayakYol = [[ayak[0] - bx * 20, ayak[1] - by * 20], [ayak[0] + bx * 22, ayak[1] + by * 22]];
  cokgen(ctx, ayakYol); ctx.strokeStyle = C.balataKenar; ctx.lineWidth = 17; ctx.stroke();
  cokgen(ctx, ayakYol); ctx.strokeStyle = C.balata; ctx.lineWidth = 12; ctx.stroke();
  daire(ctx, eksen[0], eksen[1], 6); ctx.fillStyle = C.goben; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.2; ctx.stroke();
  // Ayağın kuvveti
  const ayakUz = 50 * d.footForce;
  if (ayakUz > 8) {
    const ucX = ayak[0] - 14;
    kuvvetOku(ctx, ucX - ayakUz, 205, ucX, 205, G.kuvvetOkKalinlik);
    nicelik(ctx, "F", "", ucX - 50, 172, 0, RENK.kuvvet);
  }
  frenOklari(ctx, d, pistonX, solPiston, sagPiston);
  etiketYaz(ctx, "pedal", 20, 268, false, RENK.ink);
  etiketYaz(ctx, "ana silindir", 220, 190, true, RENK.ink);
  etiketYaz(ctx, "sıvı", 392, 176, true, RENK.ink);
  etiketYaz(ctx, "balata", 534, 204, true, RENK.ink);
  etiketYaz(ctx, "disk", 504, 256, false, RENK.ink);
  etiketYaz(ctx, "öteki 3 tekerleğe", G.dalX, 316, true, RENK.ink);
}

function tabloCiz(ctx) {
  const satirlar = [["Kuvvet", "10 kat artar"], ["Yol", "10 kat azalır"], ["İş", "kazanılmaz"]];
  satirlar.forEach((s, k) => {
    const ust = 46 + k * 58;
    etiketYaz(ctx, s[0], 392, ust, false, RENK.ikincilYazi);
    etiketYaz(ctx, s[1], 392, ust + 26, false, RENK.ink);
    if (k < satirlar.length - 1) { cokgen(ctx, [[392, ust + 42], [560, ust + 42]]); ctx.strokeStyle = RENK.ikincilYazi; ctx.lineWidth = 1; ctx.lineCap = "butt"; ctx.stroke(); }
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), u = Math.min(w / G.W, h / G.H);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  ctx.translate((w - G.W * u) / 2, (h - G.H * u) / 2); ctx.scale(u, u);
  katman(ctx, d.jack, () => krikoCiz(ctx, d));
  katman(ctx, d.brake, () => frenCiz(ctx, d));
  katman(ctx, d.table, () => tabloCiz(ctx));
  ctx.restore();
}

export const model = { basincHesapla, kuvvetHesapla, buyukYol, durum };
