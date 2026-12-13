// `electromagnetUses` sahnesi (11. sınıf Elektrik, Manyetik Alan): elektromıknatısın kullanım alanları.
// Yalnızca web (Swift karşılığı yok). Her evre kendi şemasını çizer (önceki evrenin şeması yerine geçer; özet hepsini kartlarda toplar).
// Renk: akım turuncu, alan mor, kuvvet kırmızı; N kutbu kırmızı, S kutbu mavi.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, yuvarlakDikdortgen, dikeyGrad, karistir } from "../anim/cizim.js";
import { etema, R3, bobin, kablo as kablo3, pil, anahtar, civi as civi3, donukKutu, ampul, yuvarlakKutu, koni } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
// Görünüş (Enerji ünitesi stili): çekirdek, sarımlar, kablolar, pil, anahtar, çivi, vinç, hurda, zil, röle, lamba, hoparlör,
//   tren ve özet kartlarındaki simgeler 3B laboratuvarda (elektrik3d.js); alan çizgileri, akım okları, ses dalgaları, kuvvet
//   okları, ataşlar ve yazılar 2B. Her evrede 2B "arka" (zemin, arkadaki alan çizgileri) → 3B → 2B "ön" sırası. WebGL yoksa 2B.
const KIRMIZI = etema.kuzey, MAVI = etema.guney, MOR = etema.alan, TURUNCU = etema.akim, INK = etema.yazi, BAKIR = "#B8703A",
  YESIL = etema.gerilim, KUVVET = etema.kuvvet, DALGA = etema.yesil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
/** 3B renkleri. */
const C = { koyu: 0x5b6470, gri: 0x8a929c, hurda: 0x68707a, altin: 0xd9b44a, pirinc: 0xd9a441, cam: 0x4f6a86, govde: 0xeef0f2,
  topuz: 0x4a5360, ray: 0xc9cdd3 };
/** İki 0xRRGGBB rengini karıştırır. */
function renkKaris(a, b, t) {
  const k = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
  return (k(16) << 16) | (k(8) << 8) | k(0);
}
/** (px, py) çevresinde ekran açısı `aci` (saat yönü +) kadar döndürülmüş nokta. */
const don = (px, py, aci) => (x, y) => [px + (x - px) * Math.cos(aci) - (y - py) * Math.sin(aci), py + (x - px) * Math.sin(aci) + (y - py) * Math.cos(aci)];

function celik(ctx, x, y, w, h, r = 4) {
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = dikeyGrad(ctx, y, y + h, "#E3E6E9", "#9AA2AB"); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.stroke();
}
function ucOk(ctx, x, y, aci, boy = 12, renk = MOR) {
  const dx = Math.cos(aci), dy = -Math.sin(aci);
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function akimEtiketi(ctx, acik, metin) {
  const m = metin ?? (acik ? "Akım: açık" : "Akım: kapalı");
  yazi(ctx, m, 566, 26, { kalin: true, hiza: "right", taban: "middle", renk: acik ? YESIL : etema.ikincil });
  const gen = ctx.measureText(m).width;
  ctx.beginPath(); ctx.arc(566 - gen - 16, 26, 8, 0, 7); ctx.fillStyle = acik ? YESIL : "#B9BEC6"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
}
function sarim(ctx, cx, y0, y1, genis, n) {            // düşey çekirdek etrafında bakır sarımlar
  ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 6; ctx.strokeStyle = BAKIR;
  for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * i / (n - 1); ctx.beginPath(); ctx.moveTo(cx - genis / 2 - 6, y + 5); ctx.lineTo(cx + genis / 2 + 6, y - 5); ctx.stroke(); }
  ctx.restore();
}
/** 3B sarım: düşey çekirdek etrafında n sarım (y0…y1 arası), 2B `sarim` ile aynı yer ve eğim. */
function sarim3(g, cx, y0, y1, genis, n, a = 1) {
  bobin(g, cx, (y0 + y1) / 2, { eksen: "y", n, aralik: (y1 - y0) / (n - 1), r: genis / 2 + 5, rz: genis / 2 + 3, tel: 3, egim: 0.2, a });
}
function kablo(ctx, pts, renk = INK) {
  ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
function zemin(ctx, y) { ctx.fillStyle = alfaRenk(etema.ikincil, 0.16); ctx.fillRect(0, y, 585, 395 - y); ctx.fillStyle = alfaRenk(INK, 0.35); ctx.fillRect(0, y, 585, 2); }
function ataş(ctx, x, y, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineWidth = 3; ctx.strokeStyle = "#6F7782"; ctx.lineJoin = "round";
  yuvarlakDikdortgen(ctx, -5, -11, 10, 22, 5); ctx.stroke();
  yuvarlakDikdortgen(ctx, -2, -6, 4, 14, 2); ctx.stroke();
  ctx.restore();
}
function civi(ctx, hx, hy, a, boy = 52) {         // (hx,hy) başı; gövde yönü (sin a, cos a): a=0 aşağı
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-a);
  ctx.fillStyle = "#8A929C"; ctx.strokeStyle = "#4A5360"; ctx.lineWidth = 1.5;
  ctx.fillRect(-9, -3, 18, 6); ctx.strokeRect(-9, -3, 18, 6);
  ctx.beginPath(); ctx.moveTo(-2.5, 3); ctx.lineTo(2.5, 3); ctx.lineTo(0, boy); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function parca(ctx, x, y, rot, w, h) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - 3, -h / 2 + 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2 + 4, h / 2 - 1); ctx.closePath();
  ctx.fillStyle = "#68707A"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#2A313B"; ctx.stroke();
  ctx.restore();
}

