import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { metal, kilavuz } from "../anim/isi.js";
// `thermalBeforeAfter` sahnesi (9. sınıf Enerji, "Isıl Denge", "Önce ve sonra"): yalıtılmış kutuda aynı maddeden iki blok
// (K: C, 80 °C; L: 2C, 20 °C), ısı K'den L'ye akar, sıcaklık–zaman grafiği eş zamanlı çizilir.
// Swift: FizikKit/.../Animations/ThermalBeforeAfter.swift (model) + FizikDers/.../Views/Animations/ThermalBeforeAfterView.swift (çizim).
import { yumusat as easeInOut, sinirla, ok as okCiz, nicelikTR, sayiTR, zenginYazi } from "../anim/cizim.js";

// ---------- Model (ThermalBeforeAfter.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const ISI_SIGASI = { k: 1, l: 2 }, ILK = { k: 80, l: 20 };
const DENGE = (ISI_SIGASI.k * ILK.k + ISI_SIGASI.l * ILK.l) / (ISI_SIGASI.k + ISI_SIGASI.l);
const ILK_FARK = ILK.k - ILK.l, ZAMAN_SABITI = 2, TOPLAM_DK = 10;
const T_MIN = 20, T_MAX = 84, T_ADIM = 10, DK_ADIM = 2, HIZLANMA = 120, KAYMA_S = 0.5;
const NOKTA_SAYISI = 5, AKIS_PERIYODU = 1.6;

const fark = (dk) => ILK_FARK * Math.exp(-sinirla(dk, 0, TOPLAM_DK) / ZAMAN_SABITI);
function sicaklik(cisim, dk) {
  const ck = ISI_SIGASI.k, cl = ISI_SIGASI.l, d = fark(dk);
  return cisim === "k" ? DENGE + cl / (ck + cl) * d : DENGE - ck / (ck + cl) * d;
}

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sureOf = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;

function durum(kare, ortam) {
  const time = zaman(kare), saat = ortam ?? time;
  const setup = kare.ilerleme("setup"), contact = kare.ilerleme("contact"), equal = kare.ilerleme("equal"), compare = kare.ilerleme("compare");
  const kaymaPayi = KAYMA_S / sureOf(kare, "contact");
  const dk = TOPLAM_DK * pencere(contact, kaymaPayi, 1);
  const otur = pencere(equal, 0, 0.5);
  const oturan = (c) => { const t = sicaklik(c, dk); return t + (DENGE - t) * otur; };
  const tk = oturan("k"), tl = oturan("l");
  const bosluk = 1 - pencere(contact, 0, kaymaPayi);
  const temas = pencere(contact, kaymaPayi, kaymaPayi + 0.04), ok = temas * (1 - pencere(equal, 0, 0.4));
  const guc = sinirla((tk - tl) / ILK_FARK), akis = ok * guc;
  const noktalar = Array.from({ length: NOKTA_SAYISI }, (_, i) => {
    const tur = saat / AKIS_PERIYODU + i / NOKTA_SAYISI, konum = tur - Math.floor(tur);
    return { konum, opaklik: akis * pencere(konum, 0, 0.12) * (1 - pencere(konum, 0.88, 1)) };
  });
  return {
    time, kutu: pencere(setup, 0, 0.3), kGorunum: pencere(setup, 0.15, 0.5), lGorunum: pencere(setup, 0.25, 0.6),
    gostergeler: pencere(setup, 0.5, 0.8), grafik: pencere(setup, 0.3, 0.7), baslangicNokta: pencere(setup, 0.75, 1),
    bosluk, dakika: dk, tk, tl, degK: tk - ILK.k, degL: tl - ILK.l, ok, guc, akis, noktalar,
    egriAdlari: pencere(dk, 0.6, 1.4), hizNotu: pencere(contact, kaymaPayi, 0.2),
    esitNotu: pencere(equal, 0.3, 0.8), esitCizgi: pencere(equal, 0, 0.5),
    karsilastirma: pencere(compare, 0, 0.4), karsOklar: pencere(compare, 0.1, 0.6), denge: pencere(compare, 0.5, 0.95),
  };
}

// ---------- Çizim (ThermalBeforeAfterView.swift) ----------
const MUREKKEP = tema.yazi, IKINCIL = tema.ikincil, HALE = "#FFFFFF";
const SERI = { k: tema.sicak, l: tema.soguk };
const KOPUK_UST = "#FBF9F2", KOPUK_ALT = "#E6E0D0", BOSLUK_UST = "#CDD3D9", BOSLUK_ALT = "#E4E8EB";
const KAGIT = "#FFFFFF", KAGIT_IZGARA = tema.ince, KAGIT_IZGARA_KOYU = tema.kalin;
const DUVAR = 9, IC_PAY = 6, ENCOK_ARA = 34, BOLGE_YUK = 56, OLCER_YUK = 30, SATIR = 24;

