import { tema, gunesHalesi } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { gunes, kilavuz } from "../anim/isi.js";
// `blackBoxes` sahnesi (9. sınıf Enerji, "Isı Aktarım Yolları", "Güneşteki iki kutu"): mat siyah ve parlak kutu, ışıma okları, sıcaklık–zaman grafiği.
// Swift: FizikKit/.../Animations/BlackBoxes.swift (model) + FizikDers/.../Views/Animations/BlackBoxesView.swift (çizim).
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (BlackBoxes.swift) ----------
const ORNEKLER = {
  siyah: [[0, 20], [5, 26], [10, 31], [15, 35], [20, 38], [25, 40], [30, 42]],
  parlak: [[0, 20], [5, 22], [10, 24], [15, 25.5], [20, 27], [25, 28], [30, 29]],
};
const BASLANGIC_SICAKLIK = 20, TOPLAM_DAKIKA = 30, SICAKLIK_MIN = 20, SICAKLIK_MAX = 45, SICAKLIK_ADIM = 5, DAKIKA_ADIM = 10;
const DAKIKA_SANIYE = 6, HIZLANMA = 360, HEAT_SURESI = 5, FOTON_SAYISI = 3, AKIS_PERIYODU = 1.4, DARBE_PERIYODU = 2.6;

function sicaklik(kutu, dakika) {
  const o = ORNEKLER[kutu], t = sinirla(dakika, 0, TOPLAM_DAKIKA);
  for (let k = 1; k < o.length; k++) {
    if (t <= o[k][0]) { const [am, at] = o[k - 1], [bm, bt] = o[k]; return at + (bt - at) * (t - am) / (bm - am); }
  }
  return o[o.length - 1][1];
}

/** BlackBoxes.state(frame, ambient:) */
function durum(kare, ortam) {
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const saat = ortam ?? zaman;
  const kurulum = kare.ilerleme("setup"), gunes = kare.ilerleme("sun"), isinma = kare.ilerleme("heat"), sonuc = kare.ilerleme("result"), neden = kare.ilerleme("why");
  const dakika = DAKIKA_SANIYE * HEAT_SURESI * isinma;
  const kutu = (ad) => {
    const parlak = ad === "parlak", t = sicaklik(ad, dakika);
    return {
      ad, gorunum: pencere(kurulum, parlak ? 0.1 : 0, parlak ? 0.5 : 0.4), sicaklik: t, artis: t - BASLANGIC_SICAKLIK,
      gelen: pencere(gunes, 0.15, 0.5), yansiyan: parlak ? pencere(gunes, 0.5, 0.85) : 0, sogurulan: parlak ? 0 : pencere(gunes, 0.45, 0.8),
      ucEtiketi: pencere(isinma, 0.88, 1), artisNotu: pencere(sonuc, 0.1, 0.7), etiket: pencere(neden, 0, 0.5), dakika,
    };
  };
  const tur = saat / AKIS_PERIYODU, darbe = saat / DARBE_PERIYODU;
  return {
    zaman, gostergeler: pencere(kurulum, 0.4, 0.75), grafik: pencere(kurulum, 0.25, 0.65), baslangicNoktalari: pencere(kurulum, 0.7, 1),
    soru: pencere(kurulum, 0.55, 0.95) * (1 - pencere(gunes, 0, 0.2)), aciklama: pencere(gunes, 0.3, 0.7),
    gunes: pencere(gunes, 0, 0.2), gunesDarbesi: 0.95 + 0.05 * Math.sin(2 * Math.PI * darbe), akis: tur - Math.floor(tur),
    hizNotu: pencere(isinma, 0, 0.2), siyah: kutu("siyah"), parlak: kutu("parlak"),
  };
}

// ---------- Çizim (BlackBoxesView.swift) ----------
const R = {
  ink: tema.yazi, ikincil: tema.ikincil, labUst: tema.ust, labAlt: tema.alt, kagit: "#FFFFFF", izgara: tema.ince, izgaraKoyu: tema.kalin,
  siyah: "#20262E", parlak: tema.soguk, termo: tema.sicak, gunesCekirdek: "#FFC21A", isin: "#CE8141", parilti: "#FF6A2A",
  siyahUst: "#30353D", siyahAlt: "#15171B", siyahKapak: "#464C56", gumusUst: "#F6F8FA", gumusAlt: "#B7BEC8", gumusKapak: "#FFFFFF",
};
const renkOf = (ad) => (ad === "siyah" ? R.siyah : R.parlak);
const SATIR = 24, FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const YUZ_YUK = 92, KAPAK_YUK = 10, GOSTERGE_YUK = 30, GUNES_YARICAP = 20, GUNES_Y = 36, ISIN_KALINLIK = 3.5, YANSIMA_UZ = 44, ISIN_KAYMA = [-28, 0, 28];

