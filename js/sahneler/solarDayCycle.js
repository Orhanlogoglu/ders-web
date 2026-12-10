// `solarDayCycle` sahnesi (10. sınıf Enerji, "Enerji Kaynakları"): gökyüzünde yay çizen Güneş, panelli ev ve 24 saatlik güç grafiği.
// Swift: FizikKit/.../Animations/SolarDayCycle.swift (model) + FizikDers/.../Views/Animations/SolarDayCycleView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, parlama, daire, yumusat, alfaRenk, ydDolgu, harita, eksen, nicelik, sayi } from "./_enerji.js";

// ---------- Model (SolarDayCycle.swift) ----------
const ORNEKLER = [[0, 0], [6, 0], [7, 0.3], [8, 0.9], [9, 1.6], [10, 2.3], [11, 2.8], [12, 3.0], [13, 2.8], [14, 2.3], [15, 1.6], [16, 0.9], [17, 0.3], [18, 0], [24, 0]];
function guc(saat) {
  const h = Math.min(Math.max(Number.isFinite(saat) ? saat : 0, 0), 24);
  for (let i = 0; i < ORNEKLER.length - 1; i++) {
    const [ah, ap] = ORNEKLER[i], [bh, bp] = ORNEKLER[i + 1];
    if (h >= ah && h <= bh) return ap + (bp - ap) * ((h - ah) / Math.max(bh - ah, 1e-9));
  }
  return 0;
}
function durum(kare) {
  const setup = kare.ilerleme("setup"), sabah = kare.ilerleme("morning"), ogle = kare.ilerleme("afternoon"), gece = kare.ilerleme("night");
  const h = gece > 0 ? 18 + 6 * gece : ogle > 0 ? 12 + 6 * ogle : 6 + 6 * sabah;
  const gun = h >= 6 && h <= 18 ? Math.sin(Math.PI * (h - 6) / 12) : 0;
  return { setup, saat: h, kW: guc(h), gunduz: gun, geceVurgu: gece };
}

