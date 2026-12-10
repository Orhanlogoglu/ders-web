// `threeWays` sahnesi (9. sınıf Enerji, "Isı Aktarım Yolları", "Bir tencerede üç yol"): iletim kaşıkta, konveksiyon suda, ışıma elde.
// Swift: FizikKit/.../Animations/ThreeWays.swift (model) + FizikDers/.../Views/Animations/ThreeWaysView.swift (çizim).
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok } from "../anim/cizim.js";

// ---------- Model (ThreeWays.swift) ----------
const G = {
  genislik: 585, yukseklik: 395,
  potLeft: 128, potRight: 372, potRim: 168, potBottom: 292, wall: 7, waterSurface: 190,
  stoveTop: 322, stoveBottom: 372, stoveLeft: 110, stoveRight: 390, flameXs: [170, 210, 250, 290, 330],
  spoonTip: { x: 189, y: 270 }, spoonRim: { x: 128, y: 168 }, spoonEnd: { x: 54, y: 44 }, spoonHalfWidth: 4.5, spoonBowl: { halfLength: 14, halfWidth: 8.5 },
  loopOuter: { x0: 214, y0: 198, x1: 358, y1: 277 }, loopOuterRadius: 26, laneOffset: 16,
  rayStart: 384, rayEnd: 448, rayYs: [196, 232, 268], rayWavelength: 22, rayAmplitude: 5, handLeft: 459,
};
const SPOON_LENGTH = Math.hypot(G.spoonEnd.x - G.spoonTip.x, G.spoonEnd.y - G.spoonTip.y);
const SPOON_RIM_FRACTION = Math.hypot(G.spoonRim.x - G.spoonTip.x, G.spoonRim.y - G.spoonTip.y) / SPOON_LENGTH;
const FRONT_REACH = 1.25, FRONT_SOFTNESS = 0.25, FALLOFF = 0.45, ARROW_REVEAL = 0.15, SPOON_SAMPLES = 13;
const ARROW_FRACTIONS = [30, 70, 110].map((d) => SPOON_RIM_FRACTION + d / SPOON_LENGTH);

function spoonHeat(s, front) {
  return sinirla((front - s) / FRONT_SOFTNESS) * (1 - FALLOFF * sinirla(s));
}

function rect(inset) {
  const o = G.loopOuter;
  return { x0: o.x0 + inset, y0: o.y0 + inset, x1: o.x1 - inset, y1: o.y1 - inset, r: Math.max(G.loopOuterRadius - inset, 2) };
}
const TRACK = rect(G.laneOffset);
const LANE = { inner: rect(2 * G.laneOffset), outer: rect(0) };
const perimeter = (q) => 2 * ((q.x1 - q.x0) - 2 * q.r) + 2 * ((q.y1 - q.y0) - 2 * q.r) + 2 * Math.PI * q.r;

/** Dikdörtgen yörüngede u kesrindeki nokta ve gidiş yönü: altta sağa, sağda yukarı, üstte sola, solda aşağı. */
function point(u, q) {
  const r = q.r, w = q.x1 - q.x0 - 2 * r, h = q.y1 - q.y0 - 2 * r, arc = Math.PI * r / 2;
  let s = (u - Math.floor(u)) * perimeter(q);
  if (s < w) return { x: q.x0 + r + s, y: q.y1, dx: 1, dy: 0 };
  s -= w;
  if (s < arc) { const a = Math.PI / 2 - s / r; return { x: q.x1 - r + r * Math.cos(a), y: q.y1 - r + r * Math.sin(a), dx: Math.sin(a), dy: -Math.cos(a) }; }
  s -= arc;
  if (s < h) return { x: q.x1, y: q.y1 - r - s, dx: 0, dy: -1 };
  s -= h;
  if (s < arc) { const a = -s / r; return { x: q.x1 - r + r * Math.cos(a), y: q.y0 + r + r * Math.sin(a), dx: Math.sin(a), dy: -Math.cos(a) }; }
  s -= arc;
  if (s < w) return { x: q.x1 - r - s, y: q.y0, dx: -1, dy: 0 };
  s -= w;
  if (s < arc) { const a = -Math.PI / 2 - s / r; return { x: q.x0 + r + r * Math.cos(a), y: q.y0 + r + r * Math.sin(a), dx: Math.sin(a), dy: -Math.cos(a) }; }
  s -= arc;
  if (s < h) return { x: q.x0, y: q.y0 + r + s, dx: 0, dy: 1 };
  s -= h;
  const a = Math.PI - s / r;
  return { x: q.x0 + r + r * Math.cos(a), y: q.y1 - r + r * Math.sin(a), dx: Math.sin(a), dy: -Math.cos(a) };
}
const ARROW_US = (() => {
  const q = TRACK, p = perimeter(q), w = q.x1 - q.x0 - 2 * q.r, h = q.y1 - q.y0 - 2 * q.r, arc = Math.PI * q.r / 2;
  return [w / 2, w + arc + h / 2, w + arc + h + arc + w / 2, w + arc + h + arc + w + arc + h / 2].map((x) => x / p);
})();

