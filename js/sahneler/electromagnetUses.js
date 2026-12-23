// `electromagnetUses` sahnesi (11. sınıf Elektrik, Manyetik Alan): elektromıknatısın kullanım alanları.
// Yalnızca web (Swift karşılığı yok). Her evre kendi şemasını çizer (önceki evrenin şeması yerine geçer; özet hepsini kartlarda toplar).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); tüm cisimler 2B. Akım turuncu, alan sarı,
// kuvvet kırmızı; N kutbu sıcak, S kutbu soğuk renk ve her zaman harfiyle.
import { yumusat, pencere, yuvarlakDikdortgen, karistir } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, tebesirCiz, kutu, pano, disk, yerCizgisi } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cizgi, yay, cokgen, daire, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";

export const fazlar = [
  { name: "core", duration: 4.5 },
  { name: "crane", duration: 5 },
  { name: "bell", duration: 4.5 },
  { name: "speaker", duration: 4 },
  { name: "maglev", duration: 4.5 },
  { name: "summary", duration: 3.5 },
];

// ---------- Model (saf işlevler) ----------
/** Çekirdek evresi: akım açık aralığı [0.15, 0.68]. */
export const CEKIRDEK_ZAMAN = { ac: 0.15, kes: 0.68 };
export function cekirdekAkim(p) { return p >= CEKIRDEK_ZAMAN.ac && p < CEKIRDEK_ZAMAN.kes; }
/** Çivi/ataşların kalkma oranı 0…1: akım açılınca yükselir, kesilince serbest düşer (ivmeli). */
export function cekirdekKalkis(p) {
  const kalk = yumusat(pencere(p, 0.25, 0.5)), u = pencere(p, CEKIRDEK_ZAMAN.kes, 0.95);
  return kalk * (1 - u * u);
}
/** Vinç: mıknatısın (merkez) konumu; akım [0.2, 0.68). */
export function vincKonum(p) {
  const s1 = yumusat(pencere(p, 0, 0.2)), s2 = yumusat(pencere(p, 0.34, 0.64));
  return { x: 150 + 295 * s2, y: 80 + 194 * s1 - 184 * s2 };
}
export function vincAkim(p) { return p >= 0.2 && p < 0.68; }
/** Zil/röle: armatürün dönme açısı (rad); akım [0.15, 0.6). En büyük değer THETA. */
export const THETA = 0.125;
export function armaturAci(p) { return THETA * yumusat(pencere(p, 0.15, 0.3)) * (1 - yumusat(pencere(p, 0.6, 0.75))); }
/** Hoparlör: bobinin yatay yer değiştirmesi (px) ve akım (−1…1), t saniye. */
export function hoparlor(t, genlik) { const f = Math.sin(2 * Math.PI * 1.2 * t); return { akim: f * genlik, yer: 8 * f * genlik }; }
/** Raylı tren: kaldırma aralığı (px) ve arka-ön mıknatıs merkezleri. */
export function trenDurum(p) {
  const kaldir = yumusat(pencere(p, 0.12, 0.3)), s = yumusat(pencere(p, 0.35, 0.95)), x0 = 60 + 190 * s;
  return { kaldir, aralik: 22 * kaldir, x0, arka: x0 + 63, on: x0 + 203, hareket: s > 0 && s < 1 };
}
/** Ray bloğunun kutbu: "N" | "S" | null. Altı, kaldırma için trenin mıknatısıyla aynı; öndeki blok zıt (çeker), arkadaki aynı (iter). */
export function blokKutup(bc, arka, on) {
  if (Math.abs(bc - on) < 20) return "N";
  if (Math.abs(bc - arka) < 20) return "S";
  if (bc > on && bc - on < 60) return "S";
  if (bc < arka && arka - bc < 60) return "S";
  return null;
}

// ---------- Ortak çizim ----------
const DALGA = TC.cizgi, N_RENK = TC.kuvvet, S_RENK = TC.hiz;
const TEL = alfaRenk(TC.cizgi, 0.9);

