// `transverseVsLongitudinal` sahnesi (10. sınıf Dalgalar, Dalgaların Sınıflandırılması): üstte enine dalga, altta boyuna dalga.
// Swift: FizikKit/.../Animations/TransverseVsLongitudinal.swift (model) + .../Views/Animations/TransverseVsLongitudinalView.swift (çizim).
import { easeInOut, alfaRenk } from "../anim/cizim.js";
import { R, labArka, kagitKart, golgeliTop, daire, cizgi, kalin, duz } from "./_dalgalar.js";

// ---------- Model ----------
const enineOtelenme = (u, faz) => Math.sin(2 * Math.PI * (2 * u - faz));
const boyunaOtelenme = (u, faz) => Math.sin(2 * Math.PI * (2 * u - faz));

/** TransverseVsLongitudinal.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), tr = kare.ilerleme("transverse"), lg = kare.ilerleme("longitudinal"), cmp = kare.ilerleme("compare");
  return { kurulum, enineFaz: tr * 1.5 + cmp * 1.5, boyunaFaz: lg * 1.5 + cmp * 1.5, karsilastirma: cmp };
}

// ---------- Çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  ctx.save();
  labArka(ctx, w, h);
  const pad = 18;
  kalin(ctx, "Tanecikler yerinde titreşir, enerji ilerler →", pad, 8, "topLeading", R.mürekkep);

  ctx.globalAlpha *= easeInOut(d.kurulum);
  const kartYuk = Math.max((h - 62) * 0.5, 130);
  const ust = { x: pad, y: 40, w: w - 2 * pad, h: kartYuk };
  const alt = { x: pad, y: ust.y + ust.h + 12, w: w - 2 * pad, h: kartYuk };

  // ÜST KART: ENİNE DALGA
  kagitKart(ctx, ust.x, ust.y, ust.w, ust.h, 12);
  kalin(ctx, "Enine dalga (titreşim ↑↓  ⊥  yayılma →)", ust.x + 14, ust.y + 10, "topLeading", R.hiz);
  const tSol = ust.x + 28, tSag = ust.x + ust.w - 28, tOrtaY = ust.y + ust.h / 2 + 14, genY = Math.min(32, ust.h * 0.24);
  cizgi(ctx, [[tSol, tOrtaY], [tSag, tOrtaY]], alfaRenk(R.railEdge, 0.45), 1.5, { kesik: [5, 5] });
  const noktalar = 24;
  const yat = (i) => { const u = i / noktalar; return [tSol + u * (tSag - tSol), tOrtaY - enineOtelenme(u, d.enineFaz) * genY]; };
  const ip = []; for (let i = 0; i <= noktalar; i++) ip.push(yat(i));
  cizgi(ctx, ip, R.hiz, 3.2, { uc: "round" });
  for (let i = 0; i <= noktalar; i += 2) {
    const [x, y] = yat(i), isaretli = i === 12;
    golgeliTop(ctx, x, y, isaretli ? 8.5 : 5, isaretli ? R.yanlis : R.hiz);
    if (isaretli) cizgi(ctx, [[x, tOrtaY - genY - 6], [x, tOrtaY + genY + 6]], alfaRenk(R.yanlis, 0.45), 2, { kesik: [3, 3] });
  }

  // ALT KART: BOYUNA DALGA
  kagitKart(ctx, alt.x, alt.y, alt.w, alt.h, 12);
  kalin(ctx, "Boyuna dalga (titreşim ←→  ∥  yayılma →)", alt.x + 14, alt.y + 10, "topLeading", R.dogru);
  const bSol = alt.x + 34, bSag = alt.x + alt.w - 34, bOrtaY = alt.y + alt.h / 2 + 12, halka = 22, enFazla = 15;
  for (let i = 0; i <= halka; i++) {
    const u = i / halka, x = bSol + u * (bSag - bSol) + boyunaOtelenme(u, d.boyunaFaz) * enFazla, isaretli = i === 11;
    ctx.beginPath(); ctx.ellipse(x, bOrtaY, 6, 22, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isaretli ? R.yanlis : R.dogru; ctx.lineWidth = isaretli ? 3.5 : 2.2; ctx.stroke();
    if (isaretli) daire(ctx, x, bOrtaY, 5.5, R.yanlis);
  }
  duz(ctx, "Sıkışma ve seyrelme bölgeleri sağa taşınır", alt.x + alt.w / 2, alt.y + alt.h - 8, "bottom", R.ikincilMurekkep);
  ctx.restore();
}

export const model = { enineOtelenme, boyunaOtelenme, durum };