// ---------- Evre 1: demir çekirdekli makara ----------
function cekirdekCiz(ctx, p, t, lab) {
  const acik = cekirdekAkim(p), kalk = cekirdekKalkis(p);
  const alan = yumusat(pencere(p, 0.15, 0.3)) * (1 - yumusat(pencere(p, 0.65, 0.72)));
  yazi(ctx, "Demir çekirdekli makara", 16, 26, { kalin: true, taban: "middle" });
  akimEtiketi(ctx, acik);
  zemin(ctx, 352);
  // alan çizgileri (çekirdeğin arkasında)
  if (alan > 0.01) {
    ctx.save(); ctx.globalAlpha = alan; ctx.strokeStyle = MOR; ctx.lineWidth = 3;
    for (const [rx, ry] of [[50, 96], [88, 118]]) {
      ctx.beginPath(); ctx.ellipse(292, 160, rx, ry, 0, 0, 7); ctx.stroke();
      ucOk(ctx, 292 - rx, 160, -Math.PI / 2, 14); ucOk(ctx, 292 + rx, 160, -Math.PI / 2, 14);
    }
    ctx.restore();
  }
  const sg = yumusat(pencere(p, CEKIRDEK_ZAMAN.ac - 0.06, CEKIRDEK_ZAMAN.ac)) * (1 - yumusat(pencere(p, CEKIRDEK_ZAMAN.kes - 0.03, CEKIRDEK_ZAMAN.kes + 0.03)));
  const L = (a, b) => karistir(a, b, kalk);
  const cv = [L(190, 292), L(338, 256), L(Math.PI / 2, 0)];
  // 3B: çekirdek, sarımlar, kablolar, pil, anahtar, çivi
  const boyutlu = lab?.ciz(ctx, g => {
    g.sil(292, 161, 0, 19, 182, R3.celik, 1, .6);
    sarim3(g, 292, 98, 212, 38, 7);
    const k = { r: 1.7 };
    kablo3(g, [[316, 108], [470, 108], [470, 141]], k);
    pil(g, 470, 155, { boy: 24, r: 9, arti: "ust" });
    kablo3(g, [[470, 169], [470, 208], [430, 208]], k);
    kablo3(g, [[392, 208], [316, 208]], k);
    anahtar(g, 392, 208, 40, (1 - sg) * 0.615, { kx: 430 });
    civi3(g, cv[0], cv[1], cv[2]);
  });
  if (!boyutlu) {
    // çekirdek ve sarımlar
    ctx.fillStyle = "#EDEFF2"; yuvarlakDikdortgen(ctx, 267, 70, 50, 190, 6); ctx.fill();
    const g = ctx.createLinearGradient(273, 0, 311, 0); g.addColorStop(0, "#E3E6E9"); g.addColorStop(1, "#9AA2AB");
    yuvarlakDikdortgen(ctx, 273, 70, 38, 182, 5); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.stroke();
    sarim(ctx, 292, 98, 212, 38, 7);
    // devre
    kablo(ctx, [[316, 108], [470, 108], [470, 148]]); kablo(ctx, [[470, 162], [470, 208], [430, 208]]); kablo(ctx, [[392, 208], [316, 208]]);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(458, 148); ctx.lineTo(482, 148); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(463, 162); ctx.lineTo(477, 162); ctx.stroke();
    for (const sx of [392, 430]) { ctx.beginPath(); ctx.arc(sx, 208, 5, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(392, 208); ctx.lineTo(karistir(426, 430, sg), karistir(184, 208, sg)); ctx.stroke();
  }
  if (acik) {
    const L = 159 + 100 + 159, yol = [[316, 108], [470, 108], [470, 208], [316, 208]];
    for (let i = 0; i < 4; i++) {
      let d = (((t * 0.35 + i / 4) % 1) + 1) % 1 * L, k = 0;
      while (k < 3) { const a = yol[k], b = yol[k + 1], sl = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= sl) { const f = d / sl; const x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; if (!(x > 440 && x < 500 && y > 140 && y < 170)) ucOk(ctx, x, y, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), 14, TURUNCU); break; } d -= sl; k++; }
    }
  }
  // çivi ve ataşlar (yatakta ↔ çekirdeğin ucunda asılı)
  if (!boyutlu) civi(ctx, cv[0], cv[1], cv[2]);
  ataş(ctx, L(340, 276), L(338, 270), L(Math.PI / 2, 0.15));
  ataş(ctx, L(372, 308), L(338, 268), L(Math.PI / 2, -0.15));
  ataş(ctx, L(404, 292), L(338, 322), L(Math.PI / 2, 0));
  yazi(ctx, "N", 292, 60, { kalin: true, hiza: "center", taban: "middle", renk: KIRMIZI });
  ctx.save(); ctx.globalAlpha = alan; yazi(ctx, "S", 338, 246, { kalin: true, hiza: "center", taban: "middle", renk: MAVI }); ctx.restore();
}