/** Blok rengi: 20 °C açık mavi, 50 °C soluk krem, 80 °C turuncu-kırmızı; arası doğrusal. */
function blokRengi(t) {
  const duraklar = [[20, [0x7D, 0xB4, 0xE8]], [50, [0xEB, 0xE4, 0xD8]], [80, [0xE5, 0x60, 0x3E]]];
  t = sinirla(t, 20, 80);
  const ust = t <= 50 ? 1 : 2, a = duraklar[ust - 1], b = duraklar[ust], f = (t - a[0]) / (b[0] - a[0]);
  return `rgb(${a[1].map((x, i) => Math.round(x + (b[1][i] - x) * f)).join(",")})`;
}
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
const sicYazi = (v) => nicelikTR(Math.round(v), "°C", 0);
const degisimYazi = (v) => { const r = Math.round(v); return (r > 0 ? "+" : "") + sicYazi(r); };

function yerlesim(ctx, w, h) {
  ctx.font = 'bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const olcerGen = ctx.measureText(sicYazi(88)).width + 14;
  const notUst = h - 4 - 2 * SATIR, solGen = Math.round(0.5 * w), ust = 4, olcerUst = ust + SATIR + 2, kutuUst = olcerUst + OLCER_YUK + 6;
  const kutuSol = 6, kutuGen = solGen - 2 - kutuSol, bosGen = kutuGen - 2 * DUVAR;
  const birim = Math.floor((bosGen - 2 * IC_PAY - ENCOK_ARA) / 3);
  const oda = notUst - 4 - 2 * SATIR - 18 - kutuUst - 2 * DUVAR - BOLGE_YUK, blokYuk = Math.min(1.6 * birim, oda);
  const bosYuk = BOLGE_YUK + blokYuk, kutu = { x: kutuSol, y: kutuUst, w: kutuGen, h: bosYuk + 2 * DUVAR };
  const bos = { x: kutuSol + DUVAR, y: kutuUst + DUVAR, w: bosGen, h: bosYuk };
  const deltaY = kutu.y + kutu.h + 6 + SATIR / 2, kx = solGen + 4, kart = { x: kx, y: 6, w: w - 8 - kx, h: notUst - 12 };
  return {
    w, h, notUst, kutu, bos, birim, blokYuk, olcerUst, olcerGen, deltaY, denge: deltaY + SATIR + 4, kart,
    eksenX: kart.x + 50, sag: kart.x + kart.w - 24, ust: kart.y + 50, alt: kart.y + kart.h - 58,
    bloklar(bosluk) {
      const alt = bos.y + bos.h - 3, ustY = alt - blokYuk, lSag = bos.x + bos.w - IC_PAY;
      const l = { x: lSag - 2 * birim, y: ustY, w: 2 * birim, h: blokYuk };
      return { k: { x: l.x - birim - ENCOK_ARA * bosluk, y: ustY, w: birim, h: blokYuk }, l };
    },
  };
}

