// `shipUnload` sahnesi (9. sınıf Akışkanlar, "Kaldırma Kuvveti"): limanda yük gemisi, vinç boşaltır; batan hacim ve G, Fₖ okları.
// Swift: FizikKit/.../Animations/ShipUnload.swift (model) + FizikDers/.../Views/Animations/ShipUnloadView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1.
import { RENK, yumusat, sinirla, yazi, yaziGenisligi, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, sayiTR } from "../anim/cizim.js";

// ---------- Model (ShipUnload.swift) ----------
const GOVDE = 6, KONTEYNER = 1, KONTEYNER_SAYISI = 6, DENIZ_YOGUNLUK = 1.03, NEHIR_YOGUNLUK = 1.00, BUYUTME = 4;
const OMEGA = 6.5, SONUM = 0.35;
const SU_Y = 250, GOVDE_YUKSEKLIK = 60, GOVDE_YARI = 115, BATIK_HACIM = 3.1, KONT_W = 42, KONT_H = 22, ARALIK = 45;
const GEMI_BAS_X = 215, GEMI_NEHIR_X = 125, SINIR_X = 170, RIHTIM_SOL = 405, RIHTIM_UST = 240;
const RIHTIM_SUTUN = [435, 482, 529], ASKI_Y = 92, GEZI_Y = 150, KANCA_PAYI = 16;

const T = { ustBas: 2.5, altBas: 7.5, bosBas: 12.5, tuzBas: 15, son: 21, girisSon: 0.8, okBas: 1.0, okSure: 0.8,
  cevrim: 1.6, ayril: 0.1, kalkSon: 0.2, gezSon: 0.7, indi: 0.85, yenidenSure: 0.5, yenidenAgirlik: 0.25, nehirSure: 0.5,
  yelkenBas: 1.0, yelkenSure: 1.4 };
T.gecis = T.tuzBas + T.yelkenBas + T.yelkenSure * (GEMI_BAS_X - SINIR_X) / (GEMI_BAS_X - GEMI_NEHIR_X);
const cevrimBasi = (k) => (k < 3 ? T.ustBas + 0.1 + T.cevrim * k : T.altBas + 0.1 + T.cevrim * (k - 3));

const zaman = (kare) => {
  let t = 0;
  kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
};
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));
const lerp = (a, b, f) => a + (b - a) * sinirla(f);

function tepki(tau) {
  if (!(tau > 0)) return 1;
  const wd = OMEGA * Math.sqrt(1 - SONUM * SONUM);
  return Math.exp(-SONUM * OMEGA * tau) * (Math.cos(wd * tau) + SONUM / Math.sqrt(1 - SONUM * SONUM) * Math.sin(wd * tau));
}
const cizilenHacim = (agirlik, yogunluk) => { const deniz = agirlik / DENIZ_YOGUNLUK; return deniz + BUYUTME * (agirlik / yogunluk - deniz); };
const batik = (hacim) => BATIK_HACIM * hacim;