function yz(ctx, metin, x, y, renk, agirlik, hiza = "center") {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
const genislikOlc = (ctx, m, a) => { ctx.font = `${a} 20px ${FONT}`; return ctx.measureText(m).width; };
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function hale(ctx, cx, cy, r, renk, opaklik) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, alfaRenk(renk, opaklik)); g.addColorStop(1, alfaRenk(renk, 0));
  ctx.fillStyle = g; daire(ctx, cx, cy, r); ctx.fill();
}
const sicaklikMetni = (v) => nicelikTR(Math.round(v), "°C", 0);

function yerlesim(w, h) {
  const noteTop = h - 4 - 2 * SATIR, solGen = Math.round(0.46 * w), slot = (solGen - 12 - 3) / 2, kutuGen = slot - 8;
  const merkezler = [0, 1].map((i) => 6 + slot * (i + 0.5) + 3 * i);
  const gostergeUst = noteTop - 5 - GOSTERGE_YUK, adUst = gostergeUst - 3 - SATIR, adMerkez = adUst + SATIR / 2;
  const kutuAlt = adUst - 6, yuzUst = kutuAlt - YUZ_YUK, kapakUst = yuzUst - KAPAK_YUK;
  const kartX = solGen + 4, kart = { x: kartX, y: 6, w: w - 8 - kartX, h: noteTop - 12 };
  return { w, h, noteTop, solGen, slot, kutuGen, merkezler, gostergeUst, adMerkez, kutuAlt, yuzUst, kapakUst, gunes: { x: solGen / 2, y: GUNES_Y }, kart,
    eksenX: kart.x + 50, sagSinir: kart.x + kart.w - 78, ustSinir: kart.y + 50, altSinir: kart.y + kart.h - 58,
    isin(kutu, k) {
      const vur = { x: merkezler[kutu] + ISIN_KAYMA[k], y: kapakUst };
      const bas = { x: this.gunes.x + (vur.x - this.gunes.x) * 0.15, y: this.gunes.y + GUNES_YARICAP + 3 };
      const dx = vur.x - bas.x, dy = vur.y - bas.y, uz = Math.max(Math.hypot(dx, dy), 1);
      return { bas, vur, yansima: { dx: dx / uz, dy: -dy / uz } };
    } };
}

function gunesCiz(ctx, L, d) {
  const g = yumusat(d.gunes); if (!(g > 0.003)) return;
  ctx.save(); ctx.globalAlpha = g;
  const r = GUNES_YARICAP * d.gunesDarbesi;
  hale(ctx, L.gunes.x, L.gunes.y, r * 1.7, R.gunesCekirdek, 0.55);
  gunes(ctx, L.gunes.x, L.gunes.y, r);
  ctx.restore();
}

function fotonlarCiz(ctx, bas, son, erisim, akis) {
  for (let k = 0; k < FOTON_SAYISI; k++) {
    const s = (akis + k / FOTON_SAYISI) % 1, sonme = Math.min(Math.min(s / 0.12, (1 - s) / 0.12), 1);
    if (!(s <= erisim && sonme > 0.01)) continue;
    const x = bas.x + (son.x - bas.x) * s / Math.max(erisim, 0.001), y = bas.y + (son.y - bas.y) * s / Math.max(erisim, 0.001);
    ctx.save(); ctx.globalAlpha = sonme;
    daire(ctx, x, y, 5.5); ctx.fillStyle = "#FFFFFF"; ctx.fill(); daire(ctx, x, y, 3.6); ctx.fillStyle = R.parilti; ctx.fill();
    ctx.restore();
  }
}

