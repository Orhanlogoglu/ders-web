// `swingResonance` sahnesi (10. sınıf Dalgalar, Rezonans ve Deprem): uyumsuz ve uyumlu itilen salıncak; genlik–zaman grafiği.
// Swift: FizikKit/.../Animations/SwingResonance.swift (model) + .../Views/Animations/SwingResonanceView.swift (çizim).
import { easeInOut, sinirla, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
import { R, labArka, kagitKart, golgeliTop, daire, cizgi, kalin, duz, vektor, harita } from "./_dalgalar.js";

// ---------- Model ----------
const sonlu = (p) => sinirla(Number.isFinite(p) ? p : 0);
const uyumsuzAci = (p) => { const c = sonlu(p); return 0.14 * Math.sin(2 * Math.PI * 2.5 * c) * (0.6 + 0.4 * Math.cos(2 * Math.PI * 1.3 * c)); };
const rezonansAci = (p) => { const c = sonlu(p); return (0.12 + 0.60 * c) * Math.sin(2 * Math.PI * 3.5 * c); };

/** SwingResonance.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), mis = kare.ilerleme("mismatch"), res = kare.ilerleme("resonance");
  if (res > 0) return { kurulum, uyumsuz: 1, rezonans: res, aci: rezonansAci(res), rezonansta: true };
  return { kurulum, uyumsuz: mis, rezonans: 0, aci: uyumsuzAci(mis), rezonansta: false };
}

// ---------- Çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), pad = 18;
  ctx.save();
  labArka(ctx, w, h);
  kalin(ctx, d.rezonansta ? "f = f₀ · REZONANS (genlik büyür!)" : "f ≠ f₀ · Uyumsuz itme (küçük salınım)", pad, 8, "topLeading", d.rezonansta ? R.yanlis : R.hiz);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  const ustYuk = Math.max(144, h * 0.40), pivot = [w * 0.5, 48], ipUz = Math.min(ustYuk - 36, 108);
  cizgi(ctx, [[pivot[0] - 90, pivot[1]], [pivot[0] + 90, pivot[1]]], R.cartTop, 7, { uc: "round" });
  ctx.save();
  ctx.beginPath(); ctx.arc(pivot[0], pivot[1], ipUz, Math.PI / 4, 3 * Math.PI / 4, false);
  ctx.strokeStyle = alfaRenk(R.railEdge, 0.4); ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.stroke();
  ctx.restore();

  const oturak = [pivot[0] + Math.sin(d.aci) * ipUz, pivot[1] + Math.cos(d.aci) * ipUz];
  cizgi(ctx, [pivot, oturak], R.mürekkep, 2.8);
  daire(ctx, pivot[0], pivot[1], 5, R.mürekkep);
  yuvarlakDikdortgen(ctx, oturak[0] - 16, oturak[1] - 3, 32, 7, 3); ctx.fillStyle = R.mürekkep; ctx.fill();
  golgeliTop(ctx, oturak[0], oturak[1] - 14, 9, d.rezonansta ? R.yanlis : R.hiz);

  // Alt kart: genlik–zaman
  const kartUst = pivot[1] + ipUz + 26;
  const kart = { x: pad, y: kartUst, w: w - 2 * pad, h: Math.max(h - kartUst - 10, 140) };
  kagitKart(ctx, kart.x, kart.y, kart.w, kart.h, 12);
  const cizim = { x: kart.x + 48, y: kart.y + 30, w: Math.max(kart.w - 66, 20), h: Math.max(kart.h - 48, 20) };
  const harit = harita(cizim, [0, 2.05], [-0.82, 0.82]), sifirY = harit.ekranY(0);
  cizgi(ctx, [[harit.ekranX(1), cizim.y], [harit.ekranX(1), cizim.y + cizim.h]], alfaRenk(R.railEdge, 0.6), 1.5, { kesik: [4, 4] });
  vektor(ctx, [cizim.x, sifirY], [cizim.x + cizim.w, sifirY], R.mürekkep, 2);
  vektor(ctx, [cizim.x, cizim.y + cizim.h], [cizim.x, cizim.y], R.mürekkep, 2);
  kalin(ctx, "Genlik", cizim.x + 6, cizim.y - 4, "bottomLeading", R.mürekkep);
  duz(ctx, "f ≠ f₀", harit.ekranX(0.5), cizim.y - 4, "bottom", R.hiz);
  kalin(ctx, "f = f₀", harit.ekranX(1.5), cizim.y - 4, "bottom", R.yanlis);

  if (d.uyumsuz > 0.02) {
    const n = []; for (let k = 0; k <= 48; k++) { const u = d.uyumsuz * k / 48; n.push(harit.nokta(u, uyumsuzAci(u))); }
    cizgi(ctx, n, R.hiz, 3, { uc: "round" });
  }
  if (d.rezonans > 0.02) {
    const n = []; for (let k = 0; k <= 64; k++) { const u = d.rezonans * k / 64; n.push(harit.nokta(1 + u, rezonansAci(u))); }
    cizgi(ctx, n, R.yanlis, 3.4, { uc: "round" });
    const [px, py] = harit.nokta(1 + d.rezonans, d.aci); daire(ctx, px, py, 5, R.yanlis);
  }
  ctx.restore();
}

export const model = { uyumsuzAci, rezonansAci, durum };