const FLOW_ARROW_LENGTH = 22, FLOW_ARROW_WIDTH = 3, PARTICLE_RADIUS = 5, LOOP_PERIOD = 6;
function loopHeat(u) {
  const f = u - Math.floor(u);
  if (f < 0.28) return f / 0.28;
  if (f < 0.5) return 1;
  if (f < 0.78) return 1 - (f - 0.5) / 0.28;
  return 0;
}
const INNER_STARTS = [0, 1, 2, 3, 4].map((i) => 0.03 + i / 5), OUTER_STARTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 0.07 + i / 8);
function parcaciklar(saat) {
  const liste = [];
  for (const [sarit, baslar] of [["inner", INNER_STARTS], ["outer", OUTER_STARTS]]) {
    for (const bas of baslar) {
      const u = bas + saat / LOOP_PERIOD, f = u - Math.floor(u), p = point(f, LANE[sarit]);
      liste.push({ x: p.x, y: p.y, isi: loopHeat(f) });
    }
  }
  return liste;
}
const FLAME_HERTZ = [1.3, 1.7, 1.1, 1.9, 1.5], FLAME_PHASES = [0.0, 0.31, 0.57, 0.12, 0.78];
const flicker = (saat) => FLAME_HERTZ.map((hz, i) => 0.85 + 0.15 * Math.sin(2 * Math.PI * (hz * saat + FLAME_PHASES[i])));
const RAY_PERIOD = 1.2;
const rayPhase = (saat) => { const f = saat / RAY_PERIOD; return 2 * Math.PI * (f - Math.floor(f)); };

/** ThreeWays.state(frame, ambient:) */
function durum(kare, ortam) {
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const saat = ortam ?? zaman;
  const kurulum = kare.ilerleme("setup"), iletim = kare.ilerleme("conduction"), konv = kare.ilerleme("convection"),
    isima = kare.ilerleme("radiation"), birlikte = kare.ilerleme("together");
  const cephe = FRONT_REACH * iletim;
  return {
    zaman, ocak: pencere(kurulum, 0, 0.3), tencere: pencere(kurulum, 0.1, 0.5), su: pencere(kurulum, 0.3, 0.7),
    alev: pencere(kurulum, 0.5, 0.9), kasik: pencere(kurulum, 0.55, 1), cephe,
    kasikIsi: Array.from({ length: SPOON_SAMPLES }, (_, i) => spoonHeat(i / (SPOON_SAMPLES - 1), cephe)),
    iletimOklari: ARROW_FRACTIONS.map((s) => pencere(cephe, s, s + ARROW_REVEAL)),
    iletimAdi: pencere(iletim, 0.1, 0.4), iletimNotu: pencere(iletim, 0.6, 0.95),
    akis: pencere(konv, 0.1, 0.4), parcacikAlfa: pencere(konv, 0, 0.2), suSicakligi: pencere(konv, 0.2, 1),
    konvAdi: pencere(konv, 0.15, 0.4), konvNotu: pencere(konv, 0.6, 0.95),
    el: pencere(isima, 0, 0.4), isinlar: pencere(isima, 0.25, 0.55), elIsinma: pencere(isima, 0.3, 1),
    isimaAdi: pencere(isima, 0.4, 0.65), isimaNotu: pencere(isima, 0.7, 0.95),
    birlikteNotu: pencere(birlikte, 0, 0.4),
    titreme: flicker(saat), parcaciklar: parcaciklar(saat), isinFazi: rayPhase(saat),
  };
}

