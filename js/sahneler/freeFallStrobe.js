// `freeFallStrobe` sahnesi (11. sınıf, Serbest Düşme): stroboskop fotoğrafı + hız–zaman grafiği.
// Swift: FizikKit/.../Animations/FreeFallStrobe.swift (model) + FizikDers/.../Views/Animations/FreeFallStrobeView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import {
  R, pencere, sirala, olc, yaz, satirYuksekligi, daire, cizgi, katman, isik, golgeliTop, fotoZemin, kagitKarti,
  cetvel, haleliOk, duzOk, harita, yay, yumusat, alfaRenk, yuvarlakDikdortgen,
} from "./_dusme.js";

// ---------- Model (FreeFallStrobe.swift) ----------
const G = 10, ARALIK = 1, ARALIK_SAYISI = 4;
const DUSME_SURESI = ARALIK_SAYISI * ARALIK, DUSME_YOLU = 0.5 * G * DUSME_SURESI ** 2, EN_BUYUK_HIZ = G * DUSME_SURESI;
const zamanSinirla = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), DUSME_SURESI) : 0);
const dusulen = (t) => 0.5 * G * zamanSinirla(t) ** 2;
const hiz = (t) => G * zamanSinirla(t);
const FLAS_ZAMANLARI = Array.from({ length: ARALIK_SAYISI + 1 }, (_, i) => i * ARALIK);
const aralikYollari = Array.from({ length: ARALIK_SAYISI }, (_, i) => dusulen((i + 1) * ARALIK) - dusulen(i * ARALIK));
const oranlar = aralikYollari.map((d) => (aralikYollari[0] > 0 ? d / aralikYollari[0] : 0));

function durum(kare) {
  const birakildi = kare.basladi("drop");
  const zaman = birakildi ? kare.ilerleme("drop") * DUSME_SURESI : 0;
  const goruntuler = birakildi ? FLAS_ZAMANLARI.filter((t) => t <= zaman + 1e-9).map((t) => ({ zaman: t, dusulen: dusulen(t), hiz: hiz(t) })) : [];
  const velocity = kare.ilerleme("velocity"), slope = kare.ilerleme("slope"), distances = kare.ilerleme("distances"), ratio = kare.ilerleme("ratio");
  const n = ARALIK_SAYISI, dizi = (f) => Array.from({ length: n }, (_, i) => f(i));
  return {
    zaman, dusulen: dusulen(zaman), hiz: hiz(zaman), birakildi,
    belirme: pencere(kare.ilerleme("setup"), 0, 0.6), goruntuler,
    oklar: dizi((i) => sirala(velocity, i, n, 0.4)),
    basamaklar: dizi((i) => sirala(slope, i, n, 0.3, 0.7)),
    egimYazisi: pencere(slope, 0.6, 1),
    ayraclar: dizi((i) => sirala(distances, i, n, 0.4)),
    oranlar: dizi((i) => sirala(ratio, i, n, 0.3, 0.6)),
    oranSatiri: pencere(ratio, 0.5, 1),
  };
}

// ---------- Çizim (FreeFallStrobeView.swift) ----------
const TOP = "#F28A2A", PARLAMA = "#FFD9A8", PARLAMA_OP = 0.55, HIZ_YAZI = "#8CC4FF";
const OK_HALESI = "rgba(12,14,18,0.8)", BASLIK = "rgba(255,255,255,0.72)", CETVEL_YAZI = "rgba(255,255,255,0.8)";
const AYRAC = "rgb(199,199,199)", YOL_YAZI = "rgba(255,255,255,0.92)", ORAN_YAZI = "#FFD28A";
const ORAN_KUTU = "rgba(255,255,255,0.14)", ORAN_KENAR = "rgba(255,255,255,0.35)";

const PANEL_ARA = 12, KART_PAY = 8, PANEL_PAYI = 0.53, PANEL_FAZLA = 90;
const FOTO_UST = 12, FOTO_SOL = 14, FOTO_SAG = 13, FOTO_ALT = 18, BASLIK_ARA = 16;
const CETVEL_GEN = 22, CETVEL_TASMA = 8, GORUNTU_ARA = 4, EN_AZ_YARICAP = 6, EN_COK_YARICAP = 13, PARLAMA_KATI = 2.6;
const OK_ZAMANI = 0.4, FLAS_SONME = 0.35, HAYALET_OP = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6, AYRAC_CENTIK = 8;
const KART_YAN = 17, KART_UST = 4, KART_ALT = 12, TIK_ARA = 8, EKSEN_TASMA = 12, KAGIT_HUCRE = 12, GRAFIK_KALINLIK = 4.5, GRAFIK_TOP = 6.5;