const ILK_AGIRLIK = GOVDE + KONTEYNER_SAYISI;
const OLAYLAR = (() => {
  const l = [];
  for (let k = 0; k < KONTEYNER_SAYISI; k++) l.push({ t: cevrimBasi(k) + T.ayril, agirlik: GOVDE + (KONTEYNER_SAYISI - 1 - k), yogunluk: DENIZ_YOGUNLUK });
  l.push({ t: T.tuzBas + T.yenidenAgirlik, agirlik: ILK_AGIRLIK, yogunluk: DENIZ_YOGUNLUK });
  l.push({ t: T.gecis, agirlik: ILK_AGIRLIK, yogunluk: NEHIR_YOGUNLUK });
  return l;
})();
function agirlik(t) { let w = ILK_AGIRLIK; for (const e of OLAYLAR) if (e.t <= t) w = e.agirlik; return w; }
const yogunluk = (t) => (t < T.gecis ? DENIZ_YOGUNLUK : NEHIR_YOGUNLUK);
function hacim(t, cizilen) {
  const hedef = (w, d) => (cizilen ? cizilenHacim(w, d) : w / d);
  let v = hedef(ILK_AGIRLIK, DENIZ_YOGUNLUK), onceki = v;
  for (const e of OLAYLAR) if (e.t < t) { const sonraki = hedef(e.agirlik, e.yogunluk); v += (sonraki - onceki) * (1 - tepki(t - e.t)); onceki = sonraki; }
  return v;
}
function gemiX(t) { const f = sinirla((t - (T.tuzBas + T.yelkenBas)) / T.yelkenSure); return GEMI_BAS_X + (GEMI_NEHIR_X - GEMI_BAS_X) * f; }
const güvertePasi = (t) => SU_Y + batik(hacim(t, true)) - GOVDE_YUKSEKLIK;
function güverteYeri(k, t) {
  const dx = [ARALIK, 0, -ARALIK][k % 3], sira = k < 3 ? 3 * KONT_H / 2 : KONT_H / 2;
  return { x: gemiX(t) + dx, y: güvertePasi(t) - sira };
}
function rihtimYeri(k) { const sira = k < 3 ? KONT_H / 2 : 3 * KONT_H / 2; return { x: RIHTIM_SUTUN[k % 3], y: RIHTIM_UST - sira }; }
function konteynerKonumu(k, t) {
  const u = t - cevrimBasi(k), kay = güverteYeri(k, t), hedef = rihtimYeri(k);
  if (u <= 0) return kay;
  if (u < T.kalkSon) return { x: kay.x, y: lerp(kay.y, GEZI_Y, u / T.kalkSon) };
  if (u < T.gezSon) return { x: lerp(kay.x, hedef.x, (u - T.kalkSon) / (T.gezSon - T.kalkSon)), y: GEZI_Y };
  if (u < T.indi) return { x: hedef.x, y: lerp(GEZI_Y, hedef.y, (u - T.gezSon) / (T.indi - T.gezSon)) };
  return hedef;
}
function kancaKonumu(t) {
  const gezi = GEZI_Y - KANCA_PAYI;
  if (t < cevrimBasi(0)) { const s = güverteYeri(0, t); return { x: s.x, y: s.y - KANCA_PAYI }; }
  let k = 0;
  for (let i = 0; i < KONTEYNER_SAYISI; i++) if (cevrimBasi(i) <= t) k = i;
  const u = t - cevrimBasi(k);
  if (u < T.indi) { const c = konteynerKonumu(k, t); return { x: c.x, y: c.y - KANCA_PAYI }; }
  const hedef = rihtimYeri(k), nereden = { x: hedef.x, y: hedef.y - KANCA_PAYI };
  let nereye, son;
  if (k < KONTEYNER_SAYISI - 1) { son = cevrimBasi(k + 1); const s = güverteYeri(k + 1, t); nereye = { x: s.x, y: s.y - KANCA_PAYI }; }
  else { son = cevrimBasi(k) + T.cevrim; nereye = { x: hedef.x, y: gezi }; }
  const f = sinirla((t - (cevrimBasi(k) + T.indi)) / (son - cevrimBasi(k) - T.indi));
  if (f < 0.2) return { x: nereden.x, y: lerp(nereden.y, gezi, f / 0.2) };
  if (f < 0.85) return { x: lerp(nereden.x, nereye.x, (f - 0.2) / 0.65), y: gezi };
  return { x: nereye.x, y: lerp(gezi, nereye.y, (f - 0.85) / 0.15) };
}

