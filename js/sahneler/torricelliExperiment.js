// `torricelliExperiment` sahnesi (9. sınıf Akışkanlar, "Açık Hava Basıncı"): cıva dolu kap, 100 cm'lik cam boru, 76 cm sütun.
// Swift: FizikKit/.../Animations/TorricelliExperiment.swift (model) + FizikDers/.../Views/Animations/TorricelliExperimentView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; `L.p` tasarım noktasını, `L.cm` (kap ekseninden x, yüzeyden y; cm) pikseli verir.
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, yazi, yaziGenisligi, etiket, ok, alfaRenk, splitMix64 } from "../anim/cizim.js";

// ---------- Model (TorricelliExperiment.swift) ----------
const BORU_BOYU = 100, AGIZ_DERINLIGI = 4, DENIZ_YUKSEKLIGI = 76, DAG_YUKSEKLIGI = 60;
const EGIM = 20 * Math.PI / 180, GENIS_CARPAN = 1.8;
const G = {
  width: 585, height: 395, pointsPerCM: 2.8, surfaceY: 350, bowlX: 235, bowlHalfWidth: 27, bowlRim: 5, bowlFloor: 6,
  tubeWidth: 22, rulerX: 352, rulerWidth: 14, startX: -55, surfaceArrowXs: [-69, -51, -33], arrowPerCmHg: 0.8,
};
G.tableY = G.surfaceY + G.bowlFloor * G.pointsPerCM;

const NOKTA_SUTUN = 14, NOKTA_SATIR = 7, NOKTA_YARICAP = 3.5, NOKTA_SALINIM = 5;
const NOKTA_ALANI = { x: 10, y: 12, width: 565, height: 320 };

const cmAralik = (uzunluk, aci) => (uzunluk + AGIZ_DERINLIGI) / Math.cos(aci); // mercuryLength

const NOKTALAR = (() => {
  const g = splitMix64(0x70C1), sonuc = [];
  const cw = NOKTA_ALANI.width / NOKTA_SUTUN, ch = NOKTA_ALANI.height / NOKTA_SATIR;
  for (let satir = 0; satir < NOKTA_SATIR; satir++) {
    for (let sutun = 0; sutun < NOKTA_SUTUN; sutun++) {
      const jx = 0.25 + 0.5 * g.birim(), jy = 0.25 + 0.5 * g.birim();
      const ox = 0.7 + 0.6 * g.birim(), oy = 0.7 + 0.6 * g.birim();
      const px = 2 * Math.PI * g.birim(), py = 2 * Math.PI * g.birim();
      const sira = g.birim();
      sonuc.push({ x: NOKTA_ALANI.x + (sutun + jx) * cw, y: NOKTA_ALANI.y + (satir + jy) * ch, sira, omegaX: 1.9 * ox, omegaY: 1.6 * oy, fazX: px, fazY: py });
    }
  }
  return sonuc;
})();

function noktaKonumu(d, ortam) {
  if (ortam == null) return [d.x, d.y];
  return [d.x + NOKTA_SALINIM * Math.sin(d.omegaX * ortam + d.fazX), d.y + NOKTA_SALINIM * Math.sin(d.omegaY * ortam + d.fazY)];
}
function noktaOpakligi(d, belirme, yogunluk) {
  const tut = Math.min(Math.max((yogunluk - d.sira) / 0.06 + 1, 0), 1);
  return Math.min(Math.max(belirme, 0), 1) * tut;
}

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
const sureAl = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;