/** Demir parça (çelik): konturlu, hafif dolu. */
function celik(ctx, x, y, w, h, r = 4) { kutu(ctx, x, y, w, h, { r, dolgu: alfaRenk(TC.cizgi, 0.24) }); }
/** Düşey demir çekirdek: yandan silindir (üst elips, alt ön yay). */
function cekirdekSilindir(ctx, x, y0, y1, w) {
  const cx = x + w / 2;
  ctx.fillStyle = TC.alt; ctx.fillRect(x, y0, w, y1 - y0); ctx.fillStyle = alfaRenk(TC.cizgi, 0.2); ctx.fillRect(x, y0, w, y1 - y0);
  cizgi(ctx, [[x, y0], [x, y1]], TC.cizgi, 1.8); cizgi(ctx, [[x + w, y0], [x + w, y1]], TC.cizgi, 1.8);
  yay(ctx, cx, y0, w / 2, 6, 0, Math.PI * 2, TC.cizgi, 1.6); yay(ctx, cx, y1, w / 2, 6, 0, Math.PI, TC.cizgi, 1.6);
}
function akimEtiketi(ctx, acik, metin) {
  const m = metin ?? (acik ? "Akım: açık" : "Akım: kapalı");
  const gen = yazi(ctx, m, 566, 26, { ag: 700, hiza: "right", renk: acik ? AKIM : TC.soluk });
  daire(ctx, 566 - gen - 16, 26, 7, { renk: acik ? AKIM : TC.soluk, dolgu: alfaRenk(acik ? AKIM : TC.soluk, acik ? 0.9 : 0.15) });
}
/** Düşey çekirdek etrafında bakır sarımlar: ön yarı düz eğik, arka yarı kesikli. */
function sarim(ctx, cx, y0, y1, genis, n) {
  for (let i = 0; i < n; i++) {
    const y = y0 + (y1 - y0) * i / (n - 1), a = cx - genis / 2 - 6, b = cx + genis / 2 + 6;
    if (i < n - 1) cizgi(ctx, [[b, y - 5], [a, y + 5 + (y1 - y0) / (n - 1)]], alfaRenk(AKIM, 0.4), 1.4, [4, 4]);
    cizgi(ctx, [[a, y + 5], [b, y - 5]], AKIM, 4);
  }
}
const kablo = (ctx, pts, renk = TEL) => cizgi(ctx, pts, renk, 2.4);
const zemin = (ctx, y) => yerCizgisi(ctx, 8, 577, y);
function ataş(ctx, x, y, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  yuvarlakDikdortgen(ctx, -5, -11, 10, 22, 5); tebesirCiz(ctx, TC.cizgi, 2);
  yuvarlakDikdortgen(ctx, -2, -6, 4, 14, 2); tebesirCiz(ctx, TC.cizgi, 1.6);
  ctx.restore();
}
function civi(ctx, hx, hy, a, boy = 52) {         // (hx,hy) başı; gövde yönü (sin a, cos a): a=0 aşağı
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-a);
  cokgen(ctx, [[-9, -3], [9, -3], [9, 3], [-9, 3]], { dolgu: alfaRenk(TC.cizgi, 0.35), kal: 1.5 });
  cokgen(ctx, [[-2.8, 3], [2.8, 3], [0, boy]], { dolgu: alfaRenk(TC.cizgi, 0.35), kal: 1.5 });
  ctx.restore();
}
function parca(ctx, x, y, rot, w, h) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  cokgen(ctx, [[-w / 2, -h / 2], [w / 2 - 3, -h / 2 + 2], [w / 2, h / 2], [-w / 2 + 4, h / 2 - 1]], { dolgu: alfaRenk(TC.soluk, 0.4), renk: TC.cizgi, kal: 1.5 });
  ctx.restore();
}