/** ShipUnload.state(frame, ambient:) */
function durum(kare, ortam) {
  const t = zaman(kare), saat = ortam ?? t;
  const solma = pencere(t, T.tuzBas, T.tuzBas + T.yenidenSure);
  const konteynerler = [], yeniden = [];
  for (let k = 0; k < KONTEYNER_SAYISI; k++) {
    const p = konteynerKonumu(k, t), s = güverteYeri(k, t);
    konteynerler.push({ x: p.x, y: p.y, alpha: 1 - solma });
    yeniden.push({ x: s.x, y: s.y, alpha: solma });
  }
  const kanca = kancaKonumu(t), cizilen = hacim(t, true), gercek = hacim(t, false);
  return {
    time: t, intro: pencere(t, 0, T.girisSon), arrows: pencere(t, T.okBas, T.okBas + T.okSure),
    shipX: gemiX(t), draft: batik(cizilen), weight: agirlik(t), buoyancy: yogunluk(t) * gercek,
    volume: cizilen, density: yogunluk(t), containers: konteynerler, reloaded: yeniden, hookX: kanca.x, hookY: kanca.y,
    river: pencere(t, T.tuzBas + 0.5, T.tuzBas + 0.5 + T.nehirSure), chain: pencere(t, T.bosBas + 0.5, T.bosBas + 1.2),
    wave: 2 * Math.PI * saat / 2.4,
  };
}

// ---------- Çizim (ShipUnloadView.swift) ----------
const C = {
  suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2", nehir: "#6FB59A", cubuk: "#4F94D4",
  govdeUst: "#8D959E", govdeAlt: "#4C545E", rihtimUst: "#C9CDD2", rihtimAlt: "#9AA0A7", vinc: "#E0A82E", isaret: "#FFFFFF",
  konteynerler: ["#C0563B", "#2F6FA8", "#D9A441", "#4C8F5B", "#8E5BA8", "#B5651D"],
};
const BASAMAK_PT = 3.5, CUBUK_PT = 10, OK_UZAK = 84, TASARIM_H = 395;

/** Belirme çarpanıyla saydamlaşan katman. */
function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}

function yolCiz(ctx, noktalar) { ctx.beginPath(); noktalar.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); }
const dalga = (x, w) => 1.1 * Math.sin(x / 11 - w) + 0.7 * Math.sin(x / 5 + 1.7 * w);
function yuzeyCizgisi(w) {
  const sag = RIHTIM_SOL + 10, n = [];
  for (let x = 0; x < sag; x += 4) n.push([x, SU_Y + dalga(x, w)]);
  n.push([sag, SU_Y + dalga(sag, w)]);
  return n;
}
function yuzeyiCiz(ctx, cizgi) {
  yolCiz(ctx, cizgi); ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function suCiz(ctx, w, h, cizgi, d) {
  const alt = Math.max(h, TASARIM_H);
  yolCiz(ctx, cizgi); ctx.lineTo(cizgi[cizgi.length - 1][0], alt); ctx.lineTo(cizgi[0][0], alt); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, SU_Y, alt, C.suUst, C.suAlt); ctx.fill();
  katman(ctx, d.river, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, SINIR_X, alt); ctx.clip();
    yolCiz(ctx, cizgi); ctx.lineTo(cizgi[cizgi.length - 1][0], alt); ctx.lineTo(cizgi[0][0], alt); ctx.closePath();
    ctx.fillStyle = alfaRenk(C.nehir, 0.4); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(SINIR_X, SU_Y + 2); ctx.lineTo(SINIR_X, 300);
    ctx.strokeStyle = alfaRenk(C.suCizgi, 0.55); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.setLineDash([5, 6]); ctx.stroke(); ctx.setLineDash([]);
  });
  yuzeyiCiz(ctx, cizgi);
}

function rihtimCiz(ctx, w, h) {
  const x = RIHTIM_SOL, y = RIHTIM_UST, gen = w - x + 2, yuk = Math.max(h, TASARIM_H) - y + 2;
  ctx.fillStyle = dikeyGrad(ctx, y, y + yuk, C.rihtimUst, C.rihtimAlt); ctx.fillRect(x, y, gen, yuk);
  ctx.beginPath(); ctx.moveTo(x, y + yuk); ctx.lineTo(x, y); ctx.lineTo(x + gen, y);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function kutuDoldur(ctx, x, y, gen, yuk, r, dolgu, kenar, kalinlik) {
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, r);
  ctx.fillStyle = dolgu; ctx.fill();
  if (kenar) { ctx.strokeStyle = kenar; ctx.lineWidth = kalinlik; ctx.stroke(); }
}

