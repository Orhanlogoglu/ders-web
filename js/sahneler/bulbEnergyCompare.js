// `bulbEnergyCompare` sahnesi (10. sınıf Enerji, "Enerji Kaynakları"): aynı ışığı veren üç ampulün 60 dakikada harcadığı enerji.
// Swift: FizikKit/.../Animations/BulbEnergyCompare.swift (model) + FizikDers/.../Views/Animations/BulbEnergyCompareView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, parlama, daire, yumusat, alfaRenk, ydDolgu, ydCizgi, harita, eksen, nicelik, sayi, yuvarla } from "./_enerji.js";

// ---------- Model (BulbEnergyCompare.swift) ----------
const TOPLAM_DAKIKA = 60, AKKOR_W = 60, CFL_W = 15, LED_W = 10;
function enerjiKJ(watt, dakika) {
  const m = Math.min(Math.max(Number.isFinite(dakika) ? dakika : 0, 0), TOPLAM_DAKIKA);
  return watt * m * 60 / 1000;
}
function durum(kare) {
  const run = kare.ilerleme("run"), dk = TOPLAM_DAKIKA * run;
  return { setup: kare.ilerleme("setup"), dakika: dk, akkorKJ: enerjiKJ(AKKOR_W, dk), cflKJ: enerjiKJ(CFL_W, dk), ledKJ: enerjiKJ(LED_W, dk), karsilastirma: kare.ilerleme("compare") };
}

// ---------- Çizim (BulbEnergyCompareView.swift) ----------
function ampul(ctx, cx, cy, yanik, isiYayar, vurgu) {
  if (yanik) {
    parlama(ctx, cx, cy, 34, "#FFDB4D", 0.65);
    if (isiYayar) {
      ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.strokeStyle = alfaRenk(vurgu, 0.6); ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  const r = 16;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = yanik ? "rgb(255,245,184)" : "#FFFFFF"; ctx.fill();
  ctx.strokeStyle = vurgu; ctx.lineWidth = 2.2; ctx.stroke();
  ydDolgu(ctx, cx - 8, cy + r - 2, 16, 10, 2, R.railBottom);
  ydCizgi(ctx, cx - 8, cy + r - 2, 16, 10, 2, R.mürekkep, 1.2);
}

function isin(ctx, harita_, t, y, renk) {
  const [x0, y0] = harita_.p(0, 0), [x1, y1] = harita_.p(t, y);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = renk; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.stroke();
  daire(ctx, x1, y1, 5, renk);
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const akkorR = R.yanlis, cflR = R.ivme, ledR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 18;

  yaz(ctx, "Aynı ışık, farklı güç", pad, 8, { renk: R.mürekkep });
  yaz(ctx, "t = " + nicelik(yuvarla(s.dakika), "dk", 0), w - pad, 8, { renk: R.ikincil, kalin: false, bag: [1, 0] });

  katman(ctx, setup, () => {
    const ampulY = 86, kolon = (w - 2 * pad) / 3;
    const sutunlar = [["Akkor 60 W", s.akkorKJ, akkorR, true], ["CFL 15 W", s.cflKJ, cflR, false], ["LED 10 W", s.ledKJ, ledR, false]];
    sutunlar.forEach(([ad, kj, renk, isi], i) => {
      const cx = pad + kolon * (i + 0.5);
      ampul(ctx, cx, ampulY, s.dakika > 0.5, isi, renk);
      yaz(ctx, ad, cx, ampulY + 34, { renk, bag: [0.5, 0] });
      yaz(ctx, nicelik(yuvarla(kj), "kJ", 0), cx, ampulY + 58, { renk: R.mürekkep, kalin: false, bag: [0.5, 0] });
    });

    const kartUst = 176, kx = pad, kw = w - 2 * pad, kh = Math.max(h - kartUst - 10, 150);
    kagitKarti(ctx, kx, kartUst, kw, kh, 12);
    const px = kx + 56, py = kartUst + 30, pw = Math.max(kw - 140, 20), ph = Math.max(kh - 56, 20);
    const m = harita([px, py, pw, ph], 0, 64, 0, 240);

    eksen(ctx, [px, py + ph], [px + pw, py + ph], R.mürekkep);
    eksen(ctx, [px, py + ph], [px, py], R.mürekkep);
    yaz(ctx, "*W* (kJ)", px + 6, py - 4, { renk: R.mürekkep, bag: [0, 1] });
    yaz(ctx, "*t* (dk)", px + pw + 10, py + ph, { renk: R.mürekkep, kalin: false, bag: [0, 0.5] });
    for (const yv of [100, 200]) yaz(ctx, sayi(yv, 0), px - 6, m.sy(yv), { renk: R.ikincil, kalin: false, bag: [1, 0.5] });
    for (const tv of [30, 60]) yaz(ctx, sayi(tv, 0), m.sx(tv), py + ph + 4, { renk: R.ikincil, kalin: false, bag: [0.5, 0] });

    if (s.dakika > 0.5) {
      isin(ctx, m, s.dakika, s.akkorKJ, akkorR);
      isin(ctx, m, s.dakika, s.cflKJ, cflR);
      isin(ctx, m, s.dakika, s.ledKJ, ledR);
    }
    if (s.karsilastirma > 0.05) {
      katman(ctx, setup * yumusat(s.karsilastirma), () => yaz(ctx, "LED: 6 kat tasarruf", px + pw, py - 4, { renk: ledR, bag: [1, 1] }));
    }
  });
}

export const model = { enerjiKJ, durum };
