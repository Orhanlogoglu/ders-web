// Su ve buz karışımı (9. sınıf Enerji, "Isıl Denge" ve "Hâl Değişimi"): yalıtılmış (köpük) kapta su ve yüzen buz kalıpları;
// yanında iki termometre, sağda canlı sıcaklık–zaman grafiği (su eğrisi mavi, buz eğrisi kalın açık turkuaz bant).
// Birebir taşıma: FizikKit/Simulations/IceWaterMix/IceWaterMixExperiment.swift (model, serbest mod)
// ve FizikDers/Simulations/IceWaterMix/IceWaterMixScene.swift (çizim, 500×360 tasarım uzayı). Serbest mod: 8 s'lik canlandırma
// döngüyle oynar; bitince son durum ve değerler hatasız modeldir (ölçüm hatası yalnızca deney modundadır, web'de yok).
import * as model from "../anim/isiSim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, zenginYazi, yuvarlakDikdortgen, kesikli, ok } from "../anim/cizim.js";

// ---- Model (IceWaterMixExperiment) ----
const SU_OZ_ISISI = 1.0, BUZ_OZ_ISISI = 0.5, ERIME_ISISI = 80, TOLERANS = 1e-7;
const CANLANDIRMA = 8;
const TUR_SONU_BEKLEME = 1.5;

export const ayarlar = [
  { id: "waterMass", ad: "Su (g) *m*₁", min: 50, max: 500, adim: 10, varsayilan: 200, birim: "g", ondalik: 0 },
  { id: "waterTemperature", ad: "Su sıcaklığı *T*₁", min: 0, max: 80, adim: 5, varsayilan: 25, birim: "°C", ondalik: 0 },
  { id: "iceMass", ad: "Buz (g) *m*₂", min: 0, max: 500, adim: 10, varsayilan: 100, birim: "g", ondalik: 0 },
  { id: "iceTemperature", ad: "Buz sıcaklığı *T*₂", min: -30, max: 0, adim: 5, varsayilan: 0, birim: "°C", ondalik: 0 },
];
export const zamanli = true;
export const formuller = ["*Q* = *m*·*c*·Δ*T*", "*Q* = *m*·*L*"];

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır; ısı büyüklükleri modeldeki gibi. */
function kur(deger) {
  const al = (a) => { const ham = deger[a.id]; return Number.isFinite(ham) ? sinir(ham, a.min, a.max) : a.varsayilan; };
  const [su, suT, buz, buzT] = ayarlar.map(al);
  return {
    su, suT, buz, buzT,
    suIsisi: su * SU_OZ_ISISI * suT,                 // suyun 0 °C'ye inene dek vereceği ısı
    buzIsisi: buz * BUZ_OZ_ISISI * (-buzT),          // buzun 0 °C'ye çıkana dek alacağı ısı
    hepsiniEritme: buz * ERIME_ISISI,
    hepsiniDondurma: su * ERIME_ISISI,
  };
}

/** result(setup): son durum (sıcaklık, kalan buz ve su, sonuç, eriyen buz). */
function sonuc(s) {
  const ms = s.su, mb = s.buz;
  const net = s.suIsisi - s.buzIsisi;
  if (net >= 0) {
    const gereken = s.hepsiniEritme;
    if (net >= gereken - TOLERANS) {
      const artan = Math.max(net - gereken, 0);
      const sicaklik = artan <= TOLERANS ? 0 : artan / ((ms + mb) * SU_OZ_ISISI);
      return { sicaklik, buz: 0, su: ms + mb, sonuc: "allWater", donusen: mb };
    }
    const eriyen = net / ERIME_ISISI;
    return { sicaklik: 0, buz: Math.max(mb - eriyen, 0), su: ms + eriyen, sonuc: "mixture", donusen: eriyen };
  }
  const gerek = -net;
  if (gerek >= s.hepsiniDondurma - TOLERANS) {
    const artan = Math.max(gerek - s.hepsiniDondurma, 0);
    const sicaklik = artan <= TOLERANS ? 0 : -artan / ((ms + mb) * BUZ_OZ_ISISI);
    return { sicaklik, buz: ms + mb, su: 0, sonuc: "allIce", donusen: -ms };
  }
  const donan = gerek / ERIME_ISISI;
  return { sicaklik: 0, buz: mb + donan, su: Math.max(ms - donan, 0), sonuc: "mixture", donusen: -donan };
}

