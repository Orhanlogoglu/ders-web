// `wheelFriction` sahnesi (11. sınıf, Sürtünme Kuvveti): yolda ve buzda bisiklet tekerleği, sürtünmenin yönü.
// Swift: FizikKit/.../Animations/WheelFriction.swift (model) + FizikDers/.../Views/Animations/WheelFrictionView.swift (çizim).
import { pencere, olc, satirYuksekligi, katman, grup, yumusat, alfaRenk, yuvarlakDikdortgen } from "./_dusme.js";
import { TC, TCR as R, tebesir, tebesirCiz, yaz, zemin as tcZemin, acilisOrani, kalem, ok, yerCizgisi } from "../anim/teknikCizim.js";

// ---------- Model ----------
const YARICAP = 0.35, A_SUR = 1, T_SUR = 2, A_FREN = 1, T_FREN = 0.75, A_KAY = 0.75, T_BUZ = 1.6, ILK_TEMAS = 0.9, OYNATMA = 0.5;
const GIRIS = { sur: 1, fren: 0.8, kay: 0.8, buz: 1.2 }, BUZ_DONUS = 0.6, KAY_BEKLE = 0.6, BUZ_KAYMA = 0.4;
const HIZ_SUR = A_SUR * T_SUR, HIZ_KILIT = HIZ_SUR - A_FREN * T_FREN, T_KAYMA = HIZ_KILIT / A_KAY, T_KILIT = T_SUR + T_FREN, T_DUR = T_KILIT + T_KAYMA;
const BUZ_IVME = 2 * A_SUR / YARICAP;
const sik = (v, a, b) => (Number.isFinite(v) ? Math.min(Math.max(v, a), b) : a);
const yolF = (z) => {
  const t = sik(z, 0, T_DUR);
  if (t <= T_SUR) return A_SUR * t * t / 2;
  const d = A_SUR * T_SUR * T_SUR / 2;
  if (t <= T_KILIT) { const k = t - T_SUR; return d + HIZ_SUR * k - A_FREN * k * k / 2; }
  const fd = HIZ_SUR * T_FREN - A_FREN * T_FREN * T_FREN / 2, k = t - T_KILIT;
  return d + fd + HIZ_KILIT * k - A_KAY * k * k / 2;
};
const hizF = (z) => { const t = sik(z, 0, T_DUR); return t <= T_SUR ? A_SUR * t : t <= T_KILIT ? HIZ_SUR - A_FREN * (t - T_SUR) : Math.max(HIZ_KILIT - A_KAY * (t - T_KILIT), 0); };
const KILIT_YOLU = yolF(T_KILIT), ILK_ACI = -ILK_TEMAS / YARICAP;
const aciF = (yol) => ILK_ACI + sik(yol, 0, KILIT_YOLU) / YARICAP;
const izNokta = (yol) => { const a = aciF(yol); return [yol - YARICAP * Math.sin(a), YARICAP - YARICAP * Math.cos(a)]; };
const hareket = (gec, ara, uz) => Math.min(Math.max(gec - ara, 0) * OYNATMA, uz);