/** TorricelliExperiment.state(frame, ambient:) */
function durum(kare, ortam) {
  const fillT = kare.ilerleme("fill") * sureAl(kare, "fill");
  const invertP = kare.ilerleme("invert"), invertT = invertP * sureAl(kare, "invert");
  const balanceT = kare.ilerleme("balance") * sureAl(kare, "balance");
  const tiltT = kare.ilerleme("tilt") * sureAl(kare, "tilt");
  const mountainT = kare.ilerleme("mountain") * sureAl(kare, "mountain");

  const climb = pencere(mountainT, 0.4, 3.4);
  const pressure = DENIZ_YUKSEKLIGI - (DENIZ_YUKSEKLIGI - DAG_YUKSEKLIGI) * climb;
  const fall = pencere(invertT, 2.7, 4.5);

  let angle, centerX, centerY, to;
  if (invertP < 1) {
    const flip = pencere(invertT, 0, 1.5);
    angle = Math.PI * (1 - flip);
    centerX = G.startX * (1 - flip);
    centerY = 44 + 16 * pencere(invertT, 0, 0.75) - 14 * pencere(invertT, 1.5, 2.2);
    to = BORU_BOYU - (BORU_BOYU - DENIZ_YUKSEKLIGI - AGIZ_DERINLIGI) * fall;
  } else {
    const out = EGIM * pencere(tiltT, 0.3, 2.0), back = EGIM * pencere(tiltT, 2.6, 3.4);
    angle = out - back;
    centerX = BORU_BOYU / 2 * Math.sin(angle);
    centerY = -AGIZ_DERINLIGI + BORU_BOYU / 2 * Math.cos(angle);
    to = cmAralik(pressure, angle);
  }
  const filled = BORU_BOYU * pencere(fillT, 0.5, 2.0);
  const fade = 1 - pencere(tiltT, 0, 0.5);
  const d = {
    scene: pencere(fillT, 0, 0.5), centerX, centerY, angle,
    widthScale: 1 + (GENIS_CARPAN - 1) * pencere(tiltT, 3.4, 4.4),
    mercuryFrom: BORU_BOYU - filled, mercuryTo: to,
    fingerIn: pencere(fillT, 2.0, 2.6), fingerAway: pencere(invertT, 2.2, 2.7),
    fingerNote: pencere(fillT, 2.5, 3.0) * (1 - pencere(invertT, 0, 0.4)),
    ruler: pencere(invertT, 1.5, 2.2), seaLine: pencere(invertT, 4.3, 4.9), voidNote: pencere(invertT, 3.6, 4.5),
    surfaceArrows: pencere(balanceT, 0, 1.2), pressure, airNote: pencere(balanceT, 0.8, 1.4),
    weightArrow: pencere(balanceT, 1.4, 2.4), supportArrow: pencere(balanceT, 2.4, 3.4), tubeArrowFade: fade,
    weightNote: pencere(balanceT, 2.2, 2.8) * fade, supportNote: pencere(balanceT, 3.2, 3.8) * fade,
    balanceNote: pencere(balanceT, 3.7, 4.4) * fade,
    tiltNote: pencere(tiltT, 1.6, 2.2) * (1 - pencere(tiltT, 2.6, 3.0)), wideNote: pencere(tiltT, 4.0, 4.6),
    mountain: pencere(mountainT, 0, 0.5), climb, mountainNote: pencere(mountainT, 3.0, 3.6), mountainLine: pencere(mountainT, 3.4, 4.0),
    air: pencere(balanceT, 0, 1.2), density: pressure / DENIZ_YUKSEKLIGI, ortam,
  };
  // mouth / point(onAxis:) / level
  d.nokta = (u) => { const m = agiz(d); return [m[0] + u * Math.sin(angle), m[1] + u * Math.cos(angle)]; };
  d.mercuryTop = d.nokta(d.mercuryTo);
  return d;
}
const agiz = (d) => [d.centerX - BORU_BOYU / 2 * Math.sin(d.angle), d.centerY - BORU_BOYU / 2 * Math.cos(d.angle)];

// ---------- Çizim (TorricelliExperimentView.swift) ----------
const R = {
  ink: "#2A313B", skyTop: "#E8F1F9", skyBottom: "#FAFCFE", mercuryLight: "#DCE5EF", mercuryMid: "#B4C3D4", mercuryDark: "#8EA1B8",
  surfaceLine: "#1F3A6E", bowlEdge: "#2F3F52", tubeEdge: "#35506E", voidFill: "#F6F9FC", glassFill: "#E3EBF3",
  earthTop: "#CDC3A6", earthBottom: "#B0A586", earthEdge: "#6F6549", air: "#4A6C8F", skin: "#F0C4A4", skinEdge: "#A9714E",
  paper: RENK.kagit, halo: "#FFFFFF", warning: RENK.uyari, force: RENK.kuvvet,
};