// ---------- Evre 1: demir çekirdekli makara ----------
function cekirdekCiz(ctx, p, t) {
  const acik = cekirdekAkim(p), kalk = cekirdekKalkis(p);
  const alan = yumusat(pencere(p, 0.15, 0.3)) * (1 - yumusat(pencere(p, 0.65, 0.72)));
  yazi(ctx, "Demir çekirdekli makara", 16, 26, { ag: 700 });
  akimEtiketi(ctx, acik);
  zemin(ctx, 352);
  // alan çizgileri (çekirdeğin arkasında)
  if (alan > 0.01) {
    saydam(ctx, alan, () => {
      for (const [rx, ry] of [[50, 96], [88, 118]]) {
        yay(ctx, 292, 160, rx, ry, 0, Math.PI * 2, ALAN, 2.2);
        ucOk(ctx, 292 - rx, 160, -Math.PI / 2, 14); ucOk(ctx, 292 + rx, 160, -Math.PI / 2, 14);
      }
    });
  }
  const sg = yumusat(pencere(p, CEKIRDEK_ZAMAN.ac - 0.06, CEKIRDEK_ZAMAN.ac)) * (1 - yumusat(pencere(p, CEKIRDEK_ZAMAN.kes - 0.03, CEKIRDEK_ZAMAN.kes + 0.03)));
  const L = (a, b) => karistir(a, b, kalk);
  const cv = [L(190, 292), L(338, 256), L(Math.PI / 2, 0)];
  // çekirdek ve sarımlar
  cekirdekSilindir(ctx, 273, 70, 252, 38);
  sarim(ctx, 292, 98, 212, 38, 7);
  // devre
  kablo(ctx, [[316, 108], [470, 108], [470, 148]]); kablo(ctx, [[470, 162], [470, 208], [430, 208]]); kablo(ctx, [[392, 208], [316, 208]]);
  cizgi(ctx, [[463, 148], [477, 148]], TC.cizgi, 6); cizgi(ctx, [[456, 162], [484, 162]], TC.cizgi, 2.6); // uzun çizgi (+) altta: akım alttan çıkar
  for (const sx of [392, 430]) daire(ctx, sx, 208, 5, { dolgu: TC.alt, kal: 2 });
  cizgi(ctx, [[392, 208], [karistir(426, 430, sg), karistir(184, 208, sg)]], TC.cizgi, 3);
  if (acik) {
    const L = 159 + 100 + 159, yol = [[316, 108], [470, 108], [470, 208], [316, 208]];
    for (let i = 0; i < 4; i++) {
      let d = (((t * 0.35 + i / 4) % 1) + 1) % 1 * L, k = 0;
      while (k < 3) { const a = yol[k], b = yol[k + 1], sl = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= sl) { const f = d / sl; const x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; if (!(x > 440 && x < 500 && y > 140 && y < 170)) ucOk(ctx, x, y, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), 15, AKIM); break; } d -= sl; k++; }
    }
  }
  // çivi ve ataşlar (yatakta ↔ çekirdeğin ucunda asılı)
  civi(ctx, cv[0], cv[1], cv[2]);
  ataş(ctx, L(340, 276), L(338, 270), L(Math.PI / 2, 0.15));
  ataş(ctx, L(372, 308), L(338, 268), L(Math.PI / 2, -0.15));
  ataş(ctx, L(404, 292), L(338, 322), L(Math.PI / 2, 0));
  yazi(ctx, "N", 292, 52, { ag: 800, hiza: "center", renk: N_RENK });
  etik(ctx, "S", 338, 246, { renk: S_RENK, a: alan });
}

// ---------- Evre 2: hurda vinci ----------
const PARCALAR = [[105, 336, .3, 26, 13], [135, 338, -.2, 28, 12], [165, 336, .5, 24, 14], [195, 337, -.4, 26, 12], [120, 322, -.6, 22, 12], [150, 324, .2, 28, 14], [180, 323, -.3, 24, 12], [150, 309, .6, 24, 13]];
function vincCiz(ctx, p) {
  const acik = vincAkim(p), m = vincKonum(p);
  yazi(ctx, "Hurda vinci", 16, 26, { ag: 700 });
  akimEtiketi(ctx, acik);
  zemin(ctx, 350);
  const alan = acik ? yumusat(pencere(p, 0.2, 0.3)) : 0;
  // hurda parçalarının konumları
  const lam = yumusat(pencere(p, 0.2, 0.32)), mb = m.y + 17;
  const u = pencere(p, 0.68, 0.95);
  const mDur = vincKonum(0.68);
  const AX = [-54, -38, -20, -4, 12, 28, 44, 56];
  const parcalar = PARCALAR.map(([rx, ry, rot, w, h], i) => {
    const ay = 8 + (i % 2) * 10;
    let x, y;
    if (p < 0.68) { x = karistir(rx, m.x + AX[i], lam); y = karistir(ry, mb + ay, lam); }
    else {
      const ax = mDur.x + AX[i], ay2 = mDur.y + 17 + ay, kx = 445 + AX[i] * 0.9, ky = 336 - (i >> 2) * 15;
      x = karistir(ax, kx, u); y = karistir(ay2, ky, u * u);
    }
    return { x, y, rot: rot * (p < 0.68 ? 1 - lam : 0.0) + (p < 0.68 ? 0 : rot * u), w, h };
  });
  celik(ctx, 30, 40, 525, 8, 2); celik(ctx, 30, 48, 8, 52, 2); celik(ctx, 547, 48, 8, 52, 2);   // üst ray
  // kasa
  cizgi(ctx, [[352, 268], [358, 350], [532, 350], [538, 268]], TC.cizgi, 4);
  // araba, halat, hurda ve elektromıknatıs
  celik(ctx, m.x - 12, 44, 24, 12, 3);
  cizgi(ctx, [[m.x, 56], [m.x, m.y - 17]], TC.cizgi, 2.4);
  for (const q of parcalar) parca(ctx, q.x, q.y, q.rot, q.w, q.h);
  celik(ctx, m.x - 60, m.y - 17, 120, 34, 5);
  for (let i = 0; i < 6; i++) { const x = m.x - 45 + i * 18; cizgi(ctx, [[x, m.y - 12], [x + 6, m.y + 12]], AKIM, 4); }
  if (acik) saydam(ctx, alan, () => { for (const k of [-34, 0, 34]) { cizgi(ctx, [[m.x + k, m.y + 20], [m.x + k, m.y + 34]], ALAN, 2.4); ucOk(ctx, m.x + k, m.y + 36, -Math.PI / 2, 9); } });
}