function vincCiz(ctx, d) {
  const ink = RENK.ink;
  ctx.fillStyle = C.vinc; ctx.fillRect(560, 80, 14, RIHTIM_UST - 80);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.strokeRect(560, 80, 14, RIHTIM_UST - 80);
  kutuDoldur(ctx, 130, 80, 574 - 130, 12, 2, C.vinc, ink, 2.5);
  const kx = d.hookX, ky = d.hookY;
  ctx.beginPath(); ctx.moveTo(kx, 92 + 7); ctx.lineTo(kx, ky);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  ctx.fillStyle = ink; ctx.fillRect(kx - 9, 92, 18, 7);
  kutuDoldur(ctx, kx - 16, ky - 3, 32, 6, 2, ink);
}

function konteynerCiz(ctx, indeks, o) {
  if (!(o.alpha > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= o.alpha;
  const x = o.x - KONT_W / 2, y = o.y - KONT_H / 2, taban = C.konteynerler[indeks % 6];
  yuvarlakDikdortgen(ctx, x, y, KONT_W, KONT_H, 2);
  const g = ctx.createLinearGradient(0, y, 0, y + KONT_H); g.addColorStop(0, alfaRenk(taban, 0.85)); g.addColorStop(1, taban);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = alfaRenk(RENK.ink, 0.35); ctx.lineWidth = 1.5; ctx.lineCap = "butt";
  for (let k = 1; k < 5; k++) { const xx = x + KONT_W * k / 5; ctx.beginPath(); ctx.moveTo(xx, y + 3); ctx.lineTo(xx, y + KONT_H - 3); ctx.stroke(); }
  yuvarlakDikdortgen(ctx, x, y, KONT_W, KONT_H, 2); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

function govdeYolu(ctx, cx, ust) {
  ctx.beginPath(); ctx.moveTo(cx - GOVDE_YARI, ust); ctx.lineTo(cx + GOVDE_YARI, ust);
  ctx.lineTo(cx + GOVDE_YARI - 20, ust + GOVDE_YUKSEKLIK); ctx.lineTo(cx - GOVDE_YARI + 20, ust + GOVDE_YUKSEKLIK); ctx.closePath();
}

function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save();
  if ("filter" in ctx) ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function gemiCiz(ctx, w, h, cizgi, d) {
  const cx = d.shipX, ust = SU_Y + d.draft - GOVDE_YUKSEKLIK;
  yumusakGolge(ctx, cx, SU_Y + d.draft + 3, 250, 8, 0.12);
  // Köprüüstü
  const kx = cx - 108, ky = ust - 28;
  kutuDoldur(ctx, kx, ky, 36, 28, 3, C.govdeUst, RENK.ink, 2);
  kutuDoldur(ctx, kx + 6, ky + 6, 24, 8, 2, C.suUst);
  // Gövde
  govdeYolu(ctx, cx, ust); ctx.fillStyle = dikeyGrad(ctx, ust, ust + GOVDE_YUKSEKLIK, C.govdeUst, C.govdeAlt); ctx.fill();
  d.reloaded.forEach((o, k) => konteynerCiz(ctx, k, o));
  // Suyun içindeki kısım
  ctx.save(); ctx.beginPath(); ctx.rect(0, SU_Y, w, Math.max(h, TASARIM_H) - SU_Y); ctx.clip();
  govdeYolu(ctx, cx, ust); ctx.fillStyle = alfaRenk(C.suAlt, 0.45); ctx.fill(); ctx.restore();
  // Yük çizgileri
  katman(ctx, d.river, () => {
    const alt = ust + GOVDE_YUKSEKLIK;
    const deniz = batik(cizilenHacim(12, DENIZ_YOGUNLUK)), tatli = batik(cizilenHacim(12, NEHIR_YOGUNLUK));
    for (const seviye of [deniz, tatli]) {
      ctx.beginPath(); ctx.moveTo(cx + 20, alt - seviye); ctx.lineTo(cx + 56, alt - seviye);
      ctx.strokeStyle = C.isaret; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
    }
  });
  govdeYolu(ctx, cx, ust); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  d.containers.forEach((o, k) => konteynerCiz(ctx, k, o));
  yuzeyiCiz(ctx, cizgi);
}

function plaka(ctx, metin, x, y, sol) {
  const gen = yaziGenisligi(ctx, metin, 20, true), yuk = 24, bx = sol ? x : x - gen;
  yuvarlakDikdortgen(ctx, bx - 3, y - yuk / 2, gen + 6, yuk, 4);
  ctx.fillStyle = alfaRenk(RENK.kagit, 0.85); ctx.fill();
  yazi(ctx, metin, bx, y, { boyut: 20, kalin: true, renk: RENK.kuvvet, hiza: "left", taban: "middle" });
}

function kuvvetleriCiz(ctx, d) {
  const g = yumusat(d.arrows);
  if (!(g > 0.003)) return;
  const ust = SU_Y + d.draft - GOVDE_YUKSEKLIK, y0 = ust + GOVDE_YUKSEKLIK / 2;
  const gx = d.shipX - OK_UZAK, fx = d.shipX + OK_UZAK;
  const gu = g * d.weight * BASAMAK_PT, fu = g * d.buoyancy * BASAMAK_PT;
  ok(ctx, gx, y0, gx, y0 + gu, { renk: RENK.kuvvet, kalinlik: 4 });
  ok(ctx, fx, y0, fx, y0 - fu, { renk: RENK.kuvvet, kalinlik: 4 });
  ctx.save(); ctx.globalAlpha *= g;
  plaka(ctx, "G", gx - 8, y0 + gu, false);
  plaka(ctx, "Fₖ", fx + 8, y0 - fu, true);
  ctx.restore();
}

function yazilariCiz(ctx, d) {
  const ink = RENK.ink, yz = (m, x, y, hiza, renk = ink, kalin = true) => yazi(ctx, m, x, y, { boyut: 20, kalin, renk, hiza, taban: "middle" });
  yz("Batan hacim", 8, 14, "left");
  const cx = 8, cy = 30, cw = 150, ch = 20;
  kutuDoldur(ctx, cx, cy, cw, ch, 3, RENK.kagit);
  kutuDoldur(ctx, cx, cy, d.volume * CUBUK_PT, ch, 3, C.cubuk);
  yuvarlakDikdortgen(ctx, cx, cy, cw, ch, 3); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
  katman(ctx, d.river, () => {
    const x = cx + cizilenHacim(12, DENIZ_YOGUNLUK) * CUBUK_PT;
    ctx.beginPath(); ctx.moveTo(x, cy - 4); ctx.lineTo(x, cy + ch + 4);
    ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  });
  const zincirX = 172;
  katman(ctx, d.chain * (1 - d.river), () => yz("yük ↓ → G ↓ → Fₖ ↓ → hacim ↓", zincirX, 40, "left"));
  katman(ctx, d.river, () => yz("yoğunluk ↓ → batan hacim ↑", zincirX, 40, "left"));
  const denge = 1 - yumusat(d.river);
  if (denge > 0.003 && d.arrows > 0.003) {
    ctx.save(); ctx.globalAlpha *= denge * yumusat(d.arrows);
    yz("Fₖ = G: gemi dengede", d.shipX, 372, "center", RENK.kuvvet);
    ctx.restore();
  }
  katman(ctx, d.river, () => {
    yz("Nehir suyu", 85, 322, "center"); yz(`1,00 g/cm³`, 85, 346, "center");
    yz("Deniz suyu", 287, 322, "center"); yz(`1,03 g/cm³`, 287, 346, "center");
    yz("Fark büyütülmüş çizilmiştir.", 8, 376, "left", RENK.ikincilYazi, false);
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha *= yumusat(d.intro);
  const cizgi = yuzeyCizgisi(d.wave);
  suCiz(ctx, w, h, cizgi, d);
  rihtimCiz(ctx, w, h);
  vincCiz(ctx, d);
  gemiCiz(ctx, w, h, cizgi, d);
  kuvvetleriCiz(ctx, d);
  yazilariCiz(ctx, d);
  ctx.restore();
}

export const model = { zaman, agirlik, hacim, gemiX, tepki, durum, T };