const BASLIK_METNI = "Görüntüler " + nicelikTR(ARALIK, "s", 0) + " arayla";
const HIZLAR = FLAS_ZAMANLARI.slice(1).map((t) => nicelikTR(hiz(t), "m/s", 0));
const YOLLAR = aralikYollari.map((d) => nicelikTR(d, "m", 0));
const katOlarak = (v, adim) => Math.abs(v / adim - Math.round(v / adim)) < 1e-9;
const ISARETLER = []; for (let m = 0; m <= DUSME_YOLU + 1e-9; m += 5) ISARETLER.push(m);
const CETVEL_CIZGILERI = ISARETLER.map((m) => ({ m, major: katOlarak(m, 10) }));
const CETVEL_ETIKETLERI = (() => {
  const l = ISARETLER.filter((m) => katOlarak(m, 20)), son = l[l.length - 1] ?? 0;
  return l.map((m) => ({ m, metin: m === son ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
})();
const ORAN_PARCALARI = oranlar.map((o, i) => (i === 0 ? sayiTR(o, 0) : " : " + sayiTR(o, 0)));
const ORAN_SIKI = oranlar.map((o, i) => (i === 0 ? sayiTR(o, 0) : ":" + sayiTR(o, 0)));
const ZAMAN_TIKLERI = FLAS_ZAMANLARI.map((t) => ({ v: t, metin: sayiTR(t, 0) }));
const HIZ_TIKLERI = FLAS_ZAMANLARI.map((t) => ({ v: hiz(t), metin: sayiTR(hiz(t), 0) }));
const ADIM_ZAMAN = nicelikTR(ARALIK, "s", 0), ADIM_HIZ = nicelikTR(G * ARALIK, "m/s", 0);
const EGIM_SATIRLARI = ["eğim = *g*", "= " + nicelikTR(G, "m/s²", 0)];

const AG = { duz: 500, etiket: 700, eksen: 600, oran: 800 };

function kareliIzgara(ctx, m) {
  const r = m.rect;
  const ince = (aralik, aralikPx) => {
    if (!(aralikPx > 1)) return [];
    const adim = aralikPx / Math.max(2, Math.round(aralikPx / KAGIT_HUCRE)), sayi = Math.round(aralik / adim);
    return Array.from({ length: Math.max(sayi, 0) + 1 }, (_, k) => k * adim);
  };
  const zamanAdim = m.sx(ARALIK) - m.sx(0), hizAdim = m.sy(0) - m.sy(G * ARALIK);
  ctx.save();
  ctx.beginPath();
  for (const dx of ince(r.w, zamanAdim)) { ctx.moveTo(r.x + dx, r.y); ctx.lineTo(r.x + dx, r.y + r.h); }
  for (const dy of ince(r.h, hizAdim)) { ctx.moveTo(r.x, r.y + r.h - dy); ctx.lineTo(r.x + r.w, r.y + r.h - dy); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of ZAMAN_TIKLERI) if (t.v !== 0) { ctx.moveTo(m.sx(t.v), r.y); ctx.lineTo(m.sx(t.v), r.y + r.h); }
  for (const t of HIZ_TIKLERI) if (t.v !== 0) { ctx.moveTo(r.x, m.sy(t.v)); ctx.lineTo(r.x + r.w, m.sy(t.v)); }
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

function eksenler(ctx, m) {
  const r = m.rect, [ox, oy] = m.p(0, 0);
  duzOk(ctx, ox, oy, r.x + r.w + EKSEN_TASMA, oy, R.mürekkep, 2.5);
  duzOk(ctx, ox, oy, ox, r.y - EKSEN_TASMA, R.mürekkep, 2.5);
  for (const t of ZAMAN_TIKLERI) if (t.v !== 0) yaz(ctx, t.metin, m.sx(t.v), oy + 6, { ag: AG.duz, renk: R.ikincil, capa: "top" });
  for (const t of HIZ_TIKLERI) if (t.v !== 0) yaz(ctx, t.metin, ox - TIK_ARA, m.sy(t.v), { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
  yaz(ctx, "0", ox - TIK_ARA, oy + 6, { ag: AG.duz, renk: R.ikincil, capa: "topTrailing" });
  yaz(ctx, "*v* (m/s)", ox + 10, r.y - KART_UST, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomLeading" });
  yaz(ctx, "*t* (s)", r.x + r.w + 6, oy - 6, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomTrailing" });
}

function basamaklar(ctx, m, degerler) {
  const yuk = G * ARALIK;
  degerler.forEach((ham, k) => {
    const g = yumusat(ham);
    if (!(g > 0)) return;
    const t0 = k * ARALIK, v0 = k * yuk, nk = [m.p(t0, v0)];
    if (g <= 0.5) nk.push(m.p(t0 + ARALIK * g * 2, v0));
    else { nk.push(m.p(t0 + ARALIK, v0)); nk.push(m.p(t0 + ARALIK, v0 + yuk * (g - 0.5) * 2)); }
    cizgi(ctx, nk, R.ivme, 3);
  });
}

function egimKutusu(ctx, m) {
  const px = 10, py = 5, ag = AG.etiket, sy = satirYuksekligi();
  const gen = Math.max(...EGIM_SATIRLARI.map((s) => olc(ctx, s, ag))) + 2 * px, yuk = sy * EGIM_SATIRLARI.length + 2 * py;
  yuvarlakDikdortgen(ctx, m.rect.x + 6, m.rect.y + 6, gen, yuk, 10);
  ctx.fillStyle = R.hale; ctx.fill();
  ctx.strokeStyle = alfaRenk(R.ivme, 0.45); ctx.lineWidth = 1; ctx.stroke();
  EGIM_SATIRLARI.forEach((s, i) => yaz(ctx, s, m.rect.x + 6 + px, m.rect.y + 6 + py + i * sy, { ag, renk: R.ivme, capa: "topLeading" }));
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), n = ARALIK_SAYISI, belirme = yumusat(d.belirme), sy = satirYuksekligi();

  // Düşey ölçek (fotoğraf)
  const baslikY = FOTO_UST + sy + BASLIK_ARA, kolonAlt = h - FOTO_ALT;
  const derinlik = DUSME_YOLU + EN_BUYUK_HIZ * OK_ZAMANI;
  const olcek = Math.max(kolonAlt - baslikY, 1) / derinlik;
  const ekranY = (dus) => baslikY + dus * olcek;
  const ilkAralik = aralikYollari[0] * olcek;
  const yaricap = Math.min(Math.max((ilkAralik - GORUNTU_ARA) / 2, EN_AZ_YARICAP), EN_COK_YARICAP);
  const gY = FLAS_ZAMANLARI.map((t) => ekranY(dusulen(t)));
  const okBoyu = FLAS_ZAMANLARI.slice(1).map((t) => hiz(t) * OK_ZAMANI * olcek);

  // Yatay yerleşim
  const cetvelYaziGen = Math.max(...CETVEL_ETIKETLERI.map((e) => olc(ctx, e.metin, AG.duz)));
  const hizGen = Math.max(...HIZLAR.map((s) => olc(ctx, s, AG.etiket)), olc(ctx, "*v*₀ = 0", AG.etiket));
  const yolGen = Math.max(...YOLLAR.map((s) => olc(ctx, s, AG.etiket)));
  const aCetvelYazi = 8, aYaziTop = 10, aTopOk = 12, aOkHiz = 14, aHizAyrac = 16, aAyracYol = 4;
  const icerik = FOTO_SOL + CETVEL_GEN + aCetvelYazi + cetvelYaziGen + aYaziTop + 2 * yaricap + aTopOk + aOkHiz + hizGen + aHizAyrac + AYRAC_CENTIK + aAyracYol + yolGen + FOTO_SAG;
  const pay = (w - PANEL_ARA - KART_PAY) * PANEL_PAYI;
  const panelGen = Math.min(Math.max(icerik, pay), icerik + PANEL_FAZLA), bosluk = panelGen - icerik;
  const cetvelX = FOTO_SOL + bosluk * 0.25, cetvelYaziX = cetvelX + CETVEL_GEN + aCetvelYazi;
  const topX = cetvelYaziX + cetvelYaziGen + aYaziTop + yaricap, okX = topX + yaricap + aTopOk, hizX = okX + aOkHiz;
  const ayracX = hizX + hizGen + aHizAyrac + bosluk * 0.75, yolX = ayracX + AYRAC_CENTIK + aAyracYol;
  const kart = { x: panelGen + PANEL_ARA, y: KART_PAY, w: Math.max(w - panelGen - PANEL_ARA - KART_PAY, 1), h: Math.max(h - 2 * KART_PAY, 1) };

  // Zeminler
  fotoZemin(ctx, 0, 0, panelGen, h);
  kagitKarti(ctx, kart.x, kart.y, kart.w, kart.h);

  // Grafik (kareli kâğıt)
  const hizTikGen = Math.max(...HIZ_TIKLERI.map((t) => olc(ctx, t.metin, AG.duz)));
  const plotSol = kart.x + KART_YAN + hizTikGen + TIK_ARA, plotSag = kart.x + kart.w - KART_YAN;
  const plotUst = kart.y + KART_UST + sy + KART_UST, plotAlt = kart.y + kart.h - KART_ALT - sy - 6;
  const plot = { x: plotSol, y: plotUst, w: Math.max(plotSag - plotSol, 40), h: Math.max(plotAlt - plotUst, 40) };
  const m = harita(plot, 0, DUSME_SURESI, 0, EN_BUYUK_HIZ);

  kareliIzgara(ctx, m);
  katman(ctx, belirme, () => eksenler(ctx, m));
  basamaklar(ctx, m, d.basamaklar);
  if (d.birakildi) {
    if (d.zaman > 0) cizgi(ctx, [m.p(0, 0), m.p(d.zaman, d.hiz)], R.hiz, GRAFIK_KALINLIK);
    for (const g of d.goruntuler) {
      const [cx, cy] = m.p(g.zaman, g.hiz);
      daire(ctx, cx, cy, GRAFIK_TOP + 1.5, R.hale);
      golgeliTop(ctx, cx, cy, GRAFIK_TOP, TOP);
    }
    if (d.zaman < DUSME_SURESI - 1e-9) {
      const [cx, cy] = m.p(d.zaman, d.hiz);
      daire(ctx, cx, cy, 8.5, R.hale); daire(ctx, cx, cy, 7, R.hiz);
    }
  }
  const egimGoster = yumusat(d.egimYazisi);
  if (egimGoster > 0) katman(ctx, egimGoster, () => {
    const yuk = G * ARALIK;
    yaz(ctx, ADIM_ZAMAN, m.sx(1.5 * ARALIK), m.sy(yuk) + GRAFIK_TOP + 2, { ag: AG.etiket, renk: R.ivme, capa: "top" });
    yaz(ctx, ADIM_HIZ, m.sx(2 * ARALIK) + 8, m.sy(1.5 * yuk), { ag: AG.etiket, renk: R.ivme, capa: "leading" });
    egimKutusu(ctx, m);
  });

  // Fotoğraf: başlık, cetvel
  katman(ctx, belirme, () => {
    yaz(ctx, BASLIK_METNI, cetvelX + 2, FOTO_UST, { ag: AG.duz, renk: BASLIK, capa: "topLeading" });
    const ctop = gY[0] - CETVEL_TASMA;
    cetvel(ctx, cetvelX, ctop, CETVEL_GEN, ekranY(DUSME_YOLU) - gY[0] + 2 * CETVEL_TASMA, CETVEL_CIZGILERI.map((c) => ({ y: ekranY(c.m), major: c.major })));
    for (const e of CETVEL_ETIKETLERI) yaz(ctx, e.metin, cetvelYaziX, ekranY(e.m), { ag: AG.duz, renk: CETVEL_YAZI, capa: "leading" });
  });

  // Ayraçlar, yollar, oran
  const oranGoster = d.oranlar.map(yumusat), kutuGoster = yumusat(d.oranSatiri);
  const yolY = yay(Array.from({ length: n }, (_, k) => (gY[k] + gY[k + 1]) / 2), sy);
  for (let k = 0; k < n; k++) {
    const g = yumusat(d.ayraclar[k]);
    if (!(g > 0)) continue;
    const ust = gY[k], alt = gY[k + 1], orta = (ust + alt) / 2, u = orta - (orta - ust) * g, a = orta + (alt - orta) * g;
    katman(ctx, g, () => {
      cizgi(ctx, [[ayracX + AYRAC_CENTIK, u], [ayracX, u], [ayracX, a], [ayracX + AYRAC_CENTIK, a]], AYRAC, 2);
      yaz(ctx, YOLLAR[k], yolX, yolY[k], { ag: AG.etiket, renk: YOL_YAZI, capa: "leading" });
    });
    const vurgu = oranGoster[k] * (1 - kutuGoster);
    if (vurgu > 0) katman(ctx, g * vurgu, () => yaz(ctx, YOLLAR[k], yolX, yolY[k], { ag: AG.etiket, renk: ORAN_YAZI, capa: "leading" }));
  }
  if (kutuGoster > 0 || oranGoster.some((v) => v > 0)) {
    const px = 8, py = 7, yer = panelGen - 6 - (hizX + hizGen + 8);
    const gen = (p) => olc(ctx, p.join(""), AG.oran);
    const parcalar = gen(ORAN_PARCALARI) + 2 * px <= yer ? ORAN_PARCALARI : ORAN_SIKI;
    const tam = gen(parcalar), kg = tam + 2 * px, kh = sy + 2 * py;
    const kx = panelGen - 6 - kg, ky = h - 13 - kh;
    if (kutuGoster > 0) katman(ctx, kutuGoster, () => {
      yuvarlakDikdortgen(ctx, kx, ky, kg, kh, 10);
      ctx.fillStyle = ORAN_KUTU; ctx.fill(); ctx.strokeStyle = ORAN_KENAR; ctx.lineWidth = 1; ctx.stroke();
    });
    let x = kx + px;
    parcalar.forEach((p, k) => {
      if (k < oranGoster.length && oranGoster[k] > 0) katman(ctx, oranGoster[k], () => yaz(ctx, p, x, ky + kh / 2, { ag: AG.oran, renk: ORAN_YAZI, capa: "leading" }));
      x += olc(ctx, p, AG.oran);
    });
  }

  // Görüntüler ve top
  const hayaletler = [];
  for (const g of d.goruntuler) {
    const yas = d.zaman - g.zaman;
    if (!(yas > 1e-6)) continue;
    hayaletler.push({ x: topX, y: ekranY(g.dusulen), flas: Math.max(0, 1 - yas / FLAS_SONME) });
  }
  const topY = ekranY(d.dusulen);
  for (const g of hayaletler) isik(ctx, g.x, g.y, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * g.flas));
  katman(ctx, belirme, () => isik(ctx, topX, topY, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP));
  ctx.save(); ctx.filter = `blur(${HAYALET_BULANIK}px)`;
  for (const g of hayaletler) golgeliTop(ctx, g.x, g.y, yaricap, TOP, HAYALET_OP + (1 - HAYALET_OP) * g.flas);
  ctx.restore();
  golgeliTop(ctx, topX, topY, yaricap, TOP, belirme);

  // Hız okları ve hızlar
  const ilkHizY = Math.max(gY[0] - 6, FOTO_UST + sy + sy / 2 + 2);
  const hizY = yay([ilkHizY, ...Array.from({ length: n }, (_, i) => gY[i + 1] + okBoyu[i] / 2)], sy, 6);
  katman(ctx, belirme, () => yaz(ctx, "*v*₀ = 0", hizX, hizY[0], { ag: AG.etiket, renk: HIZ_YAZI, capa: "leading" }));
  for (let k = 1; k <= n; k++) {
    const g = yumusat(d.oklar[k - 1]);
    if (!(g > 0)) continue;
    haleliOk(ctx, okX, gY[k], okX, gY[k] + okBoyu[k - 1] * g, R.hizKoyu, OK_HALESI);
    katman(ctx, g, () => yaz(ctx, HIZLAR[k - 1], hizX, hizY[k], { ag: AG.etiket, renk: HIZ_YAZI, capa: "leading" }));
  }
}

// Sınama için (konsol)
export const model = { dusulen, hiz, aralikYollari, oranlar, durum };
