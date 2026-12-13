import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { cam } from "../anim/isi.js";
// `thermometerScales` sahnesi (9. sınıf Enerji, "Sıcaklığı ölçmek: termometre ölçekleri"): ocakta ısıtılan kap su ve
// Celsius/Fahrenheit/Kelvin sıvılı cam termometreler. Swift: FizikKit/.../Animations/ThermometerScales.swift (model) +
// FizikDers/.../Views/Animations/ThermometerScalesView.swift (çizim).
import { yumusat as easeInOut, sinirla, sayiTR } from "../anim/cizim.js";

// ---------- Model (ThermometerScales.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const OLCEKLER = ["celsius", "fahrenheit", "kelvin"];
const ODA = 25, KAYNAMA = 100, BUZ = 0, ISINMA_HIZI = 10, OLCEK_USTU = 108;
const KAP_GENISLIGI = 3, TERMOMETRE_X = [0.338, 1.338, 2.338], ARALIK = 0.17, DUVAR_PAYI = 0.06;
const KABARCIK_SAYISI = 18, BUHAR_SAYISI = 5, ALEV_SAYISI = 7;

const okuma = (olcek, c) => olcek === "celsius" ? c : olcek === "fahrenheit" ? 1.8 * c + 32 : c + 273;
const sabitNoktalar = (olcek) => ({ buz: okuma(olcek, BUZ), kaynama: okuma(olcek, KAYNAMA) });
const bolmeSayisi = (olcek) => { const p = sabitNoktalar(olcek); return Math.round(p.kaynama - p.buz); };
/** Swift `Int(x.rounded())`: sıfırdan uzağa yuvarlama. */
const yuvarla = (x) => Math.sign(x) * Math.round(Math.abs(x));
function okumalar(c) {
  const ci = yuvarla(c), f = yuvarla(1.8 * ci + 32);
  return { celsius: ci, fahrenheit: f, kelvin: ci + 273 };
}
function centikler(olcek) {
  const alt = okuma(olcek, BUZ), ust = okuma(olcek, OLCEK_USTU), sabit = sabitNoktalar(olcek), liste = [];
  let v = Math.ceil(alt / 10) * 10;
  while (v <= ust + 1e-9) {
    if (Math.abs(v - sabit.buz) >= 5 && Math.abs(v - sabit.kaynama) >= 5) liste.push(v);
    v += 10;
  }
  return liste;
}

const SERITLER = [
  [DUVAR_PAYI, TERMOMETRE_X[0] - ARALIK], [TERMOMETRE_X[0] + ARALIK, TERMOMETRE_X[1] - ARALIK],
  [TERMOMETRE_X[1] + ARALIK, TERMOMETRE_X[2] - ARALIK], [TERMOMETRE_X[2] + ARALIK, KAP_GENISLIGI - DUVAR_PAYI],
];
function seritX(u) {
  const toplam = SERITLER.reduce((a, [b, c]) => a + (c - b), 0);
  let kalan = sinirla(u) * toplam;
  for (const [bas, son] of SERITLER) { const uz = son - bas; if (kalan <= uz) return bas + kalan; kalan -= uz; }
  return SERITLER[SERITLER.length - 1][1];
}
const kesir = (x) => x - Math.floor(x);

function kabarcik(i, saat, siddet) {
  const k = i, x = seritX(kesir(k * 0.6180339887 + 0.04)), periyot = 1.1 + 0.9 * kesir(k * 0.7548776662 + 0.3);
  const ofset = kesir(k * 0.5698402909 + 0.2), yuk = kesir(saat / periyot + ofset);
  const agirlik = sinirla(siddet * KABARCIK_SAYISI - k), buyu = 0.6 + 0.4 * kesir(k * 0.3247179572 + 0.1);
  const sol = Math.min(yuk / 0.08, 1) * Math.min((1 - yuk) / 0.06, 1);
  return { x, yuk, boyut: buyu * (0.5 + 0.5 * yuk), opaklik: agirlik * sol };
}
function buhar(j, saat, siddet) {
  const k = j, x = seritX(kesir(k * 0.4142135624 + 0.37)), periyot = 2.4 + 0.8 * kesir(k * 0.6180339887 + 0.1);
  const ofset = kesir(k * 0.7071067812 + 0.5), yuk = kesir(saat / periyot + ofset);
  return { x, yuk, opaklik: sinirla(siddet * BUHAR_SAYISI - k) * 0.6 * Math.sin(Math.PI * yuk) };
}
const alev = (i, saat, siddet) => siddet * (0.82 + 0.18 * Math.sin(2 * Math.PI * (0.9 + 0.13 * i) * saat + 1.7 * i));
const alevYeri = (i) => (i + 0.5) / ALEV_SAYISI;

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sicaklik = (kare, t) => {
  let bas = 0; for (const f of kare.fazlar) { if (f.name === "warm") break; bas += f.duration; }
  return Math.min(Math.max(ODA + ISINMA_HIZI * (t - bas), ODA), KAYNAMA);
};

