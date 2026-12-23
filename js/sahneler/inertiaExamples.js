// `inertiaExamples` sahnesi (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23): eylemsizliğin dört günlük örneği.
// Ekran dörde bölünür; her evre bir bölmeyi canlandırır, biten bölme son hâliyle kalır. Teknik çizim stili.
import { TC, zemin, kalem, ok, etiket, yaz, saydam, alfaRenk, sinirla, akici, evre, taraliBlok, kutu } from "../anim/teknikCizim.js";

// ---------- Model ----------
/** Otobüs (px, s): sabit hızla gider, `an` saniyesinde `sure` içinde durur. */
export function frenKonumu(t, v = 60, an = 1.2, sure = 0.35) {
  if (t <= an) return v * t;
  const u = Math.min(t - an, sure);
  return v * an + v * u - v * u * u / (2 * sure);
}
/** Duran otobüs `an` saniyesinde sabit ivmeyle kalkar. */
export const kalkisKonumu = (t, a = 70, an = 0.8) => (t <= an ? 0 : a * (t - an) * (t - an) / 2);
/** Şemsiyenin açısı: `an` saniyesine dek döner, sonra durur. */
export const semsiyeAcisi = (t, w = 4, an = 1.4) => w * Math.min(t, an);

const GEN = 286, YUK = 191;
const KUTULAR = [[5, 5], [294, 5], [5, 199], [294, 199]];
const BASLIK = ["Ani duruş", "Ani kalkış", "Masa örtüsü", "Islak şemsiye"];
const EVRE = ["busStop", "busStart", "tablecloth", "umbrella"];