// ---------- Çizim (ThreeWaysView.swift) ----------
const YOL_RENK = { iletim: "#6D28D9", konveksiyon: "#15803D", isima: "#C2410C" };
const R = { ink: "#2A313B", labUst: "#F5F6F7", labAlt: "#E7E9EC", celik: "#B7BEC6", sicak: "#E0502A", soguk: "#3B82C4",
  ocakUst: "#4C545E", ocakAlt: "#262B31", ocakKenar: "#15181C", tekerlek: "#15181C", hub: "#8D959E" };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function karisim(a, b, t) {
  t = sinirla(t);
  const k = (v, s) => (v >> s) & 255;
  const c = (s) => Math.round(k(a, s) * (1 - t) + k(b, s) * t);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}
const hex = (n) => `#${n.toString(16).padStart(6, "0")}`;
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function yz(ctx, metin, x, y, renk, agirlik, hiza) {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}

function ocakCiz(ctx, d) {
  const a = yumusat(d.ocak); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const sol = G.stoveLeft, sag = G.stoveRight, ust = G.stoveTop, alt = G.stoveBottom;
  yumusakGolge(ctx, (sol + sag) / 2, alt + 4, sag - sol + 10, 10, 0.25);
  yuvarlakDikdortgen(ctx, sol, ust, sag - sol, alt - ust, 5); ctx.fillStyle = dikeyGrad(ctx, ust, alt, R.ocakUst, R.ocakAlt); ctx.fill();
  ctx.strokeStyle = R.ocakKenar; ctx.lineWidth = 1; ctx.stroke();
  yuvarlakDikdortgen(ctx, sol, ust, sag - sol, 8, 3); ctx.fillStyle = R.tekerlek; ctx.fill();
  for (const x of [170, 250, 330]) { daire(ctx, x, 352, 7); ctx.fillStyle = R.hub; ctx.fill(); ctx.strokeStyle = R.tekerlek; ctx.lineWidth = 1.2; ctx.stroke(); }
  for (const x of [138, 352]) { ctx.fillStyle = R.tekerlek; ctx.fillRect(x, G.potBottom, 10, ust - G.potBottom); }
  ctx.restore();
}

function alevCiz(ctx, d) {
  const a = yumusat(d.alev) * yumusat(d.ocak); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const y0 = G.stoveTop;
  G.flameXs.forEach((x, i) => {
    const h = 28 * d.titreme[i];
    ctx.beginPath(); ctx.moveTo(x - 8, y0); ctx.quadraticCurveTo(x - 9, y0 - h * 0.5, x, y0 - h); ctx.quadraticCurveTo(x + 9, y0 - h * 0.5, x + 8, y0); ctx.closePath();
    ctx.fillStyle = karisim(0xF97316, 0xEA580C, 0.3); ctx.fill();
    const ih = h * 0.55;
    ctx.beginPath(); ctx.moveTo(x - 4.5, y0); ctx.quadraticCurveTo(x - 5, y0 - ih * 0.5, x, y0 - ih); ctx.quadraticCurveTo(x + 5, y0 - ih * 0.5, x + 4.5, y0); ctx.closePath();
    ctx.fillStyle = karisim(0xFDE047, 0xFBBF24, 0.4); ctx.fill();
  });
  ctx.restore();
}

