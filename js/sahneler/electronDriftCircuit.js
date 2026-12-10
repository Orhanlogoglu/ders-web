// `electronDriftCircuit` sahnesi (10. sınıf Elektrik, Basit Elektrik Devreleri): anahtar kapanınca elektrik alanı sinyali tel
// boyunca anında lambaya ulaşır; serbest elektronlar ise telde çok yavaş sürüklenir (0,1 mm/s → 1 dk'da 6 mm).
// Swift: FizikKit/.../Animations/ElectronDriftCircuit.swift (model) + .../Views/Animations/ElectronDriftCircuitView.swift (çizim).
import { yumusat, sinirla } from "../anim/cizim.js";
import { R, nicelik, sayi, kalin, duz, kat, labZemini, kagitKarti, dik, daire, parlama, golgeliTop, cizgi, kutu, alfaRenk } from "./_elektrik.js";

// ---------- Model (ElectronDriftCircuit.swift) ----------
const SURUKLENME_MM_S = 0.1;

function durum(kare) {
  const setup = kare.ilerleme("setup"), sw = kare.ilerleme("closeSwitch"), dr = kare.ilerleme("drift");
  const kapali = sw > 0.15 || dr > 0;
  const sig = sinirla((sw - 0.15) / 0.45);
  const parlak = dr > 0 ? 1 : sinirla((sw - 0.50) / 0.35);
  const sn = 60 * dr;
  return { setup, anahtarKapali: kapali, sinyal: dr > 0 ? 1 : sig, parlak, saniye: sn, kaymaMM: SURUKLENME_MM_S * sn };
}

// ---------- Çizim (ElectronDriftCircuitView.swift) ----------
const eRenk = R.hiz, sigRenk = R.ivme, okRenk = R.dogru;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  ctx.save();
  labZemini(ctx, w, h);
  const pad = 20;

  kalin(ctx, d.parlak > 0.5 ? "Lamba anında yandı!" : "Anahtar açık", pad, 8, "tl", d.parlak > 0.5 ? okRenk : R.murekkep);
  duz(ctx, "t = " + nicelik(Math.round(d.saniye), "s", 0), w - pad, 8, "tr", R.ikincil);

  ctx.globalAlpha *= yumusat(d.setup);

  // Üst: basit kapalı devre (sol: pil, alt: anahtar, sağ: lamba).
  const dongu = dik(pad + 42, 52, w - 2 * pad - 84, 130);
  kutu(ctx, dongu, 14, { cizgiRenk: alfaRenk(R.murekkep, 0.75), kalinlik: 4 });

  // Elektrik alanı sinyali.
  if (d.sinyal > 0.02 && d.sinyal < 0.99) {
    const sx = dongu.minX + d.sinyal * dongu.w;
    parlama(ctx, sx, dongu.minY, 22, [0xA6, 0x5A, 0x00], 0.85);
    daire(ctx, sx, dongu.minY, 7, sigRenk);
  }

  // Pil (sol kenar ortası).
  const pilY = dongu.midY;
  ctx.fillStyle = R.labUst; ctx.fillRect(dongu.minX - 18, pilY - 14, 36, 28);
  cizgi(ctx, [[dongu.minX - 16, pilY - 8], [dongu.minX + 16, pilY - 8]], sigRenk, 4);
  cizgi(ctx, [[dongu.minX - 9, pilY + 8], [dongu.minX + 9, pilY + 8]], eRenk, 5);

  // Anahtar (alt kenar ortası).
  const swL = [dongu.midX - 24, dongu.maxY], swR = [dongu.midX + 24, dongu.maxY];
  ctx.fillStyle = R.labUst; ctx.fillRect(swL[0] - 4, dongu.maxY - 10, 56, 20);
  cizgi(ctx, [swL, d.anahtarKapali ? swR : [swR[0] - 4, dongu.maxY - 22]], R.murekkep, 4, { uc: "round" });
  daire(ctx, swL[0], swL[1], 4.5, R.murekkep);
  daire(ctx, swR[0], swR[1], 4.5, R.murekkep);

  // Lamba (sağ kenar ortası).
  const lx = dongu.maxX, ly = dongu.midY;
  if (d.parlak > 0.05) parlama(ctx, lx, ly, 42, [255, 219, 61], 0.85 * d.parlak);
  daire(ctx, lx, ly, 18, d.parlak > 0.5 ? "rgb(255,245,166)" : "#FFFFFF");
  ctx.beginPath(); ctx.arc(lx, ly, 18, 0, Math.PI * 2); ctx.strokeStyle = R.murekkep; ctx.lineWidth = 2.2; ctx.stroke();

  // Alt kart: büyüteç altında tel kesiti — tek elektronun 60 s'deki 6 mm sürüklenmesi.
  const kartUst = dongu.maxY + 26;
  const kart = dik(pad, kartUst, w - 2 * pad, Math.max(h - kartUst - 10, 140));
  kagitKarti(ctx, kart, 12);

  kalin(ctx, "Tel içi (büyüteç): 0,1" + " " + "mm/s", kart.minX + 16, kart.minY + 10, "tl", eRenk);
  kalin(ctx, nicelik(d.kaymaMM, "mm", 1), kart.maxX - 16, kart.minY + 10, "tr", sigRenk);

  // Tel kesiti + mm cetveli (0..10 mm).
  const zSol = kart.minX + 24, zSag = kart.maxX - 24, zY = kart.midY + 6;
  const zKutu = dik(zSol, zY - 18, zSag - zSol, 36);
  kutu(ctx, zKutu, 16, { dolgu: "rgba(224,168,122,0.65)" });
  kutu(ctx, zKutu, 16, { cizgiRenk: alfaRenk(R.murekkep, 0.6), kalinlik: 1.5 });

  const basX = zSol + 34;
  const pxMM = Math.max(zSag - zSol - 68, 40) / 10;
  for (const mm of [0, 6, 10]) {
    const x = basX + mm * pxMM;
    duz(ctx, mm === 10 ? "10 mm" : sayi(mm, 0), x, zKutu.maxY + 6, "t", R.ikincil);
  }

  // İzlenen elektron (sarı hale ile işaretli) + komşu elektronlar.
  const kaymaPx = d.kaymaMM * pxMM;
  for (let k = 1; k < 6; k++) {
    const taban = zSol + 26 + k * ((zSag - zSol - 52) / 5);
    const ex = Math.min(zSag - 14, taban + kaymaPx * 0.4);
    golgeliTop(ctx, ex, zY + (k % 2 === 0 ? -7 : 7), 5.5, alfaRenk(eRenk, 0.45));
  }
  const izX = basX + kaymaPx;
  parlama(ctx, izX, zY, 16, [0xA6, 0x5A, 0x00], 0.55);
  golgeliTop(ctx, izX, zY, 8, eRenk);
  ctx.restore();
}

export const model = { durum };
