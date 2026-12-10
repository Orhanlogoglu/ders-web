// `fallGraphs` sahnesi (11. sınıf, Serbest Düşme): stroboskop fotoğrafı + hız–zaman, konum–zaman, ivme–zaman kartları.
// Swift: FizikKit/.../Animations/FallGraphs.swift (model) + FizikDers/.../Views/Animations/FallGraphsView.swift (çizim).
import { sayiTR, nicelikTR, RENK } from "../anim/cizim.js";
import {
  R, pencere, olc, yaz, satirYuksekligi, daire, cizgi, katman, katmanCarp, isik, golgeliTop, fotoZemin, kagitKarti,
  cetvel, haleliOk, duzOk, harita, yumusat, alfaRenk, yuvarlakDikdortgen,
} from "./_dusme.js";

// ---------- Model (FallGraphs.swift) ----------
const G = 10, ARALIK = 0.5, ARALIK_SAYISI = 6;
const DUSME_SURESI = ARALIK_SAYISI * ARALIK;
const zamanSinirla = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), DUSME_SURESI) : 0);
const dusulen = (t) => 0.5 * G * zamanSinirla(t) ** 2;
const hiz = (t) => G * zamanSinirla(t);
const ivme = () => G;
const DUSME_YOLU = dusulen(DUSME_SURESI), SON_HIZ = hiz(DUSME_SURESI);
const alanAlti = (t) => 0.5 * zamanSinirla(t) * hiz(t);
const GORUNTU_ZAMANLARI = Array.from({ length: ARALIK_SAYISI + 1 }, (_, i) => i * ARALIK);
const ARALIK_YOLLARI = Array.from({ length: ARALIK_SAYISI }, (_, i) => dusulen((i + 1) * ARALIK) - dusulen(i * ARALIK));
const EGIM_BASI = 1, EGIM_YATAY = 1, EGIM_DUSEY = hiz(EGIM_BASI + EGIM_YATAY) - hiz(EGIM_BASI);
const EGIM = (hiz(DUSME_SURESI) - hiz(0)) / DUSME_SURESI;

const ALAN_ONCE = 0.2, ALAN_YAZI_BAS = 3.25, ALAN_YAZI_SON = 3.8;
const YENIDEN_SURE = 0.6, ISARET_SURESI = 1.2, ISARET_BIR = 0.3, KONUM_DUSME_BAS = YENIDEN_SURE + ISARET_SURESI;
const OK_BAS = 0.3;