/** segments(setup): canlandırmanın bölümleri (ısınma, erime, donma, birleşme). */
function bolumler(s) {
  const ms = s.su, mb = s.buz, q1 = s.suIsisi, q2 = s.buzIsisi, r = sonuc(s);
  const liste = [];
  let su = s.suT, buz = mb > 0 ? s.buzT : 0, buzKutle = mb, suKutle = ms;
  const ekle = (evre, agirlik, suSon, buzSon, buzKutleSon, suKutleSon) => {
    liste.push({ evre, agirlik, suDan: su, suYa: suSon, buzDan: buz, buzYa: buzSon, buzKutleDan: buzKutle, buzKutleYa: buzKutleSon, suKutleDan: suKutle, suKutleYa: suKutleSon });
    su = suSon; buz = buzSon; buzKutle = buzKutleSon; suKutle = suKutleSon;
  };
  if (q1 - q2 >= 0) {
    // Buz 0 °C'ye ısınır (suyun verdiği ısıyla), sonra erir.
    if (q2 > TOLERANS) ekle("warming", 3, su - q2 / (ms * SU_OZ_ISISI), 0, buzKutle, suKutle);
    const eriyen = r.donusen;
    if (eriyen * ERIME_ISISI > TOLERANS) {
      const son = (r.sonuc === "allWater" && r.sicaklik > 0) ? su - eriyen * ERIME_ISISI / (ms * SU_OZ_ISISI) : 0;
      ekle("melting", 3, son, 0, r.buz, r.su);
    }
    if (r.sonuc === "allWater" && r.sicaklik > 0 && mb > 0) ekle("merging", 2, r.sicaklik, r.sicaklik, buzKutle, suKutle);
  } else {
    // Su 0 °C'ye soğur (buz ısınır), sonra donar.
    if (q1 > TOLERANS) ekle("warming", 3, 0, buz + q1 / (mb * BUZ_OZ_ISISI), buzKutle, suKutle);
    const donan = -r.donusen;
    if (donan * ERIME_ISISI > TOLERANS) {
      const hepsiBuzAlti = r.sonuc === "allIce" && r.sicaklik < 0;
      const son = hepsiBuzAlti ? s.buzT + (q1 + s.hepsiniDondurma) / (mb * BUZ_OZ_ISISI) : 0;
      ekle("freezing", 3, 0, son, r.buz, r.su);
    }
    if (r.sonuc === "allIce" && r.sicaklik < 0) ekle("merging", 2, r.sicaklik, r.sicaklik, buzKutle, suKutle);
  }
  return liste;
}

/** state(setup, at: time). */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, CANLANDIRMA) : 0;
  const ilerleme = t / CANLANDIRMA, buzVar = s.buz > 0;
  const liste = bolumler(s), r = sonuc(s);
  let su = s.suT, buz = buzVar ? s.buzT : 0, buzKutle = s.buz, suKutle = s.su, evre = null;
  if (liste.length > 0) {
    const toplam = liste.reduce((a, b) => a + b.agirlik, 0);
    let bas = 0;
    for (let i = 0; i < liste.length; i++) {
      const g = liste[i], son = bas + g.agirlik / toplam, sonuncu = i === liste.length - 1;
      if (ilerleme < son || sonuncu) {
        const u = sinir((ilerleme - bas) / (son - bas), 0, 1);
        // Birleşmede fark (1 − u)² ile söner; öteki bölümler doğrusal.
        const k = g.evre === "merging" ? 1 - (1 - u) * (1 - u) : u;
        su = g.suDan + (g.suYa - g.suDan) * k;
        buz = g.buzDan + (g.buzYa - g.buzDan) * k;
        buzKutle = g.buzKutleDan + (g.buzKutleYa - g.buzKutleDan) * u;
        suKutle = g.suKutleDan + (g.suKutleYa - g.suKutleDan) * u;
        evre = ilerleme >= 1 ? null : g.evre;
        break;
      }
      bas = son;
    }
  } else {
    su = r.sicaklik; buz = buzVar ? r.sicaklik : 0; buzKutle = r.buz; suKutle = r.su;
  }
  const fark = buzVar ? su - buz : 0;
  const akis = (fark < 0.05 || ilerleme >= 1) ? 0 : 0.2 + 0.8 * Math.min(fark / 60, 1);
  return { t, ilerleme, evre, su, buz, buzKutle, suKutle, akis, buzVar, bitti: t >= CANLANDIRMA };
}