function durum(kare) {
  const sure = (ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
  const gec = (ad) => kare.ilerleme(ad) * sure(ad);
  const belirme = pencere(kare.ilerleme("setup"), 0, 0.6);
  const sur = gec("drive"), buz = gec("ice"), fren = gec("brake"), kay = gec("skid");
  const surB = kare.basladi("drive"), buzB = kare.basladi("ice"), frenB = kare.basladi("brake"), kayB = kare.basladi("skid");
  const i1 = buzB ? pencere(buz, 0, GIRIS.buz / 2) : 0, i2 = buzB ? pencere(buz, GIRIS.buz / 2, GIRIS.buz) : 0, i3 = buzB ? pencere(buz, GIRIS.buz, GIRIS.buz + BUZ_KAYMA) : 0;
  const r = frenB ? pencere(fren, 0, BUZ_DONUS) : 0;
  const buzGor = frenB ? 1 - r : i1;

  // Asfalt
  const ac = BUZ_DONUS;
  const zaman = hareket(sur, GIRIS.sur, T_SUR) + hareket(fren, ac + GIRIS.fren, T_FREN) + hareket(kay, GIRIS.kay, T_KAYMA);
  const d1 = surB ? pencere(sur, 0, GIRIS.sur / 2) : 0, d2 = surB ? pencere(sur, GIRIS.sur / 2, GIRIS.sur) : 0;
  const b1 = frenB ? pencere(fren, ac, ac + GIRIS.fren / 2) : 0, b2 = frenB ? pencere(fren, ac + GIRIS.fren / 2, ac + GIRIS.fren) : 0;
  const k1 = kayB ? pencere(kay, 0, GIRIS.kay / 2) : 0, k2 = kayB ? pencere(kay, GIRIS.kay / 2, GIRIS.kay) : 0;
  const dur = GIRIS.kay + T_KAYMA / OYNATMA;
  const k3 = kayB ? pencere(kay, dur, dur + KAY_BEKLE / 2) : 0, k4 = kayB ? pencere(kay, dur + KAY_BEKLE / 2, dur + KAY_BEKLE) : 0;
  const yol = yolF(zaman), hiz = hizF(zaman);
  let donme = 0, ivmeOk, tur = "s", oklar, kaymaYon, kaymaGercek, kaymaOk;
  if (kayB) donme = 0; else if (frenB || surB) donme = hiz / YARICAP;
  if (kayB) { const eski = k1 < 1; ivmeOk = eski ? -A_FREN : -A_KAY; tur = eski ? "s" : "k"; oklar = eski ? 1 - k1 : k2 * (1 - k3); kaymaYon = 1; kaymaGercek = !eski; kaymaOk = eski ? 1 - k1 : k2 * (1 - k3); }
  else if (frenB) { const eski = b1 < 1; ivmeOk = eski ? A_SUR : -A_FREN; oklar = eski ? 1 - b1 : b2; kaymaYon = eski ? -1 : 1; kaymaGercek = false; kaymaOk = eski ? 1 - b1 : b2; }
  else { ivmeOk = A_SUR; oklar = d2; kaymaYon = -1; kaymaGercek = false; kaymaOk = d1; }
  const yolDurum = {
    belirme, travel: yol, velocity: hiz, angle: aciF(yol), ice: 0, trace: 1, skidMark: kayB ? 1 : 0,
    arrowAcceleration: ivmeOk, arrowFriction: ivmeOk, kind: tur, accelerationArrow: oklar,
    velocityZero: belirme * (1 - d2) + k4, accelerationZero: belirme * (1 - d1) + k4, frictionZero: belirme * (1 - d1) + k4,
    slipDirection: kaymaYon, slipIsActual: kaymaGercek, slipArrow: kaymaOk, rotationArrow: d1 * (1 - b1), brakePads: b2,
    driveRow: d1 * (1 - b1), brakeRow: b2 * (1 - k1), skidRow: k2, iceRow: 0,
  };

  // Buz
  const bz = hareket(buz, GIRIS.buz, T_BUZ), w = BUZ_IVME * bz;
  const buzDurum = {
    belirme, travel: 0, velocity: 0, angle: ILK_ACI + BUZ_IVME * bz * bz / 2, ice: 1, trace: 0, skidMark: 0,
    arrowAcceleration: 0, arrowFriction: 0, kind: "s", accelerationArrow: 0,
    velocityZero: belirme, accelerationZero: belirme, frictionZero: belirme,
    slipDirection: -1, slipIsActual: true, slipArrow: i3, rotationArrow: i2, brakePads: 0,
    driveRow: 0, brakeRow: 0, skidRow: 0, iceRow: i2,
  };
  return { yol: yolDurum, buz: buzDurum, buzGor };
}

// ---------- Çizim ----------
const P = {
  hiz: TC.hiz, ivme: TC.ivme, surtunme: TC.surtunme,
  buz: "#BFF0FF", lastikIzi: alfaRenk(TC.cizgi, 0.6), iz: alfaRenk(TC.cizgi, 0.6), tel: alfaRenk(TC.cizgi, 0.75),
  isaret: "#FF6B6B", pabuc: "#FF6B6B", ink: TC.cizgi, kayma: TC.konum, ikincil: TC.soluk,
};
const haleliOk = (ctx, x0, y0, x1, y1, renk) => ok(ctx, x0, y0, x1, y1, renk, 3.4);
const cizgi = (ctx, nk, renk, kal) => kalem(ctx, nk, renk, kal);
const KENAR = 12, UST = 8, GERI = 30, OK_YARI = 2.6 * 4 + 2.5, SATIR_ARA = 30, TEK_ARA = 8, KAYMA_DER = 20, SURT_ARA = 32, ALT = 6, YOL_UST = 14, ETIKET_ARA = 6;
const HIZ_OLCEK = 0.3, IVME_OLCEK = 0.3, SURT_OLCEK = 0.3, KAYMA_UZ = 0.22, DIREK_DONEM = 2.5, DIREK_OFS = 1.6, BABA_YUK = 46;
const LASTIK_IC = 0.31, JANT_IC = 0.285, GOBEK = 0.035, ISARET_YARI = 0.05, TEL_SAYISI = 16;
const PABUC_ACI = 192 * Math.PI / 180, PABUC_UZ = 0.09, PABUC_KAL = 0.045;
const AG = { deger: 700, satir: 600, not: 500 };
const SATIRLAR = ["pedalla döndürülüyor", "frenleniyor, dönüyor", "kilitlendi, kayıyor", "buzda döndürülüyor"];

const tp = (c, r, a) => [c[0] - r * Math.sin(a), c[1] + r * Math.cos(a)];

function zemin(ctx, w, h, yer, direkUst, restHub, kayma, olcek, u, buz) {
  const yolUst = yer - YOL_UST * u, ara = DIREK_DONEM * olcek;
  for (let k = Math.floor((kayma - restHub) / ara) - 1; ; k++) {
    const x = restHub + k * ara + DIREK_OFS * olcek - kayma;
    if (x > w + 10) break;
    if (x > 12 && x < w - 12) {
      const ust = Math.max(direkUst, yolUst - BABA_YUK);
      kalem(ctx, [[x, ust], [x, yer]], alfaRenk(TC.cizgi, 0.3), 2);
      ctx.beginPath(); ctx.arc(x, ust, 3.5, 0, Math.PI * 2); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.4), 1.4);
    }
  }
  // Yol: tekerleğin değdiği çizgi; altında derz çizgileri (asfalt) ya da açık mavi buz
  if (buz < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - buz;
    yerCizgisi(ctx, 6, w - 6, yer + 1.5, 0);
    ctx.beginPath();
    for (let n = Math.floor((kayma - restHub) / olcek) - 1; ; n++) {
      const x = restHub + n * olcek - kayma;
      if (x > w + 10) break;
      if (x > 16 && x < w - 10) { ctx.moveTo(x + 8, yer + 3); ctx.lineTo(x - 4, yer + 15); }
    }
    ctx.lineCap = "round"; tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.55), 1.4); ctx.restore();
  }
  if (buz > 0) {
    ctx.save(); ctx.globalAlpha *= buz;
    ctx.fillStyle = alfaRenk(P.buz, 0.16); ctx.fillRect(6, yer + 1, w - 12, h - yer - 7);
    kalem(ctx, [[6, yer + 1.5], [w - 6, yer + 1.5]], P.buz, 2.6);
    ctx.beginPath(); ctx.moveTo(w * 0.1, yer + 9); ctx.lineTo(w * 0.24, yer + 9); ctx.moveTo(w * 0.72, yer + 9); ctx.lineTo(w * 0.9, yer + 9);
    ctx.lineCap = "round"; tebesirCiz(ctx, alfaRenk(P.buz, 0.8), 2); ctx.restore();
  }
}

