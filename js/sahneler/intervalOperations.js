// `intervalOperations` sahnesi (9. sınıf, Gerçek Sayılar ve Aralıklar): A = [−2, 5), B = (1, 7], A ∩ B ve A ∪ B sayı doğrusunda.
// Swift: FizikKit/.../Animations/IntervalOperations.swift (model) + Views/Animations/IntervalOperationsView.swift (çizim).
// Swift çizimiyle birebir (sayı doğrusunda tik etiketleri zaten var).
import { yumusat, yazi } from "../anim/cizim.js";
import { R, zemin, kart, eksenOku, daire, cizgi, tam } from "./_matematik.js";

// ---------- Model (IntervalOperations.swift) ----------
const bos = (a) => a.alt > a.ust || (a.alt === a.ust && !(a.altKapali && a.ustKapali));
const A = { alt: -2, ust: 5, altKapali: true, ustKapali: false };
const B = { alt: 1, ust: 7, altKapali: false, ustKapali: true };

function kesisim(a, b) {
  let alt, altKapali, ust, ustKapali;
  if (a.alt > b.alt) { alt = a.alt; altKapali = a.altKapali; }
  else if (b.alt > a.alt) { alt = b.alt; altKapali = b.altKapali; }
  else { alt = a.alt; altKapali = a.altKapali && b.altKapali; }
  if (a.ust < b.ust) { ust = a.ust; ustKapali = a.ustKapali; }
  else if (b.ust < a.ust) { ust = b.ust; ustKapali = b.ustKapali; }
  else { ust = a.ust; ustKapali = a.ustKapali && b.ustKapali; }
  const r = { alt, ust, altKapali, ustKapali };
  return bos(r) ? null : r;
}
function birlesim(a, b) {
  let alt, altKapali, ust, ustKapali;
  if (a.alt < b.alt) { alt = a.alt; altKapali = a.altKapali; }
  else if (b.alt < a.alt) { alt = b.alt; altKapali = b.altKapali; }
  else { alt = a.alt; altKapali = a.altKapali || b.altKapali; }
  if (a.ust > b.ust) { ust = a.ust; ustKapali = a.ustKapali; }
  else if (b.ust > a.ust) { ust = b.ust; ustKapali = b.ustKapali; }
  else { ust = a.ust; ustKapali = a.ustKapali || b.ustKapali; }
  return { alt, ust, altKapali, ustKapali };
}

function durum(kare) {
  return { gosterA: kare.ilerleme("setup"), gosterB: kare.ilerleme("showB"), gosterK: kare.ilerleme("intersect"), gosterBir: kare.ilerleme("unite"),
    a: A, b: B, kes: kesisim(A, B), bir: birlesim(A, B) };
}

// ---------- Çizim (IntervalOperationsView.swift) ----------
function uc(ctx, x, y, kapali, renk) {
  const r = 7;
  if (kapali) daire(ctx, x, y, r, renk);
  else {
    daire(ctx, x, y, r, R.kagit);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.stroke();
  }
}

function cubuk(ctx, aralik, y, ilerleme, xPos, renk, metin) {
  if (!(ilerleme > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= ilerleme;
  const x1 = xPos(aralik.alt), x2 = x1 + (xPos(aralik.ust) - x1) * ilerleme;
  cizgi(ctx, [[x1, y], [x2, y]], renk, 7);
  uc(ctx, x1, y, aralik.altKapali, renk);
  if (ilerleme > 0.85) uc(ctx, x2, y, aralik.ustKapali, renk);
  yazi(ctx, metin, (x1 + x2) / 2, y - 12, { kalin: true, renk, hiza: "center", taban: "bottom" });
  ctx.restore();
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  const pad = 20, c = { x: pad, y: 16, w: w - 2 * pad, h: h - 32 };
  kart(ctx, c.x, c.y, c.w, c.h);

  const solX = c.x + 42, sagX = c.x + c.w - 42, eksenY = c.y + c.h - 62;
  const xPos = (v) => solX + (v + 3) / 11 * (sagX - solX);
  eksenOku(ctx, [solX, eksenY], [sagX, eksenY], 2.5);
  for (let v = -2; v <= 7; v++) {
    const x = xPos(v);
    cizgi(ctx, [[x, eksenY - 6], [x, eksenY + 6]], R.mürekkep, 2, { uc: "butt" });
    yazi(ctx, tam(v), x, eksenY + 12, { renk: R.ikincil, hiza: "center", taban: "top" });
  }
  const satir = Math.max(46, (eksenY - c.y - 52) / 4.2);
  cubuk(ctx, d.a, c.y + 42, yumusat(d.gosterA), xPos, R.hiz, "A = [−2, 5)");
  cubuk(ctx, d.b, c.y + 42 + satir, yumusat(d.gosterB), xPos, R.uyari, "B = (1, 7]");
  if (d.kes) cubuk(ctx, d.kes, c.y + 42 + 2 * satir, yumusat(d.gosterK), xPos, R.dogru, "A ∩ B = (1, 5)");
  cubuk(ctx, d.bir, c.y + 42 + 3 * satir, yumusat(d.gosterBir), xPos, R.yanlis, "A ∪ B = [−2, 7]");
}

export const model = { kesisim, birlesim, durum, A, B };
