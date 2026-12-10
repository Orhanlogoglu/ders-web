// `airPressureDaily` sahnesi (9. sınıf Akışkanlar, "Açık Hava Basıncı"): pipet, vantuz, şırınga ve şişe; dış basınç (kırmızı) ve iç basınç (mavi) okları.
// Swift: FizikKit/.../Animations/AirPressureDaily.swift (model) + FizikDers/.../Views/Animations/AirPressureDailyView.swift (çizim).
// Not: Swift `GraphicsContext.opacity` atanır (çarpılmaz); burada da `ctx.globalAlpha` atanarak aynı davranış korunur.
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, ok, alfaRenk } from "../anim/cizim.js";

// ---------- Model ----------
const PANEL_W = 283, PANEL_H = 175, OK_BOYU = 36, IC_TABAN = 0.35;
const PIPET = { glassLeft: 130, glassRight: 230, glassRim: 70, glassBottom: 165, level: 100, strawLeft: 175, strawRight: 199, strawTop: 24, strawBottom: 158, maxRise: 56, arrowXs: [145, 215] };
PIPET.glassLevel = (rise) => { const tube = PIPET.strawRight - PIPET.strawLeft, glass = PIPET.glassRight - PIPET.glassLeft; return PIPET.level + tube * PIPET.maxRise * rise / (glass - tube); };
PIPET.strawSurface = (rise) => PIPET.level - PIPET.maxRise * rise;
const VANTUZ = { wallRight: 50, centerY: 95, radiusY: 40, depth: 55, startGap: 44, tailX: 252, arrowOffsets: [-24, 0, 24] };
VANTUZ.rim = (gap) => VANTUZ.wallRight + VANTUZ.startGap * gap;
VANTUZ.dome = (rim, dy) => { const t = Math.min(Math.max(dy / VANTUZ.radiusY, -1), 1); return rim + VANTUZ.depth * Math.sqrt(1 - t * t); };
const SIRINGA = { vialLeft: 90, vialRight: 220, vialRim: 126, vialBottom: 170, level: 140, barrelLeft: 138, barrelRight: 168, barrelTop: 24, barrelBottom: 112, needleBottom: 156, pistonStart: 70, pistonEnd: 34, liquidShare: 0.8, arrowXs: [112, 196] };
SIRINGA.pistonY = (pull) => SIRINGA.pistonStart + (SIRINGA.pistonEnd - SIRINGA.pistonStart) * pull;
SIRINGA.liquidHeight = (pull) => SIRINGA.liquidShare * (SIRINGA.pistonStart - SIRINGA.pistonEnd) * pull;
SIRINGA.vialLevel = (pull) => SIRINGA.level + (SIRINGA.barrelRight - SIRINGA.barrelLeft) * SIRINGA.liquidHeight(pull) / (SIRINGA.vialRight - SIRINGA.vialLeft);
const SISE = { summit: { x: 60, y: 50 }, slope: 0.55, startX: 118, endX: 190, halfWidth: 14, height: 54, squashWidth: 0.62, squashHeight: 0.9, topPressure: 0.7 };
SISE.centerX = (d) => SISE.startX + (SISE.endX - SISE.startX) * d;
SISE.baseY = (x) => SISE.summit.y + SISE.slope * (x - SISE.summit.x);
SISE.hw = (s) => SISE.halfWidth * (1 - (1 - SISE.squashWidth) * s);
SISE.h = (s) => SISE.height * (1 - (1 - SISE.squashHeight) * s);
SISE.leftTip = (d, s) => SISE.centerX(d) - SISE.hw(s) - 3;
SISE.rightTip = (d, s) => SISE.centerX(d) + SISE.hw(s) + 3;

