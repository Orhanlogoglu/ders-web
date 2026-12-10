// `sledEnergyBars` sahnesi (10. sınıf Enerji, "Mekanik Enerji"): sürtünmesiz çanak pistte kayan kızak, enerji çubukları ve E–h grafiği.
// Swift: FizikKit/.../Animations/SledEnergyBars.swift (model) + FizikDers/.../Views/Animations/SledEnergyBarsView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, daire, golgeliTop, yumusat, alfaRenk, ydDolgu, ydCizgi, harita, eksen, yumusakGolge, cizgi, nicelik, sayi, sinirla } from "./_enerji.js";

// ---------- Model (SledEnergyBars.swift) ----------
const KUTLE = 40, YERCEKIMI = 10, MAKS_YUKSEKLIK = 10, TOPLAM_ENERJI = KUTLE * YERCEKIMI * MAKS_YUKSEKLIK;
const yukseklik = (u) => { const c = Math.min(Math.max(Number.isFinite(u) ? u : -1, -1), 1); return MAKS_YUKSEKLIK * c * c; };
const potansiyel = (h) => KUTLE * YERCEKIMI * Math.min(Math.max(h, 0), MAKS_YUKSEKLIK);
const kinetik = (h) => Math.max(0, TOPLAM_ENERJI - potansiyel(h));
const hiz = (h) => Math.sqrt(2 * kinetik(h) / KUTLE);
function durum(kare) {
  const setup = kare.ilerleme("setup"), p8 = kare.ilerleme("toEight"), pDip = kare.ilerleme("toBottom"), pYukari = kare.ilerleme("climbUp");
  const uSekiz = -Math.sqrt(0.8);
  const u = pYukari > 0 ? pYukari : pDip > 0 ? uSekiz * (1 - pDip) : -1 + (uSekiz + 1) * p8;
  const h = yukseklik(u);
  const vurgu = (p8 > 0.7 && pDip < 0.15) ? Math.min(Math.max((p8 - 0.7) / 0.3, 0), 1) : 0;
  return { setup, u, h, ep: potansiyel(h), ek: kinetik(h), hiz: hiz(h), vurguSekiz: vurgu };
}

// ---------- Çizim (SledEnergyBarsView.swift) ----------
function canakVeCubuklar(ctx, x, y, gen, yuk, s, epR, ekR, topR) {
  const canakH = yuk * 0.56, padX = 18;
  const minX = x + padX, maxX = x + gen - padX, dipY = y + canakH - 14, tepeY = y + 18;
  const nokta = (u) => [minX + ((u + 1) * 0.5) * (maxX - minX), dipY - (yukseklik(u) / MAKS_YUKSEKLIK) * (dipY - tepeY)];
  const adim = 40, hat = [];
  for (let k = 0; k <= adim; k++) hat.push(nokta(-1 + 2 * k / adim));

  ctx.beginPath(); ctx.moveTo(minX, dipY + 8); hat.forEach(([px, py]) => ctx.lineTo(px, py)); ctx.lineTo(maxX, dipY + 8); ctx.closePath();
  ctx.fillStyle = "rgb(217,235,247)"; ctx.fill();
  cizgi(ctx, hat, R.mürekkep, 3.5, { uc: "round" });

  const [kx, ky] = nokta(s.u);
  yumusakGolge(ctx, kx, ky + 2, 24, 5, 0.22);
  ydDolgu(ctx, kx - 14, ky - 10, 28, 8, 3, "rgb(199,56,51)");
  golgeliTop(ctx, kx, ky - 18, 7, epR);

  // Enerji çubukları
  const ax = x, ay = y + canakH + 10, aw = gen, ah = Math.max(yuk - canakH - 10, 80);
  kagitKarti(ctx, ax, ay, aw, ah, 12);
  const ogeler = [["Eₚ", s.ep, epR], ["Eₖ", s.ek, ekR], ["Top.", TOPLAM_ENERJI, topR]];
  const kolon = (aw - 24) / 3, enYuk = Math.max(ah - 52, 24), tabanY = ay + ah - 28;
  ogeler.forEach(([ad, deger, renk], i) => {
    const cx = ax + 12 + kolon * (i + 0.5);
    const oran = sinirla(deger / TOPLAM_ENERJI), bh = Math.max(2, oran * enYuk), bw = Math.min(34, kolon * 0.55);
    ydDolgu(ctx, cx - bw * 0.5, tabanY - bh, bw, bh, 5, alfaRenk(renk, 0.85));
    yaz(ctx, ad, cx, tabanY + 4, { renk, bag: [0.5, 0] });
  });
}