function yuvarlakKutuYolu(ctx, x, y, w, h, ust, alt) {
  const r = x + w, b = y + h;
  ctx.beginPath(); ctx.moveTo(x + ust, y); ctx.lineTo(r - ust, y); ctx.quadraticCurveTo(r, y, r, y + ust);
  ctx.lineTo(r, b - alt); ctx.quadraticCurveTo(r, b, r - alt, b); ctx.lineTo(x + alt, b); ctx.quadraticCurveTo(x, b, x, b - alt);
  ctx.lineTo(x, y + ust); ctx.quadraticCurveTo(x, y, x + ust, y); ctx.closePath();
}

function tencereCiz(ctx, d) {
  const a = yumusat(d.tencere); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const ox = G.potLeft, oy = G.potRim, ow = G.potRight - G.potLeft, oh = G.potBottom - G.potRim;
  yumusakGolge(ctx, (G.potLeft + G.potRight) / 2, G.potBottom + 3, 250, 8, 0.18);
  yuvarlakKutuYolu(ctx, ox, oy, ow, oh, 3, 14);
  const gk = ctx.createLinearGradient(G.potLeft, 0, G.potRight, 0); gk.addColorStop(0, "#D5DADF"); gk.addColorStop(1, "#9AA3AD");
  ctx.fillStyle = gk; ctx.fill();
  const ix = G.potLeft + G.wall, iy = G.potRim + G.wall, iw = ow - 2 * G.wall, ih = oh - 2 * G.wall;
  yuvarlakKutuYolu(ctx, ix, iy, iw, ih, 1, 8); ctx.fillStyle = "#EEF1F4"; ctx.fill();
  const suA = yumusat(d.su);
  if (suA > 0.003) {
    ctx.save(); ctx.globalAlpha = a * suA;
    yuvarlakKutuYolu(ctx, ix, iy, iw, ih, 1, 8); ctx.clip();
    const sy = G.waterSurface, sh = iy + ih - sy;
    ctx.fillStyle = dikeyGrad(ctx, sy, sy + sh, "#D3E6F6", "#A7C9E8"); ctx.fillRect(ix, sy, iw, sh);
    const ust = 0.14 * d.suSicakligi;
    ctx.fillStyle = dikeyGrad(ctx, sy, sy + sh, alfaRenk("#F08A5D", ust), alfaRenk("#F08A5D", 0.14)); ctx.fillRect(ix, sy, iw, sh);
    ctx.beginPath(); ctx.moveTo(ix, sy); ctx.lineTo(ix + iw, sy); ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }
  yuvarlakKutuYolu(ctx, ix, iy, iw, ih, 1, 8); ctx.strokeStyle = alfaRenk(R.ink, 0.55); ctx.lineWidth = 1; ctx.stroke();
  yuvarlakKutuYolu(ctx, ox, oy, ow, oh, 3, 14); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();
}