function yerlesim(w, h) {
  const u = Math.max(Math.min(w / G.width, h / G.height), 0.1);
  const ox = (w - G.width * u) / 2, oy = (h - G.height * u) / 2;
  return {
    w, h, u,
    p: (x, y) => [ox + x * u, oy + y * u],
    cm: (x, y) => [ox + (G.bowlX + x * G.pointsPerCM) * u, oy + (G.surfaceY - y * G.pointsPerCM) * u],
    s: (v) => v * u,
  };
}

function havaCiz(ctx, L, d) {
  if (!(d.air > 0)) return;
  const r = L.s(NOKTA_YARICAP);
  for (const n of NOKTALAR) {
    const a = noktaOpakligi(n, d.air, d.density);
    if (!(a > 0)) continue;
    const [px, py] = noktaKonumu(n, d.ortam), [cx, cy] = L.p(px, py);
    ctx.fillStyle = alfaRenk(R.air, 0.5 * a);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
}

function masaCiz(ctx, L) {
  const ust = L.p(0, G.tableY)[1];
  ctx.fillStyle = dikeyGrad(ctx, ust, L.h, R.earthTop, R.earthBottom);
  ctx.fillRect(0, ust, L.w, L.h - ust);
  ctx.beginPath(); ctx.moveTo(0, ust); ctx.lineTo(L.w, ust);
  ctx.strokeStyle = R.earthEdge; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.stroke();
}

const YAMAC = [[446, 364], [480, 330], [506, 306], [530, 276]];
const DAG_NOKTALARI = [[480, 326], [506, 302], [530, 268], [556, 296], [G.width + 20, 318]];

function tirmanisNoktasi(L, t) {
  const uzunluk = [];
  let toplam = 0;
  for (let i = 1; i < YAMAC.length; i++) { const dd = Math.hypot(YAMAC[i][0] - YAMAC[i - 1][0], YAMAC[i][1] - YAMAC[i - 1][1]); uzunluk.push(dd); toplam += dd; }
  let kalan = Math.min(Math.max(t, 0), 1) * toplam;
  for (let i = 0; i < uzunluk.length; i++) {
    if (kalan <= uzunluk[i] || i === uzunluk.length - 1) {
      const f = uzunluk[i] > 0 ? Math.min(kalan / uzunluk[i], 1) : 0;
      return L.p(YAMAC[i][0] + (YAMAC[i + 1][0] - YAMAC[i][0]) * f, YAMAC[i][1] + (YAMAC[i + 1][1] - YAMAC[i][1]) * f - 12);
    }
    kalan -= uzunluk[i];
  }
  return L.p(YAMAC[0][0], YAMAC[0][1] - 12);
}

function dagCiz(ctx, L, d) {
  if (!(d.mountain > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(d.mountain);
  const taban = G.tableY;
  ctx.beginPath(); ctx.moveTo(...L.p(436, taban));
  for (const q of DAG_NOKTALARI) ctx.lineTo(...L.p(q[0], q[1]));
  ctx.lineTo(...L.p(G.width + 20, taban)); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, L.p(0, 268)[1], L.p(0, taban)[1], R.earthTop, R.earthBottom); ctx.fill();
  ctx.beginPath(); ctx.moveTo(...L.p(436, taban));
  for (const q of DAG_NOKTALARI) ctx.lineTo(...L.p(q[0], q[1]));
  ctx.strokeStyle = R.earthEdge; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  const [cx, cy] = tirmanisNoktasi(L, d.climb);
  ctx.fillStyle = R.halo; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = R.ink; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function plaka(ctx, metin, sagX, y) {
  const g = yaziGenisligi(ctx, metin, 20, true), yy = 24 + 2;
  yuvarlakDikdortgen(ctx, sagX - g - 4, y - 12 - 1, g + 8, yy, 5);
  ctx.fillStyle = alfaRenk(R.paper, 0.9); ctx.fill();
  yazi(ctx, metin, sagX, y, { boyut: 20, kalin: true, renk: R.ink, hiza: "right", taban: "middle" });
}

function cetvelCiz(ctx, L, d) {
  if (!(d.ruler > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(d.ruler);
  const x0 = G.rulerX, x1 = G.rulerX + G.rulerWidth, ustCM = 90;
  const sx = L.p(x0, 0)[0], sy = L.cm(0, ustCM)[1], sw = L.s(G.rulerWidth), sh = ustCM * G.pointsPerCM * L.u;
  ctx.fillStyle = alfaRenk(R.paper, 0.95); ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh);
  for (let c = 0; c <= ustCM; c += 10) {
    const y = L.cm(0, c)[1], buyuk = c % 20 === 0, xs = L.p(x1, 0)[0];
    ctx.beginPath(); ctx.moveTo(xs, y); ctx.lineTo(xs - L.s(buyuk ? 10 : 6), y);
    ctx.strokeStyle = R.ink; ctx.lineWidth = buyuk ? 2.5 : 1.5; ctx.lineCap = "butt"; ctx.stroke();
  }
  for (const c of [20, 40, 60]) plaka(ctx, String(c), L.p(x0, 0)[0] - L.s(6), L.cm(0, c)[1]);
  ctx.restore();
}

function duzeyCizgileriCiz(ctx, L, d) {
  const cizgi = (yukseklik, buyume, opaklik) => {
    if (!(buyume > 0)) return;
    ctx.save(); ctx.globalAlpha = opaklik;
    const y = L.cm(0, yukseklik)[1], xb = L.p(G.bowlX + 24, 0)[0];
    const xe = xb + (L.p(G.rulerX, 0)[0] - xb) * yumusat(buyume);
    ctx.strokeStyle = alfaRenk(R.surfaceLine, 0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(xb, y); ctx.lineTo(xe, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L.p(G.rulerX + G.rulerWidth, 0)[0], y); ctx.lineTo(L.p(G.rulerX + G.rulerWidth + 24, 0)[0], y); ctx.stroke();
    ctx.restore();
  };
  cizgi(DENIZ_YUKSEKLIGI, d.seaLine, 1 - 0.35 * d.mountainLine);
  cizgi(DAG_YUKSEKLIGI, d.mountainLine, 1);
  const egim = Math.min(Math.abs(d.angle) / EGIM, 1);
  if (egim > 0.02 && d.ruler > 0) {
    const ust = d.mercuryTop;
    ctx.save(); ctx.globalAlpha = egim;
    ctx.strokeStyle = alfaRenk(R.surfaceLine, 0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(...L.cm(ust[0], ust[1])); ctx.lineTo(...L.cm(ust[0], 0)); ctx.stroke();
    ctx.restore();
  }
}

function kapCiz(ctx, L, d) {
  if (!(d.scene > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(d.scene);
  const yari = G.bowlHalfWidth * G.pointsPerCM, sol = G.bowlX - yari, sag = G.bowlX + yari;
  const kenarY = G.surfaceY - G.bowlRim * G.pointsPerCM, tabanY = G.tableY, pah = 8;
  const cerceve = (ic) => {
    ctx.beginPath(); ctx.moveTo(...L.p(sol + ic, kenarY));
    ctx.lineTo(...L.p(sol + ic, tabanY - pah)); ctx.lineTo(...L.p(sol + pah, tabanY - ic));
    ctx.lineTo(...L.p(sag - pah, tabanY - ic)); ctx.lineTo(...L.p(sag - ic, tabanY - pah)); ctx.lineTo(...L.p(sag - ic, kenarY));
  };
  cerceve(0); ctx.closePath(); ctx.fillStyle = alfaRenk(R.glassFill, 0.5); ctx.fill();
  ctx.beginPath(); ctx.moveTo(...L.p(sol + 1.75, G.surfaceY));
  ctx.lineTo(...L.p(sol + 1.75, tabanY - pah)); ctx.lineTo(...L.p(sol + pah, tabanY - 1.75));
  ctx.lineTo(...L.p(sag - pah, tabanY - 1.75)); ctx.lineTo(...L.p(sag - 1.75, tabanY - pah)); ctx.lineTo(...L.p(sag - 1.75, G.surfaceY)); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, L.p(0, G.surfaceY)[1], L.p(0, tabanY)[1], R.mercuryLight, R.mercuryDark); ctx.fill();
  ctx.beginPath(); ctx.moveTo(...L.p(sol + 1.75, G.surfaceY)); ctx.lineTo(...L.p(sag - 1.75, G.surfaceY));
  ctx.strokeStyle = R.surfaceLine; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  cerceve(0); ctx.strokeStyle = R.bowlEdge; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();
}

/** Borunun cam yolu (yerel: ağız (0,0), eksen yukarı −y; kapalı uç yuvarlak). */
function camYolu(ctx, hw, uzunluk, kapali) {
  const k = 0.5523;
  ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(-hw, -uzunluk + hw);
  ctx.bezierCurveTo(-hw, -uzunluk + hw - k * hw, -k * hw, -uzunluk, 0, -uzunluk);
  ctx.bezierCurveTo(k * hw, -uzunluk, hw, -uzunluk + hw - k * hw, hw, -uzunluk + hw);
  ctx.lineTo(hw, 0);
  if (kapali) ctx.closePath();
}

function boruCiz(ctx, L, d) {
  if (!(d.scene > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(d.scene);
  const agizCm = agiz(d), kaynak = L.cm(agizCm[0], agizCm[1]);
  ctx.translate(kaynak[0], kaynak[1]); ctx.rotate(d.angle);
  const k = G.pointsPerCM * L.u, hw = L.s(G.tubeWidth * d.widthScale) / 2, uzunluk = BORU_BOYU * k;
  camYolu(ctx, hw - 1.5, uzunluk - 1.5, true);
  ctx.fillStyle = R.voidFill; ctx.fill();
  ctx.save();
  ctx.clip();
  const bas = d.mercuryFrom * k, son = d.mercuryTo * k;
  if (son > bas) {
    const gr = ctx.createLinearGradient(-hw, 0, hw, 0);
    gr.addColorStop(0, R.mercuryDark); gr.addColorStop(0.5, R.mercuryLight); gr.addColorStop(1, R.mercuryMid);
    ctx.fillStyle = gr; ctx.fillRect(-hw, -son, 2 * hw, son - bas);
    if (d.mercuryTo < BORU_BOYU - 0.01) {
      ctx.beginPath(); ctx.moveTo(-hw, -son); ctx.lineTo(hw, -son);
      ctx.strokeStyle = R.surfaceLine; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
    }
  }
  ctx.restore();
  camYolu(ctx, hw, uzunluk, false);
  ctx.strokeStyle = R.tubeEdge; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  parmakCiz(ctx, L, d);
  ctx.restore();
}

function parmakCiz(ctx, L, d) {
  const var_ = d.fingerIn * (1 - d.fingerAway);
  if (!(var_ > 0)) return;
  ctx.save(); ctx.globalAlpha = var_ > 0.999 ? 1 : Math.min(var_ * 1.5, 1);
  const kayma = L.s(70) * ((1 - d.fingerIn) + d.fingerAway);
  yuvarlakDikdortgen(ctx, -L.s(16) + kayma, 1, L.s(54), L.s(18), L.s(9));
  ctx.fillStyle = R.skin; ctx.fill(); ctx.strokeStyle = R.skinEdge; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function oklariCiz(ctx, L, d) {
  const ok_ = (kuyruk, uc, buyume, opaklik = 1, kalinlik = 5) => {
    if (!(buyume > 0) || !(opaklik > 0)) return;
    const g = yumusat(buyume);
    ctx.save(); ctx.globalAlpha = opaklik;
    ok(ctx, kuyruk[0], kuyruk[1], kuyruk[0] + (uc[0] - kuyruk[0]) * g, kuyruk[1] + (uc[1] - kuyruk[1]) * g, { renk: R.force, kalinlik });
    ctx.restore();
  };
  const uzunluk = d.pressure * G.arrowPerCmHg;
  for (const dx of G.surfaceArrowXs) {
    ok_(L.p(G.bowlX + dx, G.surfaceY - 6 - uzunluk), L.p(G.bowlX + dx, G.surfaceY - 6), d.surfaceArrows);
  }
  const yan = d.pressure * G.arrowPerCmHg * 0.6, yari = G.bowlHalfWidth * G.pointsPerCM, duvarY = G.surfaceY + 2;
  ok_(L.p(G.bowlX - yari - 6 - yan, duvarY), L.p(G.bowlX - yari - 6, duvarY), d.surfaceArrows, 1, 4);
  ok_(L.p(G.bowlX + yari + 6 + yan, duvarY), L.p(G.bowlX + yari + 6, duvarY), d.surfaceArrows, 1, 4);
  const iceri = DENIZ_YUKSEKLIGI * G.arrowPerCmHg;
  const at = L.p(G.bowlX, G.surfaceY - 70 * G.pointsPerCM);
  ok_(at, [at[0], at[1] + L.s(iceri)], d.weightArrow, d.tubeArrowFade);
  const dt = L.p(G.bowlX, G.surfaceY - 2 * G.pointsPerCM);
  ok_(dt, [dt[0], dt[1] - L.s(iceri)], d.supportArrow, d.tubeArrowFade);
}

function yazilariCiz(ctx, L, d) {
  const chip = (metin, [x, y], opaklik) => etiket(ctx, metin, x, y, { opaklik, sinirW: L.w });
  const agizPx = L.cm(...agiz(d));
  chip("Parmak", [agizPx[0] + L.s(78), agizPx[1] + L.s(6)], d.fingerNote);
  const bm = d.nokta((d.mercuryTo + BORU_BOYU) / 2), vc = L.cm(bm[0], bm[1]);
  chip("Boşluk", [vc[0] - L.s(80 + 36 * Math.min(Math.abs(d.angle) / EGIM, 1)), vc[1]], d.voidNote);
  chip("Açık hava basıncı", L.p(108, 255), d.airNote);
  chip("Ağırlık", L.p(172, 185), d.weightNote);
  chip("Hava", L.p(292, 313), d.supportNote);
  chip("Denge", L.p(300, 250), d.balanceNote);
  chip("Boy uzar", L.p(120, 185), d.tiltNote);
  chip("Geniş boru", L.p(120, 185), d.wideNote);
  chip("76 cm", L.p(466, 137), d.seaLine);
  chip("60 cm", L.p(466, 182), d.mountainLine);
  chip("Daha yüksek yer", L.p(484, 218), d.mountainNote);
}

function uyariCiz(ctx, L) {
  const s1 = "Cıva zehirlidir:", s2 = "deney sınıfta yapılmaz";
  const yg = Math.max(yaziGenisligi(ctx, s1, 20, true), yaziGenisligi(ctx, s2, 20, true));
  const gen = 46 + yg + 12, bx = L.w - 4 - gen, by = L.p(0, 6)[1], bh = L.s(60);
  yuvarlakDikdortgen(ctx, bx, by, gen, bh, 10);
  ctx.fillStyle = alfaRenk(R.paper, 0.96); ctx.fill();
  ctx.strokeStyle = R.warning; ctx.lineWidth = 2.5; ctx.stroke();
  const cx = bx + 24, cy = by + bh / 2;
  ctx.beginPath(); ctx.moveTo(cx, cy - 15); ctx.lineTo(cx + 17, cy + 13); ctx.lineTo(cx - 17, cy + 13); ctx.closePath();
  ctx.fillStyle = R.warning; ctx.fill();
  yazi(ctx, "!", cx, cy + 3, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
  yazi(ctx, s1, bx + 46, cy - 14, { boyut: 20, kalin: true, renk: R.ink, taban: "middle" });
  yazi(ctx, s2, bx + 46, cy + 14, { boyut: 20, kalin: true, renk: R.ink, taban: "middle" });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, L.p(0, G.tableY)[1], R.skyTop, R.skyBottom);
  ctx.fillRect(0, 0, w, h);
  havaCiz(ctx, L, d);
  masaCiz(ctx, L);
  dagCiz(ctx, L, d);
  cetvelCiz(ctx, L, d);
  duzeyCizgileriCiz(ctx, L, d);
  kapCiz(ctx, L, d);
  boruCiz(ctx, L, d);
  oklariCiz(ctx, L, d);
  yazilariCiz(ctx, L, d);
  uyariCiz(ctx, L);
  ctx.restore();
}

// Sınama için (konsol).
export const model = { durum, NOKTALAR, cmAralik };