function eHGrafigi(ctx, x, y, gen, yuk, s, epR, ekR, topR) {
  kagitKarti(ctx, x, y, gen, yuk, 12);
  yaz(ctx, "— Eₚ", x + 14, y + 10, { renk: epR, bag: [0, 0] });
  yaz(ctx, "— Eₖ", x + gen / 2, y + 10, { renk: ekR, bag: [0.5, 0] });
  yaz(ctx, "— Top.", x + gen - 14, y + 10, { renk: topR, bag: [1, 0] });

  const px = x + 56, py = y + 42, pw = Math.max(gen - 70, 20), ph = Math.max(yuk - 104, 20);
  const m = harita([px, py, pw, ph], 0, 10.8, 0, 4500);
  eksen(ctx, [px, py + ph], [px + pw, py + ph], R.mürekkep);
  eksen(ctx, [px, py + ph], [px, py], R.mürekkep);
  yaz(ctx, "*h* (m)", px + pw, py + ph + 30, { renk: R.mürekkep, kalin: false, bag: [1, 0] });
  for (const ev of [2000, 4000]) yaz(ctx, sayi(ev, 0), px - 6, m.sy(ev), { renk: R.ikincil, kalin: false, bag: [1, 0.5] });
  for (const hv of [5, 10]) yaz(ctx, sayi(hv, 0), m.sx(hv), py + ph + 4, { renk: R.ikincil, kalin: false, bag: [0.5, 0] });

  cizgi(ctx, [m.p(0, 4000), m.p(10, 4000)], topR, 3.0, { kesik: [7, 5] });
  cizgi(ctx, [m.p(0, 0), m.p(10, 4000)], epR, 3.2, { uc: "round" });
  cizgi(ctx, [m.p(0, 4000), m.p(10, 0)], ekR, 3.2, { uc: "round" });

  const hx = m.sx(s.h);
  cizgi(ctx, [[hx, py + ph], [hx, m.sy(4000)]], alfaRenk(R.mürekkep, 0.45), 1.8, { kesik: [4, 4] });
  daire(ctx, ...m.p(s.h, s.ep), 5.5, epR);
  daire(ctx, ...m.p(s.h, s.ek), 5.5, ekR);
  daire(ctx, ...m.p(s.h, 4000), 5.0, topR);
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const epR = R.hiz, ekR = R.ivme, topR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 16;

  yaz(ctx, "h = " + nicelik(s.h, "m", 1), pad, 8, { renk: R.mürekkep });
  yaz(ctx, "Eₚ + Eₖ = 4000 J", w - pad, 8, { renk: topR, bag: [1, 0] });

  katman(ctx, setup, () => {
    const ust = 42, icH = Math.max(h - ust - 10, 180), bosluk = 12, uygun = w - 2 * pad - bosluk;
    const solW = uygun * 0.50, sagW = uygun - solW;
    canakVeCubuklar(ctx, pad, ust, solW, icH, s, epR, ekR, topR);
    eHGrafigi(ctx, pad + solW + bosluk, ust, sagW, icH, s, epR, ekR, topR);
  });
}

export const model = { yukseklik, potansiyel, kinetik, hiz, durum };