/** Otobüs ve ayakta yolcu. x: otobüsün sol kenarı; egim: gövdenin düşeyle açısı (+ ileri). */
function otobus(ctx, x, egim, hiz) {
  const zy = 150;
  kalem(ctx, [[8, zy + 24], [GEN - 8, zy + 24]], TC.cizgi, 2);
  kutu(ctx, x, 46, 150, 108, { r: 10, dolgu: alfaRenk(TC.cizgi, 0.06) });
  for (let i = 0; i < 3; i++) kalem(ctx, [[x + 14 + i * 44, 60], [x + 48 + i * 44, 60], [x + 48 + i * 44, 86], [x + 14 + i * 44, 86], [x + 14 + i * 44, 60]], alfaRenk(TC.cizgi, 0.4), 1.2);
  for (const cx of [x + 30, x + 120]) { ctx.beginPath(); ctx.arc(cx, zy + 11, 13, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 2.4; ctx.stroke(); }
  // Yolcu: ayaklar tabana bağlı
  const ax = x + 72, ay = zy - 2, kal = [ax, ay - 34], a = egim;
  const nokta = (u) => [kal[0] + Math.sin(a) * u, kal[1] - Math.cos(a) * u];
  kalem(ctx, [[ax - 10, ay], kal, [ax + 10, ay]], TC.konum, 4);
  const omuz = nokta(34), bas = nokta(49);
  kalem(ctx, [kal, omuz], TC.konum, 5);
  kalem(ctx, [[omuz[0] - 16, omuz[1] + 18], omuz, [omuz[0] + 16, omuz[1] + 18]], TC.konum, 3);
  ctx.beginPath(); ctx.arc(bas[0], bas[1], 11, 0, 7); ctx.fillStyle = TC.konum; ctx.fill();
  if (hiz > 2) ok(ctx, x + 75, 36, x + 75 + Math.min(hiz * 0.8, 60), 36, TC.hiz, 3);
}

function durus(ctx, t) {
  const x = 14 + frenKonumu(t), egim = 0.6 * akici((t - 1.2) / 0.6);
  otobus(ctx, x, egim, t < 1.2 ? 60 : 60 * sinirla(1 - (t - 1.2) / 0.35));
  saydam(ctx, evre(t, 1.7, 2.1), () => yaz(ctx, "gövde ileri", GEN - 12, 36, { capa: "trailing", renk: TC.konum, ag: 700 }));
}
function kalkis(ctx, t) {
  const x = 14 + Math.min(kalkisKonumu(t), 115), egim = -0.55 * akici((t - 0.8) / 0.6);
  otobus(ctx, x, egim, t < 0.8 ? 0 : Math.min(70 * (t - 0.8), 75));
  saydam(ctx, evre(t, 1.7, 2.1), () => yaz(ctx, "gövde geride", 12, 36, { renk: TC.konum, ag: 700 }));
}
function ortu(ctx, t) {
  const masa = 132, u = Math.max(t - 0.9, 0), kayma = 700 * u * u; // örtü sağa hızla çekilir
  kalem(ctx, [[36, masa], [210, masa]], TC.cizgi, 3);
  kalem(ctx, [[48, masa], [48, 176]], TC.cizgi, 3); kalem(ctx, [[198, masa], [198, 176]], TC.cizgi, 3);
  const altta = 30 + kayma < 150, dusus = altta ? 0 : 4 * akici((kayma - 120) / 40), kay = 6 * akici((t - 0.9) / 0.4);
  if (30 + kayma < GEN - 8) kutu(ctx, 30 + kayma, masa - 6, Math.min(186, GEN - 8 - 30 - kayma), 5, { r: 2, renk: TC.ivme, dolgu: alfaRenk(TC.ivme, 0.5), kal: 1.4 });
  const taban = masa - 7 + dusus;
  kalem(ctx, [[68 + kay, taban - 46], [72 + kay, taban], [96 + kay, taban], [100 + kay, taban - 46]], TC.cizgi, 2.4); // bardak
  kalem(ctx, [[70 + kay, taban - 24], [98 + kay, taban - 24]], TC.hiz, 2);
  kalem(ctx, [[126 + kay, taban - 8], [140 + kay, taban], [176 + kay, taban], [190 + kay, taban - 8], [126 + kay, taban - 8]], TC.cizgi, 2.4); // tabak
  if (u > 0 && 30 + kayma < 200) ok(ctx, 216, masa + 14, 268, masa + 14, TC.kuvvet, 3);
  saydam(ctx, evre(t, 1.6, 2), () => yaz(ctx, "eşyalar yerinde", GEN / 2, 60, { capa: "center", renk: TC.konum, ag: 700 }));
}
function semsiye(ctx, t) {
  const cx = 92, cy = 106, r = 44, an = 1.4, aci = semsiyeAcisi(t);
  yaz(ctx, "üstten", GEN - 12, 24, { capa: "trailing", renk: TC.soluk });
  ctx.beginPath();
  for (let i = 0; i <= 8; i++) { const q = aci + i * Math.PI / 4; i ? ctx.lineTo(cx + r * Math.cos(q), cy + r * Math.sin(q)) : ctx.moveTo(cx + r, cy + 0); }
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const q = aci + i * Math.PI / 4; ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(q), cy + r * Math.sin(q)); ctx.lineTo(cx + r * Math.cos(q + Math.PI / 4), cy + r * Math.sin(q + Math.PI / 4)); }
  ctx.strokeStyle = TC.cizgi; ctx.lineWidth = 1.8; ctx.lineJoin = "round"; ctx.stroke();
  // Damlalar: durma anındaki teğet doğrultuda, sabit hızla (düşey hareket üstten görünmez)
  const u = Math.max(t - an, 0), yol = Math.min(u * 90, 64), a0 = 4 * an;
  for (let i = 0; i < 8; i++) {
    const q = a0 + i * Math.PI / 4, x0 = cx + r * Math.cos(q), y0 = cy + r * Math.sin(q);
    const x = u > 0 ? x0 - Math.sin(q) * yol : cx + r * Math.cos(aci + i * Math.PI / 4), y = u > 0 ? y0 + Math.cos(q) * yol : cy + r * Math.sin(aci + i * Math.PI / 4);
    if (u > 0) kalem(ctx, [[x0, y0], [x, y]], alfaRenk(TC.hiz, 0.6), 1.4, { kesik: [4, 4] });
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = TC.hiz; ctx.fill();
  }
  if (t < an) { ctx.beginPath(); ctx.arc(cx, cy, r + 14, -1.2, 0.4); ctx.strokeStyle = TC.ivme; ctx.lineWidth = 2.6; ctx.stroke(); ok(ctx, cx + (r + 14) * Math.cos(0.3), cy + (r + 14) * Math.sin(0.3), cx + (r + 14) * Math.cos(0.62), cy + (r + 14) * Math.sin(0.62), TC.ivme, 2.6); }
  saydam(ctx, evre(t, 1.8, 2.2), () => { yaz(ctx, "durdu", GEN - 12, 150, { capa: "trailing", renk: TC.konum, ag: 700 }); yaz(ctx, "damla gider", GEN - 12, 175, { capa: "trailing", renk: TC.hiz, ag: 700 }); });
}

export function ciz(ctx, w, h, kare) {
  zemin(ctx, w, h);
  const cizimler = [durus, kalkis, ortu, semsiye];
  KUTULAR.forEach(([x, y], i) => {
    const ad = EVRE[i], acik = kare.basladi(ad), t = !acik ? 0 : kare.faz === ad ? kare.gecen : 1e3;
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.rect(0, 0, GEN, YUK); ctx.fillStyle = alfaRenk(TC.kart, 0.55); ctx.fill();
    ctx.strokeStyle = alfaRenk(TC.cizgi, acik ? 0.55 : 0.25); ctx.lineWidth = 1.2; ctx.stroke(); ctx.clip();
    saydam(ctx, acik ? 1 : 0.35, () => { cizimler[i](ctx, t); });
    yaz(ctx, BASLIK[i], 12, i < 2 ? 17 : 24, { ag: 700, renk: TC.cizgi });
    ctx.restore();
  });
}
