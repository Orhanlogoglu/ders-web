// `triangleInequality` sahnesi (9. sınıf, Geometri, Üçgen Eşitsizliği): 3 + 4 = 7 çubukları çöker; 5-6-8 üçgeni oluşur.
// Swift: FizikKit/.../Animations/TriangleInequality.swift (model) + Views/Animations/TriangleInequalityView.swift (çizim).
// Swift'ten ayrım: çubuk/kenar uzunluk etiketleri (3 cm, 4 cm, 5 cm, 6 cm) çubukların dışına eklendi.
import { yumusat, yazi, etiket, pencere, alfaRenk } from "../anim/cizim.js";
import { R, zemin, baslik, standartKart, daire, cizgi } from "./_matematik.js";

// ---------- Model (TriangleInequality.swift) ----------
const ucgenOlur = (a, b, c) => a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
function tepe(taban, sol, sag) {
  if (!ucgenOlur(taban, sol, sag)) return null;
  const x = (sol * sol + taban * taban - sag * sag) / (2 * taban), ySq = sol * sol - x * x;
  return ySq > 0 ? [x, Math.sqrt(ySq)] : null;
}
const ucuncuKenarSiniri = (a, b) => [Math.abs(a - b), a + b];

function durum(kare) {
  const taban = 8, sol = 5, sag = 6, [x, y] = tepe(taban, sol, sag) ?? [3.3125, 3.7453];
  return { coker: kare.ilerleme("collapse"), olus: kare.ilerleme("formValid"), sinir: kare.ilerleme("bounds"), tepeX: x, tepeY: y, taban, sol, sag };
}

// ---------- Çizim (TriangleInequalityView.swift) ----------
const CM = " cm";
const KENAR_PAYI = 30; // etiketin kenardan uzaklığı

/** Kenarın orta noktasından dışa (üçgenin üstüne doğru) kaydırılmış etiket. yon: +1 sol kenar, −1 sağ kenar. */
function kenarEtiketi(ctx, w, metin, [x0, y0], [x1, y1], yon, renk, opaklik) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 1e-6);
  const nx = yon * dy / uz, ny = -yon * dx / uz; // taban ucundan uzağa bakan çubuk için yukarı-dışa normal
  etiket(ctx, metin, (x0 + x1) / 2 + nx * KENAR_PAYI, (y0 + y1) / 2 + ny * KENAR_PAYI, { renk, opaklik, sinirW: w });
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  const c = standartKart(ctx, w, h);
  const gecerli = d.olus > 0.01;
  const tabanY = c.y + c.h - 56, solX = c.x + 60, sagX = c.x + c.w - 60, aralik = sagX - solX;

  if (!gecerli) {
    const p = yumusat(d.coker);
    baslik(ctx, "3 + 4 = 7  →  Üçgen oluşmaz!", R.yanlis);
    cizgi(ctx, [[solX, tabanY], [sagX, tabanY]], R.mürekkep, 6);
    const aL = 1.05 * (1 - p), lL = aralik * 3 / 7;
    const ucL = [solX + lL * Math.cos(aL), tabanY - lL * Math.sin(aL)];
    cizgi(ctx, [[solX, tabanY], ucL], R.yanlis, 6);
    const aR = 0.85 * (1 - p), lR = aralik * 4 / 7;
    const ucR = [sagX - lR * Math.cos(aR), tabanY - lR * Math.sin(aR)];
    cizgi(ctx, [[sagX, tabanY], ucR], R.hiz, 6);
    kenarEtiketi(ctx, w, "3" + CM, [solX, tabanY], ucL, 1, R.yanlis, 1);
    kenarEtiketi(ctx, w, "4" + CM, [sagX, tabanY], ucR, -1, R.hiz, 1);
    yazi(ctx, "Taban: 7 cm", c.x + c.w / 2, tabanY + 14, { kalin: true, renk: R.mürekkep, hiza: "center", taban: "top" });
  } else {
    const p = yumusat(d.olus);
    baslik(ctx, d.sinir > 0.2 ? "|8 − 5| < c < 8 + 5  →  3 < c < 13" : "5 + 6 > 8  →  Üçgen oluşur ✓", R.dogru);
    const olcek = Math.min(aralik / d.taban, (tabanY - c.y - 40) / d.tepeY);
    const ortaX = c.x + c.w / 2;
    const bL = [ortaX - olcek * d.taban * 0.5, tabanY], bR = [ortaX + olcek * d.taban * 0.5, tabanY];
    const tp = [bL[0] + olcek * d.tepeX, tabanY - olcek * d.tepeY * p];
    ctx.beginPath(); ctx.moveTo(...bL); ctx.lineTo(...tp); ctx.lineTo(...bR); ctx.closePath();
    ctx.fillStyle = alfaRenk(R.dogru, 0.14 * p); ctx.fill();
    ctx.strokeStyle = R.dogru; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
    daire(ctx, ...tp, 6, R.dogru);
    const kenarOp = pencere(p, 0.4, 1);
    kenarEtiketi(ctx, w, "5" + CM, bL, tp, 1, R.dogru, kenarOp);
    kenarEtiketi(ctx, w, "6" + CM, bR, tp, -1, R.dogru, kenarOp);
    yazi(ctx, "Taban: 8 cm  ·  Kenarlar: 5 cm ve 6 cm", ortaX, tabanY + 14, { kalin: true, renk: R.mürekkep, hiza: "center", taban: "top" });
  }
}

export const model = { ucgenOlur, tepe, ucuncuKenarSiniri, durum };
