// `earthMagnetPoles` sahnesi (11. sınıf Elektrik, Manyetik Alan): coğrafi kutup ve manyetik kutup.
// Yalnızca web (Swift karşılığı yok). Dünya'nın kesiti (daire), düşey dönme ekseni, içinde ~11° eğik çubuk mıknatıs ve
// dışarıda dipol alan çizgileri. Dünya'nın coğrafi kuzeye yakın ucu mıknatısın S kutbudur: alan çizgileri güneyden çıkar,
// kuzeyde girer (ekvatorda alan kuzeye bakar). Ölçekler şematik; kayma (drift) görünür olsun diye abartılıdır.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, sahneler/_manyetik.js; 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, saydam, alfaRenk, tebesirCiz, evre, akici, kart, pano } from "../anim/teknikCizim.js";
import { N_RENK, S_RENK, B_RENK, ACI_RENK, okUcu, harf, kutup, pusula, baslik } from "./_manyetik.js";

export const fazlar = [
  { name: "axis", duration: 3.6 },
  { name: "magnet", duration: 4.2 },
  { name: "lines", duration: 4.6 },
  { name: "compass", duration: 4.4 },
  { name: "declination", duration: 4.4 },
  { name: "drift", duration: 4.6 },
];

// ---------- Model (saf işlevler; ekran koordinatı: x sağ, y aşağı) ----------
export const EGIM_DERECE = 11;       // mıknatıs ekseninin dönme ekseninden eğikliği
export const KAYMA_DERECE = 28;      // "drift" sonunda eğiklik (abartılı)
const rad = (d) => d * Math.PI / 180;

/** Mıknatıs ekseni birim vektörü, S ucuna (coğrafi kuzeye yakın uç) doğru. */
export function eksenYonu(egimRad) { return [Math.sin(egimRad), -Math.cos(egimRad)]; }
/** Dipol momenti m: mıknatısın S'sinden N'sine, yani −a. */
export function momentYonu(egimRad) { const a = eksenYonu(egimRad); return [-a[0], -a[1]]; }
/** Dipol alanı yönü (birim): B ∝ 3(m·r̂)r̂ − m, r̂ merkezden konuma birim vektör. */
export function alanYonu(rx, ry, egimRad) {
  const m = momentYonu(egimRad), k = 3 * (m[0] * rx + m[1] * ry);
  const bx = k * rx - m[0], by = k * ry - m[1], n = Math.hypot(bx, by);
  return [bx / n, by / n];
}
/** Dipol çizgisinin φ'deki noktası (merkezden, eksen çerçevesi a, p): r = L sin²φ; taraf = ±1. */
export function cizgiNoktasi(L, phi, taraf, egimRad) {
  const a = eksenYonu(egimRad), p = [Math.cos(egimRad), Math.sin(egimRad)];
  const r = L * Math.sin(phi) ** 2;
  return [r * (Math.cos(phi) * a[0] + taraf * Math.sin(phi) * p[0]), r * (Math.cos(phi) * a[1] + taraf * Math.sin(phi) * p[1])];
}
/** Pusula iğnesi ile coğrafi kuzey (yukarı) arasındaki açı (haritadan bakış, saat yönünde pozitif), derece: sahnede sabit gösterilen değer. */
export const SAPMA_DERECE = 20;

export function durum(kare) {
  const kay = yumusat(kare.ilerleme("drift"));
  const egim = rad(EGIM_DERECE + (KAYMA_DERECE - EGIM_DERECE) * kay);
  return { egim, kay };
}

// ---------- Çizim ----------
const CX = 292, CY = 214, R = 76, TAM = Math.PI * 2;
const LLER = [1.6, 2.3, 3.1];
const etiket = (ctx, m, x, y, { renk = TC.cizgi, opaklik = 1 } = {}) => kart(ctx, m, x, y, { renk, a: opaklik });

function nokta(ctx, x, y, r, renk) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = renk; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8);
}