function kutuCiz(ctx, L, d, lab) {
  const kutuA = easeInOut(d.kutu);
  if (kutuA > 0.003) {
    yumusakGolge(ctx, L.kutu.x + L.kutu.w / 2, L.kutu.y + L.kutu.h + 3, L.kutu.w, 10, 0.25 * kutuA);
    katman(ctx, kutuA, () => {
      const kopuk = rr(L.kutu.x, L.kutu.y, L.kutu.w, L.kutu.h, 9);
      let g = ctx.createLinearGradient(0, L.kutu.y, 0, L.kutu.y + L.kutu.h); g.addColorStop(0, KOPUK_UST); g.addColorStop(1, KOPUK_ALT);
      ctx.fillStyle = g; ctx.fill(kopuk); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.stroke(kopuk);
      const b = rr(L.bos.x, L.bos.y, L.bos.w, L.bos.h, 3);
      g = ctx.createLinearGradient(0, L.bos.y, 0, L.bos.y + L.bos.h); g.addColorStop(0, BOSLUK_UST); g.addColorStop(1, BOSLUK_ALT);
      ctx.fillStyle = g; ctx.fill(b); ctx.strokeStyle = rgbaHex(MUREKKEP, 0.7); ctx.lineWidth = 1.6; ctx.stroke(b);
    });
  }
  const f = L.bloklar(d.bosluk);
  const ogeler = [["k", f.k, d.kGorunum, d.tk, "K"], ["l", f.l, d.lGorunum, d.tl, "L"]];
  const boyutlu = lab?.ciz(ctx, g => {
    for (const [,r,gorunum,t] of ogeler) {
      g.kutu(r.x+r.w/2,r.y+r.h/2-3,0,r.w,r.h-6,44,blokRengi(t),easeInOut(gorunum),.65);
    }
  });
  for (const [c, r, gorunum, t, ad] of ogeler) {
    const a = easeInOut(gorunum);
    if (!(a > 0.003)) continue;
    katman(ctx, a, () => {
      if (!boyutlu) {
        const sekil = rr(r.x, r.y, r.w, r.h, 6);
        ctx.fillStyle = blokRengi(t); ctx.fill(sekil);
        metal(ctx, sekil, r.y, r.y + r.h);
        ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fill(rr(r.x + 4, r.y + 4, r.w - 8, 8, 4));
        ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.stroke(sekil);
      }
      zenginYazi(ctx, (c === "k" ? "" : "2") + "*C*", r.x + r.w / 2, r.y + r.h / 2 + 6, { kalin: true, renk: MUREKKEP, hiza: "center", taban: "middle" });
      const g = easeInOut(d.gostergeler);
      if (!(g > 0.003)) return;
      katman(ctx, g, () => {
        metin(ctx, ad, r.x + r.w / 2, 4 + SATIR / 2, "center", SERI[c], true);
        const kx = r.x + r.w / 2 - L.olcerGen / 2, kutu = rr(kx, L.olcerUst, L.olcerGen, OLCER_YUK, 7);
        ctx.fillStyle = "#FFFFFF"; ctx.fill(kutu); ctx.strokeStyle = SERI[c]; ctx.lineWidth = 2.5; ctx.stroke(kutu);
        metin(ctx, sicYazi(t), kx + L.olcerGen / 2, L.olcerUst + OLCER_YUK / 2, "center", SERI[c], true);
      });
    });
  }
  // Isı oku
  const ok = easeInOut(d.ok), bolgeY = L.bos.y + BOLGE_YUK / 2, basX = f.k.x + f.k.w / 2, sonX = f.l.x + 0.8 * L.birim;
  if (ok > 0.003) {
    const kalinlik = 1.8 + 6.2 * d.guc;
    katman(ctx, ok, () => okCiz(ctx, basX, bolgeY, sonX, bolgeY, { renk: SERI.k, kalinlik }));
    const baslik = 3 * kalinlik + 4, govdeSon = Math.max(sonX - baslik, basX), r = Math.max(0.35 * kalinlik, 0.8);
    for (const n of d.noktalar) {
      if (!(n.opaklik > 0.02)) continue;
      katman(ctx, n.opaklik, () => { ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(basX + (govdeSon - basX) * n.konum, bolgeY, r)); });
    }
  }
  const not = easeInOut(d.esitNotu);
  if (not > 0.003) katman(ctx, not, () => metin(ctx, "net ısı akışı yok", L.bos.x + L.bos.w / 2, bolgeY, "center", MUREKKEP, true));
  const satir = easeInOut(d.karsilastirma);
  if (satir > 0.003) katman(ctx, satir, () => {
    for (const [c, r, deg] of [["k", f.k, d.degK], ["l", f.l, d.degL]]) metin(ctx, degisimYazi(deg), r.x + r.w / 2, L.deltaY, "center", SERI[c], true);
  });
  const denge = easeInOut(d.denge);
  if (denge > 0.003) katman(ctx, denge, () => metin(ctx, "verilen = alınan", L.kutu.x + L.kutu.w / 2, L.denge, "center", MUREKKEP, true));
}