function durum(kare, ortam) {
  const time = zaman(kare), sicak = sicaklik(kare, time), saat = ortam ?? time;
  const setup = kare.ilerleme("setup"), warm = kare.ilerleme("warm"), boil = kare.ilerleme("boil");
  const points = kare.ilerleme("points"), divisions = kare.ilerleme("divisions");
  const alevD = pencere(warm, 0, 0.15), kabSid = pencere(boil, 0, 0.6), buharSid = pencere(boil, 0.1, 0.8);
  return {
    time, sicaklik: sicak, okumalar: okumalar(sicak), sutun: sicak / KAYNAMA,
    kap: pencere(setup, 0, 0.4), termometreler: pencere(setup, 0.25, 0.7), basliklar: pencere(setup, 0.5, 1), okumaGoster: pencere(setup, 0.6, 1),
    odaNotu: pencere(setup, 0.7, 1) * (1 - pencere(warm, 0, 0.2)),
    hizliNotu: pencere(warm, 0, 0.2) * (1 - pencere(boil, 0, 0.25)), kaynamaNotu: pencere(boil, 0.3, 0.6),
    alev: alevD, alevler: Array.from({ length: ALEV_SAYISI }, (_, i) => alev(i, saat, alevD)),
    kabarciklar: Array.from({ length: KABARCIK_SAYISI }, (_, i) => kabarcik(i, saat, kabSid)),
    buhar: Array.from({ length: BUHAR_SAYISI }, (_, j) => buhar(j, saat, buharSid)),
    sabitIsaret: pencere(points, 0, 0.35), kilavuz: pencere(points, 0.25, 0.6), noktaAdlari: pencere(points, 0.5, 0.9),
    bolmeCizgi: pencere(divisions, 0, 0.4), bolmeYazi: pencere(divisions, 0.3, 0.8),
  };
}

// ---------- Çizim (ThermometerScalesView.swift) ----------
const MUREKKEP = tema.yazi, IKINCIL = tema.ikincil;
const SIVI = { celsius: "#B8321C", fahrenheit: "#1F7A4D", kelvin: "#6A3FB5" };
const SIVI_ACIK = { celsius: "#E0664D", fahrenheit: "#56B386", kelvin: "#A383E0" };
const AD = { celsius: "Celsius", fahrenheit: "Fahrenheit", kelvin: "Kelvin" };
const BIRIM = { celsius: "°C", fahrenheit: "°F", kelvin: "K" };
const CAM = "#F7FAFC", DELIK = "#E2E8EE", SU = "#D7E8F8", SU_KENAR = "#477EA3", KABARCIK_KENAR = "#4F82BF", BUHAR = "#76828F";
const ALEV_DIS = "#3F7FD6", ALEV_CEKIRDEK = "#CFE3FA";

const TEMEL_GEN = 585, KAP_SOL = 12, KAP_GEN = 408, ADIM = 136, NOT_SOL = 440, UST_PAY = 6, ISARET_UST = 22, OLCEK_UZ = 160, SUYA = 26;
const KENAR_SU_USTU = 12, SU_DERINLIGI = 72, ALEV_BOSLUGU = 22, OCAK_YUK = 26, ALT_PAY = 6;
const GEOMETRI_YUK = ISARET_UST + OLCEK_UZ + SUYA + SU_DERINLIGI + ALEV_BOSLUGU + OCAK_YUK;
const GOVDE_YARI = 13, HAZNE_R = 15, DELIK_YARI = 5, GOVDE_USTU = 20, DELIK_USTU = 14, HAZNE_YUK = 24;
const CENTIK_UZ = 7, ISARET_UZ = 14, YAZI_OFSET = 30, OLCU_OFSET = 22, DUVAR = 3, KABARCIK_R = 7;
// Metin yükseklikleri (SwiftUI): ad 20 kalın ≈ 24, satır 20 ≈ 24, okuma 28 kalın ≈ 34.
const AD_YUK = 24, SATIR_YUK = 24, OKUMA_YUK = 34;

