// `pendulumPeriodDemo` sahnesi (10. sınıf Dalgalar, Periyodik Hareketler): bir tam salınım ve kısa/uzun sarkaç periyot karşılaştırması.
// Swift: FizikKit/.../Animations/PendulumPeriodDemo.swift (model) + .../Views/Animations/PendulumPeriodDemoView.swift (çizim).
import { easeInOut, nicelikTR, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
import { R, labArka, golgeliTop, daire, cizgi, kalin, duz } from "./_dalgalar.js";

// ---------- Model ----------
const KISA_PERIYOT = 1, UZUN_PERIYOT = 2, EN_BUYUK_ACI = 0.42; // ~24°
const aci = (t, periyot) => (periyot > 0 && Number.isFinite(t) ? EN_BUYUK_ACI * Math.cos(2 * Math.PI * t / periyot) : EN_BUYUK_ACI);

/** PendulumPeriodDemo.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), bir = kare.ilerleme("onePeriod"), cmp = kare.ilerleme("compareLength");
  const t = cmp > 0 ? 1 + 2 * cmp : 1 * bir;
  return { kurulum, zaman: t, kisaAci: aci(t, KISA_PERIYOT), uzunAci: aci(Math.max(0, t - 1), UZUN_PERIYOT), karsilastirma: cmp };
}

// ---------- Çizim ----------
function sarkac(ctx, pivot, uzunluk, aciRad, renk, etiket, aob) {
  const [px, py] = pivot;
  cizgi(ctx, [[px, py], [px, py + uzunluk + 16]], alfaRenk(R.railEdge, 0.45), 1.5, { kesik: [5, 5] });
  const maxDer = EN_BUYUK_ACI * 180 / Math.PI;
  ctx.save();
  ctx.beginPath(); ctx.arc(px, py, uzunluk, (90 - maxDer) * Math.PI / 180, (90 + maxDer) * Math.PI / 180, false);
  ctx.strokeStyle = alfaRenk(renk, 0.32); ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke();
  ctx.restore();
  if (aob) {
    const ax = px + Math.sin(EN_BUYUK_ACI) * uzunluk, ay = py + Math.cos(EN_BUYUK_ACI) * uzunluk;
    const bx = px - Math.sin(EN_BUYUK_ACI) * uzunluk;
    kalin(ctx, "A", ax + 18, ay, "leading", R.ikincilMurekkep);
    kalin(ctx, "B", bx - 18, ay, "trailing", R.ikincilMurekkep);
    duz(ctx, "O", px, py + uzunluk + 18, "top", R.ikincilMurekkep);
  }
  const bx = px + Math.sin(aciRad) * uzunluk, by = py + Math.cos(aciRad) * uzunluk;
  cizgi(ctx, [[px, py], [bx, by]], R.mürekkep, 2.8);
  daire(ctx, px, py, 5, R.mürekkep);
  golgeliTop(ctx, bx, by, 15, renk);
  kalin(ctx, etiket, px, py + uzunluk + 42, "top", renk);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), pad = 20, karsilastir = d.karsilastirma > 0.05;
  ctx.save();
  labArka(ctx, w, h);
  kalin(ctx, karsilastir ? "İp uzadıkça periyot büyür" : "Bir tam salınım: A → O → B → O → A", pad, 10, "topLeading", R.mürekkep);
  duz(ctx, "t = " + nicelikTR(d.zaman, "s", 1), w - pad, 10, "topTrailing", R.ikincilMurekkep);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  const kirisY = 58;
  yuvarlakDikdortgen(ctx, pad, kirisY - 8, w - 2 * pad, 10, 3); ctx.fillStyle = R.railBottom; ctx.fill();

  const kisaPivot = [karsilastir ? w * 0.30 : w * 0.50, kirisY];
  sarkac(ctx, kisaPivot, Math.min(h * 0.44, 165), d.kisaAci, R.hiz, "Kısa · T = 1 s", !karsilastir);
  if (karsilastir) {
    ctx.save(); ctx.globalAlpha *= easeInOut(d.karsilastirma);
    sarkac(ctx, [w * 0.70, kirisY], Math.min(h * 0.62, 232), d.uzunAci, R.ivme, "Uzun · T = 2 s", false);
    ctx.restore();
  }
  const alt = karsilastir ? "Kısa: f = 1 Hz   ·   Uzun: f = 0,5 Hz" : "T = 1,0 s   ·   f = 1 / T = 1,0 Hz";
  kalin(ctx, alt, w * 0.5, h - 14, "bottom", R.dogru);
  ctx.restore();
}

export const model = { aci, durum };