function tekerlek(ctx, c, s, aci, yer) {
  const dis = YARICAP * s, li = LASTIK_IC * s, ji = JANT_IC * s, gr = GOBEK * s;
  const daire = (r) => { ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); };
  daire((dis + li) / 2); ctx.strokeStyle = alfaRenk(TC.cizgi, 0.14); ctx.lineWidth = dis - li; ctx.stroke();
  ctx.beginPath();
  for (let k = 0; k < TEL_SAYISI; k++) {
    const a = aci + k * 2 * Math.PI / TEL_SAYISI, yan = k % 2 === 0 ? 1 : -1;
    const p0 = tp(c, gr * 0.8, a + yan * 0.6), p1 = tp(c, ji, a);
    ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
  }
  ctx.lineCap = "butt"; tebesirCiz(ctx, P.tel, 1.1);
  daire(ji); tebesirCiz(ctx, TC.cizgi, 1.4);
  daire(li); tebesirCiz(ctx, TC.cizgi, 1.4);
  daire(dis); tebesirCiz(ctx, TC.cizgi, 2.4);
  const m = [tp(c, dis, aci - ISARET_YARI), tp(c, dis, aci + ISARET_YARI), tp(c, li, aci + ISARET_YARI), tp(c, li, aci - ISARET_YARI)];
  ctx.beginPath(); m.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = tebesir(ctx, P.isaret, "yazi"); ctx.fill();
  daire(gr); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.6);
  daire(gr * 0.4); ctx.fillStyle = tebesir(ctx, P.pabuc, "yazi"); ctx.fill();
}