function kalipSayisi(s) {
  const tepe = Math.max(s.buz, sonuc(s).buz);
  return tepe > 0 ? Math.min(Math.max(Math.ceil(tepe / 170), 1), 6) : 0;
}

// ---- Biçim (TRFormat) ----
const DAR = " ", EKSI = "−";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;
const derece = (v) => (v == null ? "…" : nicelik(Math.abs(v) < 0.05 ? 0 : v, "°C", 1));
const yuvarla = (v) => Math.sign(v) * Math.round(Math.abs(v));   // Swift .rounded()

// ---- Döngü zamanı (ExperimentFreeMode.scene): ayar değişince tur baştan, turun sonunda 1,5 s bekleme ----
function turZamani(durum, toplamSure) {
  if (durum.azHareket) return toplamSure;   // Hareketi Azalt: son durum
  const y = durum.yerel, hiz = durum.hiz;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.turBasi = durum.t; y.hiz = hiz; }
  if (y.hiz !== hiz) {
    const eski = toplamSure + TUR_SONU_BEKLEME * y.hiz;
    y.turBasi = durum.t - (((durum.t - y.turBasi) % eski) + eski) % eski;
    y.hiz = hiz;
  }
  if (durum.t < y.turBasi) y.turBasi = durum.t;   // Sıfırla
  const tur = toplamSure + TUR_SONU_BEKLEME * hiz;
  return Math.min((((durum.t - y.turBasi) % tur) + tur) % tur, toplamSure);
}

