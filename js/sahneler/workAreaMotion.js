// `workAreaMotion` sahnesi (10. sınıf Enerji, "İş, Enerji ve Güç"): koridorda ilerleyen kargo robotu ve F–x grafiğinin altındaki alan (iş).
// Swift: FizikKit/.../Animations/WorkAreaMotion.swift (model) + FizikDers/.../Views/Animations/WorkAreaMotionView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, daire, yumusat, alfaRenk, ydDolgu, ydCizgi, harita, eksen, haleliOk, yumusakGolge, cizgi, nicelik, sayi, yuvarla } from "./_enerji.js";

// ---------- Model (WorkAreaMotion.swift) ----------
const TOPLAM_MESAFE = 10;
const sinirli = (x) => (Number.isFinite(x) ? Math.min(Math.max(x, 0), TOPLAM_MESAFE) : 0);
function kuvvet(x) {
  const k = sinirli(x);
  if (k <= 5) return 40;
  if (k <= 8) return 40 * (8 - k) / 3;
  return -20 * (k - 8) / 2;
}
function is(x) {
  const k = sinirli(x);
  if (k <= 5) return 40 * k;
  if (k <= 8) return 200 + 0.5 * (40 + kuvvet(k)) * (k - 5);
  return 260 + 0.5 * kuvvet(k) * (k - 8);
}
function durum(kare) {
  const setup = kare.ilerleme("setup"), p1 = kare.ilerleme("constantPush"), p2 = kare.ilerleme("fadePush"), p3 = kare.ilerleme("brakePull"), tot = kare.ilerleme("total");
  const x = p3 > 0 ? 8 + 2 * p3 : p2 > 0 ? 5 + 3 * p2 : 5 * p1;
  return { setup, konum: x, kuvvet: p1 > 0 ? kuvvet(x) : 40, is: is(x), toplamVurgu: tot };
}