function donmeOku(ctx, c, r) {
  const bas = 150 * Math.PI / 180, son = 40 * Math.PI / 180, bu = 16, by = 9;
  const nokta = (a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)];
  const basAci = bu / Math.max(r, 1);
  ctx.beginPath();
  for (let k = 0; k <= 30; k++) { const a = bas + (son + basAci - bas) * k / 30, p = nokta(a); if (k === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
  const uc = nokta(son), tx = Math.sin(son), ty = Math.cos(son), taban = [uc[0] - tx * bu, uc[1] - ty * bu];
  const bas_ = new Path2D();
  bas_.moveTo(uc[0], uc[1]); bas_.lineTo(taban[0] - ty * by, taban[1] + tx * by); bas_.lineTo(taban[0] + ty * by, taban[1] - tx * by); bas_.closePath();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  tebesirCiz(ctx, P.ink, 3); ctx.fillStyle = tebesir(ctx, P.ink, "yazi"); ctx.fill(bas_);
}

function kesikOk(ctx, x0, y, x1, renk) {
  const lw = 3, uz = Math.abs(x1 - x0);
  if (!(uz > lw * 2)) return;
  const yon = Math.sign(x1 - x0), bas = Math.min(4.5 * lw, uz * 0.6), yari = 2.6 * lw * bas / (4.5 * lw), bx = x1 - yon * bas;
  ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(bx, y);
  ctx.lineCap = "round"; tebesirCiz(ctx, renk, lw); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(bx, y - yari); ctx.lineTo(bx, y + yari); ctx.closePath(); ctx.fillStyle = tebesir(ctx, renk); ctx.fill();
}

function soluk(ctx, a, cizici) { a = yumusat(a); if (a > 0) katman(ctx, a, cizici); }

function ciz1(ctx, w, h, d, acilis) {
  const sy = satirYuksekligi(), u = Math.min(Math.max(Math.min(w / 585, h / 395), 0.9), 1.6), belirme = yumusat(d.belirme);
  const satirY = UST + sy / 2, ivmeY = UST + sy + 8 + Math.max(OK_YARI, sy / 2), hizY = ivmeY + SATIR_ARA, tekUst = hizY + OK_YARI + TEK_ARA;
  const yer = h - ALT - Math.max(OK_YARI, sy / 2) - SURT_ARA - KAYMA_DER, kaymaY = yer + KAYMA_DER, surtY = kaymaY + SURT_ARA;
  const yariCap = Math.max(Math.min((yer - tekUst) / 2, w * 0.2), 20), s = yariCap / YARICAP;
  const lag = GERI * u, kaymaPx = KAYMA_UZ * s, kaymaGen = olc(ctx, "kayma eğilimi", AG.not);
  const restHub = Math.max(w * 0.4, KENAR + kaymaGen + ETIKET_ARA + kaymaPx);
  const yol = d.travel * s, otele = yol > 0 ? lag * (1 - Math.exp(-yol / lag)) : 0, kayma = yol - otele;
  const hub = [restHub + otele, yer - yariCap], gx = (m) => restHub + m * s - kayma;
  const buz = yumusat(d.ice);

  tcZemin(ctx, w, h, acilis);
  zemin(ctx, w, h, yer, satirY + sy / 2 + 6, restHub, kayma, s, u, buz);
  if (d.skidMark > 0 && d.travel > KILIT_YOLU) {
    const x0 = gx(KILIT_YOLU), x1 = gx(d.travel);
    katman(ctx, d.skidMark * (1 - buz), () => { yuvarlakDikdortgen(ctx, x0, yer - 1.5, x1 - x0, 4, 2); ctx.fillStyle = tebesir(ctx, P.lastikIzi); ctx.fill(); });
  }
  if (d.trace > 0 && d.travel > 0) {
    const n = Math.max(Math.floor(d.travel / 0.01), 2), pts = [];
    for (let k = 0; k <= n; k++) { const p = izNokta(d.travel * k / n); pts.push([gx(p[0]), yer - p[1] * s]); }
    katman(ctx, d.trace * belirme, () => cizgi(ctx, pts, P.iz, 1.6));
  }
  grup(ctx, belirme, (c) => tekerlek(c, hub, s, d.angle, yer));
  const pb = yumusat(d.brakePads);
  if (pb > 0) katman(ctx, pb, () => {
    const orta = (LASTIK_IC + JANT_IC) / 2 * s, c = tp(hub, orta, PABUC_ACI), bw = PABUC_UZ * s, bh = PABUC_KAL * s;
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(PABUC_ACI); yuvarlakDikdortgen(ctx, -bw / 2, -bh / 2, bw, bh, 2); ctx.fillStyle = tebesir(ctx, P.pabuc, "yazi"); ctx.fill(); ctx.restore();
  });
  const dk = yumusat(d.rotationArrow);
  if (dk > 0) katman(ctx, dk, () => donmeOku(ctx, hub, 0.6 * yariCap));

  if (d.velocity > 0) katman(ctx, belirme * Math.min(d.velocity / 0.15, 1), () => {
    const uc = hub[0] + d.velocity * HIZ_OLCEK * s;
    haleliOk(ctx, hub[0], hizY, uc, hizY, P.hiz);
    yaz(ctx, "*v*", uc + ETIKET_ARA, hizY, { ag: AG.deger, renk: P.hiz, capa: "leading" });
  });
  soluk(ctx, d.velocityZero, () => yaz(ctx, "*v* = 0", hub[0], hizY, { ag: AG.deger, renk: P.hiz, capa: "leading" }));
  const ok = yumusat(d.accelerationArrow);
  if (ok > 0) katman(ctx, ok, () => {
    const v = d.arrowAcceleration, ileri = v >= 0, ia = hub[0] + v * IVME_OLCEK * s, fa = hub[0] + d.arrowFriction * SURT_OLCEK * s;
    haleliOk(ctx, hub[0], ivmeY, ia, ivmeY, P.ivme);
    yaz(ctx, "*a*", ia + (ileri ? ETIKET_ARA : -ETIKET_ARA), ivmeY, { ag: AG.deger, renk: P.ivme, capa: ileri ? "leading" : "trailing" });
    haleliOk(ctx, hub[0], surtY, fa, surtY, P.surtunme);
    yaz(ctx, d.kind === "k" ? "*f*ₖ" : "*f*ₛ", fa + (ileri ? ETIKET_ARA : -ETIKET_ARA), surtY, { ag: AG.deger, renk: P.surtunme, capa: ileri ? "leading" : "trailing" });
  });
  soluk(ctx, d.accelerationZero, () => yaz(ctx, "*a* = 0", hub[0], ivmeY, { ag: AG.deger, renk: P.ivme, capa: "leading" }));
  soluk(ctx, d.frictionZero, () => yaz(ctx, "*f* = 0", hub[0], surtY, { ag: AG.deger, renk: P.surtunme, capa: "center" }));

  const ka = yumusat(d.slipArrow);
  if (ka > 0) katman(ctx, ka, () => {
    const yon = d.slipDirection, uc = hub[0] + yon * kaymaPx;
    kesikOk(ctx, hub[0], kaymaY, uc, P.kayma);
    yaz(ctx, d.slipIsActual ? "kayma" : "kayma eğilimi", uc + yon * ETIKET_ARA, kaymaY, { ag: AG.not, renk: P.kayma, capa: yon > 0 ? "leading" : "trailing" });
  });
  [d.driveRow, d.brakeRow, d.skidRow, d.iceRow].forEach((g, k) => soluk(ctx, g, () => yaz(ctx, SATIRLAR[k], KENAR, satirY, { ag: AG.satir, renk: P.ink, capa: "leading" })));
  katman(ctx, belirme, () => yaz(ctx, "×½ yavaş", w - KENAR, satirY, { ag: AG.not, renk: P.ikincil, capa: "trailing" }));
}

export function ciz(ctx, w, h, kare) {
  const d = durum(kare), buz = yumusat(d.buzGor), acilis = acilisOrani(kare);
  if (buz < 1) ciz1(ctx, w, h, d.yol, acilis);
  if (buz > 0) grup(ctx, buz, (c) => ciz1(c, w, h, d.buz, acilis));
}

export const model = { durum, yolF, hizF };
