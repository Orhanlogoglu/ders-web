// `waveRefractionBoundary` sahnesi (10. sınıf Dalgalar, Su Dalgalarında Yansıma ve Kırılma): derinden sığa geçen su dalgalarının kırılması.
// Swift: FizikKit/.../Animations/WaveRefractionBoundary.swift (model) + .../Views/Animations/WaveRefractionBoundaryView.swift (çizim).
import { easeInOut, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
import { R, labArka, cizgi, kalin, duz, vektor } from "./_dalgalar.js";

// ---------- Model ----------
const FREKANS = 5, DERIN_SURAT = 20, SIG_SURAT = 10; // cm/s, Hz → λ₁ = 4 cm, λ₂ = 2 cm

/** WaveRefractionBoundary.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), derin = kare.ilerleme("deepTravel"), kir = kare.ilerleme("refract");
  return { kurulum, dalgaFazi: derin * 1.5 + kir * 2.5, kirilmaEtiketleri: kir };
}

// ---------- Çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), pad = 18;
  ctx.save();
  labArka(ctx, w, h);
  kalin(ctx, "Derinden sığa kırılma", pad, 10, "topLeading", R.mürekkep);
  kalin(ctx, "f = 5 Hz (sabit)", w - pad, 10, "topTrailing", R.dogru);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  const tank = { x: pad, y: 46, w: w - 2 * pad, h: Math.max(h - 102, 200) };
  const ortaX = tank.x + tank.w / 2, ortaY = tank.y + tank.h / 2;
  const derin = { x: tank.x, y: tank.y, w: tank.w * 0.5, h: tank.h }, sig = { x: ortaX, y: tank.y, w: tank.w * 0.5, h: tank.h };
  ctx.fillStyle = "rgb(199,227,250)"; ctx.fillRect(derin.x, derin.y, derin.w, derin.h);   // (0,78/0,89/0,98)
  ctx.fillStyle = "rgb(230,242,252)"; ctx.fillRect(sig.x, sig.y, sig.w, sig.h);            // (0,90/0,95/0,99)

  cizgi(ctx, [[ortaX, tank.y], [ortaX, tank.y + tank.h]], R.mürekkep, 2.5);
  cizgi(ctx, [[ortaX - 64, ortaY], [ortaX + 64, ortaY]], R.ikincilMurekkep, 1.8, { kesik: [5, 5] });

  // Hareketli dalga tepeleri
  const aralik = 56, kayma = (d.dalgaFazi % 1) * aralik, egimDerin = 0.52, egimSig = 0.24;
  ctx.save();
  ctx.beginPath(); ctx.rect(tank.x, tank.y, tank.w, tank.h); ctx.clip();
  for (let k = -4; k <= 8; k++) {
    const yOrta = tank.y + k * aralik + kayma;
    cizgi(ctx, [[ortaX - derin.w, yOrta - derin.w * egimDerin], [ortaX, yOrta]], R.hiz, 3.4, { uc: "round" });
    cizgi(ctx, [[ortaX, yOrta], [ortaX + sig.w, yOrta + sig.w * egimSig]], R.hareketKuvvet, 3.4, { uc: "round" });
  }
  ctx.restore();

  // Işın okları
  vektor(ctx, [derin.x + derin.w / 2 - 28, ortaY - 14], [derin.x + derin.w / 2 + 26, ortaY + 14], R.hiz, 3.2);
  vektor(ctx, [sig.x + sig.w / 2 - 24, ortaY - 6], [sig.x + sig.w / 2 + 26, ortaY + 6], R.hareketKuvvet, 3.2);

  yuvarlakDikdortgen(ctx, tank.x, tank.y, tank.w, tank.h, 8); ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2; ctx.stroke();

  const altY = tank.y + tank.h + 10;
  duz(ctx, "Derin: v₁ = 20 cm/s · λ₁ = 4 cm", derin.x + derin.w / 2, altY, "top", R.hiz);
  duz(ctx, "Sığ: v₂ = 10 cm/s · λ₂ = 2 cm", sig.x + sig.w / 2, altY, "top", R.hareketKuvvet);
  ctx.restore();
}

export const model = { durum, DERIN_SURAT, SIG_SURAT, FREKANS };