// ---- Göstergeler (okumalar): serbest modda hatasız model değerleri ----
export function okumalar(deger) {
  const r = sonuc(kur(deger));
  return [
    { ad: "Son sıcaklık *T*", deger: sayi(r.sicaklik === 0 ? 0 : r.sicaklik, 1), birim: "°C" },
    { ad: "Kalan buz", deger: sayi(r.buz, 1), birim: "g" },
    { ad: "Kalan su", deger: sayi(r.su, 1), birim: "g" },
    { ad: "Eriyen buz (− donan su)", deger: sayi(r.donusen, 1), birim: "g" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Yalıtılmış kapta su ve buz kalıpları, iki termometre ve sıcaklık–zaman grafiği. Su ${nicelik(s.su, "gram", 0)}, ${nicelik(s.suT, "santigrat derece", 0)}; buz ${nicelik(s.buz, "gram", 0)}, ${nicelik(s.buzT, "santigrat derece", 0)}.`;
}

// ---- Çizim (IceWaterMixDrawing): 500×360 tasarım uzayı ----
const KAP_SOL = 22, KAP_SAG = 162, AGIZ = 86, KAP_ALT = 290, DUVAR = 7, TABAN = 8;
const TUP_UST = 100, TUP_ALT = 230, TERM_EN_AZ = -30, TERM_EN_COK = 80;
const KART = { x: 268, y: 58, w: 228, h: 282 }, PLOT = { x: 314, y: 80, w: 172, h: 210 };
const BUZ_RENK = "#0E7C93";   // sRGB (0.055, 0.486, 0.576)
const rgb = (r, g, b, a = 1) => `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},${a})`;

export function ciz(ctx, W, H, durum) {
  const lab = durum.lab;
  model.zemin(ctx,W,H);
  const s = kur(durum.deger), r = sonuc(s);
  const t = turZamani(durum, CANLANDIRMA);
  const d = durumHesapla(s, t);
  const olcek = Math.min(W / 500, H / 360);
  if (!(olcek > 0) || !Number.isFinite(olcek)) return;

  const bitti = d.bitti, calisiyor = !bitti;
  const sonucu = bitti ? (r.buz <= 0.05 ? "allWater" : r.su <= 0.05 ? "allIce" : "mixture") : null;   // reading'den: serbest modda hatasız
  const sonSicaklik = bitti ? (r.sicaklik === 0 ? 0 : r.sicaklik) : null;
  const suDeger = bitti ? sonSicaklik : d.su, buzDeger = bitti ? sonSicaklik : d.buz;
  const baslik = baslikMetni(d, bitti, sonucu);
  const ayrinti = bitti ? `*T* = ${derece(sonSicaklik)} · buz ${nicelik(r.buz, "g", 1)} · su ${nicelik(r.su, "g", 1)}` : "";
  const cerceve = {
    s, d, r, bitti, calisiyor, sonucu, baslik, ayrinti, suDeger, buzDeger,
    suMetni: "su  " + derece(suDeger), buzMetni: s.buz > 0 ? "buz  " + derece(buzDeger) : "buz yok",
    kalipSayisi: kalipSayisi(s),
    ink: RENK.yazi, ikincil: RENK.ikincil, izgara: RENK.izgara, suRenk: RENK.vurgu, buzRenk: BUZ_RENK, isiRenk: RENK.isi, karisimRenk: RENK.uyari,
  };

  ctx.save();
  ctx.translate((W - 500 * olcek) / 2, (H - 360 * olcek) / 2);
  ctx.scale(olcek, olcek);
  ustYazi(ctx, cerceve);
  kapCiz(ctx, cerceve, lab);
  termometreler(ctx, cerceve);
  grafik(ctx, cerceve);
  // Altta sıcaklık değerleri.
  yazi(ctx, cerceve.suMetni, 22, 318, { boyut: 20, kalin: true, renk: cerceve.suRenk, taban: "middle" });
  yazi(ctx, cerceve.buzMetni, 22, 342, { boyut: 20, kalin: true, renk: cerceve.buzRenk, taban: "middle" });
  ctx.restore();
}

function baslikMetni(d, bitti, sonucu) {
  if (bitti) {
    switch (sonucu) {
      case "allWater": return "Hepsi su";
      case "mixture": return "Su–buz karışımı: 0 °C";
      case "allIce": return "Hepsi buz";
      default: return "…";
    }
  }
  switch (d.evre) {
    case "warming": return "Su soğuyor, buz ısınıyor";
    case "melting": return "Buz eriyor";
    case "freezing": return "Su donuyor";
    case "merging": return "Sıcaklıklar eşitleniyor";
    default: return "Isı akışı yok";
  }
}

/** Damla: üstte sivri uç, altta daire. */
function damlaYolu(ctx, cx, cy, boyut) {
  const yaricap = boyut * 0.34, dcx = cx, dcy = cy + boyut * 0.16;
  ctx.beginPath();
  ctx.moveTo(cx, cy - boyut * 0.5);
  ctx.lineTo(cx - yaricap * 0.95, dcy - yaricap * 0.3);
  ctx.arc(dcx, dcy, yaricap, 198 * Math.PI / 180, -18 * Math.PI / 180, true);
  ctx.lineTo(cx, cy - boyut * 0.5);
  ctx.closePath();
}

function ustYazi(ctx, c) {
  let vurgu;
  switch (c.sonucu) {
    case "allWater": vurgu = c.suRenk; break;
    case "mixture": vurgu = c.karisimRenk; break;
    case "allIce": vurgu = c.buzRenk; break;
    default: vurgu = c.calisiyor ? c.isiRenk : c.ikincil;
  }
  const ix = 28, iy = 22;
  if (c.bitti && c.sonucu) {
    ctx.fillStyle = vurgu;
    if (c.sonucu === "allWater") { damlaYolu(ctx, ix, iy, 24); ctx.fill(); }
    else if (c.sonucu === "allIce") { yuvarlakDikdortgen(ctx, ix - 11, iy - 11, 22, 22, 4); ctx.fill(); }
    else {
      yuvarlakDikdortgen(ctx, ix - 15, iy - 6, 15, 15, 3); ctx.fill();
      damlaYolu(ctx, ix + 8, iy, 20); ctx.fill();
    }
  } else if (c.calisiyor) {
    ok(ctx, ix, iy + 10, ix, iy - 10, { renk: vurgu, kalinlik: 4, hale: false });
  }
  yazi(ctx, c.baslik, 52, 22, { boyut: 24, kalin: true, renk: vurgu, taban: "middle" });
  if (c.ayrinti) zenginYazi(ctx, c.ayrinti, 14, 54, { boyut: 20, kalin: false, renk: c.ink, taban: "middle" });
}

function kapCiz(ctx, c, lab) {
  const { s, d } = c;
  const cx = (KAP_SOL + KAP_SAG) / 2, icSol = KAP_SOL + DUVAR, icSag = KAP_SAG - DUVAR;
  const taban = KAP_ALT - TABAN;
  const toplam = s.su + s.buz, seviye = 0.42 + 0.30 * toplam / 1000;
  const derinlik = (taban - AGIZ) * seviye, yuzey = taban - derinlik;
  const dis = () => { ctx.beginPath(); ctx.roundRect(KAP_SOL, AGIZ, KAP_SAG - KAP_SOL, KAP_ALT - AGIZ, [3, 3, 12, 12]); };

  const boyutlu = lab?.ciz(ctx, g => model.karisim(g,icSol,icSag,AGIZ,taban,DUVAR,yuzey,c));
  if (!boyutlu) {
    // Gövde (köpük) ve boşluk.
    dis(); ctx.fillStyle = rgb(0.93, 0.89, 0.80); ctx.fill();
    ctx.fillStyle = rgb(0.98, 0.98, 0.97); ctx.fillRect(icSol, AGIZ, icSag - icSol, taban - AGIZ);

    // Su: sıcaklığa göre hafifçe kızarır.
    ctx.fillStyle = rgb(0.72, 0.84, 0.96); ctx.fillRect(icSol, yuzey, icSag - icSol, taban - yuzey);
    const sicaklik = sinir(d.su / 80, 0, 1);
    ctx.fillStyle = alfaRenk(c.isiRenk, 0.28 * sicaklik); ctx.fillRect(icSol, yuzey, icSag - icSol, taban - yuzey);
    ctx.beginPath(); ctx.moveTo(icSol, yuzey); ctx.lineTo(icSag, yuzey);
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2; ctx.stroke();

    // Yüzeyde yeni buz (su donarken): ince bir tabaka.
    const donan = Math.max(d.buzKutle - s.buz, 0);
    if (donan > 0.05) {
      const kalinlik = Math.min(2 + 40 * (donan / Math.max(s.su, 1)), 10);
      ctx.fillStyle = rgb(0.90, 0.97, 0.99); ctx.fillRect(icSol, yuzey, icSag - icSol, kalinlik);
      ctx.strokeStyle = alfaRenk(c.buzRenk, 0.8); ctx.lineWidth = 1.5; ctx.strokeRect(icSol, yuzey, icSag - icSol, kalinlik);
    }

    // Buz kalıpları: sayı sabit, kenar buz kütlesinin karekökü ile orantılı.
    const adet = c.kalipSayisi;
    if (adet > 0 && d.buzKutle > 0.05) {
      const kenar = Math.min(2.7 * Math.sqrt(d.buzKutle / adet), 34), aralik = kenar + 4;
      for (let i = 0; i < adet; i++) {
        const sira = Math.floor(i / 3), sutun = i % 3, satirda = Math.min(3, adet - 3 * sira);
        const x = cx + (sutun - (satirda - 1) / 2) * aralik, ust = yuzey - 0.4 * kenar - sira * kenar;
        const rx = x - kenar / 2;
        yuvarlakDikdortgen(ctx, rx, ust, kenar, kenar, Math.max(kenar * 0.12, 2));
        ctx.fillStyle = rgb(0.93, 0.98, 1.0); ctx.fill();
        // Suyun altındaki kısım (yalnız alt sıra) mavimsi.
        if (sira === 0) {
          ctx.fillStyle = alfaRenk(c.suRenk, 0.22);
          ctx.fillRect(rx + 1, yuzey, kenar - 2, Math.max(ust + kenar - yuzey - 1, 0));
        }
        yuvarlakDikdortgen(ctx, rx, ust, kenar, kenar, Math.max(kenar * 0.12, 2));
        ctx.strokeStyle = c.buzRenk; ctx.lineWidth = 2; ctx.stroke();
      }
    }
  }

  // Isı okları: sudan buza (yukarı); yalnızca ısı akışı sürerken.
  if (c.calisiyor && d.buzVar && d.akis > 0) {
    const kalin = 2.5 + 4 * d.akis, y1 = yuzey + 46, y0 = taban - 14;
    [-34, 0, 34].forEach((dx, i) => {
      const nabiz = 0.65 + 0.35 * Math.sin(2 * Math.PI * (d.t * 1.0 - i / 3));
      ok(ctx, cx + dx, y0, cx + dx, y1, { renk: alfaRenk(c.isiRenk, nabiz), kalinlik: kalin, hale: false });
    });
  }

  if (boyutlu) return;
  // Kabın ön kenarı.
  dis(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.stroke();
}

function termometreler(ctx, c) {
  const buzVar = c.s.buz > 0;
  const tuplar = [
    { x: 186, deger: c.suDeger, renk: c.suRenk, ad: "su", gorunur: true },
    { x: 226, deger: c.buzDeger, renk: c.buzRenk, ad: "buz", gorunur: buzVar },
  ];
  const seviye = (T) => TUP_ALT - sinir((T - TERM_EN_AZ) / (TERM_EN_COK - TERM_EN_AZ), 0, 1) * (TUP_ALT - TUP_UST);
  for (const tp of tuplar) {
    const opaklik = tp.gorunur ? 1 : 0.3;
    yuvarlakDikdortgen(ctx, tp.x - 6, TUP_UST, 12, TUP_ALT - TUP_UST, 6); ctx.fillStyle = rgb(1, 1, 1, 0.9 * opaklik); ctx.fill();
    if (tp.gorunur) {
      const ust = seviye(tp.deger);
      ctx.fillStyle = tp.renk; ctx.fillRect(tp.x - 3, ust, 6, TUP_ALT + 8 - ust);
      ctx.beginPath(); ctx.ellipse(tp.x, TUP_ALT + 9, 11, 11, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = alfaRenk(c.ink, opaklik); ctx.lineWidth = 2;
    yuvarlakDikdortgen(ctx, tp.x - 6, TUP_UST, 12, TUP_ALT - TUP_UST, 6); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(tp.x, TUP_ALT + 9, 11, 11, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.globalAlpha = opaklik;
    yazi(ctx, tp.ad, tp.x, TUP_ALT + 38, { boyut: 20, kalin: true, renk: tp.renk, hiza: "center", taban: "middle" });
    ctx.restore();
  }
  // 0 °C çentiği.
  const sifir = seviye(0);
  ctx.beginPath(); ctx.moveTo(174, sifir); ctx.lineTo(238, sifir);
  ctx.strokeStyle = c.izgara; ctx.lineWidth = 1.5;
  kesikli(ctx, [4, 4], () => ctx.stroke());
  yazi(ctx, "0°", 242, sifir, { boyut: 20, renk: c.ikincil, taban: "middle" });
}

function grafik(ctx, c) {
  const { s, d, r } = c;
  const buzVar = s.buz > 0;
  yuvarlakDikdortgen(ctx, KART.x, KART.y, KART.w, KART.h, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill();
  ctx.strokeStyle = alfaRenk(c.izgara, 0.6); ctx.lineWidth = 1.5; ctx.stroke();

  // Eksen aralığı: üst en sıcak başlangıç, alt en soğuk değer; 0 °C çizgisi eksene binmez.
  const ust = Math.max(s.suT, 5), alt = Math.min(s.buzT, r.sicaklik, 0);
  const yUst = ust + 0.04 * (ust - alt), yAlt = alt - 0.1 * Math.max(ust - alt, 10);
  const py = (T) => PLOT.y + PLOT.h - ((T - yAlt) / (yUst - yAlt)) * PLOT.h;
  const px = (p) => PLOT.x + p * PLOT.w;

  // Eksenler ve 0 °C çizgisi.
  ctx.beginPath(); ctx.moveTo(PLOT.x, PLOT.y); ctx.lineTo(PLOT.x, PLOT.y + PLOT.h); ctx.lineTo(PLOT.x + PLOT.w, PLOT.y + PLOT.h);
  ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.lineJoin = "miter"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(PLOT.x, py(0)); ctx.lineTo(PLOT.x + PLOT.w, py(0));
  ctx.strokeStyle = c.izgara; ctx.lineWidth = 1.5;
  kesikli(ctx, [6, 5], () => ctx.stroke());

  // Sayılar: en üst, 0 ve (varsa) en alt.
  const etiket = (v) => yazi(ctx, sayi(v, 0), PLOT.x - 6, py(v), { boyut: 20, renk: c.ikincil, hiza: "right", taban: "middle" });
  etiket(0);
  if (ust > 8) etiket(yuvarla(ust));
  if (alt < -4) etiket(yuvarla(alt));
  yazi(ctx, "°C", PLOT.x + 10, KART.y + 16, { boyut: 20, renk: c.ikincil, taban: "middle" });
  yazi(ctx, "zaman", PLOT.x + PLOT.w / 2, PLOT.y + PLOT.h + 26, { boyut: 20, renk: c.ikincil, hiza: "center", taban: "middle" });

  // Gösterge: su ve buz.
  const gy = KART.y + 18;
  ctx.fillStyle = c.suRenk; ctx.fillRect(382, gy - 2, 16, 4);
  yazi(ctx, "su", 402, gy, { boyut: 20, renk: c.ink, taban: "middle" });
  if (buzVar) {
    ctx.fillStyle = alfaRenk(c.buzRenk, 0.35); ctx.fillRect(430, gy - 4, 16, 8);
    yazi(ctx, "buz", 450, gy, { boyut: 20, renk: c.ink, taban: "middle" });
  }

  // Eğriler: şimdiye dek.
  const ilerleme = d.ilerleme, adim = Math.max(Math.floor(ilerleme * 100), 1);
  const suYol = [], buzYol = [];
  for (let k = 0; k <= adim; k++) {
    const p = ilerleme * k / adim, st = durumHesapla(s, p * CANLANDIRMA);
    suYol.push([px(p), py(st.su)]); buzYol.push([px(p), py(st.buz)]);
  }
  const simdi = durumHesapla(s, ilerleme * CANLANDIRMA);
  const ciz_ = (yol) => { ctx.beginPath(); yol.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); };
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (buzVar) { ciz_(buzYol); ctx.strokeStyle = alfaRenk(c.buzRenk, 0.35); ctx.lineWidth = 9; ctx.stroke(); }
  ciz_(suYol); ctx.strokeStyle = c.suRenk; ctx.lineWidth = 4; ctx.stroke();
  if (buzVar) { ctx.beginPath(); ctx.arc(px(ilerleme), py(simdi.buz), 5, 0, Math.PI * 2); ctx.fillStyle = c.buzRenk; ctx.fill(); }
  ctx.beginPath(); ctx.arc(px(ilerleme), py(simdi.su), 5, 0, Math.PI * 2); ctx.fillStyle = c.suRenk; ctx.fill();
}