function isinlarCiz(ctx, L, kutu, indeks, akis) {
  const gelen = yumusat(kutu.gelen); if (!(gelen > 0.003)) return;
  const yansiyan = yumusat(kutu.yansiyan);
  for (let k = 0; k < ISIN_KAYMA.length; k++) {
    const r = L.isin(indeks, k);
    const uc = { x: r.bas.x + (r.vur.x - r.bas.x) * gelen, y: r.bas.y + (r.vur.y - r.bas.y) * gelen };
    ok(ctx, r.bas.x, r.bas.y, uc.x, uc.y, { renk: R.isin, kalinlik: ISIN_KALINLIK });
    fotonlarCiz(ctx, r.bas, uc, gelen, akis);
    if (yansiyan > 0.003) {
      const cik = { x: r.vur.x + r.yansima.dx * YANSIMA_UZ * yansiyan, y: r.vur.y + r.yansima.dy * YANSIMA_UZ * yansiyan };
      ok(ctx, r.vur.x, r.vur.y, cik.x, cik.y, { renk: R.isin, kalinlik: ISIN_KALINLIK });
      fotonlarCiz(ctx, r.vur, cik, yansiyan, akis);
    }
  }
}

function kutuCiz(ctx, L, kutu, indeks, gostergeler, boyutlu) {
  const gorun = yumusat(kutu.gorunum); if (!(gorun > 0.003)) return;
  const siyah = kutu.ad === "siyah", renk = renkOf(kutu.ad), xc = L.merkezler[indeks], yarim = L.kutuGen / 2;
  ctx.save(); ctx.globalAlpha = gorun;
  const yx = xc - yarim, yy = L.yuzUst;
  yumusakGolge(ctx, xc, L.kutuAlt + 3, L.kutuGen + 14, 9, 0.28);
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, yx, yy, L.kutuGen, YUZ_YUK, 6);
    ctx.fillStyle = dikeyGrad(ctx, yy, yy + YUZ_YUK, siyah ? R.siyahUst : R.gumusUst, siyah ? R.siyahAlt : R.gumusAlt); ctx.fill();
    if (!siyah) { ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(xc + yarim * 0.38, yy + 4, yarim * 0.16, YUZ_YUK - 8); }
    yuvarlakDikdortgen(ctx, yx, yy, L.kutuGen, YUZ_YUK, 6); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.4; ctx.stroke();
    yuvarlakDikdortgen(ctx, xc - yarim - 2, L.kapakUst, L.kutuGen + 4, KAPAK_YUK, 4);
    ctx.fillStyle = siyah ? R.siyahKapak : R.gumusKapak; ctx.fill(); ctx.stroke();
  }
  const sog = yumusat(kutu.sogurulan);
  if (sog > 0.003) { ctx.save(); ctx.globalAlpha = gorun * sog; for (const kay of ISIN_KAYMA) hale(ctx, xc + kay, L.kapakUst, 18, R.parilti, 0.6); ctx.restore(); }

  // Termometre
  const tx = yx + 13, tupUst = yy + 9, hazneY = yy + YUZ_YUK - 14, kenar = siyah ? "rgba(255,255,255,0.92)" : R.ink;
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, tx - 4.5, tupUst, 9, hazneY - tupUst, 4.5);
    ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill(); ctx.strokeStyle = kenar; ctx.lineWidth = 1.8; ctx.stroke();
    const kesir = (kutu.sicaklik - SICAKLIK_MIN) / (SICAKLIK_MAX - SICAKLIK_MIN);
    const sutun = hazneY - (hazneY - (tupUst + 5)) * sinirla(kesir);
    ctx.fillStyle = R.termo; ctx.fillRect(tx - 2, sutun, 4, hazneY - sutun);
    daire(ctx, tx, hazneY, 7); ctx.fillStyle = R.termo; ctx.fill(); ctx.strokeStyle = kenar; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // Yüz yazısı
  const etiket = yumusat(kutu.etiket);
  if (etiket > 0.003) {
    ctx.save(); ctx.globalAlpha = gorun * etiket;
    const bolge = (tx + 9 + yx + L.kutuGen - 3) / 2, mid = yy + YUZ_YUK / 2, mürekkep = siyah ? "#FFFFFF" : R.ink;
    yz(ctx, "çok", bolge, mid - SATIR / 2, mürekkep, "700"); yz(ctx, siyah ? "soğurur" : "yansıtır", bolge, mid + SATIR / 2, mürekkep, "700");
    ctx.restore();
  }
  ctx.restore();
  if (gostergeler > 0.003) {
    ctx.save(); ctx.globalAlpha = gostergeler;
    yz(ctx, siyah ? "Mat siyah" : "Parlak", xc, L.adMerkez, renk, "700");
    const bx = xc - (L.slot - 4) / 2, bw = L.slot - 4;
    yuvarlakDikdortgen(ctx, bx, L.gostergeUst, bw, GOSTERGE_YUK, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
    yz(ctx, sicaklikMetni(kutu.sicaklik), bx + bw / 2, L.gostergeUst + GOSTERGE_YUK / 2, renk, "700");
    ctx.restore();
  }
}

