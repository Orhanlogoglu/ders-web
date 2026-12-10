// `varyingCurrentCharge` sahnesi (10. sınıf Elektrik, Elektrik Akımı): oyuncak motorun akımı 0–4 s'de 0 → 4 A artar (üçgen alan 8 C),
// 4–8 s'de 4 A sabit kalır (dikdörtgen alan 16 C); toplam q = 24 C.
// Swift: FizikKit/.../Animations/VaryingCurrentCharge.swift (model) + .../Views/Animations/VaryingCurrentChargeView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, kat, labZemini, kagitKarti, dik, daire, cizgi, kutu, eslem, eksenler, alfaRenk } from "./_elektrik.js";

// ---------- Model (VaryingCurrentCharge.swift) ----------
const RAMPA_SONU = 4, TOPLAM_SURE = 8, TEPE_AKIM = 4;
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
function akim(t) {
  const s = sinir(Number.isFinite(t) ? t : 0, 0, TOPLAM_SURE);
  return s <= RAMPA_SONU ? TEPE_AKIM * s / RAMPA_SONU : TEPE_AKIM;
}
function yuk(t) {
  const s = sinir(Number.isFinite(t) ? t : 0, 0, TOPLAM_SURE);
  return s <= RAMPA_SONU ? 0.5 * akim(s) * s : 8 + TEPE_AKIM * (s - RAMPA_SONU);
}
function durum(kare) {
  const setup = kare.ilerleme("setup"), ramp = kare.ilerleme("rampUp"), steady = kare.ilerleme("steady"), tot = kare.ilerleme("total");
  const t = steady > 0 ? RAMPA_SONU + (TOPLAM_SURE - RAMPA_SONU) * steady : RAMPA_SONU * ramp;
  const q = yuk(t);
  return { setup, t, akim: akim(t), yuk: q, rotor: q * 0.65, toplamVurgu: tot };
}

