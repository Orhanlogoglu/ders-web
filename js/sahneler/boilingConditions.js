// `boilingConditions` sahnesi (9. sınıf Enerji, "Hâl Değişimi", "Basınç ve saflık"): dört karşılaştırma.
// Swift: FizikKit/.../Animations/BoilingConditions.swift (model) + FizikDers/.../Views/Animations/BoilingConditionsView.swift (çizim).
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok, nicelikTR } from "../anim/cizim.js";

// ---------- Model (BoilingConditions.swift) ----------
const DENIZ_KAYNAMA = 100, DAG_KAYNAMA = 70, DUDUKLU_KAYNAMA = 120, BASLANGIC_SICAKLIK = 20, DONMA = 0;
const DAG_BASINC = 0.22, DENIZ_BASINC = 0.55, DUDUKLU_BASINC = 0.92;
const ILK_BELIRME = [0, 0.2], SONRAKI_BELIRME = [0.14, 0.34], SONME = [0, 0.14];
const YUKSEKLIK_PENCERE = [0.2, 0.7], BASINC_PENCERE = [0.36, 0.8], TUZ_PENCERE = [0.36, 0.72];
const BUZ_OLUSUMU = [0.72, 0.9], HUKUM = [0.86, 1], EGRI_PENCERE = [0.36, 0.92], EGRI_YAZI = [0.9, 1], ROZET_BELIRME = [0.88, 1];
const EGRI_BASLANGIC = 0.12, KIRILMA_ZAMAN = 0.4, KIRILMA_DEGER = 0.7, KARISIM_SON = 0.86;

function egriDegeri(karisim, s) {
  const t = sinirla(s);
  if (t <= KIRILMA_ZAMAN) return EGRI_BASLANGIC + (KIRILMA_DEGER - EGRI_BASLANGIC) * t / KIRILMA_ZAMAN;
  return karisim ? KIRILMA_DEGER + (KARISIM_SON - KIRILMA_DEGER) * (t - KIRILMA_ZAMAN) / (1 - KIRILMA_ZAMAN) : KIRILMA_DEGER;
}

// HeatingCompare.bubbles
const KABARCIKLAR = [
  { serit: -0.82, salinim: 0.035, hiz: 1.3, periyot: 2.3, kayma: 0.00 },
  { serit: -0.58, salinim: 0.030, hiz: 1.1, periyot: 2.9, kayma: 0.41 },
  { serit: -0.34, salinim: 0.040, hiz: 1.5, periyot: 2.5, kayma: 0.78 },
  { serit: -0.10, salinim: 0.030, hiz: 1.2, periyot: 3.1, kayma: 0.23 },
  { serit: 0.60, salinim: 0.035, hiz: 1.4, periyot: 2.7, kayma: 0.62 },
  { serit: 0.88, salinim: 0.030, hiz: 1.0, periyot: 3.3, kayma: 0.09 },
];
const KABARCIK_YARICAP = 0.062, KABARCIK_BUYUME = 1.2, KABARCIK_KUCULME = 0.7;
const BUHARLAR = [{ serit: -0.62, periyot: 3.2, kayma: 0.10 }, { serit: -0.08, periyot: 2.8, kayma: 0.55 }, { serit: 0.66, periyot: 3.6, kayma: 0.80 }];

const pen = (p, [a, b]) => pencere(p, a, b);