// ---------- Evre 2: hurda vinci ----------
const PARCALAR = [[105, 336, .3, 26, 13], [135, 338, -.2, 28, 12], [165, 336, .5, 24, 14], [195, 337, -.4, 26, 12], [120, 322, -.6, 22, 12], [150, 324, .2, 28, 14], [180, 323, -.3, 24, 12], [150, 309, .6, 24, 13]];
function vincCiz(ctx, p, lab) {
  const acik = vincAkim(p), m = vincKonum(p);
  yazi(ctx, "Hurda vinci", 16, 24, { kalin: true, taban: "middle" });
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
  // 3B: üst ray ve ayaklar, araba, halat, kasa, hurda, elektromıknatıs (çelik gövde + sarımlar)
  const boyutlu = lab?.ciz(ctx, g => {
    g.kutu(292.5, 44, 0, 525, 8, 12, C.koyu, 1, .4);
    g.kutu(34, 72, 0, 8, 56, 12, C.koyu, 1, .4); g.kutu(551, 72, 0, 8, 56, 12, C.koyu, 1, .4);
    g.kutu(m.x, 50, 0, 24, 12, 16, R3.celik, 1, .6);
    kablo3(g, [[m.x, 56], [m.x, m.y - 17]], { r: 1.5, renk: R3.koyu });
    kablo3(g, [[352, 268], [358, 350], [532, 350], [538, 268]], { r: 2.6, renk: C.koyu });
    for (const q of parcalar) donukKutu(g, q.x, q.y, q.w, q.h, 9, q.rot, C.hurda, { parlak: .5 });
    g.kutu(m.x, m.y, 0, 120, 34, 40, R3.celik, 1, .6);
    bobin(g, m.x + 3, m.y, { eksen: "x", n: 6, aralik: 18, r: 19, rz: 22, tel: 2.6, egim: -0.29 });
  });
  if (!boyutlu) {
    ctx.fillStyle = "#7D858F"; ctx.fillRect(30, 40, 525, 8);      // üst ray
    ctx.fillRect(30, 40, 8, 60); ctx.fillRect(547, 40, 8, 60);
    // kasa
    ctx.beginPath(); ctx.moveTo(352, 268); ctx.lineTo(358, 350); ctx.lineTo(532, 350); ctx.lineTo(538, 268); ctx.lineWidth = 5; ctx.strokeStyle = "#5B6470"; ctx.lineJoin = "round"; ctx.stroke();
    // makara kablosu ve mıknatıs
    celik(ctx, m.x - 12, 44, 24, 12, 3);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(m.x, 56); ctx.lineTo(m.x, m.y - 17); ctx.stroke();
    for (const q of parcalar) parca(ctx, q.x, q.y, q.rot, q.w, q.h);
    // mıknatıs gövdesi
    celik(ctx, m.x - 60, m.y - 17, 120, 34, 5);
    ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.strokeStyle = BAKIR;
    for (let i = 0; i < 6; i++) { const x = m.x - 45 + i * 18; ctx.beginPath(); ctx.moveTo(x, m.y - 10); ctx.lineTo(x + 6, m.y + 10); ctx.stroke(); }
    ctx.restore();
  }
  if (alan > 0.01 && acik) { ctx.save(); ctx.globalAlpha = alan * 0.8; ctx.strokeStyle = MOR; ctx.lineWidth = 3; for (const k of [-34, 0, 34]) { ctx.beginPath(); ctx.moveTo(m.x + k, m.y + 22); ctx.lineTo(m.x + k, m.y + 26); ctx.stroke(); } ctx.restore(); }
}