function grafikCiz(ctx, L, d) {
  const gosterim = easeInOut(d.grafik);
  if (!(gosterim > 0.003)) return;
  katman(ctx, gosterim, () => {
    const c = L.kart, ex = L.eksenX, sag = L.sag, ust = L.ust, alt = L.alt, aralik = T_MAX - T_MIN;
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = KAGIT; ctx.fill(rr(c.x, c.y, c.w, c.h, 12)); ctx.restore();
    const px = (dk) => ex + (sag - ex) * (dk / TOPLAM_DK), py = (t) => alt - (alt - ust) * ((t - T_MIN) / aralik);
    const ince = new Path2D(), ana = new Path2D();
    for (let k = 0; k <= 10; k++) { const x = px(k * DK_ADIM / 2), p = k % 2 === 0 ? ana : ince; p.moveTo(x, ust); p.lineTo(x, alt); }
    for (let k = 0; k <= 12; k++) { const v = T_MIN + k * T_ADIM / 2; if (v > T_MAX) break; const y = py(v), p = k % 2 === 0 ? ana : ince; p.moveTo(ex, y); p.lineTo(sag, y); }
    ctx.lineCap = "butt"; ctx.strokeStyle = rgbaHex(KAGIT_IZGARA, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
    ctx.strokeStyle = rgbaHex(KAGIT_IZGARA_KOYU, 0.7); ctx.lineWidth = 1; ctx.stroke(ana);
    ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
    ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
    ctx.fillStyle = MUREKKEP; ctx.fill();
    for (let v = T_MIN; v <= 80; v += T_ADIM) metin(ctx, sayiTR(v, 0), ex - 14, py(v), "right", IKINCIL);
    for (let v = 0; v <= TOPLAM_DK; v += DK_ADIM) metin(ctx, sayiTR(v, 0), px(v), alt + 14, "center", IKINCIL);
    metin(ctx, "Zaman (dk)", sag, alt + 44, "right", MUREKKEP, true);
    metin(ctx, "Sıcaklık (°C)", c.x + 12, c.y + 20, "left", MUREKKEP, true);
    const hiz = easeInOut(d.hizNotu);
    if (hiz > 0.003) katman(ctx, hiz, () => metin(ctx, `×${HIZLANMA} hızlı`, px(3.0), py(24), "left", IKINCIL, true));
    const esit = easeInOut(d.esitCizgi);
    if (esit > 0.003) katman(ctx, esit, () => {
      ctx.beginPath(); ctx.moveTo(ex, py(DENGE)); ctx.lineTo(sag, py(DENGE));
      ctx.setLineDash([6, 5]); ctx.strokeStyle = rgbaHex(MUREKKEP, 0.75); ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
      metin(ctx, "40 °C", px(0.3), py(DENGE) - SATIR / 2 - 3, "left", MUREKKEP, true);
    });
    // ΔT okları (eğrilerden önce, kontursuz)
    const oklar = easeInOut(d.karsOklar);
    if (oklar > 0.003) katman(ctx, oklar, () => {
      const kx = sag - 30, lx = sag - 10;
      okCiz(ctx, kx, py(80), kx, py(80) + (py(DENGE) - py(80)) * oklar, { renk: SERI.k, kalinlik: 3.5, hale: false });
      okCiz(ctx, lx, py(20), lx, py(20) + (py(DENGE) - py(20)) * oklar, { renk: SERI.l, kalinlik: 3.5, hale: false });
    });
    // Eğriler: L önce, K üstte
    const dk = d.dakika;
    for (const cs of ["l", "k"]) {
      if (!(dk > 0)) continue;
      if (d.guc > .03) kilavuz(ctx, ex, alt, px(dk), py(sicaklik(cs, dk)), SERI[cs]);
      const adim = Math.max(Math.trunc(dk * 8), 1);
      ctx.beginPath();
      for (let s = 0; s <= adim; s++) { const m = dk * s / adim, x = px(m), y = py(sicaklik(cs, m)); if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.strokeStyle = SERI[cs]; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
    // Noktalar
    const nokta = easeInOut(d.baslangicNokta);
    if (nokta > 0.003) katman(ctx, nokta, () => {
      for (const [cs, t] of [["k", d.tk], ["l", d.tl]]) {
        ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(px(dk), py(t), 8.8)); ctx.fillStyle = SERI[cs]; ctx.fill(daire(px(dk), py(t), 7));
      }
    });
    // Eğri adları
    const adlar = easeInOut(d.egriAdlari);
    if (adlar > 0.003) katman(ctx, adlar, () => {
      metin(ctx, "K", px(1.0) + 16, py(sicaklik("k", 1.0)) - 16, "center", SERI.k, true);
      metin(ctx, "L", px(1.6), py(sicaklik("l", 1.6)) + 22, "center", SERI.l, true);
    });
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), L = yerlesim(ctx, w, h);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  kutuCiz(ctx, L, d, lab);
  grafikCiz(ctx, L, d);
  metin(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.notUst + SATIR / 2, "left", IKINCIL);
  metin(ctx, "Aynı madde, yalıtılmış kutu; ısı kaybı yok.", 8, L.notUst + SATIR * 1.5, "left", IKINCIL);
  ctx.restore();
}

// Sınama için (konsol): ThermalBeforeAfterTests değerleri.
export const model = { DENGE, fark, sicaklik, durum };
