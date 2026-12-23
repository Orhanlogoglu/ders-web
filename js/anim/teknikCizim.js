// "Teknik çizim" (blueprint) görsel stili: mavi zemin, ince ızgara, beyaz çizgi, ölçü okları, kendini çizen çizgiler.
// Pilot: sahneler/fallGraphs.js (2026-12-23). Yalnızca çizim yardımcıları; fizik içermez.
import { yaz, olc, satirYuksekligi } from "../sahneler/_dusme.js";
import { sinirla, alfaRenk, yuvarlakDikdortgen } from "./cizim.js";
export { yaz, olc, satirYuksekligi, sinirla, alfaRenk };

export const TC = {
  ust: "#15508F", alt: "#0B3566", kart: "#0D3E75", cizgi: "#EAF4FF", soluk: "#A9C8E8",
  hiz: "#6FE3FF", konum: "#FFE27A", ivme: "#FFB067", cisim: "#FFFFFF",
};
/** Hızlanıp yavaşlayan yumuşak geçiş (beşinci derece; uçlarda hız ve ivme sıfır). */
export const akici = (t) => { t = sinirla(t); return t * t * t * (t * (6 * t - 15) + 10); };
/** a–b aralığının akıcı ilerlemesi. */
export const evre = (t, a, b) => akici((t - a) / (b - a));
export const karistir = (a, b, t) => a + (b - a) * t;

export function saydam(ctx, a, cizici) {
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(a, 1); cizici(); ctx.restore();
}

/** Mavi zemin, ince/kalın ızgara, çift çerçeve. acilis: 0…1, ızgara soldan sağa çizilir. */
export function zemin(ctx, w, h, acilis = 1, hucre = 13) {
  const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
  g.addColorStop(0, TC.ust); g.addColorStop(1, TC.alt);
  ctx.save();
  yuvarlakDikdortgen(ctx, 0, 0, w, h, 12); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  for (const [kat, op, kal] of [[1, 0.1, 0.6], [5, 0.2, 0.9]]) {
    ctx.beginPath();
    for (let x = hucre * kat; x < w; x += hucre * kat) { const u = h * sinirla(acilis * 2 - x / w); if (u > 0) { ctx.moveTo(x, 0); ctx.lineTo(x, u); } }
    for (let y = hucre * kat; y < h; y += hucre * kat) { const u = w * sinirla(acilis * 2 - y / h); if (u > 0) { ctx.moveTo(0, y); ctx.lineTo(u, y); } }
    ctx.strokeStyle = alfaRenk(TC.cizgi, op); ctx.lineWidth = kal; ctx.stroke();
  }
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.55); ctx.lineWidth = 1.2; ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.restore();
}

/** Çok parçalı çizginin ilk `oran` kadarını çizer (kalem etkisi). */
export function kalem(ctx, nk, renk, kal = 2, { oran = 1, kesik = null } = {}) {
  if (!(oran > 0) || nk.length < 2) return;
  let kalan = 0;
  for (let i = 1; i < nk.length; i++) kalan += Math.hypot(nk[i][0] - nk[i - 1][0], nk[i][1] - nk[i - 1][1]);
  kalan *= Math.min(oran, 1);
  ctx.save(); ctx.beginPath(); ctx.moveTo(...nk[0]);
  for (let i = 1; i < nk.length && kalan > 0; i++) {
    const [x0, y0] = nk[i - 1], [x1, y1] = nk[i], u = Math.hypot(x1 - x0, y1 - y0), k = u > 0 ? Math.min(kalan / u, 1) : 1;
    ctx.lineTo(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); kalan -= u;
  }
  ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = kesik ? "butt" : "round"; ctx.lineJoin = "round";
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke(); ctx.restore();
}

/** Dolu, ince başlı ok. Kısa oklarda baş küçülür. */
export function ok(ctx, x0, y0, x1, y1, renk, kal = 2.6) {
  const u = Math.hypot(x1 - x0, y1 - y0);
  if (u < 1.5) return;
  const b = Math.min(kal * 4.2, u * 0.6), ux = (x1 - x0) / u, uy = (y1 - y0) / u, g = b * 0.42;
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = renk; ctx.lineWidth = kal;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - ux * b * 0.8, y1 - uy * b * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * b - uy * g, y1 - uy * b + ux * g); ctx.lineTo(x1 - ux * b + uy * g, y1 - uy * b - ux * g); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/** Düşey ölçü çizgisi: iki uçta uzatma çizgisi ve ok. */
export function olcuDusey(ctx, x, y0, y1, renk, oran = 1, uzat = 7) {
  const orta = (y0 + y1) / 2, k = akici(oran);
  kalem(ctx, [[x - uzat, y0], [x + uzat, y0]], renk, 1.4, { oran: k }); kalem(ctx, [[x - uzat, y1], [x + uzat, y1]], renk, 1.4, { oran: k });
  ok(ctx, x, orta, x, karistir(orta, y0, k), renk, 1.8); ok(ctx, x, orta, x, karistir(orta, y1, k), renk, 1.8);
}

/** Teknik resimdeki top: beyaz kontur, merkez çizgileri. dolu: 0 hayalet … 1 gerçek cisim. */
export function top(ctx, x, y, r, dolu = 1) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = dolu >= 1 ? TC.cisim : alfaRenk(TC.cisim, 0.12); ctx.fill();
  ctx.strokeStyle = TC.cizgi; ctx.lineWidth = dolu >= 1 ? 2 : 1.3; ctx.stroke();
  const m = r + 3.5;
  ctx.beginPath(); ctx.moveTo(x - m, y); ctx.lineTo(x + m, y); ctx.moveTo(x, y - m); ctx.lineTo(x, y + m);
  ctx.strokeStyle = dolu >= 1 ? alfaRenk(TC.alt, 0.7) : alfaRenk(TC.cizgi, 0.5); ctx.lineWidth = 0.9; ctx.stroke();
  ctx.restore();
}

/** Yazının arkasına zemin rengi koyan etiket (çizgilerin üstünde okunur). */
export function etiket(ctx, metin, x, y, renk, capa = "center", ag = 700) {
  const g = olc(ctx, metin, ag) + 10, sy = satirYuksekligi(), sol = capa === "leading" ? x - 5 : capa === "trailing" ? x - g + 5 : x - g / 2;
  yuvarlakDikdortgen(ctx, sol, y - sy / 2, g, sy, 5); ctx.fillStyle = alfaRenk(TC.kart, 0.88); ctx.fill();
  yaz(ctx, metin, x, y, { ag, renk, capa });
}

/** Yatay ölçü çizgisi: iki uçta uzatma çizgisi ve ok. */
export function olcuYatay(ctx, y, x0, x1, renk, oran = 1, uzat = 7) {
  const orta = (x0 + x1) / 2, k = akici(oran);
  kalem(ctx, [[x0, y - uzat], [x0, y + uzat]], renk, 1.4, { oran: k }); kalem(ctx, [[x1, y - uzat], [x1, y + uzat]], renk, 1.4, { oran: k });
  ok(ctx, orta, y, karistir(orta, x0, k), y, renk, 1.8); ok(ctx, orta, y, karistir(orta, x1, k), y, renk, 1.8);
}