function rgbaHex(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const daire = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
function katman(ctx, a, cizici) { ctx.save(); ctx.globalAlpha *= a; try { cizici(); } finally { ctx.restore(); } }
function yumusakGolge(ctx, cx, cy, w, h, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(h * 0.7, 1.5)}px)`; ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function metin(ctx, s, x, y, hiza, renk, { boyut = 20, kalin = false } = {}) {
  ctx.font = `${kalin ? "bold" : "500"} ${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(s, x, y);
}
const kalinMetin = (ctx, s, x, y, hiza, renk, boyut = 20) => metin(ctx, s, x, y, hiza, renk, { boyut, kalin: true });
function cokSatir(ctx, s, x, ust, renk) { s.split("\n").forEach((satir, i) => metin(ctx, satir, x, ust + SATIR_YUK * (i + 0.5), "left", renk)); }
const birimli = (olcek, v) => `${sayiTR(v, 0)} ${BIRIM[olcek]}`;

function yerlesim(w, h) {
  const metinYuk = UST_PAY + AD_YUK + OKUMA_YUK, dikey = (h - metinYuk - ALT_PAY) / GEOMETRI_YUK;
  const s = Math.max(Math.min(dikey, w / TEMEL_GEN), 0.5);
  const toplam = metinYuk + GEOMETRI_YUK * s, ust = Math.max((h - toplam) / 2, 0), sol = (w - TEMEL_GEN * s) / 2;
  const y100 = ust + metinYuk + ISARET_UST * s, y0 = y100 + OLCEK_UZ * s, suY = y0 + SUYA * s, kapAlt = suY + SU_DERINLIGI * s;
  const kapX = sol + KAP_SOL * s;
  return {
    s, sol, adY: ust + UST_PAY + AD_YUK / 2, okumaY: ust + UST_PAY + AD_YUK + OKUMA_YUK / 2, y100, y0, suY,
    kenarY: suY - KENAR_SU_USTU * s, kapAlt, ocakUst: kapAlt + ALEV_BOSLUGU * s, kapX, notX: sol + NOT_SOL * s,
    eksenler: TERMOMETRE_X.map((x) => kapX + x * ADIM * s),
    seviyeY: (f) => y0 - f * (y0 - y100),
  };
}

function ocakCiz(ctx, L, d) {
  const a = easeInOut(d.kap);
  if (!(a > 0)) return;
  const s = L.s;
  katman(ctx, a, () => {
    const x0 = L.kapX + 8 * s, x1 = L.kapX + (KAP_GENISLIGI * ADIM - 8) * s, yuk = OCAK_YUK * s, y = L.ocakUst, gen = x1 - x0;
    yumusakGolge(ctx, (x0 + x1) / 2, y + yuk + 3 * s, gen + 10, 10, 0.22);
    const g = ctx.createLinearGradient(0, y, 0, y + yuk); g.addColorStop(0, "#E3E6E9"); g.addColorStop(1, "#9AA2AB");
    const hob = rr(x0, y, gen, yuk, 5 * s);
    ctx.fillStyle = g; ctx.fill(hob); ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 1; ctx.stroke(hob);
    for (let k = 0; k < 2; k++) {
      const cx = x1 - (22 + 28 * k) * s, cy = y + yuk / 2;
      ctx.fillStyle = "#3B4459"; ctx.fill(daire(cx, cy, 6 * s)); ctx.fillStyle = "#9CAAB7"; ctx.fill(daire(cx, cy, 2.2 * s));
    }
    ctx.fillStyle = "#3B4459"; ctx.fill(rr(L.kapX + 14 * s, y - 3 * s, (KAP_GENISLIGI * ADIM - 28) * s, 3 * s, 1.5 * s));
    for (const x of [L.kapX + 34 * s, L.kapX + (KAP_GENISLIGI * ADIM - 34) * s - 10 * s]) {
      ctx.fillStyle = "#30363D"; ctx.fill(rr(x, L.kapAlt + DUVAR, 10 * s, L.ocakUst - L.kapAlt - DUVAR, 1.5));
    }
    if (d.alev > 0) {
      const enYuk = (ALEV_BOSLUGU - 3) * s;
      d.alevler.forEach((f, i) => {
        if (!(f > 0.01)) return;
        const x = L.kapX + alevYeri(i) * KAP_GENISLIGI * ADIM * s, taban = y - 3 * s, hh = enYuk * f, ww = 6 * s;
        ctx.beginPath(); ctx.moveTo(x - ww, taban); ctx.quadraticCurveTo(x - ww, taban - hh * 0.55, x, taban - hh);
        ctx.quadraticCurveTo(x + ww, taban - hh * 0.55, x + ww, taban); ctx.closePath();
        ctx.fillStyle = rgbaHex(ALEV_DIS, 0.9); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x - ww * 0.45, taban); ctx.quadraticCurveTo(x - ww * 0.45, taban - hh * 0.3, x, taban - hh * 0.55);
        ctx.quadraticCurveTo(x + ww * 0.45, taban - hh * 0.3, x + ww * 0.45, taban); ctx.closePath();
        ctx.fillStyle = ALEV_CEKIRDEK; ctx.fill();
      });
    }
  });
}