function durum(kare) {
  const saniye = (ad) => kare.ilerleme(ad) * (kare.fazlar.find((f) => f.name === ad)?.duration ?? 0);
  const belirme = pencere(kare.ilerleme("setup"), 0, 0.6);
  const birakildi = kare.basladi("drop");
  const dusmeZamani = birakildi ? Math.min(saniye("drop"), DUSME_SURESI) : 0;
  const goruntuler = birakildi ? GORUNTU_ZAMANLARI.filter((t) => t <= dusmeZamani + 1e-9).map((t) => ({ zaman: t, konum: dusulen(t), hiz: hiz(t) })) : [];
  const slope = kare.ilerleme("slope");
  const alan = saniye("area"), alanZamani = Math.min(Math.max(alan - ALAN_ONCE, 0), DUSME_SURESI);
  const konumBasladi = kare.basladi("position"), konum = saniye("position");
  const konumYerlesim = pencere(konum, 0, YENIDEN_SURE);
  const konumIsaretleri = Array.from({ length: ARALIK_SAYISI + 1 }, (_, k) => {
    const bas = YENIDEN_SURE + k * (ISARET_SURESI - ISARET_BIR) / ARALIK_SAYISI;
    return pencere(konum, bas, bas + ISARET_BIR);
  });
  const konumDusme = Math.min(Math.max(konum - KONUM_DUSME_BAS, 0), DUSME_SURESI);
  const ivmeBasladi = kare.basladi("acceleration"), ivmeS = saniye("acceleration");
  const ivmeYerlesim = pencere(ivmeS, 0, YENIDEN_SURE);
  const ivmeDusme = Math.min(Math.max(ivmeS - YENIDEN_SURE, 0), DUSME_SURESI);

  const yeniden = (yerlesim, sn, dus, grafik) => {
    if (yerlesim < 0.5) return { zaman: DUSME_SURESI, gorunurluk: 1 - 2 * yerlesim, izleyen: null };
    const dusuyor = sn >= 0 && dus < DUSME_SURESI;
    return { zaman: sn >= 0 ? dus : 0, gorunurluk: Math.min(2 * yerlesim - 1, 1), izleyen: dusuyor ? grafik : null };
  };
  let top = { zaman: dusmeZamani, gorunurluk: belirme, izleyen: null };
  if (birakildi) { top.gorunurluk = 1; if (dusmeZamani < DUSME_SURESI) top.izleyen = "hiz"; }
  if (konumBasladi) top = yeniden(konumYerlesim, konum - KONUM_DUSME_BAS, konumDusme, "konum");
  if (ivmeBasladi) top = yeniden(ivmeYerlesim, ivmeS - YENIDEN_SURE, ivmeDusme, "ivme");
  top.konum = dusulen(top.zaman); top.hiz = hiz(top.zaman);

  return {
    belirme, top, goruntuler, hizZamani: dusmeZamani,
    egimUcgen: pencere(slope, 0, 0.45), egimYazi: pencere(slope, 0.35, 0.65), egimKutu: pencere(slope, 0.6, 0.95),
    alanZamani, alanDegeri: alanAlti(alanZamani), alanYazisi: pencere(alan, ALAN_YAZI_BAS, ALAN_YAZI_SON),
    konumYerlesim, konumIsaretleri, konumZamani: konumBasladi ? konumDusme : 0,
    ivmeYerlesim, ivmeZamani: ivmeBasladi ? ivmeDusme : 0, ivmeOku: pencere(ivmeS, OK_BAS, YENIDEN_SURE),
  };
}

// ---------- Çizim (FallGraphsView.swift) ----------
const TOP = "#F28A2A", PARLAMA = "#FFD9A8", PARLAMA_OP = 0.55, OK_HALESI = "rgba(12,14,18,0.8)";
const BASLIK = "rgba(255,255,255,0.72)", CETVEL_YAZI = "rgba(255,255,255,0.8)";
const KONUM = RENK.hareketKuvvet, FOTO_KONUM = "#8E89FD", FOTO_IVME = "#FFA94D", FOTO_KONUM_YAZI = "#B1ADFF";
const RENKLER = { hiz: R.hiz, konum: KONUM, ivme: R.ivme };
const AG = { duz: 500, etiket: 700, eksen: 600 };

const PANEL_ARA = 12, KART_PAY = 8, KART_ARA = 6, PANEL_PAYI = 0.3, PANEL_FAZLA = 60;
const FOTO_UST = 10, FOTO_SOL = 12, FOTO_SAG = 10, FOTO_ALT = 8, BASLIK_ARA = 14;
const CETVEL_GEN = 22, CETVEL_TASMA = 8, CETVEL_ARA = 6, YAZI_TOP = 10;
const GORUNTU_ARA = 1.5, EN_AZ_YARICAP = 3, EN_COK_YARICAP = 6.5, PARLAMA_KATI = 2.6;
const IVME_BOYU = 30, IVME_KALDIR = 0.3, IVME_ALT = 4, TOP_OK_ARA = 6, OK_AYRAC_ARA = 8;
const BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, AYRAC_CENTIK = 8, AYRAC_KALINLIK = 2.5, AYRAC_YAZI_ARA = 4;
const FLAS_SONME = 0.35, HAYALET_OP = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;
const KART_YAN = 14, KART_SAG = 16, KART_UST = 4, KART_ALT = 13, TIK_ARA = 13, ZAMAN_TIK_ARA = 6, EKSEN_TASMA = 12, KAGIT_HUCRE = 12;
const GRAFIK_KALINLIK = 4.5, GRAFIK_TOP = 6.5, SIMDI_NOKTA = 7, ALAN_YAZI_ZAMANI = 2.3, ALAN_YAZI_YUKSEKLIK = 0.27, EGRI_PARCA = 60;

