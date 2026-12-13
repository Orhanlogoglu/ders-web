import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { kilavuz } from "../anim/isi.js";
// `thermostat` sahnesi (9. sınıf Enerji, "Araştırma: termostat nasıl çalışır?"): soğutma modunda klima, oda termometresi,
// oda sıcaklığı–zaman ve klima açık/kapalı basamak grafikleri.
// Swift: FizikKit/.../Animations/Thermostat.swift (model) + FizikDers/.../Views/Animations/ThermostatView.swift (çizim).
import { yumusat as easeInOut, sinirla, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (Thermostat.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const ALT_SINIR = 23, UST_SINIR = 25, HEDEF = 24, BASLANGIC = 23;
const DONEM = 10, KAPALI_SURE = 6, ISINMA = 1 / 3, SOGUMA = 0.5;
const T_MIN = 22, T_MAX = 26, T_ADIM = 1, TOPLAM_DK = 30, DK_ADIM = 10, DK_SANIYE = 2, HIZLANMA = 120;
const ARTIS = 0.5, SONME = 0.3, FAN_HIZI = 1.2;
const ACIK_DK = [6, 16, 26], KAPAN_DK = [10, 20, 30];

const icinde = (dk) => Math.max(dk, 0) % DONEM;
const acikMi = (dk) => icinde(dk) >= KAPALI_SURE;
function sicaklik(dk) { const u = icinde(dk); return u < KAPALI_SURE ? BASLANGIC + ISINMA * u : UST_SINIR - SOGUMA * (u - KAPALI_SURE); }
function esle(dk) { const u = icinde(dk); return u >= KAPALI_SURE ? Math.max(Math.min((u - KAPALI_SURE) / ARTIS, (DONEM - u) / SONME, 1), 0) : 0; }
function parcalar(dk) {
  const sonuc = [], son = sinirla(dk, 0, TOPLAM_DK);
  for (let c = 0; c < son; c += DONEM) {
    const kapSon = c + KAPALI_SURE, acSon = c + DONEM;
    sonuc.push({ bas: c, son: Math.min(kapSon, son), acik: false });
    if (son > kapSon) sonuc.push({ bas: kapSon, son: Math.min(acSon, son), acik: true });
  }
  return sonuc;
}

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sureOf = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
/** Grafik zamanı (dk): yalnızca warm, cool, cycle1, cycle2 evrelerinde, 2 dk/s hızla artar. */
function dakika(kare) {
  let s = 0;
  for (const ad of ["warm", "cool", "cycle1", "cycle2"]) s += sureOf(kare, ad) * kare.ilerleme(ad);
  return DK_SANIYE * s;
}

// Fanın dönüşü: ortam saatiyle birikir (AmbientClock): fan += hız·açıklık·Δt.
const fanSaati = { son: null, fan: 0 };
function fanIlerlet(ortam, dk) {
  if (fanSaati.son != null && ortam > fanSaati.son) fanSaati.fan += (ortam - fanSaati.son) * FAN_HIZI * esle(dk);
  fanSaati.son = fanSaati.son == null || ortam < fanSaati.son ? ortam : Math.max(fanSaati.son, ortam);
  return fanSaati.fan;
}

function durum(kare, ortam) {
  const time = zaman(kare), dk = dakika(kare), setup = kare.ilerleme("setup"), warm = kare.ilerleme("warm"), result = kare.ilerleme("result");
  const esleme = esle(dk), saat = ortam ?? time;
  const fan = ortam != null ? fanIlerlet(ortam, dk) : saat * FAN_HIZI * esleme;
  return {
    time, dakika: dk, sicaklik: sicaklik(dk), acik: acikMi(dk), esleme, fan,
    oda: pencere(setup, 0, 0.35), termometre: pencere(setup, 0.3, 0.7), grafik: pencere(setup, 0.4, 0.75), bant: pencere(setup, 0.75, 1),
    hizNotu: pencere(warm, 0, 0.25), isaretler: pencere(result, 0, 0.6), sinirNotlari: pencere(result, 0.3, 0.8),
  };
}

// ---------- Çizim (ThermostatView.swift) ----------
const MUREKKEP = tema.yazi, IKINCIL = tema.ikincil, KAPALI = "#9CAAB7", EGRI = "#645887", KAPANMA = tema.soguk, CIVA = tema.sicak, SINIR = tema.ikincil;
const GOVDE_UST = "#FBFBF9", GOVDE_ALT = "#E0E4E8", GOVDE_KENAR = "#7D858F", KAPAK = "#586A7B";
const ROZET_KAPALI = "#E1E5ED", HAVA = "#65ADB9", KAGIT = "#FFFFFF", KAGIT_IZGARA = tema.ince, KAGIT_IZGARA_KOYU = tema.kalin;
const KLIMA_UST = 10, KLIMA_YUK = 72, KAPAK_YUK = 8, SATIR = 24;

function rgbaHex(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const daire = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
function katman(ctx, a, cizici) { ctx.save(); ctx.globalAlpha *= a; try { cizici(); } finally { ctx.restore(); } }
function yumusakGolge(ctx, cx, cy, w, h, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(h * 0.7, 1.5)}px)`; ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function metin(ctx, s, x, y, hiza, renk, { kalin = false, boyut = 20 } = {}) {
  ctx.font = `${kalin ? "bold" : "500"} ${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(s, x, y);
}
const kalin = (ctx, s, x, y, hiza, renk) => metin(ctx, s, x, y, hiza, renk, { kalin: true });
const sicYazi = (v, o = 0) => nicelikTR(v, "°C", o);

function yerlesim(w, h) {
  const solGen = Math.round(0.46 * w), ac = { x: 12, y: KLIMA_UST, w: solGen - 24, h: KLIMA_YUK };
  const agizUst = ac.y + ac.h + KAPAK_YUK, cizgiUz = Math.round(0.2 * h);
  const okuma = { x: (solGen - 172) / 2, y: agizUst + cizgiUz + 6, w: 172, h: 38 };
  const kx = solGen + 4, kart = { x: kx, y: 6, w: w - 8 - kx, h: h - 12 };
  const notUst = kart.y + kart.h - 8 - 2 * SATIR, alt2 = notUst - 2 - 52, ust2 = alt2 - 56, alt1 = ust2 - 52, ust1 = kart.y + 46;
  const olcek26 = okuma.y + okuma.h + 24, hazneY = h - 30, olcek22 = hazneY - 24;
  const eksenX = kart.x + 40, sag = kart.x + kart.w - 58;
  return {
    w, h, ac, agizUst, cizgiUz, okuma, termX: 44, olcek22, olcek26, hazneY, kart, eksenX, sag, ust1, alt1, ust2, alt2, notUst,
    termY: (t) => olcek22 - (olcek22 - olcek26) * ((t - T_MIN) / (T_MAX - T_MIN)),
    px: (dk) => eksenX + (sag - eksenX) * (dk / TOPLAM_DK),
    py: (t) => alt1 - (alt1 - ust1) * ((t - T_MIN) / (T_MAX - T_MIN)),
    seviyeY: (s) => { const dus = alt2 - 10, yuk = ust2 + 8; return dus + (yuk - dus) * s; },
  };
}

function klimaCiz(ctx, L, d, acikRenk, a, lab, termAlfa) {
  if (!(a > 0.003)) return;
  let boyutlu;
  katman(ctx, a, () => {
    const ac = L.ac;
    yumusakGolge(ctx, ac.x + ac.w / 2, ac.y + ac.h + 12, ac.w - 20, 10, 0.22);
    boyutlu = lab?.ciz(ctx, g => {
      g.olcer(L.termX,L.olcek26-10,L.hazneY,L.termY(sinirla(d.sicaklik,T_MIN,T_MAX)),termAlfa,0,CIVA,7);
      const x = ac.x+ac.w/2, y = ac.y+ac.h/2;
      g.kutu(x,y,0,ac.w-4,ac.h,36,0xd0dfe0,1,.26);
      g.kutu(x,y-4,15,ac.w-6,ac.h-13,14,0xfffdf6,1,.08);
      g.kutu(x,y+27,16,ac.w-26,14,10,0x445565);
      for (let i=-6; i<=6; i++) {
        g.kutu(x+i*16,y+28,22,2,9,5,0x93a7b5);
      }
      const kanat = g.kutu(x,y+29+6*d.esleme,23,ac.w-24,12,8,0xdce9ed);
      kanat.rotation.x = -d.esleme*1.03;
    });
    if (!boyutlu) {
      const govde = rr(ac.x,ac.y,ac.w,ac.h,12);
      const g = ctx.createLinearGradient(0,ac.y,0,ac.y+ac.h);
      g.addColorStop(0,GOVDE_UST); g.addColorStop(1,GOVDE_ALT);
      ctx.fillStyle = g; ctx.fill(govde);
      ctx.strokeStyle = GOVDE_KENAR; ctx.lineWidth = 1; ctx.stroke(govde);
      ctx.fillStyle = KAPAK; ctx.fill(rr(ac.x+12,ac.y+56,ac.w-24,13,5));
      ctx.fillStyle = "#d4e2e7";
      ctx.fill(rr(ac.x+12,ac.y+56+9*d.esleme,ac.w-24,12-6*d.esleme,4));
    }
    const x = ac.x+13, y = ac.y+27;
    ctx.fillStyle = d.acik ? "#d5f1e9" : ROZET_KAPALI;
    ctx.fill(rr(x,y-16,98,32,16));
    const renk = d.acik ? acikRenk : IKINCIL;
    ctx.fillStyle = renk;
    ctx.fill(daire(x+12,y,4));
    metin(ctx,d.acik ? "AÇIK" : "KAPALI",x+55,y,"center",renk,{kalin:true,boyut:17});
    metin(ctx,"Hedef "+sicYazi(HEDEF),ac.x+ac.w-14,y,"right",MUREKKEP,{kalin:true,boyut:18});
  });
  return boyutlu;
}

function havaCiz(ctx, L, d, a) {
  if (!(a > 0.003) || !(d.esleme > 0.003)) return;
  const ac = L.ac, cx = ac.x + ac.w/2, y = L.agizUst-4;
  katman(ctx, a*d.esleme, () => {
    ctx.lineCap = "round";
    const g = ctx.createLinearGradient(0,y,0,y+L.cizgiUz);
    g.addColorStop(0,"#75c9ce33"); g.addColorStop(.6,"#85d2d844"); g.addColorStop(1,"#b9eaee00");
    for (let i=-2; i<=2; i++) {
      const x = cx+34*i, dalga = Math.sin(d.fan*3+i)*5;
      ctx.beginPath(); ctx.moveTo(x,y);
      ctx.bezierCurveTo(x,y+29,x+dalga,y+51,x+18*i,y+L.cizgiUz);
      ctx.lineWidth = 15; ctx.strokeStyle = g; ctx.stroke();
      ctx.setLineDash([14,25]); ctx.lineDashOffset = -d.fan*26+i*9;
      ctx.lineWidth = 2.7; ctx.strokeStyle = HAVA; ctx.stroke(); ctx.setLineDash([]);
    }
  });
}

function okumaCiz(ctx, L, d, a) {
  if (!(a > 0.003)) return;
  katman(ctx, a, () => {
    const o = L.okuma, kutu = rr(o.x, o.y, o.w, o.h, 9);
    ctx.fillStyle = "#FFFFFF"; ctx.fill(kutu); ctx.strokeStyle = EGRI; ctx.lineWidth = 2.5; ctx.stroke(kutu);
    metin(ctx, "Oda " + sicYazi(d.sicaklik, 1), o.x + o.w / 2, o.y + o.h / 2, "center", EGRI, { kalin: true, boyut: 24 });
  });
}

function termometreCiz(ctx, L, d, a, acikRenk, boyutlu) {
  if (!(a > 0.003)) return;
  katman(ctx, a, () => {
    const tx = L.termX, boruUst = L.olcek26 - 16, hazneY = L.hazneY;
    const boru = rr(tx - 7, boruUst, 14, hazneY - boruUst, 7);
    yumusakGolge(ctx, tx + 3, hazneY + 12, 40, 8, 0.18);
    if (!boyutlu) {
      ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill(boru); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.8; ctx.stroke(boru);
    }
    ctx.beginPath();
    for (let v = T_MIN; v <= T_MAX; v += T_ADIM) { const y = L.termY(v); ctx.moveTo(tx + 7, y); ctx.lineTo(tx + 14, y); }
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.5; ctx.stroke();
    const ust = L.termY(sinirla(d.sicaklik, T_MIN, T_MAX));
    if (!boyutlu) {
      ctx.fillStyle = CIVA; ctx.fillRect(tx - 2.5, ust, 5, hazneY - ust);
      ctx.fill(daire(tx, hazneY, 11)); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.8; ctx.stroke(daire(tx, hazneY, 11));
    }
    const bant = easeInOut(d.bant), notlar = easeInOut(d.sinirNotlari), etiketX = tx + 28;
    const girdiler = [[UST_SINIR, acikRenk, "açar"], [ALT_SINIR, KAPANMA, "kapatır"]];
    if (bant > 0.003) katman(ctx, bant, () => {
      for (const [v] of girdiler) {
        const y = L.termY(v);
        ctx.beginPath(); ctx.moveTo(tx + 14, y); ctx.lineTo(etiketX - 4, y);
        ctx.setLineDash([4, 3]); ctx.strokeStyle = SINIR; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.stroke(); ctx.setLineDash([]);
        kalin(ctx, sicYazi(v), etiketX, y, "left", MUREKKEP);
      }
    });
    if (notlar > 0.003) katman(ctx, notlar, () => { for (const [v, r, s] of girdiler) kalin(ctx, s, etiketX + 64, L.termY(v), "left", r); });
  });
}

function grafikCiz(ctx, L, d, acikRenk) {
  const gosterim = easeInOut(d.grafik);
  if (!(gosterim > 0.003)) return;
  katman(ctx, gosterim, () => {
    const k = L.kart, ex = L.eksenX, sag = L.sag, { ust1, alt1, ust2, alt2 } = L, bant = easeInOut(d.bant);
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = KAGIT; ctx.fill(rr(k.x, k.y, k.w, k.h, 12)); ctx.restore();
    if (bant > 0.003) { ctx.fillStyle = rgbaHex(KAPANMA, 0.10 * bant); ctx.fillRect(ex, L.py(UST_SINIR), sag - ex, L.py(ALT_SINIR) - L.py(UST_SINIR)); }
    const ince = new Path2D(), ana = new Path2D();
    for (let i = 0; i <= 6; i++) {
      const x = L.px(i * DK_ADIM / 2), p = i % 2 === 0 ? ana : ince;
      for (const [yu, ya] of [[ust1, alt1], [ust2, alt2]]) { p.moveTo(x, yu); p.lineTo(x, ya); }
    }
    for (let v = T_MIN; v <= T_MAX; v += T_ADIM) { ana.moveTo(ex, L.py(v)); ana.lineTo(sag, L.py(v)); }
    for (const s of [0, 1]) { ana.moveTo(ex, L.seviyeY(s)); ana.lineTo(sag, L.seviyeY(s)); }
    ctx.lineCap = "butt"; ctx.strokeStyle = rgbaHex(KAGIT_IZGARA, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
    ctx.strokeStyle = rgbaHex(KAGIT_IZGARA_KOYU, 0.7); ctx.lineWidth = 1; ctx.stroke(ana);
    // Eksenler
    ctx.beginPath();
    ctx.moveTo(ex, alt1); ctx.lineTo(sag, alt1); ctx.moveTo(ex, alt1); ctx.lineTo(ex, ust1 - 6);
    ctx.moveTo(ex, alt2); ctx.lineTo(sag + 8, alt2); ctx.moveTo(ex, alt2); ctx.lineTo(ex, ust2 - 4);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sag + 12, alt2); ctx.lineTo(sag + 3, alt2 - 5); ctx.lineTo(sag + 3, alt2 + 5); ctx.closePath();
    ctx.moveTo(ex, ust1 - 10); ctx.lineTo(ex - 5, ust1 - 1); ctx.lineTo(ex + 5, ust1 - 1); ctx.closePath();
    ctx.moveTo(ex, ust2 - 8); ctx.lineTo(ex - 5, ust2 + 1); ctx.lineTo(ex + 5, ust2 + 1); ctx.closePath();
    ctx.fillStyle = MUREKKEP; ctx.fill();
    // Sayılar
    for (let v = T_MIN; v <= T_MAX; v += T_ADIM) metin(ctx, sayiTR(v, 0), ex - 6, L.py(v), "right", IKINCIL);
    for (const s of [0, 1]) metin(ctx, sayiTR(s, 0), ex - 8, L.seviyeY(s), "right", IKINCIL);
    for (let v = 0; v <= TOPLAM_DK; v += DK_ADIM) metin(ctx, sayiTR(v, 0), L.px(v), alt2 + 14, "center", IKINCIL);
    kalin(ctx, "Zaman (dk)", sag, alt2 + 40, "right", MUREKKEP);
    kalin(ctx, "Sıcaklık (°C)", k.x + 12, k.y + 20, "left", MUREKKEP);
    kalin(ctx, "Klima: 1 açık, 0 kapalı", k.x + 12, ust2 - 18, "left", MUREKKEP);
    const hiz = easeInOut(d.hizNotu);
    if (hiz > 0.003) katman(ctx, hiz, () => kalin(ctx, `×${HIZLANMA} hızlı`, k.x + k.w - 12, k.y + 20, "right", IKINCIL));
    metin(ctx, "Örnek veri", k.x + 12, L.notUst + SATIR / 2, "left", IKINCIL);
    metin(ctx, "(gerçek ölçüm değildir).", k.x + 12, L.notUst + SATIR * 1.5, "left", IKINCIL);
    // Sınır çizgileri ve adları
    if (bant > 0.003) katman(ctx, bant, () => {
      for (const [v, ilk] of [[UST_SINIR, "üst"], [ALT_SINIR, "alt"]]) {
        const y = L.py(v);
        ctx.beginPath(); ctx.moveTo(ex, y); ctx.lineTo(sag, y);
        ctx.setLineDash([7, 5]); ctx.strokeStyle = SINIR; ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]);
        kalin(ctx, ilk, sag + 8, y - SATIR / 2, "left", SINIR);
        kalin(ctx, "sınır", sag + 8, y + SATIR / 2, "left", SINIR);
      }
    });
    // Sıcaklık eğrisi
    const dk = d.dakika;
    if (dk > 0) {
      kilavuz(ctx, ex, alt2, L.px(dk), L.py(d.sicaklik), EGRI);
      const koseler = [0, ...[...ACIK_DK, ...KAPAN_DK].sort((x, y) => x - y).filter((m) => m < dk), dk];
      ctx.beginPath();
      koseler.forEach((m, i) => { const x = L.px(m), y = L.py(sicaklik(m)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.strokeStyle = EGRI; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
    // Basamak grafiği
    let onceki = null;
    for (const s of parcalar(dk)) {
      const seviye = s.acik ? 1 : 0;
      ctx.beginPath();
      if (onceki != null && onceki !== seviye) { ctx.moveTo(L.px(s.bas), L.seviyeY(onceki)); ctx.lineTo(L.px(s.bas), L.seviyeY(seviye)); }
      else ctx.moveTo(L.px(s.bas), L.seviyeY(seviye));
      ctx.lineTo(L.px(s.son), L.seviyeY(seviye));
      ctx.strokeStyle = s.acik ? acikRenk : KAPALI; ctx.lineWidth = 4.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      onceki = seviye;
    }
    // Uçlardaki noktalar
    if (dk > 0) {
      ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(L.px(dk), L.py(d.sicaklik), 8.5));
      ctx.fillStyle = EGRI; ctx.fill(daire(L.px(dk), L.py(d.sicaklik), 7));
      const sy = L.seviyeY(d.acik ? 1 : 0);
      ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(L.px(dk), sy, 8));
      ctx.fillStyle = d.acik ? acikRenk : KAPALI; ctx.fill(daire(L.px(dk), sy, 6.5));
    }
    if (d.isaretler > 0.003) katman(ctx, easeInOut(d.isaretler), () => {
      for (const m of ACIK_DK) { const x = L.px(m), y = L.py(UST_SINIR); ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(x, y, 9)); ctx.fillStyle = acikRenk; ctx.fill(daire(x, y, 7)); }
      for (const m of KAPAN_DK) { const x = L.px(m), y = L.py(ALT_SINIR); ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(x, y, 9)); ctx.fillStyle = KAPANMA; ctx.fill(daire(x, y, 7)); }
    });
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), L = yerlesim(w, h);
  const acikRenk = tema.yesil;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const oda = easeInOut(d.oda), termometre = easeInOut(d.termometre);
  havaCiz(ctx, L, d, oda);
  const boyutlu = klimaCiz(ctx, L, d, acikRenk, oda, lab, termometre);
  okumaCiz(ctx, L, d, termometre);
  termometreCiz(ctx, L, d, termometre, acikRenk, boyutlu);
  grafikCiz(ctx, L, d, acikRenk);
  ctx.restore();
}

// Sınama için (konsol): ThermostatTests değerleri.
export const model = { sicaklik, acikMi, esle, parcalar, dakika, durum };