const SALINIM_HIZI = 1.7, NOKTA_SALINIMI = 0.05;
const frac = (v) => v - Math.floor(v);
const VANTUZ_NOKTALARI = Array.from({ length: 10 }, (_, k) => {
  const isaret = k % 2 === 0 ? 1 : -1;
  return { x: 0.15 + 0.45 * frac(k * 0.618034), y: isaret * (0.35 + 0.25 * frac(k * 0.381966 + 0.1)), fazX: k * 1.3, fazY: k * 2.1 };
});
const SIRINGA_NOKTALARI = Array.from({ length: 8 }, (_, k) => {
  const isaret = k % 2 === 0 ? 1 : -1;
  return { x: isaret * 0.62, y: 0.12 + 0.76 * frac(Math.floor(k / 2) * 0.381966 + (k % 2 === 0 ? 0 : 0.5)), fazX: k * 1.7, fazY: k * 0.9 };
});
const noktaKonumu = (d, saat) => [d.x + NOKTA_SALINIMI * Math.sin(SALINIM_HIZI * saat + d.fazX), d.y + NOKTA_SALINIMI * Math.cos(SALINIM_HIZI * 1.3 * saat + d.fazY)];
const noktaOpakligi = (k, adet, seviye) => Math.min(Math.max(seviye * adet - k, 0), 1);
const dalga = (x, saat) => 1.5 * Math.sin(0.09 * x - 2.4 * saat);

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** AirPressureDaily.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = gercekZaman(kare), clock = ortam ?? time;
  const a = kare.ilerleme("straw"), b = kare.ilerleme("suction"), c = kare.ilerleme("syringe"), d = kare.ilerleme("bottle");
  const suck = pencere(a, 0.35, 0.95), air = pencere(b, 0.35, 0.7), pull = pencere(c, 0.3, 0.9), descent = pencere(d, 0.3, 0.9);
  return {
    time, clock,
    strawAppear: pencere(a, 0, 0.12), strawArrows: pencere(a, 0.1, 0.3), strawInner: 1 - (1 - IC_TABAN) * suck, strawRise: suck,
    suctionAppear: pencere(b, 0, 0.1), suctionArrows: pencere(b, 0.05, 0.2), suctionGap: 1 - pencere(b, 0.15, 0.45),
    suctionInner: 1 - (1 - IC_TABAN) * air, suctionAir: 1 - 0.85 * air,
    syringeAppear: pencere(c, 0, 0.12), syringeArrows: pencere(c, 0.1, 0.3), syringeInner: 1 - (1 - IC_TABAN) * pull, syringePull: pull,
    bottleAppear: pencere(d, 0, 0.1), bottleCap: pencere(d, 0.1, 0.25), bottleArrows: pencere(d, 0.2, 0.3),
    bottleDescent: descent, bottleSquash: descent, bottleOuter: SISE.topPressure + (1 - SISE.topPressure) * descent, bottleInner: SISE.topPressure,
  };
}