/** Çizgiler güneyden kuzeye doğru uzar (ilerleme 0…1); oklar çizilen kısımda. */
function alanCizgileri(ctx, egim, alfa, ilerleme) {
  if (alfa < 0.01) return;
  saydam(ctx, alfa, () => {
    for (const k of LLER) {
      const L = k * R, phi0 = Math.asin(Math.sqrt(R / L)) + 0.02;
      for (const taraf of [1, -1]) {
        const N = 60, nk = [];
        for (let i = 0; i <= N; i++) {
          const phi = Math.PI - phi0 - (Math.PI - 2 * phi0) * i / N;   // φ azalır: güneyden kuzeye (yukarı) doğru
          const [x, y] = cizgiNoktasi(L, phi, taraf, egim);
          nk.push([CX + x, CY + y]);
        }
        kalem(ctx, nk, B_RENK, 2.2, { oran: ilerleme });
        for (const phi of [Math.PI / 2, 1.0, Math.PI - 1.0]) {
          if ((Math.PI - phi0 - phi) / (Math.PI - 2 * phi0) > ilerleme) continue;
          const [x, y] = cizgiNoktasi(L, phi, taraf, egim), [x2, y2] = cizgiNoktasi(L, phi - 0.02, taraf, egim);
          okUcu(ctx, CX + x, CY + y, Math.atan2(y2 - y, x2 - x), 13);
        }
      }
    }
  });
}

