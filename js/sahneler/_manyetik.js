// Manyetizma sahnelerinin ortak teknik çizim parçaları: çubuk mıknatıs, pusula, ⊙/⊗ kesiti, ok başı, başlık.
// Renk düzeni: N kutbu sıcak (TC.kuvvet), S kutbu soğuk (TC.hiz), harf her zaman yazılır; B sarı (TC.konum); akım turuncu (TC.ivme).
import { TC, tebesir, tebesirCiz, saydam, alfaRenk, yaz, etiket, olc } from "../anim/teknikCizim.js";

export const N_RENK = TC.kuvvet, S_RENK = TC.hiz, B_RENK = TC.konum, I_RENK = TC.ivme;
export const ACI_RENK = TC.surtunme; // açı ve sapma ölçüleri (alan, akım ve kutup renklerinden ayrı)

/** Dolu ok başı. aci: ekran açısı (rad). */
export function okUcu(ctx, x, y, aci, boy = 13, renk = B_RENK) {
  const dx = Math.cos(aci), dy = Math.sin(aci);
  ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}

/** Kutup harfi: koyu haleli beyaz (renkli gövde ve alan çizgisi üstünde okunur). */
export function harf(ctx, metin, x, y, boyut = 22) {
  ctx.save();
  ctx.font = `800 ${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  ctx.lineWidth = 4; ctx.strokeStyle = alfaRenk(TC.alt, 0.85); ctx.strokeText(metin, x, y);
  ctx.fillStyle = TC.cisim; ctx.fillText(metin, x, y);
  ctx.restore();
}

/** Yarım mıknatıs gövdesi (dikdörtgen parça): koyu zemin, renkli dolgu, renkli kontur. */
export function kutup(ctx, x, y, w, h, renk, dolu = 0.5) {
  ctx.beginPath(); ctx.rect(x, y, w, h);
  ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk, dolu); ctx.fill();
  tebesirCiz(ctx, renk, 2);
}

/** Yatay çubuk mıknatıs; (cx, cy) merkez. isaret +1: N sağda. olcek: yatay daralma (çevirme). harfler: false → yalnız gövde. */
export function cubukMiknatis(ctx, cx, cy, boy, kal, { isaret = 1, a = 1, olcek = 1, harfler = true, boyut = 22 } = {}) {
  saydam(ctx, a, () => {
    ctx.translate(cx, cy);
    const y = -kal / 2, w = boy / 2 * olcek;
    kutup(ctx, -w, y, w, kal, isaret > 0 ? S_RENK : N_RENK);
    kutup(ctx, 0, y, w, kal, isaret > 0 ? N_RENK : S_RENK);
    if (harfler) { harf(ctx, isaret > 0 ? "S" : "N", -w / 2, 1, boyut); harf(ctx, isaret > 0 ? "N" : "S", w / 2, 1, boyut); }
  });
}

/** İbre (kadransız): aci ekran açısı, N ucu o yöne bakar. */
export function ibre(ctx, x, y, aci, { boy = 26, gen = boy * 0.19, a = 1 } = {}) {
  saydam(ctx, a, () => {
    ctx.translate(x, y); ctx.rotate(aci);
    for (const [renk, t] of [[N_RENK, 1], [S_RENK, -1]]) {
      ctx.beginPath(); ctx.moveTo(t * boy / 2, 0); ctx.lineTo(0, -gen); ctx.lineTo(0, gen); ctx.closePath();
      ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0, Math.max(1.6, gen * 0.35), 0, Math.PI * 2); ctx.fillStyle = TC.cisim; ctx.fill();
  });
}

/** Pusula: kadran + ibre (+ dört yön çentiği). */
export function pusula(ctx, x, y, aci, { r = 17, a = 1 } = {}) {
  saydam(ctx, a, () => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = TC.kart; ctx.fill();
    tebesirCiz(ctx, TC.cizgi, r > 30 ? 2.2 : 1.6);
    ctx.beginPath();
    for (let k = 0; k < 4; k++) {
      const c = Math.cos(k * Math.PI / 2), s = Math.sin(k * Math.PI / 2);
      ctx.moveTo(x + c * r, y + s * r); ctx.lineTo(x + c * (r - Math.max(2.5, r * 0.14)), y + s * (r - Math.max(2.5, r * 0.14)));
    }
    ctx.strokeStyle = alfaRenk(TC.cizgi, 0.7); ctx.lineWidth = 1.2; ctx.stroke();
    ibre(ctx, x, y, aci, { boy: r * 1.65, gen: r * 0.27 });
  });
}

/** Sayfaya dik akım/alan kesiti: yon +1 ⊙ (okuyucuya), −1 ⊗ (içe). */
export function kesitIsareti(ctx, x, y, r, yon, { renk = I_RENK, a = 1 } = {}) {
  saydam(ctx, a, () => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = TC.alt; ctx.fill();
    tebesirCiz(ctx, renk, Math.max(1.8, r * 0.2));
    ctx.fillStyle = renk; ctx.strokeStyle = renk; ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, r * 0.22);
    if (yon > 0) { ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
    else if (yon < 0) { const k = r * 0.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.stroke(); }
  });
}

/** Sol üst sahne başlığı. */
export function baslik(ctx, metin, x = 16, y = 28) {
  etiket(ctx, metin, x, y, TC.cizgi, "leading", 800);
  return olc(ctx, metin, 800);
}

/** Saydamlıklı, ortalanmış düz yazı. */
export function satir(ctx, metin, x, y, { renk = TC.cizgi, a = 1, ag = 600, capa = "center" } = {}) {
  saydam(ctx, a, () => yaz(ctx, metin, x, y, { renk, ag, capa }));
}