// ---------- Evre 3: zil ve röle ----------
function armatur(ctx, px, py, uzun, th, ac) {
  ctx.save(); ctx.translate(px, py); ctx.rotate(-ac); ctx.translate(-px, -py);
  celik(ctx, px - uzun, py - 6, uzun, 12, 3);
}
function bobin2(ctx, x, ust) { // kısa düşey çekirdek + sarım
  cekirdekSilindir(ctx, x, ust, 250, 40);
  sarim(ctx, x + 20, ust + 12, 240, 40, 5);
}
function zilRoleCiz(ctx, p) {
  const th = armaturAci(p), acik = p >= 0.15 && p < 0.6;
  yazi(ctx, "Elektrikli zil", 16, 26, { ag: 700 });
  yazi(ctx, "Röle", 306, 26, { ag: 700 });
  akimEtiketi(ctx, acik);
  zemin(ctx, 262);
  cizgi(ctx, [[293, 44], [293, 252]], alfaRenk(TC.cizgi, 0.4), 1.4, [6, 6]);
  const alan = yumusat(pencere(p, 0.15, 0.3)) * (1 - yumusat(pencere(p, 0.6, 0.72)));
  const kapali = th > THETA * 0.97;
  // --- zil ---
  celik(ctx, 98, 112, 4, 150, 1);                                        // gong direği
  daire(ctx, 100, 90, 22, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.25), kal: 2.4 });
  bobin2(ctx, 135, 190);
  celik(ctx, 244, 170, 12, 92, 2);
  ctx.save(); armatur(ctx, 250, 170, 120, 12, th);
  celik(ctx, 138, 99, 4, 66, 1);
  daire(ctx, 140, 90, 9, { dolgu: alfaRenk(TC.cizgi, 0.55) });
  ctx.restore();
  const vur = pencere(p, 0.26, 0.62);
  if (p >= 0.26 && vur < 1) for (let k = 0; k < 3; k++) {
    const r = 32 + k * 14 + vur * 16;
    saydam(ctx, (1 - vur) * 0.9, () => yay(ctx, 100, 90, r, r, Math.PI * 0.72, Math.PI * 1.28, DALGA, 2.4));
  }
  // --- röle ---
  bobin2(ctx, 445, 190);
  celik(ctx, 534, 170, 12, 92, 2);
  celik(ctx, 404, 199, 22, 63, 2);
  kutu(ctx, 408, 195, 14, 5, { r: 1, dolgu: alfaRenk(AKIM, 0.6), renk: AKIM, kal: 1.4 });
  ctx.save(); armatur(ctx, 540, 170, 130, 12, th);
  kutu(ctx, 410, 176, 10, 8, { r: 1, dolgu: alfaRenk(AKIM, 0.6), renk: AKIM, kal: 1.4 });
  ctx.restore();
  // lamba devresi
  const renk = kapali ? AKIM : TEL;
  kablo(ctx, [[360, 113], [360, 255], [414, 255], [414, 250]], renk);
  kablo(ctx, [[378, 95], [540, 95], [540, 164]], renk);
  daire(ctx, 360, 95, 18, { dolgu: kapali ? TC.konum : alfaRenk(TC.cizgi, 0.08), renk: kapali ? TC.konum : TC.cizgi, kal: 2.4 });
  if (kapali) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; cizgi(ctx, [[360 + Math.cos(a) * 24, 95 + Math.sin(a) * 24], [360 + Math.cos(a) * 33, 95 + Math.sin(a) * 33]], TC.konum, 2.4); }
  saydam(ctx, alan, () => { for (const cx of [155, 465]) yay(ctx, cx, 225, 38, 18, 0, Math.PI * 2, ALAN, 2.4); });
  yazi(ctx, "tokmak çarpar", 20, 290);
  yazi(ctx, "anahtar kapanır", 306, 290);
}