const BASLIK_METNI = "Görüntüler " + nicelikTR(ARALIK, "s", 1) + " arayla";
const aralik = (bas, son, adim) => { const l = []; for (let v = bas; v <= son + 1e-9; v += adim) l.push(v); return l; };
const CETVEL_CIZGILERI = aralik(0, DUSME_YOLU, 5).map((m) => ({ m, major: Math.round(m / 5) % 3 === 0 }));
const CETVEL_ETIKETLERI = aralik(0, DUSME_YOLU, 15).map((m) => ({ m, metin: Math.abs(m - DUSME_YOLU) < 1e-9 ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
const MESAFE = nicelikTR(alanAlti(DUSME_SURESI), "m", 0);
const EGIM_ZAMAN = nicelikTR(EGIM_YATAY, "s", 0), EGIM_HIZ = nicelikTR(EGIM_DUSEY, "m/s", 0);
const EGIM_SATIRLARI = ["eğim = *g*", "= " + nicelikTR(EGIM, "m/s²", 0)];
const ZAMAN_TIKLERI = aralik(1, DUSME_SURESI, 1).map((v) => ({ v, metin: sayiTR(v, 0) }));
const tikler = (adim, ust, serit) => aralik(adim, ust, adim).map((v) => ({ v, metin: sayiTR(v, 0), seritte: Math.abs(v - serit) < 1e-9 }));
const EKSENLER = {
  hiz: { grafik: "hiz", baslik: "*v* (m/s)", enBuyuk: SON_HIZ, tikler: tikler(10, SON_HIZ, SON_HIZ) },
  konum: { grafik: "konum", baslik: "*y* (m)", enBuyuk: DUSME_YOLU, tikler: tikler(15, DUSME_YOLU, DUSME_YOLU) },
  ivme: { grafik: "ivme", baslik: "*a* (m/s²)", enBuyuk: G * 1.25, tikler: tikler(5, G, G) },
};
const deger = (grafik, t) => (grafik === "hiz" ? hiz(t) : grafik === "konum" ? dusulen(t) : ivme(t));

const karistir = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t });

function kareliIzgara(ctx, m, eksen) {
  const r = m.rect;
  const kucuk = (adim) => (adim > 1 ? adim / Math.max(2, Math.round(adim / KAGIT_HUCRE)) : Math.max(adim, 1));
  const valueStep = eksen.tikler[0]?.v ?? eksen.enBuyuk;
  const zamanAdim = kucuk(m.sx(1) - m.sx(0)), yukAdim = kucuk(m.sy(0) - m.sy(valueStep));
  ctx.save();
  ctx.beginPath();
  for (let x = r.x; x <= r.x + r.w + 0.5; x += zamanAdim) { ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); }
  for (let y = r.y + r.h; y >= r.y - 0.5; y -= yukAdim) { ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of ZAMAN_TIKLERI) { ctx.moveTo(m.sx(t.v), r.y); ctx.lineTo(m.sx(t.v), r.y + r.h); }
  for (const t of eksen.tikler) { ctx.moveTo(r.x, m.sy(t.v)); ctx.lineTo(r.x + r.w, m.sy(t.v)); }
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

function egim(ctx, m, d, detay) {
  const t0 = EGIM_BASI, t1 = EGIM_BASI + EGIM_YATAY, v0 = hiz(t0), v1 = hiz(t1);
  const bacak = yumusat(d.egimUcgen) * detay;
  if (bacak > 0) {
    const nk = [m.p(t0, v0)];
    if (bacak <= 0.5) nk.push(m.p(t0 + (t1 - t0) * bacak * 2, v0));
    else { nk.push(m.p(t1, v0)); nk.push(m.p(t1, v0 + (v1 - v0) * (bacak - 0.5) * 2)); }
    cizgi(ctx, nk, R.ivme, 3);
  }
  const yazi = yumusat(d.egimYazi) * detay;
  if (yazi > 0) katmanCarp(ctx, yazi, () => {
    yaz(ctx, EGIM_ZAMAN, m.sx((t0 + t1) / 2), m.sy(v0) + 4, { ag: AG.etiket, renk: R.ivme, capa: "top" });
    yaz(ctx, EGIM_HIZ, m.sx(t1) + 8, m.sy((v0 + v1) / 2), { ag: AG.etiket, renk: R.ivme, capa: "leading" });
  });
  const kutu = yumusat(d.egimKutu) * detay;
  if (kutu > 0) katmanCarp(ctx, kutu, () => {
    const px = 10, py = 5, sy = satirYuksekligi();
    const gen = Math.max(...EGIM_SATIRLARI.map((s) => olc(ctx, s, AG.etiket))) + 2 * px, yuk = sy * EGIM_SATIRLARI.length + 2 * py;
    const x = m.rect.x + 6, y = m.rect.y + 6;
    yuvarlakDikdortgen(ctx, x, y, gen, yuk, 10);
    ctx.fillStyle = R.hale; ctx.fill(); ctx.strokeStyle = alfaRenk(R.ivme, 0.45); ctx.lineWidth = 1; ctx.stroke();
    EGIM_SATIRLARI.forEach((s, i) => yaz(ctx, s, x + px, y + py + i * sy, { ag: AG.etiket, renk: R.ivme, capa: "topLeading" }));
  });
}

function kart(ctx, eksen, k, bak, tikGen, d) {
  if (!(bak.opaklik > 0)) return;
  const sy = satirYuksekligi();
  ctx.save(); ctx.globalAlpha = bak.opaklik;
  kagitKarti(ctx, k.x, k.y, k.w, k.h);
  const baslikYuk = sy, tikYuk = sy;
  const plotSol = k.x + KART_YAN + tikGen + TIK_ARA, plotSag = k.x + k.w - KART_SAG;
  const plotUst = k.y + KART_UST + baslikYuk + KART_UST, plotAlt = k.y + k.h - KART_ALT - (tikYuk + ZAMAN_TIK_ARA) * bak.zamanSatiri;
  const plot = { x: plotSol, y: plotUst, w: Math.max(plotSag - plotSol, 40), h: Math.max(plotAlt - plotUst, 20) };
  const m = harita(plot, 0, DUSME_SURESI, 0, eksen.enBuyuk);
  const renk = RENKLER[eksen.grafik];
  kareliIzgara(ctx, m, eksen);

  // Alan (hız–zaman)
  if (eksen.grafik === "hiz" && d.alanZamani > 0) {
    const kenar = d.alanZamani;
    ctx.beginPath(); ctx.moveTo(...m.p(0, 0)); ctx.lineTo(...m.p(kenar, hiz(kenar))); ctx.lineTo(...m.p(kenar, 0)); ctx.closePath();
    ctx.fillStyle = alfaRenk(KONUM, 0.2); ctx.fill();
    if (kenar < DUSME_SURESI) cizgi(ctx, [m.p(kenar, 0), m.p(kenar, hiz(kenar))], alfaRenk(KONUM, 0.7), 2);
  }

  // Eksenler
  const [ox, oy] = m.p(0, 0);
  katmanCarp(ctx, bak.eksen, () => {
    duzOk(ctx, ox, oy, ox, plot.y - EKSEN_TASMA, R.mürekkep, 2.5);
    duzOk(ctx, ox, oy, plot.x + plot.w + EKSEN_TASMA, oy, R.mürekkep, 2.5);
    yaz(ctx, "0", ox - TIK_ARA, oy, { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
    for (const t of eksen.tikler) {
      const g = t.seritte ? 1 : bak.detay;
      if (!(g > 0)) continue;
      katmanCarp(ctx, g, () => yaz(ctx, t.metin, ox - TIK_ARA, m.sy(t.v), { ag: AG.duz, renk: R.ikincil, capa: "trailing" }));
    }
    if (bak.zamanYazi > 0) katmanCarp(ctx, bak.zamanYazi, () => {
      for (const t of ZAMAN_TIKLERI) yaz(ctx, t.metin, m.sx(t.v), oy + ZAMAN_TIK_ARA, { ag: AG.duz, renk: R.ikincil, capa: "top" });
      yaz(ctx, "*t* (s)", plot.x + plot.w + 6, oy - 6, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomTrailing" });
    });
    yaz(ctx, eksen.baslik, plot.x + 10, plot.y - KART_UST, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomLeading" });
  });
  if (bak.isaret > 0) katmanCarp(ctx, bak.isaret, () =>
    yaz(ctx, "aşağı +", plot.x + plot.w - 12, plot.y - KART_UST, { ag: AG.eksen, renk: R.ikincil, capa: "bottomTrailing" }));

  if (eksen.grafik === "hiz") {
    egim(ctx, m, d, bak.detay);
    const g = yumusat(d.alanYazisi);
    if (g > 0) katmanCarp(ctx, g, () =>
      yaz(ctx, MESAFE, m.sx(ALAN_YAZI_ZAMANI), oy - plot.h * ALAN_YAZI_YUKSEKLIK, { ag: AG.etiket, renk: KONUM, capa: "center" }));
  }

  // Eğri
  const cizilen = { hiz: d.hizZamani, konum: d.konumZamani, ivme: d.ivmeZamani }[eksen.grafik];
  if (cizilen > 0) {
    const nk = [m.p(0, deger(eksen.grafik, 0))];
    if (eksen.grafik === "konum") {
      const sayi = Math.max(Math.ceil(EGRI_PARCA * cizilen / DUSME_SURESI), 1);
      for (let i = 1; i <= sayi; i++) { const t = cizilen * i / sayi; nk.push(m.p(t, deger("konum", t))); }
    } else nk.push(m.p(cizilen, deger(eksen.grafik, cizilen)));
    cizgi(ctx, nk, renk, GRAFIK_KALINLIK);
  }

  // Görüntülerin anları
  let noktalar = [];
  if (eksen.grafik === "hiz") noktalar = d.goruntuler.map((g) => ({ zaman: g.zaman, g: 1 }));
  else if (eksen.grafik === "konum") GORUNTU_ZAMANLARI.forEach((t, i) => { if (d.konumIsaretleri[i] > 0) noktalar.push({ zaman: t, g: yumusat(d.konumIsaretleri[i]) }); });
  else if (d.ivmeZamani > 0) noktalar = GORUNTU_ZAMANLARI.filter((t) => t <= d.ivmeZamani + 1e-9).map((t) => ({ zaman: t, g: 1 }));
  for (const n of noktalar) {
    const [cx, cy] = m.p(n.zaman, deger(eksen.grafik, n.zaman)), boy = GRAFIK_TOP * (0.6 + 0.4 * n.g);
    katmanCarp(ctx, n.g, () => { daire(ctx, cx, cy, boy + 1.5, R.hale); golgeliTop(ctx, cx, cy, boy, TOP); });
  }
  // Şimdiki an
  if (d.top.izleyen != null) {
    const [cx, cy] = m.p(d.top.zaman, deger(eksen.grafik, d.top.zaman));
    daire(ctx, cx, cy, SIMDI_NOKTA + 1.5, R.hale); daire(ctx, cx, cy, SIMDI_NOKTA, renk);
  }
  ctx.restore();
}

function kartlar(ctx, bolge, d, tikGen) {
  const belirme = yumusat(d.belirme), sy = satirYuksekligi();
  const zamanSatiri = sy + ZAMAN_TIK_ARA;
  const serit = Math.max((bolge.h - 2 * KART_ARA - zamanSatiri) / 3, 1);
  const hizSeridi = { x: bolge.x, y: bolge.y, w: bolge.w, h: serit };
  const konumUst = bolge.y + serit + KART_ARA;
  const konumBuyuk = { x: bolge.x, y: konumUst, w: bolge.w, h: bolge.y + bolge.h - konumUst };
  const konumSeridi = { x: bolge.x, y: konumUst, w: bolge.w, h: serit };
  const ivmeUst = konumUst + serit + KART_ARA;
  const ivmeSeridi = { x: bolge.x, y: ivmeUst, w: bolge.w, h: bolge.y + bolge.h - ivmeUst };
  const asama = (k) => ({ detay: 1 - yumusat(pencere(k, 0, 0.35)), kuc: yumusat(pencere(k, 0.15, 0.75)), goster: yumusat(pencere(k, 0.5, 1)) });
  const konuma = asama(d.konumYerlesim), ivmeye = asama(d.ivmeYerlesim);

  if (ivmeye.goster > 0) kart(ctx, EKSENLER.ivme, ivmeSeridi, { detay: 0, zamanYazi: 1, zamanSatiri: 1, isaret: 1, eksen: 1, opaklik: ivmeye.goster }, tikGen, d);
  if (konuma.goster > 0) {
    const dd = ivmeye.detay;
    kart(ctx, EKSENLER.konum, karistir(konumBuyuk, konumSeridi, ivmeye.kuc),
      { detay: dd, zamanYazi: dd, zamanSatiri: 1 - ivmeye.kuc, isaret: dd, eksen: 1, opaklik: konuma.goster }, tikGen, d);
  }
  const dd = konuma.detay;
  kart(ctx, EKSENLER.hiz, karistir(bolge, hizSeridi, konuma.kuc),
    { detay: dd, zamanYazi: dd, zamanSatiri: 1 - konuma.kuc, isaret: dd * belirme, eksen: belirme, opaklik: 1 }, tikGen, d);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), belirme = yumusat(d.belirme), sy = satirYuksekligi();

  // Düşey ölçek
  const baslikY = FOTO_UST + sy + BASLIK_ARA;
  const etiketle = h - FOTO_ALT - sy / 2 - baslikY, okla = h - IVME_ALT - IVME_BOYU * (1 - IVME_KALDIR) - baslikY;
  const olcek = Math.max(Math.min(etiketle, okla), 1) / DUSME_YOLU;
  const ekranY = (m) => baslikY + m * olcek;
  const yaricap = Math.min(Math.max((ARALIK_YOLLARI[1] * olcek - GORUNTU_ARA) / 2, EN_AZ_YARICAP), EN_COK_YARICAP);

  // Yatay yerleşim
  const cetvelYaziGen = Math.max(...CETVEL_ETIKETLERI.map((e) => olc(ctx, e.metin, AG.duz)));
  const mesafeGen = olc(ctx, MESAFE, AG.etiket), baslikGen = olc(ctx, BASLIK_METNI, AG.duz);
  const sol = FOTO_SOL + CETVEL_GEN + CETVEL_ARA + cetvelYaziGen + YAZI_TOP + 2 * yaricap;
  const sag = TOP_OK_ARA + 2 * BAS_YARI + HALE_PAYI + OK_AYRAC_ARA + AYRAC_CENTIK + AYRAC_YAZI_ARA + mesafeGen;
  const icerik = sol + sag + FOTO_SAG, gerek = Math.max(icerik, FOTO_SOL + baslikGen + FOTO_SAG);
  const pay = (w - PANEL_ARA - KART_PAY) * PANEL_PAYI;
  const panelGen = Math.min(Math.max(gerek, pay), gerek + PANEL_FAZLA), bosluk = panelGen - icerik;
  const cetvelX = FOTO_SOL, cetvelYaziX = cetvelX + CETVEL_GEN + CETVEL_ARA;
  const topX = cetvelYaziX + cetvelYaziGen + YAZI_TOP + bosluk * 0.4 + yaricap;
  const okX = topX + yaricap + TOP_OK_ARA + BAS_YARI;
  const ayracX = okX + BAS_YARI + HALE_PAYI + OK_AYRAC_ARA + bosluk * 0.6;

  fotoZemin(ctx, 0, 0, panelGen, h);

  // Kartlar
  const tikGen = Math.max(...Object.values(EKSENLER).flatMap((e) => [...e.tikler.map((t) => t.metin), "0"]).map((s) => olc(ctx, s, AG.duz)));
  kartlar(ctx, { x: panelGen + PANEL_ARA, y: KART_PAY, w: Math.max(w - panelGen - PANEL_ARA - KART_PAY, 1), h: Math.max(h - 2 * KART_PAY, 1) }, d, tikGen);

  // Fotoğraf: başlık, cetvel
  katman(ctx, belirme, () => {
    yaz(ctx, BASLIK_METNI, cetvelX + 2, FOTO_UST, { ag: AG.duz, renk: BASLIK, capa: "topLeading" });
    cetvel(ctx, cetvelX, ekranY(0) - CETVEL_TASMA, CETVEL_GEN, ekranY(DUSME_YOLU) - ekranY(0) + 2 * CETVEL_TASMA, CETVEL_CIZGILERI.map((c) => ({ y: ekranY(c.m), major: c.major })));
    for (const e of CETVEL_ETIKETLERI) yaz(ctx, e.metin, cetvelYaziX, ekranY(e.m), { ag: AG.duz, renk: CETVEL_YAZI, capa: "leading" });
  });

  // Ayraç
  if (d.alanZamani > 0) {
    const alt = ekranY(d.alanDegeri);
    cizgi(ctx, [[ayracX + AYRAC_CENTIK, ekranY(0)], [ayracX, ekranY(0)], [ayracX, alt], [ayracX + AYRAC_CENTIK, alt]], FOTO_KONUM, AYRAC_KALINLIK);
  }
  const mesafeG = yumusat(d.alanYazisi);
  if (mesafeG > 0) katman(ctx, mesafeG, () => yaz(ctx, MESAFE, ayracX + AYRAC_CENTIK + AYRAC_YAZI_ARA, ekranY(DUSME_YOLU / 2), { ag: AG.etiket, renk: FOTO_KONUM_YAZI, capa: "leading" }));

  // Görüntüler ve top
  const top = d.top, dusuyor = top.izleyen === "hiz", hayaletler = [];
  d.goruntuler.forEach((g, k) => {
    const yas = top.zaman - g.zaman;
    if (dusuyor && yas < 1e-6) return;
    let flas = dusuyor ? Math.max(0, 1 - yas / FLAS_SONME) : 0;
    if (k < d.konumIsaretleri.length) { const i = d.konumIsaretleri[k]; if (i > 0 && i < 1) flas = Math.max(flas, Math.sin(Math.PI * i)); }
    hayaletler.push({ x: topX, y: ekranY(g.konum), flas });
  });
  const topY = ekranY(top.konum), gorunur = yumusat(top.gorunurluk);
  for (const g of hayaletler) isik(ctx, g.x, g.y, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * g.flas));
  if (gorunur > 0) isik(ctx, topX, topY, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP * gorunur);
  ctx.save(); ctx.filter = `blur(${HAYALET_BULANIK}px)`;
  for (const g of hayaletler) golgeliTop(ctx, g.x, g.y, yaricap, TOP, HAYALET_OP + (1 - HAYALET_OP) * g.flas);
  ctx.restore();
  if (gorunur > 0) golgeliTop(ctx, topX, topY, yaricap, TOP, gorunur);

  // İvme oku
  const okG = yumusat(d.ivmeOku) * gorunur;
  if (okG > 0) katman(ctx, okG, () => haleliOk(ctx, okX, topY - IVME_BOYU * IVME_KALDIR, okX, topY + IVME_BOYU * (1 - IVME_KALDIR), FOTO_IVME, OK_HALESI));
}

// Sınama için (konsol)
export const model = { dusulen, hiz, alanAlti, ARALIK_YOLLARI, durum };