// ---------- Çizim (VaryingCurrentChargeView.swift) ----------
const akimRenk = R.ivme, qRenk = R.hiz, okRenk = R.dogru;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  kalin(ctx, "I = " + nicelik(d.akim, "A", 1), pad, 8, "tl", akimRenk);
  kalin(ctx, "q = " + nicelik(d.yuk, "C", 1), w - pad, 8, "tr", qRenk);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst şerit: solda motor, sağda ibreli ampermetre.
  const ustH = 112, ustY = 40;
  const motorKart = dik(pad, ustY, (w - 2 * pad - 12) * 0.56, ustH);
  const olcerKart = dik(motorKart.maxX + 12, ustY, w - 2 * pad - motorKart.w - 12, ustH);

  kagitKarti(ctx, motorKart, 12);
  const mx = motorKart.midX, my = motorKart.midY;
  const govde = dik(mx - 54, my - 20, 46, 40);
  kutu(ctx, govde, 6, { dolgu: R.celikAlt });
  kutu(ctx, govde, 6, { cizgiRenk: R.murekkep, kalinlik: 1.8 });
  kalin(ctx, "M", govde.midX, govde.midY, "c", "#FFFFFF");

  const hub = [mx + 28, my];
  cizgi(ctx, [[govde.maxX, my], hub], R.murekkep, 4);
  for (let k = 0; k < 3; k++) {
    const aci = d.rotor + k * (2 * Math.PI / 3);
    cizgi(ctx, [hub, [hub[0] + Math.cos(aci) * 30, hub[1] + Math.sin(aci) * 30]], qRenk, 7, { uc: "round" });
  }
  daire(ctx, hub[0], hub[1], 6, R.murekkep);

  // Sağda canlı ampermetre.
  kagitKarti(ctx, olcerKart, 12);
  const cx = olcerKart.midX, cy = olcerKart.maxY - 54;
  const yr = Math.min(olcerKart.w * 0.36, 44);
  ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 7;
  ctx.strokeStyle = alfaRenk(R.demirKenar, 0.45);
  ctx.beginPath(); ctx.arc(cx, cy, yr, Math.PI, 2 * Math.PI, false); ctx.stroke();
  const oran = Math.min(Math.max(d.akim / 5, 0), 1);
  const aci = 180 - 180 * oran;
  // Swift'te etkin yay `startAngle: 180°, endAngle: deg, clockwise: false` ile üst yarıdan fazlasını (aşağı sağa taşan) çizer;
  // burada niyet edilen yay: 180°'den ibre açısına kadar üst yarıdan.
  if (oran > 0) { ctx.strokeStyle = akimRenk; ctx.beginPath(); ctx.arc(cx, cy, yr, Math.PI, 2 * Math.PI - aci * Math.PI / 180, false); ctx.stroke(); }
  ctx.restore();
  const rad = aci * Math.PI / 180;
  cizgi(ctx, [[cx, cy], [cx + Math.cos(rad) * (yr - 5), cy - Math.sin(rad) * (yr - 5)]], R.murekkep, 3, { uc: "round" });
  daire(ctx, cx, cy, 4.5, R.murekkep);
  duz(ctx, "Ampermetre", olcerKart.midX, olcerKart.maxY - 3, "b", R.ikincil);

  // Alt kart: I–t grafiği.
  const kartUst = ustY + ustH + 12;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 150));
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 52, kart.minY + 30, Math.max(kart.w - 130, 20), Math.max(kart.h - 56, 20));
  const m = eslem(plot, [0, 8.6], [0, 5]);

  if (d.t > 0.05) {
    const t1 = Math.min(d.t, 4);
    ctx.beginPath(); ctx.moveTo(...m.p(0, 0)); ctx.lineTo(...m.p(t1, akim(t1))); ctx.lineTo(...m.p(t1, 0)); ctx.closePath();
    ctx.fillStyle = alfaRenk(qRenk, 0.22); ctx.fill();
    if (t1 > 3) kalin(ctx, "8 C", ...m.p(2.7, 1.2), "c", qRenk);

    if (d.t > 4.05) {
      const x0 = m.sx(4), x1 = m.sx(d.t), yUst = m.sy(4), yAlt = m.sy(0);
      const alan = dik(x0, yUst, Math.max(x1 - x0, 0), Math.max(yAlt - yUst, 0));
      ctx.fillStyle = alfaRenk(okRenk, 0.22); ctx.fillRect(alan.x, alan.y, alan.w, alan.h);
      if (d.t > 6.2) kalin(ctx, "16 C", alan.midX, alan.midY, "c", okRenk);
    }
  }

  eksenler(ctx, plot);
  kalin(ctx, "*I* (A)", plot.minX + 6, plot.minY - 4, "bl", akimRenk);
  duz(ctx, "*t* (s)", plot.maxX + 12, plot.maxY, "l", R.murekkep);
  duz(ctx, "4", plot.minX - 6, m.sy(4), "r", R.ikincil);
  for (const tv of [4, 8]) duz(ctx, sayi(tv, 0), m.sx(tv), plot.maxY + 4, "t", R.ikincil);

  if (d.t > 0.05) {
    const yol = [m.p(0, 0)];
    if (d.t <= 4) yol.push(m.p(d.t, d.akim)); else { yol.push(m.p(4, 4)); yol.push(m.p(d.t, 4)); }
    cizgi(ctx, yol, akimRenk, 3.4, { uc: "round", birlesim: "round" });
    daire(ctx, ...m.p(d.t, d.akim), 5, akimRenk);
  }

  if (d.toplamVurgu > 0.05) {
    kat(ctx, yumusat(d.toplamVurgu), () => kalin(ctx, "8 + 16 = 24 C", plot.maxX, plot.minY - 4, "br", okRenk));
  }
  ctx.restore();
}

export const model = { akim, yuk, durum };