// ---------- Evre 4: hoparlör ----------
function hoparlorCiz(ctx, p, t) {
  const env = yumusat(pencere(p, 0.1, 0.3)), h = hoparlor(t, env), d = h.yer;
  yazi(ctx, "Hoparlör", 16, 26, { ag: 700 });
  // akım grafiği
  yazi(ctx, "Değişen akım", 482, 104, { ag: 700, hiza: "center", renk: AKIM });
  cizgi(ctx, [[400, 58], [566, 58]], alfaRenk(TC.cizgi, 0.55), 1.4);
  saydam(ctx, env, () => {
    const nk = [];
    for (let i = 0; i <= 80; i++) nk.push([400 + 166 * i / 80, 58 - 26 * Math.sin(2 * Math.PI * i / 80 * 1.5)]);
    cizgi(ctx, nk, AKIM, 2.6);
    const u = (((t * 1.2) / 1.5) % 1 + 1) % 1;
    disk(ctx, 400 + 166 * u, 58 - 26 * Math.sin(2 * Math.PI * u * 1.5), 6, AKIM);
  });
  // ses dalgaları
  for (let k = 0; k < 4; k++) {
    const r = (t * 45 + k * 30) % 120; if (r < 14) continue;
    saydam(ctx, env * (1 - r / 120) * 0.9, () => yay(ctx, 146, 190, r, r, Math.PI * 0.68, Math.PI * 1.32, DALGA, 2.4));
  }
  // sabit mıknatıs: S gövde, N orta kutup
  kutu(ctx, 410, 120, 70, 140, { r: 3, dolgu: alfaRenk(S_RENK, 0.28), renk: S_RENK, kal: 2.4 });
  kutu(ctx, 345, 178, 65, 24, { r: 2, dolgu: alfaRenk(N_RENK, 0.3), renk: N_RENK, kal: 2.4 });
  yazi(ctx, "S", 445, 190, { ag: 800, hiza: "center" });
  // koni + bobin (birlikte titreşir)
  ctx.save(); ctx.translate(d, 0);
  cokgen(ctx, [[330, 160], [150, 80], [150, 300], [330, 220]], { dolgu: alfaRenk(TC.cizgi, 0.12), kal: 2.4, zeminli: false });
  yay(ctx, 150, 190, 16, 110, 0, Math.PI * 2, alfaRenk(TC.cizgi, 0.7), 1.5);
  cizgi(ctx, [[330, 166], [390, 166], [390, 214], [330, 214]], TC.cizgi, 1.8);
  for (let i = 0; i < 5; i++) { const x = 338 + i * 11; cizgi(ctx, [[x, 166], [x, 214]], AKIM, 3.6); }
  const kv = h.akim;
  if (Math.abs(kv) > 0.2) okCiz(ctx, 360, 140, 360 + 36 * Math.sign(kv) * Math.min(1, Math.abs(kv) * 1.2), 140, KUVVET, 4);
  ctx.restore();
  yazi(ctx, "N", 402, 191, { ag: 800, hiza: "center" });
  yazi(ctx, "koni", 220, 332, { hiza: "center" });
  yazi(ctx, "bobin", 330, 262, { hiza: "center" });
  yazi(ctx, "mıknatıs", 445, 284, { hiza: "center" });
  etik(ctx, "ses", 50, 190);
}