function akisCiz(ctx, d) {
  const akis = yumusat(d.akis);
  if (akis > 0.003) {
    ctx.save(); ctx.globalAlpha = akis;
    ctx.beginPath();
    for (let k = 0; k <= 160; k++) { const p = point(k / 160, TRACK); if (k === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }
    ctx.closePath(); ctx.strokeStyle = alfaRenk(YOL_RENK.konveksiyon, 0.35); ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    const yarim = FLOW_ARROW_LENGTH / 2;
    for (const u of ARROW_US) {
      const c = point(u, TRACK);
      ok(ctx, c.x - c.dx * yarim, c.y - c.dy * yarim, c.x + c.dx * yarim, c.y + c.dy * yarim, { renk: YOL_RENK.konveksiyon, kalinlik: FLOW_ARROW_WIDTH });
    }
    ctx.restore();
  }
  const alfa = yumusat(d.parcacikAlfa) * yumusat(d.su); if (!(alfa > 0.003)) return;
  ctx.save(); ctx.globalAlpha = alfa;
  for (const p of d.parcaciklar) {
    daire(ctx, p.x, p.y, PARTICLE_RADIUS); ctx.fillStyle = karisim(0x3B82C4, 0xE0502A, p.isi); ctx.fill();
    ctx.strokeStyle = alfaRenk(R.ink, 0.8); ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
}

function isiDegeri(ornekler, s) {
  if (ornekler.length < 2) return ornekler[0] ?? 0;
  const x = sinirla(s) * (ornekler.length - 1), i = Math.min(Math.trunc(x), ornekler.length - 2), f = x - i;
  return ornekler[i] * (1 - f) + ornekler[i + 1] * f;
}

function kasikCiz(ctx, d) {
  const a = yumusat(d.kasik); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const tip = G.spoonTip, end = G.spoonEnd, uz = SPOON_LENGTH, ux = (end.x - tip.x) / uz, uy = (end.y - tip.y) / uz;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(end.x, end.y);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2 * G.spoonHalfWidth + 3; ctx.lineCap = "round"; ctx.stroke();
  const parca = 28;
  for (let k = 0; k < parca; k++) {
    const s0 = k / parca, s1 = (k + 1) / parca;
    ctx.beginPath(); ctx.moveTo(tip.x + (end.x - tip.x) * s0, tip.y + (end.y - tip.y) * s0);
    ctx.lineTo(tip.x + (end.x - tip.x) * (s1 + 0.004), tip.y + (end.y - tip.y) * (s1 + 0.004));
    ctx.strokeStyle = karisim(0xB7BEC6, 0xE0502A, isiDegeri(d.kasikIsi, (s0 + s1) / 2)); ctx.lineWidth = 2 * G.spoonHalfWidth; ctx.lineCap = "butt"; ctx.stroke();
  }
  ctx.save();
  ctx.translate(tip.x + ux * (G.spoonBowl.halfLength - 2), tip.y + uy * (G.spoonBowl.halfLength - 2)); ctx.rotate(Math.atan2(uy, ux));
  ctx.beginPath(); ctx.ellipse(0, 0, G.spoonBowl.halfLength, G.spoonBowl.halfWidth, 0, 0, Math.PI * 2);
  ctx.fillStyle = karisim(0xB7BEC6, 0xE0502A, isiDegeri(d.kasikIsi, 0.03)); ctx.fill();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore(); ctx.restore();
}

function iletimOklariCiz(ctx, d) {
  const tip = G.spoonTip, end = G.spoonEnd, uz = SPOON_LENGTH, ux = (end.x - tip.x) / uz, uy = (end.y - tip.y) / uz;
  const nx = -uy, ny = ux, yan = 19, rim = G.spoonRim;
  [30, 70, 110].forEach((mesafe, i) => {
    const a = yumusat(d.iletimOklari[i]); if (!(a > 0.003)) return;
    const cx = rim.x + ux * mesafe + nx * yan, cy = rim.y + uy * mesafe + ny * yan;
    ctx.save(); ctx.globalAlpha = a;
    ok(ctx, cx - ux * 14, cy - uy * 14, cx + ux * 14, cy + uy * 14, { renk: YOL_RENK.iletim, kalinlik: 3 });
    ctx.restore();
  });
}

function isinCiz(ctx, d) {
  const a = yumusat(d.isinlar); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const bas = 13;
  for (const y of G.rayYs) {
    const x0 = G.rayStart, x1 = G.rayEnd - bas + 2;
    ctx.beginPath();
    let ilk = true;
    for (let x = x0; x <= x1; x += 1) {
      const zarf = Math.min((x - x0) / 12, 1), dy = G.rayAmplitude * zarf * Math.sin(2 * Math.PI * (x - x0) / G.rayWavelength - d.isinFazi);
      if (ilk) { ctx.moveTo(x, y + dy); ilk = false; } else ctx.lineTo(x, y + dy);
    }
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = YOL_RENK.isima; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(G.rayEnd, y); ctx.lineTo(G.rayEnd - bas, y - 8); ctx.lineTo(G.rayEnd - bas, y + 8); ctx.closePath();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = YOL_RENK.isima; ctx.fill();
  }
  ctx.restore();
}

function elCiz(ctx, d) {
  const gorun = yumusat(d.el); if (!(gorun > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gorun; ctx.translate((1 - gorun) * 60, 0);
  const isinma = sinirla(d.elIsinma);
  if (isinma > 0.003) {
    const gr = ctx.createRadialGradient(520, 222, 0, 520, 222, 74);
    gr.addColorStop(0, alfaRenk(YOL_RENK.isima, 0.5 * yumusat(isinma))); gr.addColorStop(1, alfaRenk(YOL_RENK.isima, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(520, 222, 74, 0, Math.PI * 2); ctx.fill();
  }
  const m = 0.85 * yumusat(isinma);
  const g = ctx.createLinearGradient(0, 150, 0, 330);
  g.addColorStop(0, karisim(0x3B4450, 0xC24A2E, m)); g.addColorStop(1, karisim(0x20262D, 0xA23615, m));
  yuvarlakDikdortgen(ctx, 500, 250, 42, 150, 10); ctx.fillStyle = g; ctx.fill();
  yuvarlakDikdortgen(ctx, 496, 318, 50, 90, 6); ctx.fillStyle = "#5D6B7A"; ctx.fill();
  yuvarlakDikdortgen(ctx, 492, 200, 58, 62, 14); ctx.fillStyle = g; ctx.fill();
  [160, 152, 158, 170].forEach((y, k) => { yuvarlakDikdortgen(ctx, 493 + k * 14.5, y, 12.5, 214 - y, 6); ctx.fillStyle = g; ctx.fill(); });
  ctx.beginPath(); ctx.moveTo(500, 242); ctx.lineTo(466, 214); ctx.strokeStyle = g; ctx.lineWidth = 15; ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}

function etiketlerCiz(ctx, d) {
  const ogeler = [
    ["iletim", "iletim", "madde akmaz", 104, 26, "left", d.iletimAdi, d.iletimNotu],
    ["konveksiyon", "konveksiyon", "akışkan akar", 250, 118, "center", d.konvAdi, d.konvNotu],
    ["isima", "ışıma", "araya madde gerekmez", 574, 84, "right", d.isimaAdi, d.isimaNotu],
  ];
  for (const [yol, ad, not, x, y, hiza, adA, notA] of ogeler) {
    const t = yumusat(adA), n = yumusat(notA);
    if (t > 0.003) { ctx.save(); ctx.globalAlpha = t; yz(ctx, ad, x, y, YOL_RENK[yol], "700", hiza); ctx.restore(); }
    if (n > 0.003) { ctx.save(); ctx.globalAlpha = n; yz(ctx, not, x, y + 26, R.ink, "500", hiza); ctx.restore(); }
  }
  const b = yumusat(d.birlikteNotu);
  if (b > 0.003) { ctx.save(); ctx.globalAlpha = b; yz(ctx, "Üçü birlikte", 400, 24, R.ink, "700", "center"); ctx.restore(); }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const olcek = Math.max(Math.min(w / G.genislik, h / G.yukseklik), 0.1);
  ctx.translate((w - G.genislik * olcek) / 2, (h - G.yukseklik * olcek) / 2); ctx.scale(olcek, olcek);
  ocakCiz(ctx, d); alevCiz(ctx, d); tencereCiz(ctx, d); akisCiz(ctx, d); isinCiz(ctx, d); elCiz(ctx, d); kasikCiz(ctx, d); iletimOklariCiz(ctx, d);
  ctx.restore();
  ctx.save();
  ctx.translate((w - G.genislik * olcek) / 2, (h - G.yukseklik * olcek) / 2); // etiketler ölçeklenmez; 585×395'te olcek = 1
  etiketlerCiz(ctx, d);
  ctx.restore();
}

// Sınama için (konsol): ThreeWaysTests ile karşılaştırılır.
export const model = { spoonHeat, point, perimeter, ARROW_US, ARROW_FRACTIONS, SPOON_LENGTH, SPOON_RIM_FRACTION, loopHeat, parcaciklar, TRACK, durum };