function termometreCiz(ctx, L, d, olcek, eksen, seviye, boyutlu) {
  const s = L.s, yari = GOVDE_YARI * s, delikYari = DELIK_YARI * s, hazneR = HAZNE_R * s;
  const hazneY = L.kapAlt - HAZNE_YUK * s, govdeUst = L.y100 - GOVDE_USTU * s, kavsak = hazneY - Math.sqrt(hazneR * hazneR - yari * yari);
  if (!boyutlu) {
    const govde = rr(eksen - yari, govdeUst, 2 * yari, hazneY - govdeUst, yari), hazne = daire(eksen, hazneY, hazneR);
    ctx.fillStyle = CAM; ctx.fill(govde); ctx.fill(hazne);
    ctx.save(); ctx.beginPath(); ctx.rect(eksen - yari - 4, govdeUst - 4, 2 * yari + 8, kavsak - govdeUst + 4); ctx.clip();
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.6; ctx.stroke(govde); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(eksen - hazneR - 4, kavsak, 2 * hazneR + 8, hazneR + 8 + hazneY - kavsak); ctx.clip();
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.6; ctx.stroke(hazne); ctx.restore();
    // Delik ve sıvı
    const delikUst = L.y100 - DELIK_USTU * s;
    ctx.fillStyle = DELIK; ctx.fill(rr(eksen - delikYari, delikUst, 2 * delikYari, hazneY - delikUst, delikYari));
    ctx.fillStyle = SIVI[olcek]; ctx.fill(rr(eksen - delikYari, seviye, 2 * delikYari, hazneY - seviye, delikYari));
    const ic = hazneR - 3 * s;
    ctx.fillStyle = SIVI[olcek]; ctx.fill(daire(eksen, hazneY, ic));
    const gx = eksen - ic * 0.35, gy = hazneY - ic * 0.4, gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, ic * 0.9);
    gr.addColorStop(0, rgbaHex(SIVI_ACIK[olcek], 0.8)); gr.addColorStop(1, rgbaHex(SIVI_ACIK[olcek], 0));
    ctx.fillStyle = gr; ctx.fill(daire(eksen, hazneY, ic));
    // Cam yansıması
    ctx.beginPath(); ctx.moveTo(eksen - yari + 3.2 * s, govdeUst + yari); ctx.lineTo(eksen - yari + 3.2 * s, kavsak - 2 * s);
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.stroke();
  }
  // Çentikler
  const sabit = sabitNoktalar(olcek), aralik = sabit.kaynama - sabit.buz;
  ctx.beginPath();
  for (const v of centikler(olcek)) {
    const y = L.y0 - ((v - sabit.buz) / aralik) * (L.y0 - L.y100);
    ctx.moveTo(eksen + yari, y); ctx.lineTo(eksen + yari + CENTIK_UZ * s, y);
  }
  ctx.strokeStyle = rgbaHex(MUREKKEP, 0.75); ctx.lineWidth = 1.4; ctx.stroke();
  // Sabit nokta işaretleri
  const gosterim = easeInOut(d.sabitIsaret);
  if (gosterim > 0) katman(ctx, gosterim, () => {
    ctx.beginPath();
    for (const y of [L.y100, L.y0]) { ctx.moveTo(eksen - yari - 5 * s, y); ctx.lineTo(eksen + yari + ISARET_UZ * s, y); }
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.stroke();
  });
}