/** BoilingConditions.state(frame, ambient:) */
function durum(kare, ortam) {
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const saat = ortam ?? zaman;
  const yukseklik = kare.ilerleme("altitude"), basinc = kare.ilerleme("pressure"), tuz = kare.ilerleme("salt"), saflik = kare.ilerleme("purity");
  const sonme = (sonraki) => 1 - pen(sonraki, SONME);
  const acik = (p, [a]) => pencere(p, a, a + 0.05);

  const kap = (tur, sicaklik, basincDegeri, kaynama, isitici, soguk, buz, hukum, buhar, tohum) => {
    const kabarciklar = KABARCIKLAR.map((k) => {
      const tur_ = saat / k.periyot + k.kayma + tohum, yuksel = tur_ - Math.floor(tur_);
      const sonmeK = pencere(yuksel, 0, 0.08) * (1 - pencere(yuksel, 0.88, 1));
      return { x: k.serit + k.salinim * Math.sin(2 * Math.PI * tur_ * k.hiz), yuksel, opaklik: kaynama * sonmeK,
        olcek: KABARCIK_KUCULME + (KABARCIK_BUYUME - KABARCIK_KUCULME) * yuksel };
    });
    const buharlar = BUHARLAR.map((k) => {
      const tur_ = saat / k.periyot + k.kayma + tohum, yuksel = tur_ - Math.floor(tur_);
      const sonmeK = pencere(yuksel, 0, 0.2) * (1 - pencere(yuksel, 0.6, 1));
      return { x: k.serit + 0.05 * Math.sin(2 * Math.PI * tur_ * 2), yuksel, opaklik: buhar ? kaynama * sonmeK : 0 };
    });
    const titreme = 0.85 + 0.15 * Math.sin(2 * Math.PI * saat / 1.7 + tohum * 5);
    return { tur, sicaklik, basinc: basincDegeri, kaynama, isitici, soguk, buz, hukum, parilti: isitici * titreme, kabarciklar, buharlar };
  };
  const kaynamaSiddeti = (t, nokta) => pencere(t, nokta - 10, nokta);

  // 1) Yükseklik
  const yukIlerleme = pen(yukseklik, YUKSEKLIK_PENCERE), yukIsi = acik(yukseklik, YUKSEKLIK_PENCERE);
  const denizT = BASLANGIC_SICAKLIK + (DENIZ_KAYNAMA - BASLANGIC_SICAKLIK) * yukIlerleme, dagT = Math.min(DAG_KAYNAMA, denizT);
  const yukSahne = {
    gorunurluk: pen(yukseklik, ILK_BELIRME) * sonme(basinc),
    sol: kap("deniz", denizT, DENIZ_BASINC, kaynamaSiddeti(denizT, DENIZ_KAYNAMA), yukIsi, 0, 0, 0, true, 0),
    sag: kap("dag", dagT, DAG_BASINC, kaynamaSiddeti(dagT, DAG_KAYNAMA), yukIsi, 0, 0, 0, true, 0.3),
  };
  // 2) Düdüklü tencere
  const basIlerleme = pen(basinc, BASINC_PENCERE);
  const dudukT = BASLANGIC_SICAKLIK + (DUDUKLU_KAYNAMA - BASLANGIC_SICAKLIK) * basIlerleme;
  const ibre = DENIZ_BASINC + (DUDUKLU_BASINC - DENIZ_BASINC) * basIlerleme;
  const basSahne = {
    gorunurluk: pen(basinc, SONRAKI_BELIRME) * sonme(tuz),
    sol: kap("acik", DENIZ_KAYNAMA, DENIZ_BASINC, 1, 1, 0, 0, 0, true, 0),
    sag: kap("duduklu", dudukT, ibre, kaynamaSiddeti(dudukT, DUDUKLU_KAYNAMA), acik(basinc, BASINC_PENCERE), 0, 0, 0, false, 0.45),
  };
  // 3) Tuz
  const tuzIlerleme = pen(tuz, TUZ_PENCERE), tuzT = BASLANGIC_SICAKLIK + (DONMA - BASLANGIC_SICAKLIK) * tuzIlerleme;
  const donma = pen(tuz, BUZ_OLUSUMU), hukumDeger = pen(tuz, HUKUM), sogutucu = acik(tuz, TUZ_PENCERE);
  const tuzSahne = {
    gorunurluk: pen(tuz, SONRAKI_BELIRME) * sonme(saflik),
    sol: kap("saf", tuzT, DENIZ_BASINC, 0, 0, sogutucu, donma, hukumDeger, false, 0),
    sag: kap("tuzlu", tuzT, DENIZ_BASINC, 0, 0, sogutucu, 0, hukumDeger, false, 0.3),
  };
  // 4) Saflık
  const aciklik = pen(saflik, EGRI_PENCERE), yazi = pen(saflik, EGRI_YAZI), nabiz = 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.2);
  const saflikSahne = {
    gorunurluk: pen(saflik, SONRAKI_BELIRME),
    saf: { karisim: false, aciklik, nabiz, yazi }, karisim: { karisim: true, aciklik, nabiz, yazi },
  };
  return {
    zaman, not: pen(yukseklik, ILK_BELIRME), yuk: yukSahne, bas: basSahne, tuz: tuzSahne, saflik: saflikSahne,
    rozetler: [yukseklik, basinc, tuz, saflik].map((p) => pen(p, ROZET_BELIRME)),
  };
}