// ---------- Çizim (WorkAreaMotionView.swift) ----------
function kargoRobotu(ctx, cx, zeminY, vurgu) {
  const w = 56, h = 16;
  yumusakGolge(ctx, cx, zeminY + 1, w, 4, 0.22);
  ydDolgu(ctx, cx - 18, zeminY - h - 26, 36, 22, 3, "rgb(217,171,112)");
  ydCizgi(ctx, cx - 18, zeminY - h - 26, 36, 22, 3, "rgb(143,102,56)", 1.5);
  ydDolgu(ctx, cx - w * 0.5, zeminY - h - 5, w, h, 6, R.cartTop);
  ydDolgu(ctx, cx - w * 0.5 + 6, zeminY - h - 5 + 4, w - 12, 5, 2, vurgu);
  ydCizgi(ctx, cx - w * 0.5, zeminY - h - 5, w, h, 6, R.mürekkep, 1.5);
  for (const dx of [-16, 16]) { daire(ctx, cx + dx, zeminY - 5, 5.5, R.wheel); daire(ctx, cx + dx, zeminY - 5, 2.2, R.hub); }
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const pozR = R.hiz, negR = R.yanlis, dogruR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), padX = 20;

  yaz(ctx, "F = " + nicelik(yuvarla(s.kuvvet), "N", 0), padX, 8, { renk: s.kuvvet < 0 ? negR : pozR });
  yaz(ctx, "W = " + nicelik(yuvarla(s.is), "J", 0), w - padX, 8, { renk: dogruR, bag: [1, 0] });

  katman(ctx, setup, () => {
    const zeminY = Math.max(116, h * 0.30), solX = padX + 34, sagX = w - padX - 34, izW = Math.max(sagX - solX, 20);
    const tx = (m) => solX + (m / TOPLAM_MESAFE) * izW;

    ydDolgu(ctx, padX, zeminY, w - 2 * padX, 10, 4, alfaRenk(R.railBottom, 0.7));
    for (const m of [0, 5, 8, 10]) {
      const x = tx(m);
      cizgi(ctx, [[x, zeminY + 10], [x, zeminY + 16]], R.ikincil, 1.5);
      yaz(ctx, m === 10 ? "10 m" : sayi(m, 0), x, zeminY + 17, { renk: R.ikincil, kalin: false, bag: [0.5, 0] });
    }

    const rx = tx(s.konum);
    kargoRobotu(ctx, rx, zeminY, s.kuvvet < 0 ? negR : pozR);

    if (Math.abs(s.kuvvet) > 1.5) {
      const okY = zeminY - 56, uz = (s.kuvvet / 40) * 62;
      const bitisX = Math.min(Math.max(rx + uz, padX + 8), w - padX - 8);
      if (Math.abs(bitisX - rx) >= 8) haleliOk(ctx, [rx, okY], [bitisX, okY], s.kuvvet < 0 ? negR : pozR, 3.5);
    }

    const kartUst = zeminY + 42, kx = padX, kw = w - 2 * padX, kh = Math.max(h - kartUst - 10, 140);
    kagitKarti(ctx, kx, kartUst, kw, kh, 12);
    const px = kx + 54, py = kartUst + 30, pw = Math.max(kw - 74, 20), ph = Math.max(kh - 52, 20);
    const m = harita([px, py, pw, ph], 0, 10.6, -26, 48);
    const sifirY = m.sy(0);
    const alan = (noktalar, renk) => {
      ctx.beginPath(); noktalar.forEach(([x, y], i) => { const [cx, cy] = m.p(x, y); if (i) ctx.lineTo(cx, cy); else ctx.moveTo(cx, cy); });
      ctx.closePath(); ctx.fillStyle = renk; ctx.fill();
    };

    if (s.konum > 0.05) {
      const x1 = Math.min(s.konum, 5);
      alan([[0, 0], [0, 40], [x1, 40], [x1, 0]], alfaRenk(pozR, 0.20));
      if (x1 > 3.2) yaz(ctx, "+200 J", ...m.p(2.5, 20), { renk: pozR, bag: [0.5, 0.5] });
    }
    if (s.konum > 5.05) {
      const x2 = Math.min(s.konum, 8);
      alan([[5, 0], [5, 40], [x2, kuvvet(x2)], [x2, 0]], alfaRenk(dogruR, 0.22));
      if (x2 > 7.0) yaz(ctx, "+60", ...m.p(6.1, 13), { renk: dogruR, bag: [0.5, 0.5] });
    }
    if (s.konum > 8.05) {
      const x3 = s.konum;
      alan([[8, 0], [x3, kuvvet(x3)], [x3, 0]], alfaRenk(negR, 0.26));
      if (x3 > 9.3) yaz(ctx, "−20 J", m.sx(9.4), m.sy(-18) + 8, { renk: negR, bag: [0.5, 0] });
    }

    eksen(ctx, [px, sifirY], [px + pw, sifirY], R.mürekkep);
    eksen(ctx, [px, py + ph], [px, py], R.mürekkep);
    yaz(ctx, "*F* (N)", px + 6, py - 4, { renk: R.mürekkep, bag: [0, 1] });
    yaz(ctx, "*x* (m)", px + pw, sifirY - 6, { renk: R.mürekkep, kalin: false, bag: [1, 1] });
    for (const fv of [40, -20]) yaz(ctx, fv > 0 ? "40" : "−20", px - 6, m.sy(fv), { renk: R.ikincil, kalin: false, bag: [1, 0.5] });
    for (const xv of [5, 8]) yaz(ctx, sayi(xv, 0), m.sx(xv), sifirY + 4, { renk: R.ikincil, kalin: false, bag: [0.5, 0] });

    if (s.konum > 0.05) {
      const nokta = s.konum <= 5 ? [[0, 40], [s.konum, 40]]
        : s.konum <= 8 ? [[0, 40], [5, 40], [s.konum, kuvvet(s.konum)]]
        : [[0, 40], [5, 40], [8, 0], [s.konum, kuvvet(s.konum)]];
      cizgi(ctx, nokta.map(([x, y]) => m.p(x, y)), pozR, 3.4, { uc: "round", birlesim: "round" });
      const [ex, ey] = m.p(s.konum, kuvvet(s.konum));
      daire(ctx, ex, ey, 5, s.kuvvet < 0 ? negR : pozR);
    }

    if (s.toplamVurgu > 0.05) {
      katman(ctx, setup * yumusat(s.toplamVurgu), () => yaz(ctx, "200 + 60 − 20 = 240 J", px + pw, py - 4, { renk: dogruR, bag: [1, 1] }));
    }
  });
}

export const model = { kuvvet, is, durum };
