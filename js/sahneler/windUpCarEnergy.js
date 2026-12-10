// `windUpCarEnergy` sahnesi (10. sınıf Enerji, "Enerji Biçimleri": kurmalı oyuncak araba).
// Swift: FizikKit/.../Animations/WindUpCarEnergy.swift (model) + FizikDers/.../Views/Animations/WindUpCarEnergyView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, parlama, otomobil, yumusat, alfaRenk, ydDolgu, ydCizgi, cizgi, nicelik } from "./_enerji.js";

// ---------- Model (WindUpCarEnergy.state) ----------
function durum(kare) {
  const setup = kare.ilerleme("setup"), wind = kare.ilerleme("wind"), launch = kare.ilerleme("launch"), stop = kare.ilerleme("stop");
  if (stop > 0) {
    const ke = 0.80 * (1 - stop) * (1 - stop), snd = 0.10;
    return { setup, wind: 1, arac: 0.55 + 0.45 * (2 * stop - stop * stop), elastik: 0, kinetik: ke, ses: snd, isi: 1 - ke - snd, hareketli: stop < 0.98 };
  }
  if (launch > 0) {
    return { setup, wind: 1, arac: 0.55 * launch * launch, elastik: 1 - launch, kinetik: 0.80 * launch, ses: 0.10 * launch, isi: 0.10 * launch, hareketli: true };
  }
  return { setup, wind, arac: 0, elastik: wind, kinetik: 0, ses: 0, isi: 0, hareketli: false };
}

// ---------- Çizim (WindUpCarEnergyView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const elastikR = R.hareketKuvvet, kinetikR = R.hiz, sesR = R.dogru, isiR = R.yanlis;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 20;

  let asama, asamaRenk;
  if (s.isi > 0.35) { asama = "Sürtünme: Kinetik → Isı"; asamaRenk = isiR; }
  else if (s.kinetik > 0.05) { asama = "Yay açılır: Esneklik → Kinetik + Ses"; asamaRenk = kinetikR; }
  else if (s.wind > 0.05) { asama = "Kuruluyor: Kimyasal → Esneklik"; asamaRenk = elastikR; }
  else { asama = "Kurmalı oyuncak araba"; asamaRenk = R.mürekkep; }
  yaz(ctx, asama, pad, 10, { renk: asamaRenk });

  katman(ctx, setup, () => {
    // Masa
    const masaY = Math.max(168, h * 0.45);
    const mg = ctx.createLinearGradient(0, masaY, 0, masaY + 14);
    mg.addColorStop(0, "rgb(199,163,122)"); mg.addColorStop(1, "rgb(158,122,87)");
    ydDolgu(ctx, pad, masaY, w - 2 * pad, 14, 4, mg);

    const baslangicX = pad + 70, bitisX = w - pad - 66;
    const aracX = baslangicX + s.arac * Math.max(bitisX - baslangicX, 20);
    const aracUz = 86;

    if (s.isi > 0.08) parlama(ctx, aracX, masaY - 2, 36, isiR, Math.min(0.55, s.isi * 0.6));

    // Kurma anahtarı
    const ax = aracX - aracUz * 0.56, ay = masaY - 22;
    const olcekY = 0.35 + 0.65 * Math.abs(Math.cos(s.wind * Math.PI * 4));
    cizgi(ctx, [[aracX - aracUz * 0.42, ay], [ax, ay]], R.mürekkep, 3);
    const halkaY = 16 * olcekY, hh = Math.max(4, halkaY);
    ctx.beginPath(); ctx.ellipse(ax - 12 + 7, ay - halkaY * 0.5 + hh / 2, 7, hh / 2, 0, 0, Math.PI * 2);
    ctx.strokeStyle = elastikR; ctx.lineWidth = 3; ctx.stroke();

    otomobil(ctx, aracX, masaY, { uzunluk: aracUz, yon: 1, govde: kinetikR, fren: false });

    // Ses yayları
    if (s.hareketli && s.ses > 0.02) {
      const cx = aracX, cy = masaY - 56;
      for (let k = 1; k <= 2; k++) {
        ctx.beginPath(); ctx.arc(cx, cy, k * 11, -135 * Math.PI / 180, -45 * Math.PI / 180);
        ctx.strokeStyle = alfaRenk(sesR, 0.8); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
      }
    }

    // Alt kart
    const kartUst = masaY + 34, kx = pad, kw = w - 2 * pad, kh = Math.max(h - kartUst - 12, 128);
    kagitKarti(ctx, kx, kartUst, kw, kh, 12);
    yaz(ctx, "Enerji dağılımı (toplam sabit)", kx + 16, kartUst + 12, { renk: R.mürekkep });

    const bx = kx + 16, by = kartUst + 46, bw = Math.max(kw - 32, 40), bh = 34;
    ydDolgu(ctx, bx, by, bw, bh, 8, R.labAlt);
    let imlec = bx;
    for (const [deger, renk] of [[s.elastik, elastikR], [s.kinetik, kinetikR], [s.ses, sesR], [s.isi, isiR]]) {
      if (!(deger > 0.005)) continue;
      const sw = bw * deger;
      ctx.fillStyle = alfaRenk(renk, 0.86); ctx.fillRect(imlec, by, sw, bh);
      imlec += sw;
    }
    ydCizgi(ctx, bx, by, bw, bh, 8, alfaRenk(R.mürekkep, 0.65), 1.8);

    const aciklama = [["Esneklik", elastikR], ["Kinetik", kinetikR], ["Ses", sesR], ["Isı", isiR]];
    const lw = (kw - 24) / 4;
    aciklama.forEach(([ad, renk], i) => {
      yaz(ctx, "● " + ad, kx + 12 + lw * (i + 0.5), by + bh + 14, { renk, kalin: false, bag: [0.5, 0] });
    });
  });
}

export const model = { durum };