function grafikCiz(ctx, L, d) {
  const gorun = yumusat(d.grafik); if (!(gorun > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gorun;
  const k = L.kart, ex = L.eksenX, sag = L.sagSinir, ust = L.ustSinir, alt = L.altSinir, aralik = SICAKLIK_MAX - SICAKLIK_MIN;
  const px = (m) => ex + (sag - ex) * (m / TOPLAM_DAKIKA), py = (t) => alt - (alt - ust) * ((t - SICAKLIK_MIN) / aralik);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();

  const ince = new Path2D(), kalin = new Path2D();
  for (let i = 0; i <= 6; i++) { const x = px(i * 5), p = i % 2 === 0 ? kalin : ince; p.moveTo(x, ust); p.lineTo(x, alt); }
  for (let v = SICAKLIK_MIN; v <= SICAKLIK_MAX; v += SICAKLIK_ADIM) { kalin.moveTo(ex, py(v)); kalin.lineTo(sag, py(v)); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke(kalin);

  ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();

  for (let v = SICAKLIK_MIN; v <= SICAKLIK_MAX; v += SICAKLIK_ADIM) yz(ctx, sayiTR(v, 0), ex - 14, py(v), R.ikincil, "500", "right");
  for (let v = 0; v <= TOPLAM_DAKIKA; v += DAKIKA_ADIM) yz(ctx, sayiTR(v, 0), px(v), alt + 14, R.ikincil, "500");
  yz(ctx, "Zaman (dk)", sag, alt + 44, R.ink, "700", "right");
  yz(ctx, "Sıcaklık (°C)", k.x + 12, k.y + 20, R.ink, "700", "left");
  const hiz = yumusat(d.hizNotu);
  if (hiz > 0.003) { ctx.save(); ctx.globalAlpha = gorun * hiz; yz(ctx, `×${HIZLANMA} hızlı`, k.x + k.w - 12, k.y + 20, R.ikincil, "700", "right"); ctx.restore(); }

  // Soru
  const soru = yumusat(d.soru);
  if (soru > 0.003) {
    const satirlar = ["Hangi kutu", "çok ısınır?", "Tahmin edin."], enGenis = Math.max(...satirlar.map((s) => genislikOlc(ctx, s, "700")));
    const bx = ex + 8, by = ust + 8;
    ctx.save(); ctx.globalAlpha = gorun * soru;
    yuvarlakDikdortgen(ctx, bx, by, enGenis + 16, 3 * SATIR + 8, 8); ctx.fillStyle = alfaRenk(R.kagit, 0.94); ctx.fill();
    ctx.strokeStyle = alfaRenk(R.ikincil, 0.5); ctx.lineWidth = 1; ctx.stroke();
    satirlar.forEach((s, i) => yz(ctx, s, bx + 8, by + 4 + SATIR * (i + 0.5), R.ink, "700", "left"));
    ctx.restore();
  }
  // Açıklama
  const acik = yumusat(d.aciklama);
  if (acik > 0.003) {
    ctx.save(); ctx.globalAlpha = gorun * acik;
    ["siyah", "parlak"].forEach((ad, i) => {
      const y = ust + 8 + SATIR * (i + 0.5);
      daire(ctx, ex + 18, y, 6); ctx.fillStyle = renkOf(ad); ctx.fill();
      yz(ctx, ad, ex + 30, y, renkOf(ad), "700", "left");
    });
    ctx.restore();
  }
  // Δ T okları ve kesik kılavuzlar (eğrilerden önce)
  const sonKayma = { siyah: 8, parlak: 26 };
  for (const ad of ["parlak", "siyah"]) {
    const kt = d[ad], not = yumusat(kt.artisNotu); if (!(not > 0.003)) continue;
    const son = sicaklik(ad, TOPLAM_DAKIKA), x = sag - sonKayma[ad];
    ctx.save(); ctx.globalAlpha = gorun * not;
    ctx.beginPath(); ctx.moveTo(x, py(son)); ctx.lineTo(sag, py(son));
    ctx.strokeStyle = renkOf(ad); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    ok(ctx, x, py(SICAKLIK_MIN) - 3, x, py(SICAKLIK_MIN) + (py(son) - py(SICAKLIK_MIN)) * not, { renk: renkOf(ad), kalinlik: 3.5, hale: false });
    ctx.restore();
  }
  // Eğriler
  for (const ad of ["parlak", "siyah"]) {
    const kt = d[ad]; if (!(kt.dakika > 0)) continue;
    if (px(kt.dakika) < sag) kilavuz(ctx, ex, alt, px(kt.dakika), py(sicaklik(ad, kt.dakika)), renkOf(ad));
    const adim = Math.max(Math.trunc(kt.dakika * 4), 1);
    ctx.beginPath();
    for (let i = 0; i <= adim; i++) { const m = kt.dakika * i / adim, x = px(m), y = py(sicaklik(ad, m)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.strokeStyle = renkOf(ad); ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  // Noktalar
  const noktalar = yumusat(d.baslangicNoktalari);
  if (noktalar > 0.003) {
    for (const ad of ["siyah", "parlak"]) {
      const kt = d[ad], r = ad === "siyah" ? 8 : 6.5, cx = px(kt.dakika), cy = py(sicaklik(ad, kt.dakika));
      ctx.save(); ctx.globalAlpha = gorun * noktalar;
      daire(ctx, cx, cy, r + 1.8); ctx.fillStyle = "#FFFFFF"; ctx.fill(); daire(ctx, cx, cy, r); ctx.fillStyle = renkOf(ad); ctx.fill();
      ctx.restore();
    }
  }
  // Uç değerleri ve ΔT
  for (const ad of ["siyah", "parlak"]) {
    const kt = d[ad], uc = yumusat(kt.ucEtiketi); if (!(uc > 0.003)) continue;
    const son = sicaklik(ad, TOPLAM_DAKIKA), y = py(son);
    ctx.save(); ctx.globalAlpha = gorun * uc;
    yz(ctx, sicaklikMetni(son), sag + 12, y - SATIR / 2, renkOf(ad), "700", "left");
    const not = yumusat(kt.artisNotu);
    if (not > 0.003) { ctx.globalAlpha = gorun * not; yz(ctx, "+" + sicaklikMetni(son - BASLANGIC_SICAKLIK), sag + 12, y + SATIR / 2, renkOf(ad), "700", "left"); }
    ctx.restore();
  }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  gunesHalesi(ctx,L.gunes.x,L.gunes.y,GUNES_YARICAP*d.gunesDarbesi,ortam ?? d.zaman,yumusat(d.gunes));
  const boyutlu = lab?.ciz(ctx, g => {
    g.gunes(L.gunes.x,L.gunes.y,GUNES_YARICAP*d.gunesDarbesi,yumusat(d.gunes));
    [d.siyah,d.parlak].forEach((k,i) => {
      const x = L.merkezler[i], a = yumusat(k.gorunum);
      g.kutu(x,L.yuzUst+YUZ_YUK/2,0,L.kutuGen,YUZ_YUK,43,i ? 0xd3e1ec : 0x18212e,a,i);
      const alt = L.yuzUst+YUZ_YUK-14;
      const t = sinirla((k.sicaklik-SICAKLIK_MIN)/(SICAKLIK_MAX-SICAKLIK_MIN));
      g.olcer(x-L.kutuGen/2+14,L.yuzUst+14,alt,alt-t*(YUZ_YUK-28),a,26);
      g.kutu(x,L.kapakUst+KAPAK_YUK/2,0,L.kutuGen+4,KAPAK_YUK,48,i ? g.celik : 0x272e3c,a,i);
    });
  });
  if (!boyutlu) gunesCiz(ctx, L, d);
  const g = yumusat(d.gostergeler);
  kutuCiz(ctx, L, d.siyah, 0, g, boyutlu); kutuCiz(ctx, L, d.parlak, 1, g, boyutlu);
  isinlarCiz(ctx, L, d.siyah, 0, d.akis); isinlarCiz(ctx, L, d.parlak, 1, d.akis);
  grafikCiz(ctx, L, d);
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteTop + SATIR / 2, R.ikincil, "500", "left");
  yz(ctx, "Kutular aynı anda, aynı yerde güneşte bekletildi.", 8, L.noteTop + SATIR * 1.5, R.ikincil, "500", "left");
  ctx.restore();
}

// Sınama için (konsol): BlackBoxesTests ile karşılaştırılır.
export const model = { sicaklik, durum };