// ---------- Evre 5: manyetik raylı tren ----------
function trenCiz(ctx, p) {
  const d = trenDurum(p), acik = d.kaldir > 0.01;
  yazi(ctx, "Manyetik raylı tren", 16, 26, { ag: 700 });
  akimEtiketi(ctx, acik);
  zemin(ctx, 340);
  const yb = 300 - 12 - d.aralik, x0 = d.x0;
  const bloklar = [];
  for (let i = 0; i < 14; i++) { const x = 20 + 40 * i; bloklar.push({ x, kutup: acik ? blokKutup(x + 13, d.arka, d.on) : null }); }
  celik(ctx, 6, 318, 573, 22, 2);
  // ray blokları
  for (const { x, kutup } of bloklar) {
    const r = kutup ? (kutup === "N" ? N_RENK : S_RENK) : TC.soluk;
    kutu(ctx, x, 299, 26, 19, { r: 2, dolgu: alfaRenk(r, kutup ? karistir(0.12, 0.34, d.kaldir) : 0.1), renk: r, kal: 1.6 });
    if (kutup) yazi(ctx, kutup, x + 13, 309, { boyut: 18, ag: 800, hiza: "center" });
  }
  // tren
  kutu(ctx, x0, yb - 72, 250, 72, { r: 28, dolgu: alfaRenk(TC.cizgi, 0.2) });
  for (let i = 0; i < 5; i++) kutu(ctx, x0 + 28 + i * 36, yb - 58, 26, 20, { r: 5, dolgu: alfaRenk(TC.hiz, 0.18), renk: TC.soluk, kal: 1.4 });
  cizgi(ctx, [[x0 + 8, yb - 6], [x0 + 242, yb - 6]], TC.soluk, 2);
  for (const [cx, ad] of [[d.arka, "S"], [d.on, "N"]]) {
    const r = ad === "N" ? N_RENK : S_RENK;
    kutu(ctx, cx - 13, yb, 26, 11, { r: 2, dolgu: alfaRenk(r, 0.6), renk: r, kal: 1.8 });
    yazi(ctx, ad, cx, yb - 21, { boyut: 18, ag: 800, hiza: "center", renk: r });
  }
  // kuvvetler
  if (d.aralik > 5) for (const cx of [d.arka, d.on]) okCiz(ctx, cx, 298, cx, yb + 13, KUVVET, 2.8);
  if (d.hareket) okCiz(ctx, x0 + 254, yb - 36, x0 + 302, yb - 36, KUVVET, 5);
  yazi(ctx, "↑ kaldırma", 16, 356, { ag: 700, renk: KUVVET });
  yazi(ctx, "→ ilerletme", 160, 356, { ag: 700, renk: KUVVET });
}