// ---------- Çizim ----------
const R = {
  ink: "#2A313B", force: RENK.kuvvet, accent: RENK.vurgu, liquid: "#BCDDF3", liquidEdge: "#2F6FA8", air: "#4A6C8F", wall: "#CDD2D9",
  rubber: "#8C98A6", mountain: "#CDC3A6", mountainEdge: "#6F6549", plastic: "#E6F1F9", cap: "#4C6A8A", flag: "#D9822B",
  kagit: RENK.kagit, labTop: RENK.labUst, labBottom: RENK.labAlt,
};
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
const SATIR = 24;
function yz(ctx, metin, x, y, { kalin = false, renk = R.ink, hiza = "left" } = {}) {
  ctx.font = `${kalin ? "bold" : "500"} 20px ${FONT}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
function gen(ctx, metin, kalin = false) { ctx.font = `${kalin ? "bold" : "500"} 20px ${FONT}`; return ctx.measureText(metin).width; }
function disk(ctx, x, y, r, renk, alfa = 1) { ctx.fillStyle = alfa < 1 ? alfaRenk(renk, alfa) : renk; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); ctx.fill(); }
function kagitKart(ctx, x, y, w, h, r = 12) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
}

function panelYap(r) {
  const s = Math.max(Math.min(r.w / PANEL_W, r.h / PANEL_H), 0.1);
  const ox = r.x + r.w / 2 - PANEL_W * s / 2, oy = r.y + r.h / 2 - PANEL_H * s / 2;
  return { rect: r, s, p: (x, y) => [ox + x * s, oy + y * s], len: (v) => v * s };
}

function okCiz(ctx, P, [x0, y0], [x1, y1], renk) {
  const a = P.p(x0, y0), b = P.p(x1, y1);
  ok(ctx, a[0], a[1], b[0], b[1], { renk, kalinlik: 4 });
}

function sivi(ctx, P, sol, sag, yuzey, alt, clock, dalgali) {
  const adim = Math.max(Math.floor((sag - sol) / 4), 2);
  ctx.beginPath();
  for (let i = 0; i <= adim; i++) {
    const x = sol + (sag - sol) * i / adim, y = yuzey + (dalgali ? dalga(x, clock) : 0), pt = P.p(x, y);
    i === 0 ? ctx.moveTo(...pt) : ctx.lineTo(...pt);
  }
  const cizgi = new Path2D();
  // çizgi yolu için yeniden oluştur
  for (let i = 0; i <= adim; i++) {
    const x = sol + (sag - sol) * i / adim, y = yuzey + (dalgali ? dalga(x, clock) : 0), pt = P.p(x, y);
    i === 0 ? cizgi.moveTo(...pt) : cizgi.lineTo(...pt);
  }
  ctx.lineTo(...P.p(sag, alt)); ctx.lineTo(...P.p(sol, alt)); ctx.closePath();
  ctx.fillStyle = R.liquid; ctx.fill();
  ctx.strokeStyle = R.liquidEdge; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(cizgi);
}

function bardak(ctx, P, sol, sag, agiz, alt) {
  ctx.beginPath(); ctx.moveTo(...P.p(sol, agiz)); ctx.lineTo(...P.p(sol, alt - 8));
  ctx.quadraticCurveTo(...P.p(sol, alt), ...P.p(sol + 8, alt)); ctx.lineTo(...P.p(sag - 8, alt));
  ctx.quadraticCurveTo(...P.p(sag, alt), ...P.p(sag, alt - 8)); ctx.lineTo(...P.p(sag, agiz));
  ctx.strokeStyle = R.ink; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function etiket(ctx, metin, [x, y], hiza, renk) { yz(ctx, metin, x, y, { kalin: true, renk, hiza }); }

function pipetCiz(ctx, P, d) {
  const S = PIPET, rise = d.strawRise, camSeviye = S.glassLevel(rise), yuzey = S.strawSurface(rise), oklar = yumusat(d.strawArrows);
  sivi(ctx, P, S.glassLeft, S.glassRight, camSeviye, S.glassBottom, d.clock, true);
  const tx = P.p(S.strawLeft, 0)[0], ty = P.p(0, S.strawTop)[1], tw = P.len(S.strawRight - S.strawLeft), th = P.len(S.strawBottom - S.strawTop);
  ctx.fillStyle = alfaRenk(R.plastic, 0.9); ctx.fillRect(tx, ty, tw, th);
  const sy = P.p(0, yuzey)[1];
  ctx.fillStyle = R.liquid; ctx.fillRect(tx, sy, tw, P.p(0, S.strawBottom)[1] - sy);
  ctx.beginPath(); ctx.moveTo(tx, sy); ctx.lineTo(tx + tw, sy); ctx.strokeStyle = R.liquidEdge; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th); ctx.moveTo(tx + tw, ty); ctx.lineTo(tx + tw, ty + th);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  bardak(ctx, P, S.glassLeft, S.glassRight, S.glassRim, S.glassBottom);
  if (oklar > 0.003) {
    for (const x of S.arrowXs) { const uc = camSeviye - 4; okCiz(ctx, P, [x, uc - OK_BOYU * oklar], [x, uc], R.force); }
    const merkez = (S.strawLeft + S.strawRight) / 2, uc = yuzey - 3;
    okCiz(ctx, P, [merkez, uc - OK_BOYU * d.strawInner * oklar], [merkez, uc], R.accent);
    etiket(ctx, "P₀", P.p(S.glassLeft - 8, S.glassRim - 2), "right", R.force);
  }
}

function vantuzCiz(ctx, P, d) {
  const S = VANTUZ, rim = S.rim(d.suctionGap), cy = S.centerY, rc = P.rect;
  const duvarSag = P.p(S.wallRight, 0)[0];
  ctx.fillStyle = R.wall; ctx.fillRect(rc.x, rc.y, duvarSag - rc.x, rc.h);
  ctx.beginPath(); ctx.moveTo(duvarSag, rc.y); ctx.lineTo(duvarSag, rc.y + rc.h);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 3.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const dy = -S.radiusY + 2 * S.radiusY * i / 24, pt = P.p(S.dome(rim, dy), cy + dy);
    i === 0 ? ctx.moveTo(...pt) : ctx.lineTo(...pt);
  }
  ctx.lineTo(...P.p(rim, cy - S.radiusY)); ctx.closePath();
  ctx.fillStyle = alfaRenk(R.rubber, 0.35); ctx.fill();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.stroke();
  VANTUZ_NOKTALARI.forEach((n, k) => {
    const o = noktaOpakligi(k, VANTUZ_NOKTALARI.length, d.suctionAir);
    if (!(o > 0.003)) return;
    const q = noktaKonumu(n, d.clock), c = P.p(rim + S.depth * q[0], cy + S.radiusY * q[1]);
    disk(ctx, c[0], c[1], 3.2 * P.s, R.air, 0.9 * o);
  });
  const oklar = yumusat(d.suctionArrows);
  if (!(oklar > 0.003)) return;
  for (const dy of S.arrowOffsets) {
    const uc = S.dome(rim, dy) + 4;
    okCiz(ctx, P, [uc + OK_BOYU * oklar, cy + dy], [uc, cy + dy], R.force);
  }
  const ustKuyruk = S.dome(rim, S.arrowOffsets[0]) + 4 + OK_BOYU * oklar;
  etiket(ctx, "P₀", P.p(ustKuyruk, cy + S.arrowOffsets[0] - 22), "center", R.force);
  okCiz(ctx, P, [rim + 6, cy], [rim + 6 + OK_BOYU * d.suctionInner * oklar, cy], R.accent);
}

function siringaCiz(ctx, P, d) {
  const S = SIRINGA, pull = d.syringePull, pistonY = S.pistonY(pull), sivUst = S.barrelBottom - S.liquidHeight(pull), sisSeviye = S.vialLevel(pull);
  const merkez = (S.barrelLeft + S.barrelRight) / 2, oklar = yumusat(d.syringeArrows);
  sivi(ctx, P, S.vialLeft + 2, S.vialRight - 2, sisSeviye, S.vialBottom - 2, d.clock, true);
  bardak(ctx, P, S.vialLeft, S.vialRight, S.vialRim, S.vialBottom);
  const bx = P.p(S.barrelLeft, 0)[0], by = P.p(0, S.barrelTop)[1], bw = P.len(S.barrelRight - S.barrelLeft), bh = P.len(S.barrelBottom - S.barrelTop);
  ctx.fillStyle = alfaRenk(R.plastic, 0.9); ctx.fillRect(bx, by, bw, bh);
  const my = P.p(0, sivUst)[1];
  ctx.fillStyle = R.liquid; ctx.fillRect(bx, my, bw, P.p(0, S.barrelBottom)[1] - my);
  if (pull > 0.003) {
    ctx.beginPath(); ctx.moveTo(bx, my); ctx.lineTo(bx + bw, my); ctx.strokeStyle = R.liquidEdge; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(...P.p(S.barrelLeft, S.barrelBottom)); ctx.lineTo(...P.p(merkez - 3, S.barrelBottom + 12));
  ctx.lineTo(...P.p(merkez - 2, S.needleBottom)); ctx.lineTo(...P.p(merkez + 2, S.needleBottom)); ctx.lineTo(...P.p(merkez + 3, S.barrelBottom + 12));
  ctx.lineTo(...P.p(S.barrelRight, S.barrelBottom)); ctx.closePath();
  ctx.fillStyle = R.liquid; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  ctx.lineWidth = 3.5; ctx.strokeRect(bx, by, bw, bh);
  const yari = (S.barrelRight - S.barrelLeft) / 2;
  for (const n of SIRINGA_NOKTALARI) {
    const q = noktaKonumu(n, d.clock), c = P.p(merkez + yari * q[0], pistonY + (sivUst - pistonY) * q[1]);
    disk(ctx, c[0], c[1], 3 * P.s, R.air, 0.9);
  }
  const px = P.p(S.barrelLeft + 2, 0)[0], py = P.p(0, pistonY - 8)[1], pw = P.len(S.barrelRight - S.barrelLeft - 4), ph = P.len(8);
  ctx.fillStyle = R.rubber; ctx.fillRect(px, py, pw, ph); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.strokeRect(px, py, pw, ph);
  ctx.beginPath(); ctx.moveTo(...P.p(merkez, pistonY - 8)); ctx.lineTo(...P.p(merkez, pistonY - 24));
  ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(...P.p(S.barrelLeft, pistonY - 24)); ctx.lineTo(...P.p(S.barrelRight, pistonY - 24));
  ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
  if (!(oklar > 0.003)) return;
  for (const x of S.arrowXs) { const uc = sisSeviye - 4; okCiz(ctx, P, [x, uc - OK_BOYU * oklar], [x, uc], R.force); }
  etiket(ctx, "P₀", P.p(S.vialLeft - 22, S.vialRim - 30), "center", R.force);
  okCiz(ctx, P, [merkez, pistonY + 3], [merkez, pistonY + 3 + OK_BOYU * d.syringeInner * oklar], R.accent);
}

function siseCiz(ctx, P, d) {
  const S = SISE, squash = d.bottleSquash, cx = S.centerX(d.bottleDescent), base = S.baseY(cx) + 1, hw = S.hw(squash), height = S.h(squash), top = base - height;
  ctx.beginPath(); ctx.moveTo(...P.p(0, S.summit.y + 20)); ctx.lineTo(...P.p(S.summit.x, S.summit.y));
  ctx.lineTo(...P.p(PANEL_W, S.baseY(PANEL_W))); ctx.lineTo(...P.p(PANEL_W + 20, PANEL_H + 20)); ctx.lineTo(...P.p(0, PANEL_H + 20)); ctx.closePath();
  ctx.fillStyle = R.mountain; ctx.fill();
  ctx.beginPath(); ctx.moveTo(...P.p(0, S.summit.y + 20)); ctx.lineTo(...P.p(S.summit.x, S.summit.y)); ctx.lineTo(...P.p(PANEL_W + 20, S.baseY(PANEL_W + 20)));
  ctx.strokeStyle = R.mountainEdge; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();

  ctx.beginPath(); ctx.moveTo(...P.p(S.summit.x, S.summit.y)); ctx.lineTo(...P.p(S.summit.x, S.summit.y - 26));
  ctx.strokeStyle = R.ink; ctx.lineWidth = 3; ctx.stroke();
  const bayrakUst = S.summit.y - 26;
  ctx.beginPath(); ctx.moveTo(...P.p(S.summit.x, bayrakUst));
  for (let i = 1; i <= 4; i++) { const x = S.summit.x + 5.5 * i; ctx.lineTo(...P.p(x, bayrakUst + 2 * dalga(x * 1.6, d.clock) * i / 4)); }
  for (let i = 4; i >= 1; i--) { const x = S.summit.x + 5.5 * i; ctx.lineTo(...P.p(x, bayrakUst + 11 + 2 * dalga(x * 1.6, d.clock) * i / 4)); }
  ctx.lineTo(...P.p(S.summit.x, bayrakUst + 11)); ctx.closePath();
  ctx.fillStyle = R.flag; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();

  const boyunYari = 0.38 * hw, kirisik = 2.4 * squash;
  const yan = (isaret) => {
    const noktalar = [], govdeUst = top + 17;
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, y = base - (base - govdeUst) * t, x = cx + isaret * (hw - kirisik * (0.5 - 0.5 * Math.cos(2 * Math.PI * 2 * t)));
      noktalar.push(P.p(x, y));
    }
    noktalar.push(P.p(cx + isaret * boyunYari, top + 8)); noktalar.push(P.p(cx + isaret * boyunYari, top));
    return noktalar;
  };
  const sol = yan(-1), sag = yan(1);
  ctx.beginPath(); ctx.moveTo(...sol[0]);
  for (const n of sol.slice(1)) ctx.lineTo(...n);
  for (let i = sag.length - 1; i >= 0; i--) ctx.lineTo(...sag[i]);
  ctx.closePath();
  ctx.fillStyle = alfaRenk(R.plastic, 0.85); ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.stroke();

  const kapak = yumusat(d.bottleCap);
  if (kapak > 0.003) {
    ctx.save(); ctx.globalAlpha = kapak;
    const kaldir = 18 * (1 - kapak);
    yuvarlakDikdortgen(ctx, P.p(cx - boyunYari - 2.5, 0)[0], P.p(0, top - 6 - kaldir)[1], P.len(2 * boyunYari + 5), P.len(7), 2);
    ctx.fillStyle = R.cap; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  const oklar = yumusat(d.bottleArrows);
  if (!(oklar > 0.003)) return;
  const y = base - 0.75 * height, boy = OK_BOYU * d.bottleOuter * oklar;
  const solUc = S.leftTip(d.bottleDescent, squash), sagUc = S.rightTip(d.bottleDescent, squash);
  okCiz(ctx, P, [solUc - boy, y], [solUc, y], R.force);
  okCiz(ctx, P, [sagUc + boy, y], [sagUc, y], R.force);
  etiket(ctx, "P₀", P.p(sagUc + boy, y - 22), "center", R.force);
  const ic = OK_BOYU * d.bottleInner * oklar;
  okCiz(ctx, P, [cx, base - 4], [cx, base - 4 - ic], R.accent);
}

function aciklamaCiz(ctx, w, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const ok_ = 30, bosluk = 8, arasi = 28, w1 = gen(ctx, "dış basınç P₀"), w2 = gen(ctx, "iç basınç");
  const toplam = ok_ + bosluk + w1 + arasi + ok_ + bosluk + w2;
  let x = (w - toplam) / 2;
  ok(ctx, x, y, x + ok_, y, { renk: R.force, kalinlik: 4 });
  x += ok_ + bosluk; yz(ctx, "dış basınç P₀", x, y); x += w1 + arasi;
  ok(ctx, x, y, x + ok_, y, { renk: R.accent, kalinlik: 4 });
  x += ok_ + bosluk; yz(ctx, "iç basınç", x, y);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labTop, R.labBottom); ctx.fillRect(0, 0, w, h);
  const kenar = 6, aciklamaH = SATIR + 8, pw = (w - 3 * kenar) / 2, ph = (h - aciklamaH - 3 * kenar) / 2;
  const dikd = (sutun, satir) => ({ x: kenar + sutun * (pw + kenar), y: kenar + satir * (ph + kenar), w: pw, h: ph });
  const ogeler = [
    [dikd(0, 0), d.strawAppear, "Pipet", pipetCiz], [dikd(1, 0), d.suctionAppear, "Vantuz", vantuzCiz],
    [dikd(0, 1), d.syringeAppear, "Şırınga", siringaCiz], [dikd(1, 1), d.bottleAppear, "Şişe", siseCiz],
  ];
  for (const [r, gor, baslik, govde] of ogeler) {
    if (!(gor > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = yumusat(gor);
    kagitKart(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.save();
    yuvarlakDikdortgen(ctx, r.x, r.y, r.w, r.h, 12); ctx.clip();
    govde(ctx, panelYap(r), d);
    ctx.restore();
    yz(ctx, baslik, r.x + 10, r.y + 6 + SATIR / 2, { kalin: true });
    ctx.restore();
  }
  aciklamaCiz(ctx, w, h - 4 - SATIR / 2, yumusat(d.strawAppear));
  ctx.restore();
}

export const model = { durum, PIPET, SIRINGA, SISE };