function olcuCizgisi(ctx, x, ust, alt, s, renk) {
  const bas = 6 * s, kanat = 3.6 * s;
  ctx.beginPath(); ctx.moveTo(x, ust + bas); ctx.lineTo(x, alt - bas);
  ctx.strokeStyle = renk; ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, ust); ctx.lineTo(x - kanat, ust + bas); ctx.lineTo(x + kanat, ust + bas); ctx.closePath();
  ctx.moveTo(x, alt); ctx.lineTo(x - kanat, alt - bas); ctx.lineTo(x + kanat, alt - bas); ctx.closePath();
  ctx.fillStyle = renk; ctx.fill();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), L = yerlesim(w, h), s = L.s;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const kapGoster = easeInOut(d.kap), termGoster = easeInOut(d.termometreler);

  ocakCiz(ctx, L, d);

  // Su
  const icSol = L.kapX, icGen = KAP_GENISLIGI * ADIM * s;
  if (kapGoster > 0) katman(ctx, kapGoster, () => {
    const su = ctx.createLinearGradient(0, L.suY, 0, L.kapAlt);
    su.addColorStop(0, SU);
    su.addColorStop(1, "#75bee5");
    ctx.fillStyle = su; ctx.fillRect(icSol, L.suY, icGen, L.kapAlt - L.suY);
    ctx.beginPath(); ctx.moveTo(icSol, L.suY); ctx.lineTo(icSol + icGen, L.suY);
    ctx.strokeStyle = rgbaHex(SU_KENAR, 0.45); ctx.lineWidth = 1.5; ctx.lineCap = "butt"; ctx.stroke();
  });
  // Kabarcıklar
  for (const b of d.kabarciklar) {
    if (!(b.opaklik > 0.01)) continue;
    const r = b.boyut * KABARCIK_R * s, alt = L.kapAlt - 4 * s - r, y = alt + (L.suY + r - alt) * b.yuk, x = icSol + b.x * ADIM * s;
    katman(ctx, b.opaklik * kapGoster, () => {
      ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fill(daire(x, y, r));
      ctx.strokeStyle = KABARCIK_KENAR; ctx.lineWidth = 1.5; ctx.stroke(daire(x, y, r));
    });
  }
  // Buhar
  for (const b of d.buhar) {
    if (!(b.opaklik > 0.01)) continue;
    const cx = icSol + b.x * ADIM * s, cy = L.suY - 4 * s - b.yuk * 8 * s, r = (5 + 3 * b.yuk) * s;
    katman(ctx, kapGoster, () => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgbaHex(BUHAR, Math.min(b.opaklik * 1.4, 1))); g.addColorStop(1, rgbaHex(BUHAR, 0));
      ctx.fillStyle = g; ctx.fill(daire(cx, cy, r));
    });
  }
  // Kap duvarları
  if (kapGoster > 0) katman(ctx, kapGoster, () => {
    cam(ctx, icSol + icGen / 2, icGen / 2, L.kenarY, L.kapAlt, L.suY);
    const x0 = icSol - DUVAR / 2, x1 = icSol + icGen + DUVAR / 2, yAlt = L.kapAlt + DUVAR / 2, yUst = L.kenarY, k = 14 * s;
    ctx.beginPath(); ctx.moveTo(x0, yUst); ctx.lineTo(x0, yAlt - k); ctx.quadraticCurveTo(x0, yAlt, x0 + k, yAlt);
    ctx.lineTo(x1 - k, yAlt); ctx.quadraticCurveTo(x1, yAlt, x1, yAlt - k); ctx.lineTo(x1, yUst);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = DUVAR; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  });
  // Termometreler
  if (termGoster > 0) katman(ctx, termGoster, () => {
    const seviye = L.seviyeY(d.sutun);
    const boyutlu = lab?.ciz(ctx, g => {
      OLCEKLER.forEach((o,i) => {
        g.olcer(L.eksenler[i],L.y100-(GOVDE_USTU-GOVDE_YARI)*s,L.kapAlt-HAZNE_YUK*s,
          seviye,1,0,SIVI[o],GOVDE_YARI*s*.87);
      });
    });
    OLCEKLER.forEach((o, i) => termometreCiz(ctx, L, d, o, L.eksenler[i], seviye, boyutlu));
  });
  // Kılavuz çizgiler
  const kilavuz = easeInOut(d.kilavuz);
  if (kilavuz > 0) katman(ctx, kilavuz * 0.7, () => {
    for (const y of [L.y100, L.y0]) {
      ctx.beginPath(); ctx.moveTo(L.eksenler[0] - OLCU_OFSET * s - 4 * s, y); ctx.lineTo(L.notX - 6 * s, y);
      ctx.setLineDash([6, 5]); ctx.strokeStyle = IKINCIL; ctx.lineWidth = 1.4; ctx.lineCap = "butt"; ctx.stroke(); ctx.setLineDash([]);
    }
  });
  // Ölçü çizgileri ve bölme sayıları
  const cizgiGoster = easeInOut(d.bolmeCizgi), yaziGoster = easeInOut(d.bolmeYazi);
  if (cizgiGoster > 0 || yaziGoster > 0) OLCEKLER.forEach((o, i) => {
    const eksen = L.eksenler[i];
    if (cizgiGoster > 0) katman(ctx, cizgiGoster, () => olcuCizgisi(ctx, eksen - OLCU_OFSET * s, L.y100, L.y0, s, IKINCIL));
    if (yaziGoster > 0) katman(ctx, yaziGoster, () => cokSatir(ctx, `${bolmeSayisi(o)}\nbölme`, eksen + YAZI_OFSET * s, (L.y100 + L.y0) / 2 - SATIR_YUK * 1.0, MUREKKEP));
  });
  // Sabit nokta sayıları
  const isaretGoster = easeInOut(d.sabitIsaret);
  if (isaretGoster > 0) katman(ctx, isaretGoster, () => {
    OLCEKLER.forEach((o, i) => {
      const sabit = sabitNoktalar(o);
      for (const [v, y] of [[sabit.kaynama, L.y100], [sabit.buz, L.y0]]) kalinMetin(ctx, birimli(o, yuvarla(v)), L.eksenler[i] + YAZI_OFSET * s, y - 14 * s, "left", SIVI[o]);
    });
  });
  // Ölçek adları ve canlı okumalar
  const baslikGoster = easeInOut(d.basliklar), okumaGoster = easeInOut(d.okumaGoster);
  OLCEKLER.forEach((o, i) => {
    const eksen = L.eksenler[i];
    if (baslikGoster > 0) katman(ctx, baslikGoster, () => kalinMetin(ctx, AD[o], eksen, L.adY, "center", SIVI[o]));
    if (okumaGoster > 0) katman(ctx, okumaGoster, () => kalinMetin(ctx, birimli(o, d.okumalar[o]), eksen, L.okumaY, "center", SIVI[o], 28));
  });
  // Yazı sütunu
  const not = (metni, a, y) => { if (a > 0.001) katman(ctx, a, () => cokSatir(ctx, metni, L.notX, y, MUREKKEP)); };
  const notY = L.y100 + 34 * s;
  not("oda\nsıcaklığı", easeInOut(d.odaNotu), notY);
  not("hızlı çekim", easeInOut(d.hizliNotu), notY);
  not("sıcaklık\nsabit", easeInOut(d.kaynamaNotu), notY);
  const adlar = easeInOut(d.noktaAdlari);
  if (adlar > 0) katman(ctx, adlar, () => {
    kalinMetin(ctx, "su kaynar", L.notX, L.y100 - 14 * s, "left", MUREKKEP);
    kalinMetin(ctx, "buz erir", L.notX, L.y0 - 14 * s, "left", MUREKKEP);
  });
  ctx.restore();
}

// Sınama için (konsol): ThermometerScalesTests değerleri.
export const model = { okumalar, centikler, bolmeSayisi, sabitNoktalar, durum };