// ---------- Çizim (SolarDayCycleView.swift) ----------
const rgb = (r, g, b) => `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;

function gokVeEv(ctx, x, y, gen, yuk, s, gucR) {
  const d = s.gunduz;
  const ust = rgb(0.14 + 0.36 * d, 0.18 + 0.56 * d, 0.32 + 0.62 * d);
  const alt = rgb(0.24 + 0.64 * d, 0.28 + 0.64 * d, 0.42 + 0.54 * d);
  const gk = ctx.createLinearGradient(0, y, 0, y + yuk);
  gk.addColorStop(0, ust); gk.addColorStop(1, alt);
  ydDolgu(ctx, x, y, gen, yuk, 12, gk);

  const zeminY = y + yuk - 22;
  ydDolgu(ctx, x, zeminY, gen, 22, 6, rgb(0.32 + 0.26 * d, 0.46 + 0.30 * d, 0.32 + 0.18 * d));

  const ortaX = x + gen / 2, rx = gen * 0.40, ry = Math.max(46, yuk - 42);
  if (s.saat >= 6 && s.saat <= 18) {
    const kesir = (s.saat - 6) / 12, aci = Math.PI * (1 - kesir);
    const gx = ortaX + Math.cos(aci) * rx, gy = zeminY - Math.sin(aci) * ry;
    parlama(ctx, gx, gy, 28, "#FFD940", 0.55 + 0.35 * d);
    daire(ctx, gx, gy, 13, rgb(1.0, 0.84, 0.18));
    if (d > 0.12) {
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(ortaX + 12, zeminY - 46);
      ctx.strokeStyle = alfaRenk("#FFEB66", 0.45 * d); ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    }
  } else {
    const ay = [x + gen - 46, y + 30];
    daire(ctx, ay[0], ay[1], 11, rgb(0.95, 0.94, 0.76));
    daire(ctx, ay[0] + 5, ay[1] - 2, 10, ust);
  }

  // Ev
  const evW = 86, evH = 40, ex = ortaX - evW / 2, ey = zeminY - evH;
  ctx.fillStyle = rgb(0.95, 0.93, 0.88); ctx.fillRect(ex, ey, evW, evH);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 1.8; ctx.lineJoin = "miter"; ctx.strokeRect(ex, ey, evW, evH);
  const pencere = d < 0.2 ? rgb(1.0, 0.86, 0.36) : rgb(0.65, 0.80, 0.92);
  for (const dx of [-20, 10]) ydDolgu(ctx, ex + evW / 2 + dx, ey + 12, 14, 14, 2, pencere);
  // Çatı
  ctx.beginPath(); ctx.moveTo(ex - 8, ey); ctx.lineTo(ex + evW / 2, ey - 28); ctx.lineTo(ex + evW + 8, ey); ctx.closePath();
  ctx.fillStyle = rgb(0.72, 0.30, 0.24); ctx.fill();
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 1.8; ctx.stroke();
  // Panel
  ctx.beginPath();
  ctx.moveTo(ex + evW / 2 + 4, ey - 24); ctx.lineTo(ex + evW - 4, ey - 4); ctx.lineTo(ex + evW - 14, ey - 2); ctx.lineTo(ex + evW / 2 - 2, ey - 20); ctx.closePath();
  ctx.fillStyle = alfaRenk(gucR, 0.65 + 0.35 * d); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1.2; ctx.stroke();
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const gunesR = R.ivme, gucR = R.hiz, dogruR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 18;

  const sa = Math.min(Math.max(Math.round(s.saat), 0), 24);
  yaz(ctx, "Saat " + String(sa).padStart(2, "0") + ":00", pad, 8, { renk: R.mürekkep });
  yaz(ctx, "P = " + nicelik(s.kW, "kW", 1), w - pad, 8, { renk: s.kW > 0.05 ? gucR : R.ikincil, bag: [1, 0] });

  katman(ctx, setup, () => {
    const gokX = pad, gokY = 40, gokW = w - 2 * pad, gokH = Math.max(128, h * 0.34);
    gokVeEv(ctx, gokX, gokY, gokW, gokH, s, gucR);

    const kartUst = gokY + gokH + 12, kx = pad, kw = w - 2 * pad, kh = Math.max(h - kartUst - 10, 148);
    kagitKarti(ctx, kx, kartUst, kw, kh, 12);
    const px = kx + 54, py = kartUst + 30, pw = Math.max(kw - 140, 20), ph = Math.max(kh - 56, 20);
    const m = harita([px, py, pw, ph], 0, 25, 0, 3.6);

    if (s.saat > 6.1) {
      const bitis = Math.min(s.saat, 18);
      ctx.beginPath(); ctx.moveTo(...m.p(6, 0));
      for (let k = 0; k <= 40; k++) { const t = 6 + (bitis - 6) * k / 40; ctx.lineTo(...m.p(t, guc(t))); }
      ctx.lineTo(...m.p(bitis, 0)); ctx.closePath();
      ctx.fillStyle = alfaRenk(gunesR, 0.22); ctx.fill();
    }

    eksen(ctx, [px, py + ph], [px + pw, py + ph], R.mürekkep);
    eksen(ctx, [px, py + ph], [px, py], R.mürekkep);
    yaz(ctx, "*P* (kW)", px + 6, py - 4, { renk: gucR, bag: [0, 1] });
    yaz(ctx, "Saat", px + pw + 10, py + ph, { renk: R.mürekkep, kalin: false, bag: [0, 0.5] });
    for (const pv of [1.5, 3.0]) yaz(ctx, sayi(pv, 1), px - 6, m.sy(pv), { renk: R.ikincil, kalin: false, bag: [1, 0.5] });
    for (const hv of [6, 12, 18]) yaz(ctx, sayi(hv, 0), m.sx(hv), py + ph + 4, { renk: R.ikincil, kalin: false, bag: [0.5, 0] });

    ctx.beginPath();
    for (let k = 0; k <= 48; k++) {
      const t = s.saat * k / 48, [cx, cy] = m.p(t, guc(t));
      if (k === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = gucR; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.lineJoin = "miter"; ctx.stroke();
    const [nx, ny] = m.p(s.saat, s.kW);
    daire(ctx, nx, ny, 5, s.kW > 0.05 ? gunesR : R.ikincil);

    if (s.geceVurgu > 0.1) {
      katman(ctx, setup * yumusat(s.geceVurgu), () => yaz(ctx, "Gece: depolama / şebeke", px + pw, py - 4, { renk: dogruR, bag: [1, 1] }));
    }
  });
}

export const model = { guc, durum };