// ---------- Evre 6: özet ----------
function kart(ctx, x, y, w, h, ad, a, vurgu = false) {
  saydam(ctx, a, () => {
    pano(ctx, x, y, w, h, 10);
    if (vurgu) { yuvarlakDikdortgen(ctx, x, y, w, h, 10); tebesirCiz(ctx, ALAN, 2.4); }
    yazi(ctx, ad, x + (vurgu ? 16 : w / 2), y + h - 20, { ag: 700, hiza: vurgu ? "left" : "center" });
  });
}
function ozetCiz(ctx, p) {
  yazi(ctx, "Elektromıknatısın kullanım alanları", 292, 20, { ag: 700, hiza: "center" });
  const A = (i) => yumusat(pencere(p, i * 0.13, i * 0.13 + 0.3));
  const K = [[10, 34, 181, 152, "Hurda vinci", 0], [202, 34, 181, 152, "Zil, röle", 1], [394, 34, 181, 152, "Hoparlör", 2], [10, 196, 181, 150, "Raylı tren", 3], [202, 196, 373, 150, "MR cihazı", 4.6, true]];
  for (const [x, y, w, h, ad, i, v] of K) kart(ctx, x, y, w, h, ad, A(i), v);
  // 1 vinç
  let x = 10, y = 34;
  saydam(ctx, A(0), () => {
    celik(ctx, x + 50, y + 44, 80, 22, 4); cizgi(ctx, [[x + 90, y + 12], [x + 90, y + 44]], TC.cizgi, 2.4);
    for (const [dx, r] of [[62, .3], [82, -.4], [102, .2], [118, -.2]]) parca(ctx, x + dx, y + 80, r, 20, 11);
  });
  // 2 zil / röle
  x = 202; saydam(ctx, A(1), () => {
    daire(ctx, x + 48, y + 60, 20, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.25), kal: 2.2 });
    daire(ctx, x + 84, y + 60, 8, { dolgu: alfaRenk(TC.cizgi, 0.55) });
    celik(ctx, x + 118, y + 36, 24, 50, 3); sarim(ctx, x + 130, y + 44, y + 78, 24, 3);
  });
  // 3 hoparlör
  x = 394; saydam(ctx, A(2), () => {
    cokgen(ctx, [[x + 100, y + 54], [x + 56, y + 30], [x + 56, y + 96], [x + 100, y + 70]], { kal: 2 });
    kutu(ctx, x + 118, y + 36, 24, 52, { r: 2, dolgu: alfaRenk(S_RENK, 0.3), renk: S_RENK });
    kutu(ctx, x + 100, y + 52, 18, 20, { r: 1, dolgu: alfaRenk(N_RENK, 0.3), renk: N_RENK });
    yazi(ctx, "S", x + 130, y + 62, { boyut: 18, ag: 800, hiza: "center" }); yazi(ctx, "N", x + 109, y + 63, { boyut: 18, ag: 800, hiza: "center" });
    for (const r of [14, 26]) yay(ctx, x + 54, y + 63, r, r, Math.PI * 0.7, Math.PI * 1.3, DALGA, 2.2);
  });
  // 4 tren
  x = 10; y = 196; saydam(ctx, A(3), () => {
    for (let i = 0; i < 5; i++) kutu(ctx, x + 12 + i * 32, y + 96, 22, 12, { r: 2 });
    kutu(ctx, x + 24, y + 36, 132, 44, { r: 16 });
    for (const [dx, ad] of [[57, "S"], [119, "N"]]) {
      const r = ad === "N" ? N_RENK : S_RENK;
      kutu(ctx, x + dx - 9, y + 80, 18, 8, { r: 2, dolgu: alfaRenk(r, 0.6), renk: r, kal: 1.6 });
      yazi(ctx, ad, x + dx, y + 62, { boyut: 18, ag: 800, hiza: "center", renk: r });
    }
  });
  // 5 MR: gövde, tünel, süperiletken sarımlar, yatak
  x = 202; saydam(ctx, A(4.6), () => {
    kutu(ctx, x + 10, y + 26, 160, 80, { r: 18 });
    kutu(ctx, x + 10, y + 46, 160, 40, { r: 4, dolgu: alfaRenk(TC.kart, 0.4) });
    for (const dx of [40, 92, 144]) { cizgi(ctx, [[x + dx, y + 30], [x + dx, y + 43]], AKIM, 5); cizgi(ctx, [[x + dx, y + 89], [x + dx, y + 102]], AKIM, 5); }
    cizgi(ctx, [[x, y + 74], [x + 178, y + 74]], TC.cizgi, 4);
    kutu(ctx, x + 20, y + 58, 100, 13, { r: 6, dolgu: alfaRenk(TC.hiz, 0.3), renk: TC.soluk });
  });
  saydam(ctx, A(4.6), () => {
    yazi(ctx, "süperiletken bobin", 202 + 182, 196 + 58);
    yazi(ctx, "demir çekirdek yok", 202 + 182, 196 + 88, { ag: 700, renk: KUVVET });
  });
  saydam(ctx, yumusat(pencere(p, 0.7, 1)), () => yazi(ctx, "Elektromıknatıs: akımla denetlenen mıknatıs", 292, 372, { ag: 700, hiza: "center", renk: AKIM }));
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const faz = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  switch (faz) {
    case "core": cekirdekCiz(ctx, p, ortam == null ? 0 : kare.gecen); break;
    case "crane": vincCiz(ctx, p); break;
    case "bell": zilRoleCiz(ctx, p); break;
    case "speaker": hoparlorCiz(ctx, p, kare.gecen * (ortam == null ? 0 : 1) + (ortam == null ? 0.2 : 0)); break;
    case "maglev": trenCiz(ctx, p); break;
    default: ozetCiz(ctx, p);
  }
  ctx.restore();
}

export const model = { cekirdekAkim, cekirdekKalkis, vincKonum, armaturAci, hoparlor, trenDurum, blokKutup };
