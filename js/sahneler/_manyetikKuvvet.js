// Manyetik alan / manyetik kuvvet sahnelerinin teknik çizim ortak yardımcıları (solenoidField, electromagnetUses, wireForce,
// loopForce, movingCharge, chargedParticles). Yalnızca çizim; fizik içermez.
// Renk: N kutbu TC.kuvvet, S kutbu TC.hiz (harf her zaman yazılır); alan B TC.konum; akım I TC.ivme; kuvvet TC.kuvvet; hız TC.cizgi.
import { TC, zemin, acilisOrani, tebesirCiz, tebesir, kalem, yaz, etiket, saydam, alfaRenk } from "../anim/teknikCizim.js";

export const ALAN = TC.konum, AKIM = TC.ivme, KUVVET = TC.kuvvet, HIZ = TC.cizgi;
export const kutupRengi = (ad) => (ad === "N" ? TC.kuvvet : TC.hiz);
const TAM = Math.PI * 2;

/** Mavi ızgara zemin; ilk evrede ızgara çizilerek açılır (hareketi azaltılmış kipte hazır). */
export const arka = (ctx, w, h, kare, ortam) => zemin(ctx, w, h, ortam == null ? 1 : acilisOrani(kare));

/** Düşeyde ortalanmış yazı (*eğik* destekli). hiza: "left" | "center" | "right". */
export function yazi(ctx, metin, x, y, { renk = TC.cizgi, hiza = "left", ag = 600, boyut = 20 } = {}) {
  return yaz(ctx, metin, x, y, { renk, ag, boyut, capa: hiza === "left" ? "leading" : hiza === "right" ? "trailing" : "center" });
}
/** Zemin renkli kartlı etiket (çizgilerin üstünde okunur). */
export function etik(ctx, metin, x, y, { renk = TC.cizgi, hiza = "center", a = 1 } = {}) {
  saydam(ctx, a, () => etiket(ctx, metin, x, y, renk, hiza === "left" ? "leading" : hiza === "right" ? "trailing" : "center"));
}

/** Açık yol (nokta dizisi) ya da hazır yol için tebeşir çizgisi. */
export function cizgi(ctx, nk, renk, kal = 2, kesik = null) { kalem(ctx, nk, renk, kal, { kesik }); }
/** Elips yayı (perspektif derinliği: arka yay kesikli). */
export function yay(ctx, cx, cy, rx, ry, a0, a1, renk, kal = 2, kesik = null) {
  ctx.save(); ctx.lineCap = kesik ? "butt" : "round"; if (kesik) ctx.setLineDash(kesik);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, a0, a1); tebesirCiz(ctx, renk, kal); ctx.restore();
}
/** Kapalı çokgen: dolgu + kontur. */
export function cokgen(ctx, nk, { renk = TC.cizgi, dolgu = alfaRenk(TC.cizgi, 0.14), kal = 1.8, zeminli = true } = {}) {
  ctx.save(); ctx.lineJoin = "round"; ctx.beginPath();
  nk.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  if (zeminli) { ctx.fillStyle = TC.alt; ctx.fill(); }
  ctx.fillStyle = dolgu; ctx.fill(); tebesirCiz(ctx, renk, kal); ctx.restore();
}
export function daire(ctx, x, y, r, { renk = TC.cizgi, dolgu = null, kal = 1.8 } = {}) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM);
  if (dolgu) { ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = dolgu; ctx.fill(); }
  tebesirCiz(ctx, renk, kal);
}
/** Dolu ok ucu; aci matematik yönünde (yukarı = +π/2). */
export function ucOk(ctx, x, y, aci, boy = 12, renk = ALAN) {
  const dx = Math.cos(aci), dy = -Math.sin(aci);
  ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
/** ⊗ (isaret < 0 değil, `iceri`) / ⊙ simgesi. isaret > 0: ⊙ sayfadan dışarı, < 0: ⊗ içeri; |isaret| küçükken küçülür. */
export function sayfaSimge(ctx, x, y, isaret, { r = 8, a = 1, renk = ALAN, dolgu = false } = {}) {
  const k = Math.abs(isaret); if (k < 0.04) return;
  saydam(ctx, a, () => {
    const rr = r * (0.4 + 0.6 * k);
    daire(ctx, x, y, rr, { renk, dolgu: dolgu ? alfaRenk(renk, 0.18) : null, kal: r > 12 ? 2.4 : 1.7 });
    if (isaret < 0) {
      const u = rr * 0.55; ctx.beginPath(); ctx.moveTo(x - u, y - u); ctx.lineTo(x + u, y + u); ctx.moveTo(x - u, y + u); ctx.lineTo(x + u, y - u);
      ctx.lineCap = "round"; tebesirCiz(ctx, renk, r > 12 ? 2.4 : 1.7);
    } else { ctx.beginPath(); ctx.arc(x, y, rr * 0.3, 0, TAM); ctx.fillStyle = renk; ctx.fill(); }
  });
}
/** Kutup rozeti: renkli halka içinde N ya da S harfi. */
export function kutup(ctx, x, y, ad, { r = 18, a = 1 } = {}) {
  saydam(ctx, a, () => {
    const c = kutupRengi(ad);
    daire(ctx, x, y, r, { renk: c, dolgu: alfaRenk(c, 0.3), kal: 2.4 });
    yazi(ctx, ad, x, y + 1, { ag: 800, renk: TC.cizgi, hiza: "center" });
  });
}
/** Teknik resimde tel: beyaz çift kontur. */
export function tel(ctx, nk, kal = 11, renk = TC.cizgi) {
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
  nk.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  tebesirCiz(ctx, renk, kal); ctx.strokeStyle = TC.kart; ctx.lineWidth = Math.max(kal - 4.5, 1); ctx.stroke(); ctx.restore();
}