/** Dünya: perspektifli enlemler ve dönen meridyenler; arkada kalan yaylar kesikli ve soluk. */
function dunya(ctx, donus) {
  ctx.save();
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, TAM); ctx.fillStyle = TC.kart; ctx.fill(); ctx.fillStyle = alfaRenk(TC.hiz, 0.08); ctx.fill();
  const on = alfaRenk(TC.cizgi, 0.5), arka = alfaRenk(TC.cizgi, 0.22);
  const yay = (ciz, onde) => { ctx.save(); if (!onde) ctx.setLineDash([3, 5]); ctx.beginPath(); ciz(); ctx.strokeStyle = onde ? on : arka; ctx.lineWidth = onde ? 1.5 : 1.2; ctx.stroke(); ctx.restore(); };
  for (let k = 0; k < 6; k++) {
    const f = donus + k * Math.PI / 3, x = R * Math.sin(f);
    yay(() => ctx.ellipse(CX, CY, Math.max(Math.abs(x), 0.5), R, 0, -Math.PI / 2, Math.PI / 2, x < 0), Math.cos(f) > 0);
  }
  for (const dy of [0, -38, 38]) {
    const rx = Math.sqrt(R * R - dy * dy), ry = rx * 0.14;
    yay(() => ctx.ellipse(CX, CY + dy, rx, ry, 0, 0, Math.PI), true);
    yay(() => ctx.ellipse(CX, CY + dy, rx, ry, 0, Math.PI, TAM), false);
  }
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, TAM); tebesirCiz(ctx, TC.cizgi, 2.4);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const d = durum(kare), egim = d.egim;
  const ax = akici(kare.ilerleme("axis")), mg = akici(kare.ilerleme("magnet")), ln = yumusat(kare.ilerleme("lines"));
  const cp = akici(kare.ilerleme("compass")), dc = akici(kare.ilerleme("declination")), kay = d.kay;
  const donus = ortam == null ? 0.4 : 0.35 * ortam;
  const a = eksenYonu(egim), p = [Math.cos(egim), Math.sin(egim)];
  const solukLn = 1 - 0.7 * dc * (1 - kay);          // sapma evresinde çizgiler soluklaşır; drift'te geri gelir
  const yar = R * 0.62, gen = 14;
  const r1 = [-Math.sin(rad(55)), -Math.cos(rad(55))], r2 = [Math.cos(rad(22)), Math.sin(rad(22))];
  const dg = dc * (1 - evre(kare.ilerleme("drift"), 0, 0.25));
  const bx = 500, by = 134, br = 50, dl = rad(SAPMA_DERECE) * dc;
  ctx.save();
  zemin(ctx, w, h, acilisOrani(kare));
  baslik(ctx, "Dünya (kesit)");

  alanCizgileri(ctx, egim, Math.min(1, ln * 4) * solukLn, ln);
  dunya(ctx, donus);

  // çubuk mıknatıs (Dünya'nın içinde): S ucu coğrafi kuzeye yakın
  if (mg > 0.01) saydam(ctx, mg, () => {
    ctx.translate(CX, CY); ctx.rotate(egim);          // yerel −y = a yönü
    kutup(ctx, -gen, -yar, 2 * gen, yar, S_RENK);     // üst yarı: S
    kutup(ctx, -gen, 0, 2 * gen, yar, N_RENK);        // alt yarı: N
    harf(ctx, "S", 0, -yar / 2); harf(ctx, "N", 0, yar / 2);
  });

  // dönme ekseni (düşey) ve coğrafi kutuplar
  if (ax > 0.01) {
    const u = CY - R - 62, alt = CY + R + 62;
    kalem(ctx, [[CX, u], [CX, alt]], TC.cizgi, 2, { oran: ax, kesik: [9, 6] });
    saydam(ctx, ax, () => {
      ctx.beginPath(); ctx.ellipse(CX, CY - R - 27, 24, 8, 0, Math.PI * 1.1, Math.PI * 2.05); tebesirCiz(ctx, TC.cizgi, 2.2);
      okUcu(ctx, CX + 24 * Math.cos(Math.PI * 2.05), CY - R - 27 + 8 * Math.sin(Math.PI * 2.05), Math.atan2(1, 0.3), 12, TC.cizgi);
      nokta(ctx, CX, CY - R, 6, TC.cisim); nokta(ctx, CX, CY + R, 6, TC.cisim);
    });
    etiket(ctx, "Coğrafi K", CX - 62, u, { opaklik: ax });
    etiket(ctx, "Coğrafi G", CX + 62, alt, { opaklik: ax });
    etiket(ctx, "dönme ekseni", CX + 92, CY - R - 34, { opaklik: ax * (1 - mg), renk: TC.soluk });
  }

  // manyetik kutuplar + eğiklik yayı
  const pK = [CX + a[0] * R, CY + a[1] * R], pG = [CX - a[0] * R, CY - a[1] * R];
  if (mg > 0.01) {
    saydam(ctx, mg, () => {
      kalem(ctx, [[CX, CY], [CX + a[0] * (R + 62), CY + a[1] * (R + 62)]], alfaRenk(S_RENK, 0.85), 1.6, { kesik: [5, 5] });
      kalem(ctx, [[CX, CY], [CX - a[0] * (R + 62), CY - a[1] * (R + 62)]], alfaRenk(N_RENK, 0.85), 1.6, { kesik: [5, 5] });
      nokta(ctx, pK[0], pK[1], 7, S_RENK); nokta(ctx, pG[0], pG[1], 7, N_RENK);
      ctx.beginPath(); ctx.arc(CX, CY, R + 44, -Math.PI / 2, -Math.PI / 2 + egim * mg); tebesirCiz(ctx, ACI_RENK, 3);
    });
    if (kay < 0.01) etiket(ctx, "≈11°", CX + 62, CY - R - 62, { opaklik: mg, renk: ACI_RENK });
    const gk = 1 - evre(kare.ilerleme("drift"), 0, 0.2);
    etiket(ctx, "Manyetik K", pK[0] + 74, pK[1] - 4, { opaklik: mg * gk * (1 - dc) });
    etiket(ctx, "Manyetik G", pG[0] - 74, pG[1] + 4, { opaklik: mg * gk * (1 - dc) });
  }

  // alan çizgileri: kutuplarda yüzeye dik (eksen çizgisi) ve dik açı işareti
  if (ln > 0.01) saydam(ctx, ln * solukLn, () => {
    // üstte: eksen boyunca içeri, altta: dışarı; ikisi de −a yönünde
    const yon = Math.atan2(-a[1], -a[0]);
    const u0 = [pK[0] + a[0] * 62, pK[1] + a[1] * 62], u1 = [pK[0] + a[0] * 4, pK[1] + a[1] * 4];
    kalem(ctx, [u0, u1], B_RENK, 2.8, { oran: ln });
    okUcu(ctx, (u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2, yon, 15);
    const l0 = [pG[0] - a[0] * 4, pG[1] - a[1] * 4], l1 = [pG[0] - a[0] * 62, pG[1] - a[1] * 62];
    kalem(ctx, [l0, l1], B_RENK, 2.8, { oran: ln });
    okUcu(ctx, (l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2, yon, 15);
    for (const [pt, s] of [[pK, 1], [pG, -1]]) {
      const o = [pt[0] + s * a[0] * 12, pt[1] + s * a[1] * 12], q = [pt[0] + s * p[0] * 12, pt[1] + s * p[1] * 12];
      kalem(ctx, [o, [o[0] + s * p[0] * 12, o[1] + s * p[1] * 12], q], TC.cizgi, 1.6);
    }
  });

  // pusulalar
  if (cp > 0.01) {
    for (const [rx, ry] of [r1, r2]) {
      const [ex, ey] = alanYonu(rx, ry, egim);
      pusula(ctx, CX + rx * (R + 40), CY + ry * (R + 40), Math.atan2(ey, ex), { r: 25, a: cp * (1 - dc) });
    }
    etiket(ctx, "pusula", CX + r2[0] * (R + 40) + 4, CY + r2[1] * (R + 40) + 44, { opaklik: cp * (1 - dc), renk: TC.soluk });
  }

  // sapma açısı: haritadan (yukarıdan) bakış
  if (dg > 0.01) {
    saydam(ctx, dg, () => {
      pano(ctx, 418, 34, 160, 196, 10);
      ctx.fillStyle = TC.kart; ctx.fillRect(420, 36, 156, 192);
      pusula(ctx, bx, by, dl - Math.PI / 2, { r: br });
      kalem(ctx, [[bx, by], [bx, by - br - 10]], TC.cizgi, 2, { kesik: [7, 5] });
      ctx.beginPath(); ctx.arc(bx, by, 34, -Math.PI / 2, -Math.PI / 2 + dl); tebesirCiz(ctx, ACI_RENK, 3.4);
    });
    etiket(ctx, "Coğrafi K", bx, 58, { opaklik: dg });
    etiket(ctx, "sapma açısı", bx, 208, { opaklik: dg, renk: ACI_RENK });
  }

  // manyetik kutup kayması: eski konum (halka) → yeni konum, coğrafi kutup sabit
  if (kay > 0.001 || kare.basladi("drift")) {
    const g = evre(kare.ilerleme("drift"), 0, 0.2);
    const e0 = rad(EGIM_DERECE), eski = [CX + Math.sin(e0) * R, CY - Math.cos(e0) * R];
    const R2 = R + 20, bas = [CX + Math.sin(e0) * R2, CY - Math.cos(e0) * R2];
    const son = [CX + Math.sin(egim) * R2, CY - Math.cos(egim) * R2];
    saydam(ctx, g, () => {
      ctx.save(); ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(eski[0], eski[1], 8, 0, TAM); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, S_RENK, 2.2); ctx.restore();
      ok(ctx, bas[0], bas[1], son[0], son[1], ACI_RENK, 3.2);
    });
    etiket(ctx, "eski", eski[0] - 46, eski[1] + 22, { opaklik: g });
    etiket(ctx, "yeni", son[0] + 50, son[1] - 14, { opaklik: g });
  }
  ctx.restore();
}

export const model = { eksenYonu, momentYonu, alanYonu, cizgiNoktasi, durum };