// ---------- Çizim (BoilingConditionsView.swift) ----------
const R = {
  ink: "#2A313B", ikincil: "#5B6470", labUst: "#F5F6F7", labAlt: "#E7E9EC", kagit: "#FBFAF4", izgara: "#9CCBD6",
  sol: "#0066E6", sag: "#A65A00", isi: "#A23615", plaka: "#586068", sogukPlaka: "#4F6D8A", soguk: "#1F6FA8",
  suUst: "#D3E8FB", suAlt: "#A9D0F2", kabarcikKenar: "#6C8FB4", buhar: "#7C8EA3", buzDolgu: "#F1FAFF", buzKenar: "#5E8DB3",
  kapak: "#6B7682", parilti: "#FF6A2A",
};
const SATIR = 24, FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const PAD = 6, SUTUN_ARA = 8, ROZET_ARA = 4, PLAKA_YUK = 16, OK_ARA = 18, GOSTERGE_YUK = 30;
const NOT = "Örnek ve şematik gösterim (gerçek ölçüm değildir)";
const tint = (s) => (s === 0 ? R.sol : R.sag);

function yz(ctx, metin, x, y, renk, agirlik, hiza = "center") {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
const genislik = (ctx, m, a) => { ctx.font = `${a} 20px ${FONT}`; return ctx.measureText(m).width; };
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function kartCiz(ctx, x, y, w, h) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
}

function yerlesim(ctx, w, h) {
  const tekSatir = genislik(ctx, NOT, "500") <= w - 16;
  const notSatirlari = tekSatir ? [NOT] : ["Örnek ve şematik gösterim", "(gerçek ölçüm değildir)"];
  const noteTop = h - 4 - notSatirlari.length * SATIR, rozetYuk = 2 * SATIR + 4, rozetUst = noteTop - 6 - rozetYuk;
  const mainTop = 4 + SATIR + 4, mainBottom = rozetUst - 6, plakaAlt = mainBottom - 2, plakaUst = plakaAlt - PLAKA_YUK;
  return { w, h, notSatirlari, noteTop, rozetYuk, rozetUst, adMerkez: 4 + SATIR / 2, mainTop, mainBottom,
    sutunGen: (w - 2 * PAD - SUTUN_ARA) / 2, plakaAlt, plakaUst, beherAlt: plakaUst - OK_ARA, agiz: mainTop + 30,
    sutunSol(s) { return PAD + s * (this.sutunGen + SUTUN_ARA); } };
}

function rozetCiz(ctx, L, rozetler) {
  const gen = (L.w - 2 * PAD - 3 * ROZET_ARA) / 4;
  const etiket = ["Yüksekte", "Düdüklü", "Tuzlu su", "Saf madde"], deger = ["70 °C", "120 °C", "0 °C altı", "sabit"];
  rozetler.forEach((v, k) => {
    const g = yumusat(v); if (!(g > 0.003)) return;
    ctx.save(); ctx.globalAlpha = g;
    const x = PAD + k * (gen + ROZET_ARA), renk = k === 3 ? R.sol : R.sag;
    yuvarlakDikdortgen(ctx, x, L.rozetUst, gen, L.rozetYuk, 8); ctx.fillStyle = "#FFFFFF"; ctx.fill();
    ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
    yz(ctx, etiket[k], x + gen / 2, L.rozetUst + 2 + SATIR / 2, R.ikincil, "500");
    yz(ctx, deger[k], x + gen / 2, L.rozetUst + 2 + SATIR * 1.5, renk, "700");
    ctx.restore();
  });
}

