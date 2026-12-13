import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { buz, kilavuz } from "../anim/isi.js";
// `iceWater` sahnesi (9. sınıf Enerji, "Isıl Denge", "Buz bitmeden denge 0 °C'de"): yalıtılmış kapta 25 °C su, bol buz kalıbı;
// sonra az buz (üç kalıp, buz biter, denge 7,5 °C). Sağda canlı sıcaklık–zaman grafiği.
// Swift: FizikKit/.../Animations/IceWater.swift (model) + FizikDers/.../Views/Animations/IceWaterView.swift (çizim).
import { yumusat as easeInOut, sinirla, ok as okCiz, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (IceWater.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const SU_KUTLE = 200, AZ_BUZ_KUTLE = 40, OZ_ISI = 1, ERIME_ISISI = 80;
const SU_BASLANGIC = 25, BUZ_SICAKLIK = 0;
const AZ_ERIME_SICAKLIK = SU_BASLANGIC - AZ_BUZ_KUTLE * ERIME_ISISI / (SU_KUTLE * OZ_ISI); // 9 °C
const AZ_DENGE_SICAKLIK = SU_KUTLE * AZ_ERIME_SICAKLIK / (SU_KUTLE + AZ_BUZ_KUTLE); // 7,5 °C
const AZ_ERIME_DK = 5, AZ_DENGE_DK = 9, AZ_TOPLAM_DK = 10;
const SU_NOKTALARI = [[0, 25], [2, 15], [4, 8], [6, 4], [8, 1.5], [10, 0], [14, 0]];
const TOPLAM_DK = 14, DENGE_DK = 10, T_MIN = -2.5, T_MAX = 26, T_ADIM = 5, DK_ADIM = 2, DK_SANIYE = 2, HIZLANMA = 120;
const KALAN_DENGEDE = 0.4;

function birlesme(dk) { const s = (dk - AZ_ERIME_DK) / (AZ_DENGE_DK - AZ_ERIME_DK), r = 1 - sinirla(s); return r * r; }
function azSuSicakligi(dk) {
  const t = sinirla(dk, 0, AZ_TOPLAM_DK);
  if (t <= AZ_ERIME_DK) return SU_BASLANGIC * Math.exp(-Math.log(SU_BASLANGIC / AZ_ERIME_SICAKLIK) * t / AZ_ERIME_DK);
  return AZ_DENGE_SICAKLIK + (AZ_ERIME_SICAKLIK - AZ_DENGE_SICAKLIK) * birlesme(t);
}
function azBuzSicakligi(dk) { const t = sinirla(dk, 0, AZ_TOPLAM_DK); return t <= AZ_ERIME_DK ? BUZ_SICAKLIK : AZ_DENGE_SICAKLIK * (1 - birlesme(t)); }
function azKalanBuz(dk) {
  if (dk >= AZ_ERIME_DK) return 0;
  const t = Math.max(dk, 0), sogudu = (SU_BASLANGIC - azSuSicakligi(t)) / (SU_BASLANGIC - AZ_ERIME_SICAKLIK);
  return Math.max(1 - sogudu, 0);
}
const kupOlcegi = (kalan) => Math.cbrt(kalan);
const azKupOlcegi = (kalan) => kalan >= 0.05 ? kupOlcegi(kalan) : kalan * kupOlcegi(0.05) / 0.05;
const akis = (t) => sinirla((t - BUZ_SICAKLIK) / (SU_BASLANGIC - BUZ_SICAKLIK));
const azAkis = (dk) => dk < AZ_ERIME_DK ? akis(azSuSicakligi(dk)) : 0;
const AZ_KUP_KENAR = 0.29, AZ_DUSME_KESRI = 0.6;
const AZ_KUPLER = [
  { x: -0.55, ust: false, dayanir: [], gecikme: 0.00, periyot: 2.8, ofset: 0.10 },
  { x: -0.15, ust: false, dayanir: [], gecikme: 0.15, periyot: 3.2, ofset: 0.52 },
  { x: 0.25, ust: false, dayanir: [], gecikme: 0.30, periyot: 2.6, ofset: 0.83 },
];

function suSicakligi(dk) {
  const t = sinirla(dk, 0, TOPLAM_DK);
  for (let k = 1; k < SU_NOKTALARI.length; k++) {
    if (t <= SU_NOKTALARI[k][0]) {
      const a = SU_NOKTALARI[k - 1], b = SU_NOKTALARI[k];
      return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
    }
  }
  return SU_NOKTALARI[SU_NOKTALARI.length - 1][1];
}
const kalanBuz = (t) => 1 - (1 - KALAN_DENGEDE) * sinirla((SU_BASLANGIC - t) / (SU_BASLANGIC - BUZ_SICAKLIK));

const KUP_KENAR = 0.34, DUSME_KESRI = 0.4, SALLANMA = 0.02, YIGIN_ALT = 3, YIGIN_UST = 4, CIKINTI = 0.15;
const KUPLER = [
  { x: -0.60, ust: false, dayanir: [], gecikme: 0.00, periyot: 2.6, ofset: 0.00 },
  { x: -0.22, ust: false, dayanir: [], gecikme: 0.10, periyot: 3.1, ofset: 0.37 },
  { x: 0.16, ust: false, dayanir: [], gecikme: 0.20, periyot: 2.9, ofset: 0.71 },
  { x: -0.41, ust: true, dayanir: [0, 1], gecikme: 0.45, periyot: 3.4, ofset: 0.19 },
  { x: -0.03, ust: true, dayanir: [1, 2], gecikme: 0.55, periyot: 2.7, ofset: 0.55 },
];

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sureOf = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
const dakika = (kare) => DK_SANIYE * (sureOf(kare, "cool") * kare.ilerleme("cool") + sureOf(kare, "equal") * kare.ilerleme("equal"));
const azDakika = (kare) => DK_SANIYE * sureOf(kare, "fewIceGraph") * kare.ilerleme("fewIceGraph");

function durum(kare, ortam) {
  const time = zaman(kare), saat = ortam ?? time;
  const setup = kare.ilerleme("setup"), drop = kare.ilerleme("drop"), cool = kare.ilerleme("cool"), equal = kare.ilerleme("equal");
  const dk = dakika(kare), sicaklik = suSicakligi(dk), kalan = kalanBuz(sicaklik), olcek = kupOlcegi(kalan), kenar = KUP_KENAR * olcek;
  const oturdu = pencere(drop, 0.92, 1);
  const fewIce = kare.ilerleme("fewIce"), fewGraph = kare.ilerleme("fewIceGraph");
  const isFew = fewIce > 0.2, fewMin = azDakika(kare), fewTw = azSuSicakligi(fewMin), fewTi = azBuzSicakligi(fewMin);
  const fewRem = azKalanBuz(fewMin), fewOlcek = azKupOlcegi(fewRem), fewKenar = AZ_KUP_KENAR * fewOlcek;
  const fewDrop = pencere(fewIce, 0.45, 1), fewOturdu = pencere(fewDrop, 0.9, 1);
  const fewFrom = (YIGIN_ALT - 0.5) * KUP_KENAR + 0.5 * AZ_KUP_KENAR;
  const fewKupler = AZ_KUPLER.map((c) => {
    const bob = fewOturdu * SALLANMA * Math.sin(2 * Math.PI * (saat / c.periyot + c.ofset));
    const tau = pencere(fewDrop, c.gecikme, c.gecikme + AZ_DUSME_KESRI), to = -(0.5 - CIKINTI) * fewKenar + bob;
    return { x: c.x, kenar: fewKenar, lift: fewFrom + (to - fewFrom) * tau * tau, kasede: fewDrop <= c.gecikme };
  });
  const dusus = (c) => pencere(drop, c.gecikme, c.gecikme + DUSME_KESRI);
  const alt = [], sonuc = [];
  KUPLER.forEach((c, i) => {
    if (c.ust) return;
    const bob = oturdu * SALLANMA * Math.sin(2 * Math.PI * (saat / c.periyot + c.ofset));
    alt.push(bob);
    const tau = dusus(c), from = YIGIN_ALT * KUP_KENAR, to = -(0.5 - CIKINTI) * kenar + bob;
    sonuc[i] = { x: c.x, kenar, lift: from + (to - from) * tau * tau, kasede: drop <= c.gecikme };
  });
  KUPLER.forEach((c, i) => {
    if (!c.ust) return;
    const destek = Math.max(...c.dayanir.map((j) => alt[j]));
    const kalkis = 0.25 * SALLANMA * oturdu * (1 + Math.sin(2 * Math.PI * (saat / c.periyot + c.ofset)));
    const tau = dusus(c), from = YIGIN_UST * KUP_KENAR, to = (CIKINTI + 0.5) * kenar + destek + kalkis;
    sonuc[i] = { x: c.x, kenar, lift: from + (to - from) * tau * tau, kasede: drop <= c.gecikme };
  });
  const melt = pencere(fewMin, AZ_ERIME_DK, AZ_ERIME_DK + 0.5);
  return {
    time, dakika: dk, suSic: sicaklik, buzSic: BUZ_SICAKLIK, kalan, olcek,
    akis: akis(sicaklik) * pencere(cool, 0, 0.08),
    kap: pencere(setup, 0, 0.4), gostergeler: pencere(setup, 0.4, 0.75), grafik: pencere(setup, 0.25, 0.65),
    kase: pencere(setup, 0.3, 0.7) * (1 - pencere(drop, 0.6, 1)), yiginEtiketi: pencere(setup, 0.5, 0.9) * (1 - pencere(drop, 0, 0.3)),
    buzAdi: pencere(drop, 0.3, 0.7), suNokta: pencere(setup, 0.7, 1), buzNokta: pencere(drop, 0.6, 0.9),
    suEtiketi: pencere(cool, 0.3, 0.45), hizNotu: pencere(cool, 0, 0.15),
    sogumaNotu: pencere(cool, 0.1, 0.3) * (1 - pencere(equal, 0, 0.3)),
    dengeNotu: pencere(equal, 0.4, 0.9) * (1 - pencere(fewIce, 0, 0.2)), dengeIsareti: pencere(equal, 0.2, 0.6),
    kupler: sonuc, dalgaEvresi: saat / 2.2, dalgaGenlik: oturdu,
    isFew, fewMin, fewTw, fewTi, fewRem, fewAkis: azAkis(fewMin) * pencere(fewGraph, 0, 0.04),
    gosterilenSu: isFew ? fewTw : sicaklik, gosterilenBuz: isFew ? fewTi : BUZ_SICAKLIK,
    icerik: 1 - pencere(fewIce, 0, 0.2) + pencere(fewIce, 0.2, 0.4), eskiKupler: 1 - pencere(fewIce, 0, 0.2),
    eskiEgriler: 1 - 0.7 * pencere(fewIce, 0.2, 0.5), fewKupler,
    fewKase: pencere(fewIce, 0.25, 0.45) * (1 - pencere(fewDrop, 0.6, 1)), fewEtiket: pencere(fewIce, 0.35, 0.55) * (1 - pencere(fewDrop, 0, 0.3)),
    notA: pencere(fewGraph, 0.03, 0.12) * (1 - pencere(fewGraph, 0.40, 0.48)),
    notB: pencere(fewGraph, 0.5, 0.58) * (1 - pencere(fewGraph, 0.84, 0.9)), notC: pencere(fewGraph, 0.9, 0.98),
    eriyenAdi: melt, fewNokta: pencere(fewIce, 0.8, 1), fewEtiketG: pencere(fewIce, 0.85, 1),
    eriyenEtiketi: pencere(fewGraph, 0.6, 0.75), fewIsaret: pencere(fewGraph, 0.9, 1),
  };
}

// ---------- Çizim (IceWaterView.swift) ----------
const MUREKKEP = tema.yazi, IKINCIL = tema.ikincil, HALE = "#FFFFFF";
const SU = tema.soguk, BUZ = "#0E7C93", BUZ_BANT = "#7FD3E6", ISI = tema.sicak, IYI = "#1B7A3A";
const KOPUK_UST = "#F4EDDC", KOPUK_ALT = "#D9CDB2", BOSLUK = "#FAFAF7", SU_UST = "#9DEAF5", SU_ALT = "#329CD6";
const KASE_UST = "#E3E6E9", KASE_ALT = "#9AA2AB";
const KAGIT = "#FFFFFF", KAGIT_IZGARA = tema.ince, KAGIT_IZGARA_KOYU = tema.kalin;
const PAD = 6, DUVAR = 7, TABAN = 8, KENAR_Y = 128, OLCER_YUK = 30, OK_UZ = 70, SATIR = 24;

const rgbaHex = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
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
const kalin = (ctx, s, x, y, hiza, renk) => metin(ctx, s, x, y, hiza, renk, true);
const sicYazi = (v, birOndalik = false) => (birOndalik && v < 10) ? nicelikTR(v, "°C", 1) : nicelikTR(Math.round(v), "°C", 0);
const AZ_DENGE_YAZI = nicelikTR(AZ_DENGE_SICAKLIK, "°C", 1);

function yerlesim(w, h) {
  const notUst = h - 4 - 2 * SATIR, solGen = Math.round(0.43 * w), kapGen = Math.round(0.66 * solGen), yari = kapGen / 2;
  const merkezX = PAD + yari, kenar = KENAR_Y, alt = notUst - SATIR - 10, yuzey = kenar + 0.25 * (alt - kenar);
  const seritSol = PAD + kapGen, seritGen = solGen - seritSol - 4, seritMerkez = (seritSol + solGen) / 2 - 2;
  const kx = solGen + 4, kart = { x: kx, y: 6, w: w - 8 - kx, h: notUst - 12 };
  return {
    w, h, notUst, yari, merkezX, kenar, alt, yuzey, termX: merkezX + 0.62 * yari, termUst: kenar - 44, seritGen, seritMerkez, kart,
    eksenX: kart.x + 44, sag: kart.x + kart.w - 20, ust: kart.y + 50, altY: kart.y + kart.h - 58,
  };
}

function kapCiz(ctx, L, d, lab) {
  const a = easeInOut(d.kap);
  if (!(a > 0.003)) return;
  const half = L.yari, cx = L.merkezX, rim = L.kenar, bottom = L.alt, surface = L.yuzey;
  const icYari = half - DUVAR, icAlt = bottom - TABAN, unit = half;
  const icerik = a * d.icerik;
  const dis = new Path2D(); dis.roundRect(cx-half,rim,2*half,bottom-rim,[3,3,12,12]);
  const boyutlu = lab?.ciz(ctx, g => {
    const y = surface + 1.3*d.dalgaGenlik*Math.sin(2*Math.PI*d.dalgaEvresi);
    g.beher(cx,icYari,rim,icAlt,y,a,0x75c7d0,icerik);
    g.sil(cx,icAlt,0,half,bottom-icAlt,0xefe6cf,a);
    for (const yon of [-1,1]) g.kutu(cx+yon*(half-DUVAR/2),(rim+icAlt)/2,0,DUVAR,icAlt-rim,19,0xf2e5c8,a);
    g.olcer(L.termX,L.termUst,icAlt-14,icAlt-14-(icAlt-20-L.termUst)*sinirla(d.gosterilenSu/30),icerik);
    const ciz = (liste,kase,alfa) => liste.forEach((k,i) => {
      const boy = k.kenar*unit;
      const kup = g.kutu(cx+k.x*unit,surface-k.lift*unit,i%2 ? 7 : -7,boy,boy,boy,0xbceaff,
        icerik*alfa*(k.kasede ? kase : 1),.92);
      kup.rotation.y = .18*Math.sin(i*5);
      kup.rotation.z = k.kasede ? 0 : .1*Math.cos(i*3+d.dalgaEvresi);
    });
    ciz(d.kupler,d.kase,d.eskiKupler);
    ciz(d.fewKupler,d.fewKase,d.isFew ? 1 : 0);
  });
  // Kase
  const kase = easeInOut(Math.max(d.kase, d.fewKase)), kaseAlt = surface - (YIGIN_ALT - 0.5) * KUP_KENAR * unit;
  if (kase > 0.003) {
    const sol = cx - 0.85 * half, sag = cx + 0.41 * half;
    yumusakGolge(ctx, (sol + sag) / 2, kaseAlt + 17, sag - sol, 7, 0.22 * kase);
    katman(ctx, kase, () => {
      ctx.beginPath(); ctx.moveTo(sol, kaseAlt); ctx.lineTo(sag, kaseAlt); ctx.lineTo(sag - 10, kaseAlt + 14); ctx.lineTo(sol + 10, kaseAlt + 14); ctx.closePath();
      const g = ctx.createLinearGradient(0, kaseAlt, 0, kaseAlt + 14); g.addColorStop(0, KASE_UST); g.addColorStop(1, KASE_ALT);
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    });
  }
  if (!boyutlu) {
    // Kap gövdesi
    yumusakGolge(ctx, cx, bottom + 3, 2 * half, 9, 0.25 * a);
    katman(ctx, a, () => {
      const g = ctx.createLinearGradient(cx - half, 0, cx + half, 0); g.addColorStop(0, KOPUK_UST); g.addColorStop(1, KOPUK_ALT);
      ctx.fillStyle = g; ctx.fill(dis);
      ctx.fillStyle = BOSLUK; ctx.fillRect(cx - icYari, rim, 2 * icYari, icAlt - rim);
    });
    // Su
    const genlik = 1.3 * d.dalgaGenlik, yuzeyY = (x) => surface + genlik * Math.sin(2 * Math.PI * ((x - cx) / (0.9 * half) + d.dalgaEvresi));
    const SUTUN = 24;
    katman(ctx, icerik, () => {
      ctx.beginPath(); ctx.moveTo(cx - icYari, icAlt);
      for (let k = 0; k <= SUTUN; k++) { const x = cx - icYari + 2 * icYari * k / SUTUN; ctx.lineTo(x, yuzeyY(x)); }
      ctx.lineTo(cx + icYari, icAlt); ctx.closePath();
      const g = ctx.createLinearGradient(0, surface, 0, icAlt); g.addColorStop(0, SU_UST); g.addColorStop(1, SU_ALT);
      ctx.fillStyle = g; ctx.fill();
      ctx.beginPath();
      for (let k = 0; k <= SUTUN; k++) { const x = cx - icYari + 2 * icYari * k / SUTUN; if (k === 0) ctx.moveTo(x, yuzeyY(x)); else ctx.lineTo(x, yuzeyY(x)); }
      ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2; ctx.lineJoin = "miter"; ctx.stroke();
    });
    // Kalıplar
    const kupCiz = (kupler, kaseA, solma) => {
      for (const c of kupler) {
        const opak = c.kasede ? kaseA : 1;
        if (!(opak * solma > 0.003) || !(c.kenar > 0.004)) continue;
        const side = c.kenar * unit, mx = cx + c.x * unit, my = surface - c.lift * unit;
        const rx = mx - side / 2, ry = my - side / 2, sekil = rr(rx, ry, side, side, Math.max(side * 0.12, 2));
        katman(ctx, icerik * opak * solma, () => {
          buz(ctx, mx, my, side);
          if (ry + side > surface) {
            ctx.save(); ctx.clip(sekil); ctx.fillStyle = rgbaHex(SU_ALT, 0.4);
            ctx.fillRect(rx - 1, Math.max(surface, ry), side + 2, side); ctx.restore();
          }
        });
      }
    };
    kupCiz(d.kupler, d.kase, d.eskiKupler);
    kupCiz(d.fewKupler, d.fewKase, d.isFew ? 1 : 0);
  }
  // Isı oku
  const akisD = d.isFew ? d.fewAkis : d.akis;
  if (akisD > 0.03) {
    const alfa = easeInOut(Math.min(akisD * 4, 1)), x = cx + (d.isFew ? AZ_KUPLER[1] : KUPLER[1]).x * unit, uc = surface + 0.85 * KUP_KENAR * unit + 8;
    katman(ctx, icerik * alfa, () => {
      okCiz(ctx, x, uc + OK_UZ, x, uc, { renk: ISI, kalinlik: 3 + 4 * akisD });
      kalin(ctx, "ısı", x + 14, uc + OK_UZ / 2, "left", ISI);
    });
  }
  if (!boyutlu) {
    // Termometre
    katman(ctx, icerik, () => {
      const tx = L.termX, boruUst = L.termUst, hazneY = icAlt - 14, boru = rr(tx - 4.5, boruUst, 9, hazneY - boruUst, 4.5);
      ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(boru); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.8; ctx.stroke(boru);
      const sutun = hazneY - (hazneY - (boruUst + 6)) * sinirla(d.gosterilenSu / 30);
      ctx.fillStyle = ISI; ctx.fillRect(tx - 2, sutun, 4, hazneY - sutun);
      ctx.fill(daire(tx, hazneY, 7)); ctx.stroke(daire(tx, hazneY, 7));
    });
  }
  // Dış çizgi ve iç kenar
  katman(ctx, a, () => {
    if (!boyutlu) {
      ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke(dis);
      ctx.beginPath(); ctx.moveTo(cx - icYari, rim); ctx.lineTo(cx - icYari, icAlt); ctx.lineTo(cx + icYari, icAlt); ctx.lineTo(cx + icYari, rim);
      ctx.strokeStyle = rgbaHex(MUREKKEP, 0.6); ctx.lineWidth = 1.6; ctx.stroke();
    }
    // Kap adı
    const ad = easeInOut(d.buzAdi), adY = bottom + 5 + SATIR / 2;
    katman(ctx, 1 - ad, () => kalin(ctx, "su", cx, adY, "center", SU));
    katman(ctx, ad * (1 - d.eriyenAdi), () => kalin(ctx, "su + buz", cx, adY, "center", MUREKKEP));
    katman(ctx, ad * d.eriyenAdi, () => kalin(ctx, "su", cx, adY, "center", SU));
  });
  // Kabın üstündeki yazılar
  const iki = (s1, s2, r1, r2, alfa) => {
    const v = easeInOut(alfa);
    if (!(v > 0.003)) return;
    katman(ctx, v, () => { kalin(ctx, s1, cx - 0.1 * half, 8 + SATIR / 2, "center", r1); kalin(ctx, s2, cx - 0.1 * half, 8 + SATIR * 1.5, "center", r2); });
  };
  const etiket = (s, alfa) => { const v = easeInOut(alfa); if (v > 0.003) katman(ctx, v, () => kalin(ctx, s, cx - 0.22 * half, 8 + SATIR / 2, "center", BUZ)); };
  etiket("bol buz", d.yiginEtiketi);
  iki("buz ısı alır,", "0 °C'de kalır", BUZ, BUZ, d.sogumaNotu);
  etiket("az buz", d.fewEtiket);
  iki("buz erir,", "0 °C'de kalır", BUZ, BUZ, d.notA);
  iki("buz bitti,", "karışım ısınır", BUZ, MUREKKEP, d.notB);
  iki("buz yok,", `denge: ${AZ_DENGE_YAZI}`, MUREKKEP, IYI, d.notC);
  iki("buz + su", "0 °C: denge", MUREKKEP, IYI, d.dengeNotu);
}

function gostergeCiz(ctx, L, d) {
  const gosterim = easeInOut(d.gostergeler);
  if (!(gosterim > 0.003)) return;
  katman(ctx, gosterim, () => {
    const x = L.seritMerkez, gen = L.seritGen, ust = L.yuzey - 10;
    [["su", d.gosterilenSu, SU], ["buz", d.gosterilenBuz, BUZ]].forEach(([ad, deger, renk], k) => {
      const y0 = ust + k * (SATIR + OLCER_YUK + 8);
      if (k === 1) {
        katman(ctx, 1 - d.eriyenAdi, () => kalin(ctx, "buz", x, y0 + SATIR / 2, "center", renk));
        katman(ctx, d.eriyenAdi, () => kalin(ctx, "eriyen", x, y0 + SATIR / 2, "center", renk));
      } else kalin(ctx, ad, x, y0 + SATIR / 2, "center", renk);
      const kutu = rr(x - gen / 2, y0 + SATIR + 2, gen, OLCER_YUK, 7);
      ctx.fillStyle = "#FFFFFF"; ctx.fill(kutu); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke(kutu);
      kalin(ctx, sicYazi(deger, d.isFew), x, y0 + SATIR + 2 + OLCER_YUK / 2, "center", renk);
    });
  });
}

function grafikCiz(ctx, L, d) {
  const gosterim = easeInOut(d.grafik);
  if (!(gosterim > 0.003)) return;
  katman(ctx, gosterim, () => {
    const c = L.kart, ex = L.eksenX, sag = L.sag, ust = L.ust, alt = L.altY, aralik = T_MAX - T_MIN;
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = KAGIT; ctx.fill(rr(c.x, c.y, c.w, c.h, 12)); ctx.restore();
    const px = (dk) => ex + (sag - ex) * (dk / TOPLAM_DK), py = (t) => alt - (alt - ust) * ((t - T_MIN) / aralik);
    const ince = new Path2D(), ana = new Path2D();
    for (let k = 0; k <= 14; k++) { const x = px(k * DK_ADIM / 2), p = k % 2 === 0 ? ana : ince; p.moveTo(x, ust); p.lineTo(x, alt); }
    for (let k = 0; k <= 10; k++) { const v = k * T_ADIM / 2; if (v > T_MAX) break; const y = py(v), p = k % 2 === 0 ? ana : ince; p.moveTo(ex, y); p.lineTo(sag, y); }
    ctx.lineCap = "butt"; ctx.strokeStyle = rgbaHex(KAGIT_IZGARA, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
    ctx.strokeStyle = rgbaHex(KAGIT_IZGARA_KOYU, 0.7); ctx.lineWidth = 1; ctx.stroke(ana);
    ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
    ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
    ctx.fillStyle = MUREKKEP; ctx.fill();
    for (let v = 0; v <= 25; v += T_ADIM) metin(ctx, sayiTR(v, 0), ex - 14, py(v), "right", IKINCIL);
    for (let v = 0; v <= TOPLAM_DK; v += DK_ADIM) metin(ctx, sayiTR(v, 0), px(v), alt + 14, "center", IKINCIL);
    kalin(ctx, "Zaman (dk)", sag, alt + 44, "right", MUREKKEP);
    kalin(ctx, "Sıcaklık (°C)", c.x + 12, c.y + 20, "left", MUREKKEP);
    const hiz = easeInOut(d.hizNotu);
    if (hiz > 0.003) katman(ctx, hiz, () => kalin(ctx, `×${HIZLANMA} hızlı`, c.x + c.w - 12, c.y + 20, "right", IKINCIL));
    const eski = d.eskiEgriler;
    // Denge işareti (10. dakika), eğrilerden önce
    const isaret = easeInOut(d.dengeIsareti) * Math.max((eski - 0.3) / 0.7, 0);
    if (isaret > 0.003) katman(ctx, isaret, () => {
      const mx = px(DENGE_DK), my = py(0);
      ctx.beginPath(); ctx.moveTo(mx, my - 14); ctx.lineTo(mx, py(5.5) + SATIR / 2 + 2);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = IYI; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = IYI; ctx.lineWidth = 3; ctx.stroke(daire(mx, my, 12));
      kalin(ctx, "denge", mx, py(5.5), "center", IYI);
    });
    const fewIsaret = easeInOut(d.fewIsaret), bx = px(AZ_DENGE_DK), by = py(AZ_DENGE_SICAKLIK), bY = py(13.4);
    if (fewIsaret > 0.003) katman(ctx, fewIsaret, () => {
      ctx.beginPath(); ctx.moveTo(bx, by - 14); ctx.lineTo(bx, bY + SATIR / 2 + 2);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = IYI; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = IYI; ctx.lineWidth = 3; ctx.stroke(daire(bx, by, 12));
    });
    // Bol buz çizgileri
    const dk = d.dakika, buzGor = easeInOut(d.buzNokta);
    if (dk > 0 && buzGor > 0.003) katman(ctx, eski, () => {
      ctx.beginPath(); ctx.moveTo(px(0), py(0)); ctx.lineTo(px(dk), py(0));
      ctx.lineCap = "butt"; ctx.strokeStyle = BUZ_BANT; ctx.lineWidth = 11; ctx.stroke();
      ctx.strokeStyle = BUZ; ctx.lineWidth = 5 * 0.6; ctx.stroke();
    });
    if (dk > 0) katman(ctx, eski, () => {
      kilavuz(ctx, ex, alt, px(dk), py(suSicakligi(dk)), SU);
      const adim = Math.max(Math.ceil(dk * 8), 1);
      ctx.beginPath();
      for (let s = 0; s <= adim; s++) { const m = dk * s / adim, x = px(m), y = py(suSicakligi(m)); if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.strokeStyle = SU; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    });
    // Az buz eğrileri
    const fd = easeInOut(d.fewNokta), fm = d.fewMin;
    if (fm > 0 && fd > 0.003) {
      kilavuz(ctx, ex, alt, px(fm), py(azSuSicakligi(fm)), SU);
      const adim = Math.max(Math.ceil(fm * 8), 1);
      const buz = new Path2D(), su = new Path2D();
      for (let s = 0; s <= adim; s++) {
        const m = fm * s / adim, bxy = [px(m), py(azBuzSicakligi(m))], sxy = [px(m), py(azSuSicakligi(m))];
        if (s === 0) { buz.moveTo(...bxy); su.moveTo(...sxy); } else { buz.lineTo(...bxy); su.lineTo(...sxy); }
      }
      ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.strokeStyle = BUZ_BANT; ctx.lineWidth = 11; ctx.stroke(buz);
      ctx.strokeStyle = BUZ; ctx.lineWidth = 5 * 0.6; ctx.stroke(buz);
      ctx.lineCap = "round"; ctx.strokeStyle = SU; ctx.lineWidth = 5; ctx.stroke(su);
    }
    // Noktalar
    if (buzGor > 0.003) katman(ctx, buzGor * eski, () => { ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(px(dk), py(BUZ_SICAKLIK), 9.5)); ctx.fillStyle = BUZ; ctx.fill(daire(px(dk), py(BUZ_SICAKLIK), 7.5)); });
    const suNokta = easeInOut(d.suNokta);
    if (suNokta > 0.003) katman(ctx, suNokta * eski, () => { const y = py(suSicakligi(dk)); ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(px(dk), y, 8.5)); ctx.fillStyle = SU; ctx.fill(daire(px(dk), y, 6.5)); });
    if (fd > 0.003) katman(ctx, fd, () => {
      const bi = py(d.fewTi), si = py(d.fewTw);
      ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(px(fm), bi, 9.5)); ctx.fillStyle = BUZ; ctx.fill(daire(px(fm), bi, 7.5));
      ctx.fillStyle = "#FFFFFF"; ctx.fill(daire(px(fm), si, 8.5)); ctx.fillStyle = SU; ctx.fill(daire(px(fm), si, 6.5));
    });
    // Etiketler
    if (buzGor > 0.003) katman(ctx, buzGor * eski, () => kalin(ctx, "buz", px(0.9), py(0) - 20, "left", BUZ));
    const suE = easeInOut(d.suEtiketi);
    if (suE > 0.003) katman(ctx, suE * eski, () => kalin(ctx, "su", px(3.3), py(16), "left", SU));
    const fe = easeInOut(d.fewEtiketG);
    if (fe > 0.003) katman(ctx, fe, () => kalin(ctx, "az buz", px(3.0), py(20.5), "left", MUREKKEP));
    const ee = easeInOut(d.eriyenEtiketi);
    if (ee > 0.003) katman(ctx, ee, () => kalin(ctx, "eriyen su", sag + 6, py(3.4), "right", BUZ));
    if (fewIsaret > 0.003) katman(ctx, fewIsaret, () => kalin(ctx, `denge: ${AZ_DENGE_YAZI}`, bx, bY, "center", IYI));
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), L = yerlesim(w, h);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  kapCiz(ctx, L, d, lab);
  gostergeCiz(ctx, L, d);
  grafikCiz(ctx, L, d);
  metin(ctx, "Örnek veri (gerçek ölçüm değildir). Kap yalıtılmış,", 8, L.notUst + SATIR / 2, "left", IKINCIL);
  metin(ctx, d.isFew ? "az buz: buz biter, denge 0 °C'nin üstünde." : "buz bol: buz bitmeden denge kurulur.", 8, L.notUst + SATIR * 1.5, "left", IKINCIL);
  ctx.restore();
}

// Sınama için (konsol): IceWaterTests değerleri.
export const model = { AZ_ERIME_SICAKLIK, AZ_DENGE_SICAKLIK, suSicakligi, kalanBuz, azSuSicakligi, azBuzSicakligi, azKalanBuz, durum };
