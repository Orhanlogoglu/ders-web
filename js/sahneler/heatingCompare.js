// `heatingCompare` sahnesi (9. sınıf Enerji, "Hangi su daha çok ısınır?" ve "Ölçümler: sıcaklık–zaman"): özdeş ısıtıcılar
// üzerinde 100 g su, 200 g su, 100 g sıvı yağ kapları ve sıcaklık–zaman grafiği.
// Swift: FizikKit/.../Animations/HeatingCompare.swift (model) + FizikDers/.../Views/Animations/HeatingCompareView.swift (çizim).
import { yumusat as easeInOut, sinirla, ok as okCiz, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (HeatingCompare.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const KAPLAR = ["water100", "water200", "oil100"];
const DAKIKA_BASINA = [5, 2.5, 10], KUTLE = [100, 200, 100];
const ISITICI_GUCU = 500, BASLANGIC = 20, TOPLAM_DK = 6, T_MIN = 20, T_MAX = 84, T_ADIM = 10, DK_ADIM = 1;
const DK_SANIYE = 1.2, HIZLANMA = 72;
const sicaklik = (i, dk) => BASLANGIC + DAKIKA_BASINA[i] * sinirla(dk, 0, TOPLAM_DK);
const KABARCIKLAR = [
  { serit: -0.82, salinim: 0.035, hiz: 1.3, periyot: 2.3, ofset: 0.00 },
  { serit: -0.58, salinim: 0.030, hiz: 1.1, periyot: 2.9, ofset: 0.41 },
  { serit: -0.34, salinim: 0.040, hiz: 1.5, periyot: 2.5, ofset: 0.78 },
  { serit: -0.10, salinim: 0.030, hiz: 1.2, periyot: 3.1, ofset: 0.23 },
  { serit: 0.60, salinim: 0.035, hiz: 1.4, periyot: 2.7, ofset: 0.62 },
  { serit: 0.88, salinim: 0.030, hiz: 1.0, periyot: 3.3, ofset: 0.09 },
];
const KABARCIK_R = 0.062, BUYUME = 1.2, KUCULME = 0.7;
const kabarcikYogunlugu = (t) => pencere(t, 20, 30);

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sureOf = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;

function durum(kare, ortam) {
  const time = zaman(kare), saat = ortam ?? time;
  const setup = kare.ilerleme("setup"), heat = kare.ilerleme("heat"), answer = kare.ilerleme("answer");
  const oil = kare.ilerleme("oil"), oilHeat = kare.ilerleme("oilHeat");
  const suDk = DK_SANIYE * sureOf(kare, "heat") * heat, yagDk = DK_SANIYE * sureOf(kare, "oilHeat") * oilHeat;
  const kap = (i) => {
    const yag = i === 2, dk = yag ? yagDk : suDk, t = sicaklik(i, dk);
    const gorunum = i === 0 ? pencere(setup, 0, 0.4) : i === 1 ? pencere(setup, 0.1, 0.5) : pencere(oil, 0.45, 1);
    let isitici, artisNotu, ucYazi;
    if (yag) { isitici = pencere(oilHeat, 0, 0.06); artisNotu = pencere(oilHeat, 0.86, 1); ucYazi = pencere(oilHeat, 0.88, 1); }
    else { isitici = pencere(heat, 0, 0.06) * (1 - pencere(answer, 0, 0.4)); artisNotu = pencere(answer, 0.25, 0.7); ucYazi = pencere(heat, 0.88, 1); }
    const siddet = kabarcikYogunlugu(t) * isitici;
    const kabarciklar = KABARCIKLAR.map((b) => {
      const tur = saat / b.periyot + b.ofset, yuk = tur - Math.floor(tur);
      const sol = pencere(yuk, 0, 0.08) * (1 - pencere(yuk, 0.88, 1));
      return { x: b.serit + b.salinim * Math.sin(2 * Math.PI * tur * b.hiz), yuk, opaklik: siddet * sol, olcek: KUCULME + (BUYUME - KUCULME) * yuk };
    });
    const titrek = 0.85 + 0.15 * Math.sin(2 * Math.PI * saat / 1.7 + i);
    return { i, gorunum, sicaklik: t, artis: t - BASLANGIC, isitici, parilti: isitici * titrek, artisNotu, ucYazi, dakika: dk, kabarciklar };
  };
  return {
    time, gostergeler: pencere(setup, 0.4, 0.75), grafik: pencere(setup, 0.25, 0.65), baslangicNokta: pencere(setup, 0.7, 1),
    soru: pencere(setup, 0.55, 0.95) * (1 - pencere(heat, 0, 0.15)), hizNotu: pencere(heat, 0, 0.2),
    yerlesim: pencere(oil, 0, 0.5), kaplar: [kap(0), kap(1), kap(2)],
  };
}

// ---------- Çizim (HeatingCompareView.swift) ----------
const MUREKKEP = "#2A313B", IKINCIL = "#5B6470", HALE = "#FFFFFF";
const SERI = ["#0066E6", "#1F3A6E", "#A65A00"]; // 100 g su: accent, 200 g su: lacivert, yağ: warning
const ISI = "#A23615", PLAKA = "#586068", SU_UST = "#D3E8FB", SU_ALT = "#A9D0F2", YAG_UST = "#F3DA84", YAG_ALT = "#E0B445";
const KABARCIK_KENAR = "#6C8FB4", PARILTI = "#FF6A2A", KAGIT = "#FBFAF4", KAGIT_IZGARA = "#9CCBD6", KAGIT_IZGARA_KOYU = "#6FB3C4";
const PAD = 6, ARA = 3, ADLAR_UST = 4, OLCER_YUK = 30, ISITICI_YUK = 20, OK_BOSLUK = 22, OK_KALINLIK = 4, SATIR = 24;
const SEVIYE = [0.46, 0.92, 0.50];
const AD = [["100 g", "su"], ["200 g", "su"], ["100 g", "sıvı yağ"]], UC_AD = ["100 g", "200 g", "yağ"];

function rgbaHex(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const daire = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
function katman(ctx, a, cizici) { ctx.save(); ctx.globalAlpha *= a; try { cizici(); } finally { ctx.restore(); } }
function yumusakGolge(ctx, cx, cy, w, h, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(h * 0.7, 1.5)}px)`; ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function metin(ctx, s, x, y, hiza, renk, kalin = false) {
  ctx.font = `${kalin ? "bold" : "500"} 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(s, x, y);
}
const metinGen = (ctx, s) => { ctx.font = 'bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; return ctx.measureText(s).width; };
const sicaklikYazi = (v) => nicelikTR(Math.round(v), "°C", 0);

function yerlesim(w, h) {
  const notUst = h - 4 - 2 * SATIR, solGen = Math.round(0.46 * w);
  const slot3 = (solGen - 2 * PAD - 2 * ARA) / 3, slot2 = (solGen - 2 * PAD - ARA) / 2;
  const merkez3 = [0, 1, 2].map((i) => PAD + slot3 * (i + 0.5) + ARA * i), yari = solGen / 2;
  const merkez2 = [0, 1].map((i) => yari + (i - 0.5) * (slot2 + ARA));
  const olcerUst = ADLAR_UST + 2 * SATIR + 2, termUst = olcerUst + OLCER_YUK + 6;
  const isiticiAlt = notUst - SATIR - 8, kapAlt = isiticiAlt - ISITICI_YUK - OK_BOSLUK, kenar = termUst + 0.28 * (kapAlt - termUst);
  const kx = solGen + 4, kart = { x: kx, y: 6, w: w - 8 - kx, h: notUst - 12 };
  return {
    w, h, notUst, slot3, slot2, merkez3, merkez2, olcerUst, termUst, deltaY: notUst - 4 - SATIR / 2, isiticiAlt, kapAlt, kenar, kart,
    eksenX: kart.x + 50, sagX: kart.x + kart.w - 66, ustY: kart.y + 50, altY: kart.y + kart.h - 58,
    merkez: (i, t) => { const c3 = merkez3[i], c2 = i < 2 ? merkez2[i] : merkez3[2]; return c2 + (c3 - c2) * t; },
    slot: (t) => slot2 + (slot3 - slot2) * t,
  };
}

function kapCiz(ctx, L, k, xc, slot, olcerA) {
  const a = easeInOut(k.gorunum);
  if (!(a > 0.003)) return;
  const i = k.i, ton = SERI[i], yag = i === 2;
  const alt = L.kapAlt, kenar = L.kenar, govdeYuk = alt - kenar, kapGen = Math.min(slot - 16, 0.9 * govdeYuk), yari = kapGen / 2;
  const isiticiAlt = L.isiticiAlt, isiticiUst = isiticiAlt - ISITICI_YUK, plakaGen = slot - 6;
  yumusakGolge(ctx, xc, isiticiAlt + 3, slot - 2, 9, 0.28 * a);
  katman(ctx, a, () => {
    if (k.parilti > 0.01) katman(ctx, Math.min(k.parilti, 1), () => {
      const cx = xc, cy = (isiticiUst + isiticiAlt) / 2, rx = plakaGen * 0.75;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 22 / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgbaHex(PARILTI, 0.75)); g.addColorStop(1, rgbaHex(PARILTI, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });
    const plaka = rr(xc - plakaGen / 2, isiticiUst, plakaGen, ISITICI_YUK, 4);
    ctx.fillStyle = PLAKA; ctx.fill(plaka); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2; ctx.stroke(plaka);
    // Tel
    const sol = xc - plakaGen / 2 + 6, sag = xc + plakaGen / 2 - 6;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const t = s / 40, x = sol + (sag - sol) * t, y = (isiticiUst + isiticiAlt) / 2 + 4 * Math.sin(2 * Math.PI * 3 * t);
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    const isi = sinirla(k.parilti);
    ctx.strokeStyle = `rgb(${Math.round(122 + 118 * isi)},${Math.round(42 + 44 * isi)},${Math.round(20 + 23 * isi)})`;
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    // Sıvı
    const yuzey = alt - govdeYuk * SEVIYE[i];
    const g = ctx.createLinearGradient(0, yuzey, 0, alt);
    g.addColorStop(0, yag ? YAG_UST : SU_UST); g.addColorStop(1, yag ? YAG_ALT : SU_ALT);
    ctx.fillStyle = g; ctx.fillRect(xc - yari + 1, yuzey, kapGen - 2, alt - yuzey - 1);
    ctx.beginPath(); ctx.moveTo(xc - yari + 1, yuzey); ctx.lineTo(xc + yari - 1, yuzey);
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; ctx.stroke();
    // Kabarcıklar
    for (const b of k.kabarciklar) {
      if (!(b.opaklik > 0.02)) continue;
      const r = KABARCIK_R * b.olcek * yari, cx = xc + b.x * yari, cy = alt - 4 - b.yuk * (alt - yuzey - 8);
      ctx.fillStyle = `rgba(255,255,255,${0.55 * b.opaklik})`; ctx.fill(daire(cx, cy, r));
      ctx.strokeStyle = rgbaHex(KABARCIK_KENAR, 0.8 * b.opaklik); ctx.lineWidth = 1.2; ctx.stroke(daire(cx, cy, r));
    }
    // Cam
    ctx.beginPath(); ctx.moveTo(xc - yari, kenar); ctx.lineTo(xc - yari, alt); ctx.lineTo(xc + yari, alt); ctx.lineTo(xc + yari, kenar);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.stroke();
    // Termometre
    const tx = xc + 0.24 * yari, boruUst = L.termUst, hazneY = alt - 12;
    const boru = rr(tx - 4.5, boruUst, 9, hazneY - boruUst, 4.5);
    ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(boru); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.8; ctx.stroke(boru);
    const sutun = hazneY - (hazneY - (boruUst + 6)) * sinirla(k.sicaklik / 100);
    ctx.fillStyle = ISI; ctx.fillRect(tx - 2, sutun, 4, hazneY - sutun);
    ctx.fill(daire(tx, hazneY, 7)); ctx.stroke(daire(tx, hazneY, 7));
    // Ad
    metin(ctx, AD[i][0], xc, ADLAR_UST + SATIR / 2, "center", ton, true);
    metin(ctx, AD[i][1], xc, ADLAR_UST + SATIR * 1.5, "center", ton, true);
  });
  // Isı oku
  const isit = easeInOut(k.isitici);
  if (isit > 0.01) katman(ctx, a * isit, () => {
    const x = xc - 0.2 * kapGen;
    okCiz(ctx, x, isiticiUst - 2, x, alt + 2, { renk: ISI, kalinlik: OK_KALINLIK });
  });
  // Gösterge
  if (olcerA > 0.003) katman(ctx, olcerA * 1, () => {
    const kutu = rr(xc - (slot - 4) / 2, L.olcerUst, slot - 4, OLCER_YUK, 7);
    ctx.fillStyle = "#FFFFFF"; ctx.fill(kutu); ctx.strokeStyle = ton; ctx.lineWidth = 2.5; ctx.stroke(kutu);
    metin(ctx, sicaklikYazi(k.sicaklik), xc, L.olcerUst + OLCER_YUK / 2, "center", ton, true);
  });
  // Sıcaklık değişimi
  const not = easeInOut(k.artisNotu);
  if (not > 0.003) katman(ctx, not, () => metin(ctx, "+" + sicaklikYazi(k.artis), xc, L.deltaY, "center", ton, true));
}

function grafikCiz(ctx, L, d) {
  const gosterim = easeInOut(d.grafik);
  if (!(gosterim > 0.003)) return;
  katman(ctx, gosterim, () => {
    const c = L.kart, ex = L.eksenX, sag = L.sagX, ust = L.ustY, alt = L.altY, aralik = T_MAX - T_MIN;
    // Kâğıt kartı (drawPaperCard)
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = KAGIT; ctx.fill(rr(c.x, c.y, c.w, c.h, 12)); ctx.restore();
    const px = (dk) => ex + (sag - ex) * (dk / TOPLAM_DK);
    const py = (t) => alt - (alt - ust) * ((t - T_MIN) / aralik);
    // Izgara
    const ince = new Path2D(), ana = new Path2D();
    for (let k = 0; k <= 12; k++) { const x = px(k * DK_ADIM / 2), p = k % 2 === 0 ? ana : ince; p.moveTo(x, ust); p.lineTo(x, alt); }
    for (let k = 0; k <= 12; k++) {
      const v = T_MIN + k * T_ADIM / 2; if (v > T_MAX) break;
      const y = py(v), p = k % 2 === 0 ? ana : ince; p.moveTo(ex, y); p.lineTo(sag, y);
    }
    ctx.lineCap = "butt"; ctx.strokeStyle = rgbaHex(KAGIT_IZGARA, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
    ctx.strokeStyle = rgbaHex(KAGIT_IZGARA_KOYU, 0.7); ctx.lineWidth = 1; ctx.stroke(ana);
    // Eksenler
    ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
    ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
    ctx.fillStyle = MUREKKEP; ctx.fill();
    // Sayılar
    for (let v = T_MIN; v <= 80; v += T_ADIM) metin(ctx, sayiTR(v, 0), ex - 14, py(v), "right", IKINCIL);
    for (let v = 0; v <= TOPLAM_DK; v += DK_ADIM) metin(ctx, sayiTR(v, 0), px(v), alt + 14, "center", IKINCIL);
    metin(ctx, "Zaman (dk)", sag, alt + 44, "right", MUREKKEP, true);
    metin(ctx, "Sıcaklık (°C)", c.x + 12, c.y + 20, "left", MUREKKEP, true);
    const hiz = easeInOut(d.hizNotu);
    if (hiz > 0.003) katman(ctx, hiz, () => metin(ctx, `×${HIZLANMA} hızlı`, c.x + c.w - 12, c.y + 20, "right", IKINCIL, true));
    // Soru
    const soru = easeInOut(d.soru);
    if (soru > 0.003) katman(ctx, soru, () => {
      const satirlar = ["Hangi su daha", "çok ısınır?", "Tahmin edin."], enGeniş = Math.max(...satirlar.map((s) => metinGen(ctx, s)));
      const kx = ex + 8, ky = ust + 8, kw = enGeniş + 16, kh = 3 * SATIR + 8, kutu = rr(kx, ky, kw, kh, 8);
      ctx.fillStyle = rgbaHex(KAGIT, 0.94); ctx.fill(kutu); ctx.strokeStyle = rgbaHex(IKINCIL, 0.5); ctx.lineWidth = 1; ctx.stroke(kutu);
      satirlar.forEach((s, k) => metin(ctx, s, kx + 8, ky + 4 + SATIR * (k + 0.5), "left", MUREKKEP, true));
    });
    // ΔT okları ve kesik kılavuzlar (eğrilerden önce)
    const ofset = { 2: 10, 0: 22, 1: 34 };
    for (const i of [1, 0, 2]) {
      const k = d.kaplar[i], not = easeInOut(k.artisNotu);
      if (!(not > 0.003)) continue;
      const son = sicaklik(i, TOPLAM_DK), x = sag - ofset[i];
      katman(ctx, not, () => {
        ctx.beginPath(); ctx.moveTo(x, py(son)); ctx.lineTo(sag, py(son));
        ctx.setLineDash([5, 4]); ctx.strokeStyle = SERI[i]; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
        okCiz(ctx, x, py(T_MIN) - 3, x, py(T_MIN) + (py(son) - py(T_MIN)) * not, { renk: SERI[i], kalinlik: 3.5, hale: false });
      });
    }
    // Eğriler: yağ, 200 g su, 100 g su (sonuncusu üstte)
    for (const i of [2, 1, 0]) {
      const k = d.kaplar[i];
      if (!(k.dakika > 0)) continue;
      const adim = Math.max(Math.trunc(k.dakika * 8), 1);
      ctx.beginPath();
      for (let s = 0; s <= adim; s++) {
        const dk = k.dakika * s / adim, x = px(dk), y = py(sicaklik(i, dk));
        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = SERI[i]; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
    // Noktalar
    const noktalar = easeInOut(d.baslangicNokta);
    for (const i of [1, 0, 2]) {
      const k = d.kaplar[i], gor = i === 2 ? easeInOut(k.gorunum) : noktalar;
      if (!(gor > 0.003)) continue;
      const r = i === 1 ? 8 : 6.5, cx = px(k.dakika), cy = py(sicaklik(i, k.dakika));
      katman(ctx, gor, () => { ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(cx, cy, r + 1.8)); ctx.fillStyle = SERI[i]; ctx.fill(daire(cx, cy, r)); });
    }
    // Uç değerleri ve adları
    const itme = { 2: 0, 0: -5, 1: 5 };
    for (const i of [2, 0, 1]) {
      const k = d.kaplar[i], son = easeInOut(k.ucYazi);
      if (!(son > 0.003)) continue;
      const deger = sicaklik(i, TOPLAM_DK), y = py(deger) + itme[i];
      katman(ctx, son, () => {
        metin(ctx, sicaklikYazi(deger), sag + 14, y - SATIR / 2, "left", SERI[i], true);
        metin(ctx, UC_AD[i], sag + 14, y + SATIR / 2, "left", SERI[i], false);
      });
    }
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam), L = yerlesim(w, h);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, "#F5F6F7"); bg.addColorStop(1, "#E7E9EC");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const tasindi = easeInOut(d.yerlesim), slot = L.slot(tasindi);
  d.kaplar.forEach((k, i) => kapCiz(ctx, L, k, L.merkez(i, tasindi), slot, easeInOut(i === 2 ? k.gorunum : d.gostergeler)));
  grafikCiz(ctx, L, d);
  metin(ctx, "Örnek veri (gerçek ölçüm değildir). Her ısıtıcı kaba", 8, L.notUst + SATIR / 2, "left", IKINCIL);
  metin(ctx, "dakikada 500 cal ısı verir; ısı kaybı önemsenmedi.", 8, L.notUst + SATIR * 1.5, "left", IKINCIL);
  ctx.restore();
}

// Sınama için (konsol): HeatingCompareTests değerleri.
export const model = { sicaklik, kabarcikYogunlugu, durum };