function sahneCiz(ctx, L, sahne, adlar) {
  const g = yumusat(sahne.gorunurluk); if (!(g > 0.003)) return;
  ctx.save(); ctx.globalAlpha = g;
  [sahne.sol, sahne.sag].forEach((kap, s) => {
    yz(ctx, s === 0 ? adlar[0] : adlar[1], L.sutunSol(s) + L.sutunGen / 2, L.adMerkez, tint(s), "700");
    kapCiz(ctx, L, kap, s);
  });
  ctx.restore();
}

const SIVI_SEVIYE = 0.62;
const sicaklikMetni = (v) => nicelikTR(Math.round(Math.max(v, 0)), "°C", 0);

function kapCiz(ctx, L, kap, sutun) {
  const renk = tint(sutun), sol = L.sutunSol(sutun), colW = L.sutunGen, alt = L.beherAlt, agiz = L.agiz, govde = alt - agiz;
  const beherGen = Math.min(0.40 * colW, 0.62 * govde), yarim = beherGen / 2, xc = sol + 0.36 * colW, plakaGen = beherGen + 24;
  const plakaUst = L.plakaUst, plakaAlt = L.plakaAlt, duduklu = kap.tur === "duduklu";

  yumusakGolge(ctx, xc, plakaAlt + 3, plakaGen + 6, 9, 0.28);
  const sogutma = kap.soguk > 0.01;
  if (kap.parilti > 0.01) {
    ctx.save(); ctx.globalAlpha *= Math.min(kap.parilti, 1);
    const my = (plakaUst + plakaAlt) / 2, yr = plakaGen * 0.75;
    ctx.translate(xc, my); ctx.scale(1, 22 / yr);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, yr);
    gr.addColorStop(0, alfaRenk(R.parilti, 0.75)); gr.addColorStop(1, alfaRenk(R.parilti, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, 0, yr, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  yuvarlakDikdortgen(ctx, xc - plakaGen / 2, plakaUst, plakaGen, PLAKA_YUK, 4);
  ctx.fillStyle = sogutma ? R.sogukPlaka : R.plaka; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.stroke();
  const solTel = xc - plakaGen / 2 + 6, sagTel = xc + plakaGen / 2 - 6;
  if (sogutma) {
    ctx.beginPath();
    for (let k = 0; k < 7; k++) { const x = solTel + (sagTel - solTel) * (k + 0.5) / 7; ctx.moveTo(x, (plakaUst + plakaAlt) / 2 - 4); ctx.lineTo(x, (plakaUst + plakaAlt) / 2 + 4); }
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  } else {
    ctx.beginPath();
    for (let k = 0; k <= 40; k++) {
      const t = k / 40, px = solTel + (sagTel - solTel) * t, py = (plakaUst + plakaAlt) / 2 + 4 * Math.sin(2 * Math.PI * 3 * t);
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    const sc = sinirla(kap.parilti);
    ctx.strokeStyle = `rgb(${Math.round(122 + 118 * sc)},${Math.round(42 + 44 * sc)},${Math.round(20 + 23 * sc)})`;
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }

  // Sıvı
  const yuzey = alt - govde * SIVI_SEVIYE, sx = xc - yarim + 1, sy = yuzey, sGen = beherGen - 2, sYuk = alt - yuzey - 1;
  ctx.fillStyle = dikeyGrad(ctx, yuzey, alt, R.suUst, R.suAlt); ctx.fillRect(sx, sy, sGen, sYuk);
  ctx.beginPath(); ctx.moveTo(xc - yarim + 1, yuzey); ctx.lineTo(xc + yarim - 1, yuzey);
  ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.stroke();

  // Tuz taneleri
  if (kap.tur === "tuzlu") {
    for (let k = 0; k < 14; k++) {
      const fx = 0.5 + 0.43 * Math.sin(k * 12.9898 + 1.3), fy = 0.5 + 0.43 * Math.sin(k * 78.233 + 0.7);
      const gx = sx + 6 + fx * (sGen - 12), gy = sy + 8 + fy * (sYuk - 16);
      daire(ctx, gx, gy, 2.6); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = alfaRenk(R.kabarcikKenar, 0.8); ctx.lineWidth = 1; ctx.stroke();
    }
  }
  // Buz
  if (kap.buz > 0.003) {
    const derin = sYuk * 0.42 * yumusat(kap.buz), maxX = sx + sGen;
    ctx.beginPath(); ctx.moveTo(sx, yuzey); ctx.lineTo(maxX, yuzey); ctx.lineTo(maxX, yuzey + derin);
    for (let k = 5; k >= 0; k--) {
      ctx.lineTo(sx + sGen * (k + 0.5) / 6, yuzey + derin * 1.18); ctx.lineTo(sx + sGen * k / 6, yuzey + derin);
    }
    ctx.closePath(); ctx.fillStyle = alfaRenk(R.buzDolgu, 0.96); ctx.fill();
    ctx.strokeStyle = R.buzKenar; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx + 0.2 * sGen, yuzey + 0.2 * derin); ctx.lineTo(sx + 0.34 * sGen, yuzey + 0.6 * derin);
    ctx.moveTo(sx + 0.62 * sGen, yuzey + 0.15 * derin); ctx.lineTo(sx + 0.74 * sGen, yuzey + 0.5 * derin);
    ctx.strokeStyle = alfaRenk(R.buzKenar, 0.7); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke();
  }
  // Kabarcıklar
  for (const b of kap.kabarciklar) {
    if (!(b.opaklik > 0.02)) continue;
    const r = KABARCIK_YARICAP * b.olcek * yarim, cx = xc + b.x * yarim, cy = alt - 4 - b.yuksel * (alt - yuzey - 8);
    daire(ctx, cx, cy, r); ctx.fillStyle = `rgba(255,255,255,${0.55 * b.opaklik})`; ctx.fill();
    ctx.strokeStyle = alfaRenk(R.kabarcikKenar, 0.8 * b.opaklik); ctx.lineWidth = 1.2; ctx.stroke();
  }
  // Cam
  ctx.beginPath(); ctx.moveTo(xc - yarim, agiz); ctx.lineTo(xc - yarim, alt); ctx.lineTo(xc + yarim, alt); ctx.lineTo(xc + yarim, agiz);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();

  // Termometre (0–125 °C)
  const tx = xc + 0.24 * yarim, tupUst = agiz + 8, hazneY = alt - 12;
  yuvarlakDikdortgen(ctx, tx - 4.5, tupUst, 9, hazneY - tupUst, 4.5);
  ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.stroke();
  const sutun_ = hazneY - (hazneY - (tupUst + 6)) * sinirla(kap.sicaklik / 125);
  ctx.fillStyle = R.isi; ctx.fillRect(tx - 2, sutun_, 4, hazneY - sutun_);
  daire(ctx, tx, hazneY, 7); ctx.fillStyle = R.isi; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.stroke();

  // Düdüklü kapağı
  if (duduklu) {
    const kutu = (x, y, w, h, r, lw) => { yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kapak; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = lw; ctx.stroke(); };
    kutu(xc - yarim - 7, agiz - 9, beherGen + 14, 11, 3, 2);
    kutu(xc - 0.45 * yarim - 6, agiz - 21, 12, 12, 2, 2);
    for (const yon of [-1, 1]) kutu(xc + yon * (yarim + 2) - 3, agiz - 4, 6, 22, 2, 1.6);
  }
  // Buhar çizgileri
  const buharUst = agiz - 24;
  for (const b of kap.buharlar) {
    if (!(b.opaklik > 0.02)) continue;
    const x = xc + b.x * yarim, y = yuzey - 4 - b.yuksel * (yuzey - 4 - buharUst);
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) {
      const t = k / 8, px = x + 4 * Math.sin(Math.PI * 2 * t + b.yuksel * 6), py = y - 14 * t;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = alfaRenk(R.buhar, 0.85 * b.opaklik); ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  // Isı oku ve soğuk oku
  if (kap.isitici > 0.01) {
    ctx.save(); ctx.globalAlpha *= yumusat(kap.isitici);
    const x = xc - 0.2 * beherGen; ok(ctx, x, plakaUst - 1, x, alt + 1, { renk: R.isi, kalinlik: 4 }); ctx.restore();
  }
  if (sogutma) {
    ctx.save(); ctx.globalAlpha *= yumusat(kap.soguk);
    const x = xc - 0.2 * beherGen; ok(ctx, x, alt + 1, x, plakaUst - 1, { renk: R.soguk, kalinlik: 4 }); ctx.restore();
  }

  // Sağ bölge: gösterge ya da hüküm yazısı, sıcaklık kutusu
  const bolgeX = sol + 0.64 * colW, bolgeGen = colW * 0.36 - 2, merkez = bolgeX + bolgeGen / 2, yaricap = Math.min(bolgeGen / 2 - 3, 40);
  const icerikYuk = yaricap + 4 + SATIR + 8 + GOSTERGE_YUK;
  const bolgeUst = L.mainTop + Math.max(8, (L.mainBottom - L.mainTop - icerikYuk) / 2 - 24);
  const pivotY = bolgeUst + yaricap;
  if (kap.tur === "deniz" || kap.tur === "dag" || kap.tur === "acik" || duduklu) {
    gostergeCiz(ctx, merkez, pivotY, yaricap, kap.basinc, renk);
  } else if (kap.hukum > 0.003) {
    ctx.save(); ctx.globalAlpha *= yumusat(kap.hukum);
    yz(ctx, kap.tur === "saf" ? "Buz" : "Sıvı", merkez, pivotY - yaricap / 2 + 6, renk, "700"); ctx.restore();
  }
  const kx = merkez - (bolgeGen - 2) / 2, ky = pivotY + 4 + SATIR + 8, kw = bolgeGen - 2;
  yuvarlakDikdortgen(ctx, kx, ky, kw, GOSTERGE_YUK, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
  yz(ctx, sicaklikMetni(kap.sicaklik), kx + kw / 2, ky + GOSTERGE_YUK / 2, renk, "700");
}

function gostergeCiz(ctx, px, py, r, basinc, renk) {
  ctx.beginPath(); ctx.moveTo(px - r, py);
  for (let k = 1; k <= 48; k++) { const a = Math.PI * (1 - k / 48); ctx.lineTo(px + r * Math.cos(a), py - r * Math.sin(a)); }
  ctx.closePath(); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
  ctx.beginPath();
  for (let k = 1; k < 6; k++) {
    const a = Math.PI * (1 - k / 6);
    ctx.moveTo(px + (r - 2) * Math.cos(a), py - (r - 2) * Math.sin(a)); ctx.lineTo(px + (r - 9) * Math.cos(a), py - (r - 9) * Math.sin(a));
  }
  ctx.strokeStyle = R.ikincil; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke();
  const th = Math.PI * (1 - sinirla(basinc));
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 0.82 * r * Math.cos(th), py - 0.82 * r * Math.sin(th));
  ctx.strokeStyle = renk; ctx.lineWidth = 4; ctx.stroke();
  daire(ctx, px, py, 5.5); ctx.fillStyle = R.ink; ctx.fill();
  yz(ctx, "Basınç", px, py + 4 + SATIR / 2, R.ink, "700");
}

function saflikCiz(ctx, L, st) {
  const g = yumusat(st.gorunurluk); if (!(g > 0.003)) return;
  ctx.save(); ctx.globalAlpha = g;
  [st.saf, st.karisim].forEach((egri, s) => {
    const renk = tint(s), sol = L.sutunSol(s);
    yz(ctx, s === 0 ? "Saf madde" : "Karışım", sol + L.sutunGen / 2, L.adMerkez, renk, "700");
    const kx = sol, ky = L.mainTop, kw = L.sutunGen, kh = L.mainBottom - L.mainTop;
    kartCiz(ctx, kx, ky, kw, kh);
    const ex = kx + 16, sag = kx + kw - 14, ust = ky + 40, alt = ky + kh - 38;
    const px = (v) => ex + (sag - ex) * v, py = (v) => alt - (alt - ust) * v;
    ctx.beginPath();
    for (let k = 1; k <= 4; k++) { const x = px(k / 5), y = py(k / 5); ctx.moveTo(x, ust); ctx.lineTo(x, alt); ctx.moveTo(ex, y); ctx.lineTo(sag, y); }
    ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.8; ctx.stroke();
    const bx = px(KIRILMA_ZAMAN);
    ctx.fillStyle = alfaRenk(renk, 0.10); ctx.fillRect(bx, ust, sag - bx, alt - ust);
    yz(ctx, "kaynarken", bx + (sag - bx) / 2, alt - 14, R.ikincil, "500");
    // Eksenler
    ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 4, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
    ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sag + 10, alt); ctx.lineTo(sag + 1, alt - 5); ctx.lineTo(sag + 1, alt + 5); ctx.closePath();
    ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
    ctx.fillStyle = R.ink; ctx.fill();
    yz(ctx, "Sıcaklık", ex + 6, ky + 17, R.ink, "700", "left");
    yz(ctx, "Zaman", sag, ky + kh - 12 - 4, R.ink, "700", "right");
    // Kılavuz
    if (egri.aciklik > KIRILMA_ZAMAN) {
      ctx.beginPath(); ctx.moveTo(px(KIRILMA_ZAMAN), py(KIRILMA_DEGER)); ctx.lineTo(px(egri.aciklik), py(KIRILMA_DEGER));
      ctx.strokeStyle = R.ikincil; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    }
    // Eğri
    if (egri.aciklik > 0) {
      const adim = Math.max(Math.trunc(egri.aciklik * 60), 2);
      ctx.beginPath();
      for (let k = 0; k <= adim; k++) {
        const sv = egri.aciklik * k / adim, x = px(sv), y = py(egriDegeri(egri.karisim, sv));
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      const ux = px(egri.aciklik), uy = py(egriDegeri(egri.karisim, egri.aciklik));
      daire(ctx, ux, uy, 9 + 2 * egri.nabiz); ctx.fillStyle = "#FFFFFF"; ctx.fill();
      daire(ctx, ux, uy, 7 + 1.5 * egri.nabiz); ctx.fillStyle = renk; ctx.fill();
    }
    const yazi = yumusat(egri.yazi);
    if (yazi > 0.003) {
      ctx.save(); ctx.globalAlpha *= yazi;
      yz(ctx, egri.karisim ? "yükselir" : "sabit", px(0.7), py(egriDegeri(egri.karisim, 0.7)) - 22, renk, "700"); ctx.restore();
    }
  });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(ctx, w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  sahneCiz(ctx, L, d.yuk, ["Deniz seviyesi", "Yüksek dağ"]);
  sahneCiz(ctx, L, d.bas, ["Açık kap", "Düdüklü tencere"]);
  sahneCiz(ctx, L, d.tuz, ["Saf su", "Tuzlu su"]);
  saflikCiz(ctx, L, d.saflik);
  rozetCiz(ctx, L, d.rozetler);
  ctx.save(); ctx.globalAlpha = yumusat(d.not);
  L.notSatirlari.forEach((s, k) => yz(ctx, s, 8, L.noteTop + SATIR * (k + 0.5), R.ikincil, "500", "left"));
  ctx.restore();
  ctx.restore();
}

export const model = { egriDegeri, durum };
