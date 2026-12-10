// `chargeCurrentGraphs` sahnesi (10. sınıf Elektrik, Elektrik Akımı): tel kesitinden sola sürüklenen elektronlar, sağa akım oku;
// altta eş zamanlı q–t (eğim = 3 A) ve I–t (alan = 12 C) grafikleri.
// Swift: FizikKit/.../Animations/ChargeCurrentGraphs.swift (model) + .../Views/Animations/ChargeCurrentGraphsView.swift (çizim).
import { yumusat } from "../anim/cizim.js";
import { R, nicelik, kalin, duz, kat, labZemini, kagitKarti, dik, daire, golgeliTop, cizgi, kutu, eslem, eksenler, ok, alfaRenk } from "./_elektrik.js";

// ---------- Model (ChargeCurrentGraphs.swift) ----------
const QT_SURE = 10, QT_AKIM = 3, IT_SURE = 6, IT_AKIM = 2;
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const yukQT = (t) => QT_AKIM * sinir(Number.isFinite(t) ? t : 0, 0, QT_SURE);
const yukIT = (t) => IT_AKIM * sinir(Number.isFinite(t) ? t : 0, 0, IT_SURE);

function durum(kare) {
  const setup = kare.ilerleme("setup"), flow = kare.ilerleme("qtFlow"), slope = kare.ilerleme("qtSlope"), area = kare.ilerleme("itArea");
  const qtT = QT_SURE * flow, itT = IT_SURE * area;
  return { setup, qtT, qtQ: yukQT(qtT), egim: slope, itT, itQ: yukIT(itT), suruklenme: flow * 4 + area * 3 };
}

// ---------- Çizim (ChargeCurrentGraphsView.swift) ----------
const eRenk = R.hiz, akimRenk = R.ivme, okRenk = R.dogru;

function qtKarti(ctx, kart, d) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 44, kart.minY + 30, Math.max(kart.w - 58, 20), Math.max(kart.h - 86, 20));
  const m = eslem(plot, [0, 11], [0, 34]);
  eksenler(ctx, plot);
  kalin(ctx, "*q* (C)", plot.minX + 6, plot.minY - 4, "bl", eRenk);
  duz(ctx, "*t* (s)", plot.maxX, kart.maxY - 4, "br", R.murekkep);
  duz(ctx, "30", plot.minX - 6, m.sy(30), "r", R.ikincil);
  duz(ctx, "10", m.sx(10), plot.maxY + 4, "t", R.ikincil);

  if (d.qtT > 0.05) {
    cizgi(ctx, [m.p(0, 0), m.p(d.qtT, d.qtQ)], eRenk, 3.4, { uc: "round" });
    daire(ctx, ...m.p(d.qtT, d.qtQ), 5, eRenk);
  }
  if (d.egim > 0.05) {
    kat(ctx, yumusat(d.egim), () => {
      ctx.beginPath(); ctx.moveTo(...m.p(4, 12)); ctx.lineTo(...m.p(8, 12)); ctx.lineTo(...m.p(8, 24)); ctx.closePath();
      ctx.fillStyle = alfaRenk(akimRenk, 0.24); ctx.fill();
      ctx.strokeStyle = akimRenk; ctx.lineWidth = 2; ctx.stroke();
      kalin(ctx, "eğim = 3 A", plot.minX + 8, plot.minY + 12, "tl", akimRenk);
    });
  }
}

function itKarti(ctx, kart, d) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 44, kart.minY + 30, Math.max(kart.w - 58, 20), Math.max(kart.h - 86, 20));
  const m = eslem(plot, [0, 6.6], [0, 3.2]);

  if (d.itT > 0.05) {
    const x0 = m.sx(0), x1 = m.sx(d.itT), yUst = m.sy(2), yAlt = m.sy(0);
    const alan = dik(x0, yUst, Math.max(x1 - x0, 0), Math.max(yAlt - yUst, 0));
    ctx.fillStyle = alfaRenk(eRenk, 0.20); ctx.fillRect(alan.x, alan.y, alan.w, alan.h);
    if (d.itT > 4.2) kalin(ctx, "12 C", alan.midX, alan.midY, "c", eRenk);
  }
  eksenler(ctx, plot);
  kalin(ctx, "*I* (A)", plot.minX + 6, plot.minY - 4, "bl", akimRenk);
  duz(ctx, "*t* (s)", plot.maxX, kart.maxY - 4, "br", R.murekkep);
  duz(ctx, "2", plot.minX - 6, m.sy(2), "r", R.ikincil);
  duz(ctx, "6", m.sx(6), plot.maxY + 4, "t", R.ikincil);

  if (d.itT > 0.05) {
    cizgi(ctx, [m.p(0, 2), m.p(d.itT, 2)], akimRenk, 3.4, { uc: "round" });
    daire(ctx, ...m.p(d.itT, 2), 5, akimRenk);
  }
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 18;

  kalin(ctx, "Elektronlar ←  ·  Akım I →", pad, 8, "tl", R.murekkep);
  const qAktif = d.itT > 0.05 ? d.itQ : d.qtQ;
  kalin(ctx, "q = " + nicelik(Math.round(qAktif), "C", 0), w - pad, 8, "tr", eRenk);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst: bakır tel kesiti ve sürüklenen elektronlar.
  const tel = dik(pad + 14, 52, w - 2 * pad - 28, 52);
  const g = ctx.createLinearGradient(0, tel.minY, 0, tel.maxY);
  g.addColorStop(0, "rgb(230,173,128)"); g.addColorStop(0.5, "rgb(199,128,87)"); g.addColorStop(1, "rgb(224,163,117)");
  kutu(ctx, tel, 24, { dolgu: g });
  kutu(ctx, tel, 24, { cizgiRenk: alfaRenk(R.murekkep, 0.65), kalinlik: 1.8 });

  // Kesit düzlemi (ortada parlak yeşil çizgi).
  cizgi(ctx, [[tel.midX, tel.minY - 6], [tel.midX, tel.maxY + 6]], okRenk, 3, { kesik: [6, 4] });

  // Sola sürüklenen elektronlar.
  const adet = 7;
  for (let i = 0; i < adet; i++) {
    const ham = (i / adet - d.suruklenme * 0.25) % 1;
    const kes = ham < 0 ? ham + 1 : ham;
    const ex = tel.minX + 20 + kes * Math.max(tel.w - 40, 20);
    const ey = tel.midY + (i % 2 === 0 ? -9 : 9);
    golgeliTop(ctx, ex, ey, 6.5, eRenk);
  }

  // Sağa doğru akım oku I.
  ok(ctx, tel.midX - 42, tel.maxY + 20, tel.midX + 46, tel.maxY + 20, akimRenk, 3.5);
  kalin(ctx, "*I*", tel.midX + 54, tel.maxY + 20, "l", akimRenk);

  // Alt iki kart.
  const kartUst = tel.maxY + 42, kartH = Math.max(h - kartUst - 10, 140), ara = 12;
  const kartW = (w - 2 * pad - ara) * 0.5;
  qtKarti(ctx, dik(pad, kartUst, kartW, kartH), d);
  itKarti(ctx, dik(pad + kartW + ara, kartUst, kartW, kartH), d);
  ctx.restore();
}

export const model = { durum, yukQT, yukIT };