// ---------- Evre 3: zil ve röle ----------
function armatur(ctx, px, py, uzun, th, ac) {
  ctx.save(); ctx.translate(px, py); ctx.rotate(-ac); ctx.translate(-px, -py);
  celik(ctx, px - uzun, py - 6, uzun, 12, 3);
}
function bobin2(ctx, x, ust) { // kısa düşey çekirdek + sarım
  const g = ctx.createLinearGradient(x, 0, x + 40, 0); g.addColorStop(0, "#E3E6E9"); g.addColorStop(1, "#9AA2AB");
  ctx.fillStyle = g; ctx.fillRect(x, ust, 40, 250 - ust); ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.strokeRect(x, ust, 40, 250 - ust);
  sarim(ctx, x + 20, ust + 12, 244, 40, 5);
}
function bobin3(g, x, ust) {
  g.kutu(x + 20, (ust + 250) / 2, 0, 40, 250 - ust, 34, R3.celik, 1, .6);
  sarim3(g, x + 20, ust + 12, 244, 40, 5);
}
/** Armatür (3B): (px, py) menteşesinden sola uzanan çubuk, ekranda −ac kadar döner; `ek` ile ona bağlı parçalar. */
function armatur3(g, px, py, uzun, ac) {
  const d = don(px, py, -ac), [x, y] = d(px - uzun / 2, py);
  donukKutu(g, x, y, uzun, 12, 16, -ac, R3.celik, { parlak: .6 });
  return d;
}
function zilRoleCiz(ctx, p, lab) {
  const th = armaturAci(p), acik = p >= 0.15 && p < 0.6;
  yazi(ctx, "Elektrikli zil", 16, 26, { kalin: true, taban: "middle" });
  yazi(ctx, "Röle", 306, 26, { kalin: true, taban: "middle" });
  akimEtiketi(ctx, acik);
  zemin(ctx, 262);
  ctx.fillStyle = alfaRenk(INK, 0.15); ctx.fillRect(292, 44, 2, 210);
  const alan = yumusat(pencere(p, 0.15, 0.3)) * (1 - yumusat(pencere(p, 0.6, 0.72)));
  const kapali = th > THETA * 0.97;
  // 3B: gong ve direği, bobinler, ayaklar, armatürler (tokmak, kontak), sabit kontak, lamba ve kabloları
  const boyutlu = lab?.ciz(ctx, g => {
    g.kutu(100, 181, 0, 4, 138, 6, C.koyu, 1, .4);
    g.top(100, 90, -6, 22, C.altin, 1, .9);
    bobin3(g, 135, 190);
    g.kutu(250, 210, 0, 12, 80, 16, C.koyu, 1, .4);
    const d1 = armatur3(g, 250, 170, 120, th);
    { const [x, y] = d1(140, 132); donukKutu(g, x, y, 4, 66, 5, -th, C.gri, { parlak: .6 }); }
    { const [x, y] = d1(140, 90); g.top(x, y, 0, 9, C.topuz, 1, .6); }
    bobin3(g, 445, 190);
    g.kutu(540, 210, 0, 12, 80, 16, C.koyu, 1, .4);
    g.kutu(415, 224.5, 0, 22, 51, 16, 0x7d858f, 1, .5);
    g.kutu(415, 198, 0, 14, 4, 12, C.pirinc, 1, .8);
    const d2 = armatur3(g, 540, 170, 130, th);
    { const [x, y] = d2(415, 180); donukKutu(g, x, y, 10, 8, 12, -th, C.pirinc, { parlak: .8 }); }
    const k = { r: 1.7, renk: kapali ? 0xd9822b : R3.kablo };
    kablo3(g, [[360, 113], [360, 255], [414, 255], [414, 250]], k);
    kablo3(g, [[378, 95], [540, 95], [540, 168]], k);
    ampul(g, 360, 95, { r: 18, parlak: kapali ? 1 : 0 });
  });
  if (!boyutlu) {
    // --- zil ---
    ctx.fillStyle = "#5B6470"; ctx.fillRect(98, 112, 4, 138);            // gong direği
    ctx.beginPath(); ctx.arc(100, 90, 22, 0, 7); ctx.fillStyle = dikeyGrad(ctx, 68, 112, "#F0D98A", "#B08A1E"); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#7A5C10"; ctx.stroke();
    bobin2(ctx, 135, 190);
    ctx.fillStyle = "#5B6470"; ctx.fillRect(244, 170, 12, 80);
    ctx.save(); armatur(ctx, 250, 170, 120, 12, th);
    ctx.fillStyle = "#8A929C"; ctx.fillRect(138, 99, 4, 66);
    ctx.beginPath(); ctx.arc(140, 90, 9, 0, 7); ctx.fillStyle = "#4A5360"; ctx.fill();
    ctx.restore();
  }
  const vur = pencere(p, 0.26, 0.62);
  if (p >= 0.26 && vur < 1) for (let k = 0; k < 3; k++) {
    const r = 32 + k * 14 + vur * 16; ctx.save(); ctx.globalAlpha = (1 - vur) * 0.9; ctx.strokeStyle = DALGA; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(100, 90, r, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke(); ctx.restore();
  }
  // --- röle ---
  if (!boyutlu) {
    bobin2(ctx, 445, 190);
    ctx.fillStyle = "#5B6470"; ctx.fillRect(534, 170, 12, 80);
    ctx.fillStyle = "#7D858F"; ctx.fillRect(404, 199, 22, 51);
    ctx.fillStyle = "#D9A441"; ctx.fillRect(408, 196, 14, 4);
    ctx.save(); armatur(ctx, 540, 170, 130, 12, th);
    ctx.fillStyle = "#D9A441"; ctx.fillRect(410, 176, 10, 8);
    ctx.restore();
    // lamba devresi
    const renk = kapali ? "#E07B00" : INK;
    kablo(ctx, [[360, 113], [360, 262 - 7], [414, 262 - 7], [414, 250]], renk);
    kablo(ctx, [[378, 95], [540, 95], [540, 168]], renk);
    ctx.beginPath(); ctx.arc(360, 95, 18, 0, 7); ctx.fillStyle = kapali ? "#FFE27A" : "#F3F4F6"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  }
  if (kapali) { ctx.strokeStyle = "#E0A000"; ctx.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(360 + Math.cos(a) * 24, 95 + Math.sin(a) * 24); ctx.lineTo(360 + Math.cos(a) * 32, 95 + Math.sin(a) * 32); ctx.stroke(); } }
  if (alan > 0.01) {
    ctx.save(); ctx.globalAlpha = alan; ctx.strokeStyle = MOR; ctx.lineWidth = 3;
    for (const cx of [155, 465]) { ctx.beginPath(); ctx.ellipse(cx, 225, 38, 18, 0, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  yazi(ctx, "tokmak çarpar", 20, 290, { hiza: "left", taban: "middle" });
  yazi(ctx, "anahtar kapanır", 306, 290, { hiza: "left", taban: "middle" });
}

// ---------- Evre 4: hoparlör ----------
function hoparlorCiz(ctx, p, t, lab) {
  const env = yumusat(pencere(p, 0.1, 0.3)), h = hoparlor(t, env), d = h.yer;
  yazi(ctx, "Hoparlör", 16, 26, { kalin: true, taban: "middle" });
  // akım grafiği
  yazi(ctx, "Değişen akım", 482, 104, { kalin: true, hiza: "center", taban: "middle", renk: etema.akimYazi });
  ctx.save(); ctx.strokeStyle = alfaRenk(INK, 0.4); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(400, 58); ctx.lineTo(566, 58); ctx.stroke();
  ctx.globalAlpha = env; ctx.strokeStyle = TURUNCU; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const x = 400 + 166 * i / 80, y = 58 - 26 * Math.sin(2 * Math.PI * i / 80 * 1.5); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
  const fz = ((t * 1.2) % 1) / 1.5 * 1.5; const ix = 400 + 166 * ((fz / 1.5) % 1), iy = 58 - 26 * Math.sin(2 * Math.PI * (fz / 1.5) * 1.5);
  ctx.beginPath(); ctx.arc(ix, iy, 6, 0, 7); ctx.fillStyle = TURUNCU; ctx.fill(); ctx.restore();
  // ses dalgaları
  ctx.save(); ctx.strokeStyle = DALGA; ctx.lineWidth = 3;
  for (let k = 0; k < 4; k++) {
    const r = (t * 45 + k * 30) % 120; if (r < 14) continue;
    ctx.globalAlpha = env * (1 - r / 120) * 0.9; ctx.beginPath(); ctx.arc(146, 190, r, Math.PI * 0.68, Math.PI * 1.32); ctx.stroke();
  }
  ctx.restore();
  // 3B: sabit mıknatıs (S gövde, N orta kutup), koni ve bobin (birlikte titreşir)
  const boyutlu = lab?.ciz(ctx, g => {
    g.kutu(445, 190, 0, 70, 140, 70, R3.guney, 1, .3);
    g.kutu(377.5, 190, 0, 65, 24, 24, R3.kuzey, 1, .3);
    koni(g, 150 + d, 330 + d, 190, 110, 30);
    g.sil(360 + d, 190, 0, 22, 60, 0xd8dbe0, 1, .4).rotation.z = Math.PI / 2;
    bobin(g, 360 + d, 190, { eksen: "x", n: 5, aralik: 11, r: 25, rz: 25, tel: 2.6 });
  });
  if (!boyutlu) {
    // sabit mıknatıs
    ctx.fillStyle = MAVI; ctx.fillRect(410, 120, 70, 140);
    ctx.fillStyle = KIRMIZI; ctx.fillRect(345, 178, 65, 24);
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(410, 120, 70, 140); ctx.strokeRect(345, 178, 65, 24);
  }
  yazi(ctx, "S", 445, 190, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  if (!boyutlu) yazi(ctx, "N", 396, 191, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  // koni + bobin (birlikte titreşir)
  ctx.save(); ctx.translate(d, 0);
  if (!boyutlu) {
    ctx.beginPath(); ctx.moveTo(330, 160); ctx.lineTo(150, 80); ctx.lineTo(150, 300); ctx.lineTo(330, 220); ctx.closePath();
    ctx.fillStyle = "rgba(231,233,236,0.92)"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#5B6470"; ctx.lineJoin = "round"; ctx.stroke();
    ctx.fillStyle = "#D8DBE0"; ctx.fillRect(330, 166, 60, 48); ctx.lineWidth = 2; ctx.strokeRect(330, 166, 60, 48);
    ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.strokeStyle = BAKIR;
    for (let i = 0; i < 5; i++) { const x = 338 + i * 11; ctx.beginPath(); ctx.moveTo(x, 168); ctx.lineTo(x, 212); ctx.stroke(); }
  }
  const kv = h.akim;
  if (Math.abs(kv) > 0.2) okCiz(ctx, 360, 140, 360 + 36 * Math.sign(kv) * Math.min(1, Math.abs(kv) * 1.2), 140, { renk: KUVVET, kalinlik: 6 });
  ctx.restore();
  // (3B'de N kutbu bobinin içinde kalır; harfi bobinin solunda görünen ucunda)
  if (boyutlu) yazi(ctx, "N", 400, 191, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, "koni", 220, 332, { hiza: "center", taban: "middle" });
  yazi(ctx, "bobin", 330, 262, { hiza: "center", taban: "middle" });
  yazi(ctx, "mıknatıs", 445, 284, { hiza: "center", taban: "middle" });
  yazi(ctx, "ses", 50, 190, { hiza: "left", taban: "middle", renk: DALGA, kalin: true });
}

// ---------- Evre 5: manyetik raylı tren ----------
function trenCiz(ctx, p, lab) {
  const d = trenDurum(p), acik = d.kaldir > 0.01;
  yazi(ctx, "Manyetik raylı tren", 16, 26, { kalin: true, taban: "middle" });
  akimEtiketi(ctx, acik);
  zemin(ctx, 340);
  const yb = 300 - 12 - d.aralik, x0 = d.x0;
  const bloklar = [];
  for (let i = 0; i < 14; i++) { const x = 20 + 40 * i; bloklar.push({ x, kutup: acik ? blokKutup(x + 13, d.arka, d.on) : null }); }
  // 3B: ray tabanı, ray blokları (kutup rengi kaldırmayla belirir), tren gövdesi, camlar, alt çerçeve, trenin mıknatısları
  const boyutlu = lab?.ciz(ctx, g => {
    g.kutu(292.5, 329, 0, 600, 22, 50, C.ray, 1, .3);
    for (const b of bloklar) {
      const renk = b.kutup === "N" ? R3.kuzey : b.kutup === "S" ? R3.guney : C.gri;
      g.kutu(b.x + 13, 309, 0, 26, 18, 30, b.kutup ? renkKaris(C.gri, renk, karistir(0.4, 1, d.kaldir)) : renk, 1, .4);
    }
    yuvarlakKutu(g, x0 + 125, yb - 36, 250, 72, 28, 64, C.govde, { parlak: .5 });
    for (let i = 0; i < 5; i++) yuvarlakKutu(g, x0 + 41 + i * 36, yb - 45, 26, 22, 5, 2, C.cam, { z: 32, parlak: .9 });
    g.kutu(x0 + 125, yb - 6, 0, 234, 4, 56, C.koyu, 1, .4);
    for (const [cx, renk] of [[d.arka, R3.guney], [d.on, R3.kuzey]]) g.kutu(cx, yb + 6, 0, 26, 12, 30, renk, 1, .4);
  });
  if (!boyutlu) {
    ctx.fillStyle = "#C9CDD3"; ctx.fillRect(0, 318, 585, 22); ctx.fillStyle = alfaRenk(INK, 0.4); ctx.fillRect(0, 318, 585, 2);
    // ray blokları
    for (const { x, kutup } of bloklar) {
      ctx.fillStyle = kutup === "N" ? KIRMIZI : kutup === "S" ? MAVI : "#8A929C"; ctx.globalAlpha = kutup ? karistir(0.4, 1, d.kaldir) : 1;
      ctx.fillRect(x, 300, 26, 18); ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x, 300, 26, 18);
    }
    // tren
    yuvarlakDikdortgen(ctx, x0, yb - 72, 250, 72, 28);
    ctx.fillStyle = dikeyGrad(ctx, yb - 72, yb, "#F4F5F7", "#C5CAD1"); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#5B6470"; ctx.stroke();
    ctx.fillStyle = "#4F6A86"; for (let i = 0; i < 5; i++) { yuvarlakDikdortgen(ctx, x0 + 28 + i * 36, yb - 56, 26, 22, 5); ctx.fill(); }
    ctx.fillStyle = "#5B6470"; ctx.fillRect(x0 + 8, yb - 8, 234, 4);
    for (const [cx, r] of [[d.arka, MAVI], [d.on, KIRMIZI]]) { ctx.fillStyle = r; ctx.fillRect(cx - 13, yb, 26, 12); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(cx - 13, yb, 26, 12); }
  }
  // kuvvetler
  if (d.aralik > 5) for (const cx of [d.arka, d.on]) okCiz(ctx, cx, 298, cx, yb + 14, { renk: KUVVET, kalinlik: 4, hale: false });
  if (d.hareket) okCiz(ctx, x0 + 254, yb - 36, x0 + 300, yb - 36, { renk: KUVVET, kalinlik: 8 });
  yazi(ctx, "↑ kaldırma", 16, 354, { kalin: true, renk: KUVVET, taban: "middle" });
  yazi(ctx, "→ ilerletme", 160, 354, { kalin: true, renk: KUVVET, taban: "middle" });
  yazi(ctx, "kırmızı: N, mavi: S", 566, 378, { hiza: "right", taban: "middle" });
}

// ---------- Evre 6: özet ----------
function kart(ctx, x, y, w, h, ad, a, vurgu = false) {
  ctx.save(); ctx.globalAlpha = a;
  yuvarlakDikdortgen(ctx, x, y, w, h, 10); ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fill();
  ctx.lineWidth = vurgu ? 3 : 1.5; ctx.strokeStyle = vurgu ? MOR : alfaRenk(INK, 0.4); ctx.stroke();
  yazi(ctx, ad, x + (vurgu ? 16 : w / 2), y + h - 20, { kalin: true, hiza: vurgu ? "left" : "center", taban: "middle" });
}
function ozetCiz(ctx, p, lab) {
  yazi(ctx, "Elektromıknatısın kullanım alanları", 292, 18, { kalin: true, hiza: "center", taban: "middle" });
  const A = (i) => yumusat(pencere(p, i * 0.13, i * 0.13 + 0.3));
  // kartlar (zemin ve adlar) önce; simgeler 3B (yoksa 2B)
  const K = [[10, 34, 181, 152, "Hurda vinci", 0], [202, 34, 181, 152, "Zil, röle", 1], [394, 34, 181, 152, "Hoparlör", 2], [10, 196, 181, 150, "Raylı tren", 3], [202, 196, 373, 150, "MR cihazı", 4.6, true]];
  for (const [x, y, w, h, ad, i, v] of K) { kart(ctx, x, y, w, h, ad, A(i), v); ctx.restore(); }
  const boyutlu = lab?.ciz(ctx, g => {
    // 1 vinç
    let x = 10, y = 34, a = A(0);
    g.kutu(x + 90, y + 55, 0, 80, 22, 28, R3.celik, a, .6);
    kablo3(g, [[x + 90, y + 12], [x + 90, y + 44]], { r: 1.5, renk: R3.koyu, a });
    for (const [dx, r] of [[62, .3], [82, -.4], [102, .2], [118, -.2]]) donukKutu(g, x + dx, y + 80, 20, 11, 8, r, C.hurda, { a, parlak: .5 });
    // 2 zil / röle
    x = 202; a = A(1);
    g.top(x + 48, y + 60, -4, 20, C.altin, a, .9);
    g.top(x + 84, y + 60, 0, 8, C.topuz, a, .6);
    g.kutu(x + 130, y + 61, 0, 24, 50, 22, R3.celik, a, .6);
    sarim3(g, x + 130, y + 44, y + 78, 24, 3, a);
    // 3 hoparlör
    x = 394; a = A(2);
    koni(g, x + 56, x + 100, y + 63, 33, 8, { a });
    g.kutu(x + 130, y + 62, 0, 24, 52, 30, R3.guney, a, .3);
    g.kutu(x + 109, y + 62, 0, 18, 16, 16, R3.kuzey, a, .3);
    // 4 tren
    x = 10; y = 196; a = A(3);
    for (let i = 0; i < 5; i++) g.kutu(x + 23 + i * 32, y + 102, 0, 22, 12, 18, C.gri, a, .4);
    yuvarlakKutu(g, x + 90, y + 58, 132, 40, 16, 36, C.govde, { a, parlak: .5 });
    g.kutu(x + 57, y + 84, 0, 18, 8, 16, R3.guney, a, .4); g.kutu(x + 119, y + 84, 0, 18, 8, 16, R3.kuzey, a, .4);
    // 5 MR: gövde, tünel, süperiletken sarım parçaları, yatak ve hasta
    x = 202; a = A(4.6);
    yuvarlakKutu(g, x + 90, y + 66, 160, 80, 18, 70, 0xe3e6e9, { a, parlak: .5 });
    g.kutu(x + 90, y + 66, 35.5, 160, 40, 1.5, 0xf7f8f9, a, .2);
    for (const dx of [40, 92, 144]) for (const yy of [y + 38, y + 94]) g.kutu(x + dx, yy, 35.5, 6, 12, 2, R3.bakir, a, .8);
    g.kutu(x + 89, y + 73, 37, 178, 6, 10, 0x6b7480, a, .4);
    yuvarlakKutu(g, x + 70, y + 64, 100, 12, 6, 12, C.cam, { a, z: 37, parlak: .5 });
  });
  if (!boyutlu) {
    // 1 vinç
    let x = 10, y = 34;
    ctx.save(); ctx.globalAlpha = A(0);
    celik(ctx, x + 50, y + 44, 80, 22, 4); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x + 90, y + 12); ctx.lineTo(x + 90, y + 44); ctx.stroke();
    for (const [dx, r] of [[62, .3], [82, -.4], [102, .2], [118, -.2]]) parca(ctx, x + dx, y + 80, r, 20, 11);
    ctx.restore();
    // 2 zil / röle
    x = 202; ctx.save(); ctx.globalAlpha = A(1);
    ctx.beginPath(); ctx.arc(x + 48, y + 60, 20, 0, 7); ctx.fillStyle = "#E4C566"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#7A5C10"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 84, y + 60, 8, 0, 7); ctx.fillStyle = "#4A5360"; ctx.fill();
    celik(ctx, x + 118, y + 36, 24, 50, 3); sarim(ctx, x + 130, y + 44, y + 78, 24, 3);
    ctx.restore();
    // 3 hoparlör
    x = 394; ctx.save(); ctx.globalAlpha = A(2);
    ctx.beginPath(); ctx.moveTo(x + 100, y + 54); ctx.lineTo(x + 56, y + 30); ctx.lineTo(x + 56, y + 96); ctx.lineTo(x + 100, y + 70); ctx.closePath();
    ctx.fillStyle = "#E7E9EC"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#5B6470"; ctx.stroke();
    ctx.fillStyle = MAVI; ctx.fillRect(x + 118, y + 36, 24, 52); ctx.fillStyle = KIRMIZI; ctx.fillRect(x + 100, y + 54, 18, 16);
    ctx.restore();
    // 4 tren
    x = 10; y = 196; ctx.save(); ctx.globalAlpha = A(3);
    ctx.fillStyle = "#8A929C"; for (let i = 0; i < 5; i++) ctx.fillRect(x + 12 + i * 32, y + 96, 22, 12);
    yuvarlakDikdortgen(ctx, x + 24, y + 38, 132, 40, 16); ctx.fillStyle = "#F4F5F7"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#5B6470"; ctx.stroke();
    ctx.fillStyle = MAVI; ctx.fillRect(x + 48, y + 80, 18, 8); ctx.fillStyle = KIRMIZI; ctx.fillRect(x + 110, y + 80, 18, 8);
    ctx.restore();
    // 5 MR
    x = 202; ctx.save(); ctx.globalAlpha = A(4.6);
    yuvarlakDikdortgen(ctx, x + 10, y + 26, 160, 80, 18); ctx.fillStyle = "#E3E6E9"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#7D858F"; ctx.stroke();
    ctx.fillStyle = "#F7F8F9"; yuvarlakDikdortgen(ctx, x + 10, y + 46, 160, 40, 4); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = BAKIR; ctx.lineCap = "round"; for (const dx of [40, 92, 144]) { ctx.beginPath(); ctx.moveTo(x + 10 + dx - 10, y + 32); ctx.lineTo(x + 10 + dx - 10, y + 44); ctx.moveTo(x + 10 + dx - 10, y + 88); ctx.lineTo(x + 10 + dx - 10, y + 100); ctx.stroke(); }
    ctx.fillStyle = "#6B7480"; ctx.fillRect(x + 0, y + 70, 178, 6); yuvarlakDikdortgen(ctx, x + 20, y + 58, 100, 12, 6); ctx.fillStyle = "#4F6A86"; ctx.fill();
    ctx.restore();
  }
  // hoparlör kartındaki ses yayları ve MR yazıları (2B)
  ctx.save(); ctx.globalAlpha = A(2);
  ctx.strokeStyle = DALGA; ctx.lineWidth = 3; for (const r of [14, 26]) { ctx.beginPath(); ctx.arc(394 + 54, 34 + 63, r, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = A(4.6);
  yazi(ctx, "süperiletken bobin", 202 + 186, 196 + 58, { taban: "middle" });
  yazi(ctx, "demir çekirdek yok", 202 + 186, 196 + 88, { taban: "middle", kalin: true, renk: KUVVET });
  ctx.restore();
  ctx.save(); ctx.globalAlpha = yumusat(pencere(p, 0.7, 1));
  yazi(ctx, "Elektromıknatıs: akımla denetlenen mıknatıs", 292, 372, { kalin: true, hiza: "center", taban: "middle", renk: etema.akimYazi });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const faz = kare.faz, p = kare.oynayanIlerleme;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  switch (faz) {
    case "core": cekirdekCiz(ctx, p, ortam == null ? 0 : kare.gecen, lab); break;
    case "crane": vincCiz(ctx, p, lab); break;
    case "bell": zilRoleCiz(ctx, p, lab); break;
    case "speaker": hoparlorCiz(ctx, p, kare.gecen * (ortam == null ? 0 : 1) + (ortam == null ? 0.2 : 0), lab); break;
    case "maglev": trenCiz(ctx, p, lab); break;
    default: ozetCiz(ctx, p, lab);
  }
  ctx.restore();
}

export const model = { cekirdekAkim, cekirdekKalkis, vincKonum, armaturAci, hoparlor, trenDurum, blokKutup };
