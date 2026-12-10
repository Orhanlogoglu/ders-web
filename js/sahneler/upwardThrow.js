// `upwardThrow` sahnesi (11. sınıf, Serbest Düşme): yukarı atılan topun stroboskop görüntüsü + hız–zaman grafiği.
// Swift: FizikKit/.../Animations/UpwardThrow.swift (model) + FizikDers/.../Views/Animations/UpwardThrowView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import {
  R, pencere, sirala, olc, yaz, satirYuksekligi, daire, cizgi, katman, katmanCarp, isik, golgeliTop, fotoZemin, kagitKarti,
  cetvel, haleliOk, duzOk, harita, yumusat, alfaRenk, yuvarlakDikdortgen, grad,
} from "./_dusme.js";

// ---------- Model (UpwardThrow.swift) ----------
const FIRLATMA_HIZI = 10, G = 10, ARALIK = 0.25, OYNATMA = 0.25;
const ILK_HIZ = -FIRLATMA_HIZI, IVME = G, CIKIS = FIRLATMA_HIZI / G, UCUS = 2 * CIKIS;
const ARALIK_BASINA = Math.round(CIKIS / ARALIK);
const zamanSinirla = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), UCUS) : 0);
const hiz = (t) => ILK_HIZ + IVME * zamanSinirla(t);
const yerDegistirme = (t) => { const s = zamanSinirla(t); return ILK_HIZ * s + 0.5 * IVME * s * s; };
const yukseklik = (t) => 0 - yerDegistirme(t);
const surat = (t) => Math.abs(hiz(t));
const TEPE = yukseklik(CIKIS);
const FLAS_ZAMANLARI = Array.from({ length: 2 * ARALIK_BASINA + 1 }, (_, i) => i * ARALIK);
const SEVIYE_CIFTLERI = Array.from({ length: ARALIK_BASINA }, (_, k) => {
  const yukari = k * ARALIK;
  return { yukari, asagi: UCUS - yukari, yukseklik: yukseklik(yukari), surat: surat(yukari) };
});

function durum(kare) {
  const firlatildi = kare.basladi("rise"), inis = kare.basladi("fall");
  const zaman = CIKIS * (kare.ilerleme("rise") + kare.ilerleme("fall"));
  const goruntuler = firlatildi
    ? FLAS_ZAMANLARI.filter((t) => t <= zaman + 1e-9).map((t) => ({ zaman: t, yukseklik: yukseklik(t), hiz: hiz(t), inen: t > CIKIS + 1e-9 })) : [];
  const setup = kare.ilerleme("setup"), top = kare.ilerleme("top"), sim = kare.ilerleme("symmetry"), n = ARALIK_BASINA;
  const bump = (p) => (p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0);
  return {
    zaman, yukseklik: yukseklik(zaman), hiz: hiz(zaman), firlatildi, inis,
    belirme: pencere(setup, 0, 0.4), firlatmaOku: pencere(setup, 0.3, 0.65), ivmeOku: pencere(setup, 0.6, 0.95),
    goruntuler,
    tepe: pencere(top, 0, 0.35), tepeNabiz: bump(pencere(top, 0.3, 0.9)),
    durdu: inis ? 1 - pencere(kare.ilerleme("fall"), 0, 0.05) : pencere(top, 0, 0.1),
    yanNot: pencere(kare.ilerleme("fall"), 0, 0.15),
    ciftler: Array.from({ length: n }, (_, i) => sirala(sim, i, n, 0.4, 0.7)),
    sureler: pencere(sim, 0.65, 1),
  };
}

// ---------- Çizim (UpwardThrowView.swift) ----------
const TOP = "#F28A2A", PARLAMA = "#FFD9A8", PARLAMA_OP = 0.55, HIZ_YAZI = "#8CC4FF", IVME_YAZI = "#FFB25E";
const OK_HALESI = "rgba(12,14,18,0.8)", BASLIK = "rgba(255,255,255,0.72)", DURAKLAT = "rgba(255,255,255,0.92)";
const CETVEL_YAZI = "rgba(255,255,255,0.8)", CIFT_CIZGI = "rgba(255,255,255,0.55)", NOT = "rgba(255,255,255,0.72)";
const AG = { duz: 500, etiket: 700, eksen: 600 };

const PANEL_ARA = 12, KART_PAY = 8, PANEL_PAYI = 0.53, PANEL_FAZLA = 90;
const FOTO_UST = 12, FOTO_SOL = 14, FOTO_SAG = 10, FOTO_ALT = 12;
const CETVEL_GEN = 22, CETVEL_TASMA = 8, CETVEL_ARA = 6;
const OK_ZAMANI = 0.12, IVME_BOYU = 0.8, GORUNTU_ARA = 3, EN_AZ = 5.5, EN_COK = 11, PARLAMA_KATI = 2.6;
const TOP_OK_ARA = 13, OK_TOP_ARA = 4, BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, CUBUK_GEN = 4.5, CUBUK_ARA = 4;
const TEPE_ARA = 12, TEPE_KALDIR = 3, ILK_KALDIR = 6, ILK_IC = 6, YAZI_BASA = 3, YAZI_GOVDEYE = 5, NOT_ARA = 6;
const FLAS_SONME = 0.35, HAYALET_OP = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;
const KART_YAN = 17, KART_UST = 4, KART_ALT = 12, HIZ_TIK_ARA = 12, ZAMAN_TIK_ARA = 6, EKSEN_TASMA = 12, HIZ_PAYI = 1.25, KAGIT_HUCRE = 12;
const GRAFIK_KALINLIK = 4.5, GRAFIK_TOP = 6.5, TEPE_HALKA = 11, AYRAC_UZAK = 16, AYRAC_CENTIK = 6;

const aralik = (bas, son, adim) => { const l = []; for (let v = bas; v <= son + 1e-9; v += adim) l.push(v); return l; };
const BASLIK_METNI = "Görüntüler " + nicelikTR(ARALIK, "s", 2) + " arayla";
const YAVAS = "×¼ yavaş", DURAKLATILDI = "an durduruldu";
const ILK_HIZ_YAZI = "*v*₀ = " + nicelikTR(FIRLATMA_HIZI, "m/s", 0);
const TEPE_HIZ = "*v* = 0", TEPE_IVME = "*a* = *g*", G_YAZI = "*g*";
const CIFT_HIZLARI = SEVIYE_CIFTLERI.map((c, k) => (k === 0 || k === SEVIYE_CIFTLERI.length - 1 ? null : nicelikTR(c.surat, "m/s", 1)));
const NOT_SATIRLARI = ["iniş yanda", "gösterildi"];
const CETVEL_CIZGILERI = aralik(0, TEPE, 0.5).map((m, i) => ({ m, major: i % 2 === 0 }));
const TAM_TEPE = Math.floor(TEPE + 1e-9);
const CETVEL_ETIKETLERI = Array.from({ length: TAM_TEPE + 1 }, (_, m) => ({ m, metin: m === TAM_TEPE ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
const ZAMAN_TIKLERI = aralik(0, UCUS, 0.5).map((v) => ({ v, metin: sayiTR(v, 1) }));
const HIZ_TIKLERI = aralik(-FIRLATMA_HIZI, FIRLATMA_HIZI, 5).map((v) => ({ v, metin: sayiTR(v, 0) }));
const EGIM_SATIRLARI = ["eğim = *g*", "= " + nicelikTR(G, "m/s²", 0)];
const CIKIS_YAZI = "çıkış " + nicelikTR(CIKIS, "s", 0), INIS_YAZI = "iniş " + nicelikTR(UCUS - CIKIS, "s", 0);

function kareliIzgara(ctx, m) {
  const r = m.rect;
  const kucuk = (a) => (a > 1 ? a / Math.max(2, Math.round(a / KAGIT_HUCRE)) : a);
  const zamanAdim = kucuk(m.sx(0.5) - m.sx(0)), hizAdim = kucuk(m.sy(0) - m.sy(5)), sifir = m.sy(0);
  ctx.save();
  ctx.beginPath();
  for (let x = r.x; x <= r.x + r.w + 0.5; x += Math.max(zamanAdim, 1)) { ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); }
  for (const yon of [-1, 1]) for (let y = sifir; y >= r.y - 0.5 && y <= r.y + r.h + 0.5; y += yon * Math.max(hizAdim, 1)) { ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of ZAMAN_TIKLERI) if (t.v !== 0) { ctx.moveTo(m.sx(t.v), r.y); ctx.lineTo(m.sx(t.v), r.y + r.h); }
  for (const t of HIZ_TIKLERI) if (t.v !== 0) { ctx.moveTo(r.x, m.sy(t.v)); ctx.lineTo(r.x + r.w, m.sy(t.v)); }
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

function eksenler(ctx, m) {
  const r = m.rect, sifir = m.sy(0);
  duzOk(ctx, r.x, r.y + r.h, r.x, r.y - EKSEN_TASMA, R.mürekkep, 2.5);
  duzOk(ctx, r.x, sifir, r.x + r.w + EKSEN_TASMA, sifir, R.mürekkep, 2.5);
  for (const t of HIZ_TIKLERI) yaz(ctx, t.metin, r.x - HIZ_TIK_ARA, m.sy(t.v), { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
  for (const t of ZAMAN_TIKLERI) yaz(ctx, t.metin, m.sx(t.v), r.y + r.h + ZAMAN_TIK_ARA, { ag: AG.duz, renk: R.ikincil, capa: "top" });
  yaz(ctx, "*v* (m/s)", r.x + 10, r.y - KART_UST, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomLeading" });
  yaz(ctx, "*t* (s)", r.x + r.w + 6, sifir - 6, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomTrailing" });
  yaz(ctx, "aşağı +", r.x + 8, r.y + 4, { ag: AG.eksen, renk: R.ikincil, capa: "topLeading" });
}

function egimKutusu(ctx, m) {
  const sy = satirYuksekligi(), gen0 = Math.max(...EGIM_SATIRLARI.map((s) => olc(ctx, s, AG.etiket))), yuk0 = sy * EGIM_SATIRLARI.length;
  let kutu = null, pad = null;
  for (const aday of [{ w: 10, h: 5 }, { w: 5, h: 2 }]) {
    pad = aday;
    kutu = { x: m.rect.x + m.rect.w - 6 - gen0 - 2 * pad.w, y: m.rect.y + m.rect.h - 6 - yuk0 - 2 * pad.h, w: gen0 + 2 * pad.w, h: yuk0 + 2 * pad.h };
    const v = m.ya + (m.rect.y + m.rect.h - kutu.y) / Math.max(m.rect.h, 1) * (m.yb - m.ya);
    const cizgiX = m.sx((v - hiz(0)) / IVME);
    if (kutu.x >= cizgiX + 8) break;
  }
  yuvarlakDikdortgen(ctx, kutu.x, kutu.y, kutu.w, kutu.h, 10);
  ctx.fillStyle = R.hale; ctx.fill(); ctx.strokeStyle = alfaRenk(R.ivme, 0.45); ctx.lineWidth = 1; ctx.stroke();
  EGIM_SATIRLARI.forEach((s, i) => yaz(ctx, s, kutu.x + pad.w, kutu.y + pad.h + i * sy, { ag: AG.etiket, renk: R.ivme, capa: "topLeading" }));
}

function sureler(ctx, m) {
  const sifir = m.sy(0);
  for (const b of [{ a: 0, b: CIKIS, yan: -1, yazi: CIKIS_YAZI }, { a: CIKIS, b: UCUS, yan: 1, yazi: INIS_YAZI }]) {
    const a = m.sx(b.a) + 3, c = m.sx(b.b) - 3, y = sifir + b.yan * AYRAC_UZAK;
    cizgi(ctx, [[a, y - b.yan * AYRAC_CENTIK], [a, y], [c, y], [c, y - b.yan * AYRAC_CENTIK]], R.ikincil, 2);
    yaz(ctx, b.yazi, (a + c) / 2, y + b.yan * 3, { ag: AG.etiket, renk: R.mürekkep, capa: b.yan < 0 ? "bottom" : "top" });
  }
}

function grafik(ctx, kart, d) {
  const belirme = yumusat(d.belirme), tepe = yumusat(d.tepe), sy = satirYuksekligi();
  const hizTikGen = Math.max(...HIZ_TIKLERI.map((t) => olc(ctx, t.metin, AG.duz)));
  const sol = kart.x + KART_YAN + hizTikGen + HIZ_TIK_ARA, sag = kart.x + kart.w - KART_YAN;
  const ust = kart.y + KART_UST + sy + KART_UST, alt = kart.y + kart.h - KART_ALT - sy - ZAMAN_TIK_ARA;
  const plot = { x: sol, y: ust, w: Math.max(sag - sol, 40), h: Math.max(alt - ust, 40) };
  const sinir = FIRLATMA_HIZI + HIZ_PAYI, m = harita(plot, 0, UCUS, -sinir, sinir);
  kareliIzgara(ctx, m);
  katman(ctx, belirme, () => eksenler(ctx, m));
  if (tepe > 0) katman(ctx, tepe, () => egimKutusu(ctx, m));
  const sure = yumusat(d.sureler);
  if (sure > 0) katman(ctx, sure, () => sureler(ctx, m));
  if (d.firlatildi) {
    if (d.zaman > 0) cizgi(ctx, [m.p(0, hiz(0)), m.p(d.zaman, d.hiz)], R.hiz, GRAFIK_KALINLIK);
    for (const g of d.goruntuler) {
      const [cx, cy] = m.p(g.zaman, g.hiz);
      daire(ctx, cx, cy, GRAFIK_TOP + 1.5, R.hale); golgeliTop(ctx, cx, cy, GRAFIK_TOP, TOP);
    }
    if (d.zaman < UCUS - 1e-9) { const [cx, cy] = m.p(d.zaman, d.hiz); daire(ctx, cx, cy, 8.5, R.hale); daire(ctx, cx, cy, 7, R.hiz); }
  }
  if (tepe > 0) {
    const [cx, cy] = m.p(CIKIS, 0);
    ctx.beginPath(); ctx.arc(cx, cy, TEPE_HALKA, 0, Math.PI * 2);
    ctx.strokeStyle = alfaRenk(R.mürekkep, 0.7 * tepe); ctx.lineWidth = 2; ctx.stroke();
  }
}

function firlatici(ctx, merkezX, ust, yaricap) {
  const gen = 2 * yaricap + 4, yuk = Math.max(26, 3 * yaricap + 12), x = merkezX - gen / 2;
  yuvarlakDikdortgen(ctx, x, ust, gen, yuk, 2);
  ctx.fillStyle = grad(ctx, x, 0, x + gen, 0, [[0, "#3A414B"], [0.35, "#8D96A1"], [1, "#2A3038"]]); ctx.fill();
  yuvarlakDikdortgen(ctx, x - 1.5, ust - 2, gen + 3, 4, 1.5);
  ctx.fillStyle = "#A9B2BC"; ctx.fill();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), belirme = yumusat(d.belirme), tepeG = yumusat(d.tepe), sy = satirYuksekligi();
  const satir = sy, baslikYuk = sy, notYuk = sy;

  // Düşey ölçek
  const ustBitis = FOTO_UST + 2 * baslikYuk, alt = h - FOTO_ALT;
  const tepeAralik = TEPE - yukseklik(CIKIS - ARALIK);
  const olcekIcin = (tepeY) => {
    const oklaOlc = (alt - 4 - tepeY) / (TEPE + FIRLATMA_HIZI * OK_ZAMANI / 2);
    const notlaOlc = (alt - NOT_ARA - 2 * notYuk - tepeY) / TEPE;
    const ivmeyle = (alt - 2 - satir - tepeY) / (TEPE + IVME_BOYU);
    return Math.max(Math.min(oklaOlc, notlaOlc, ivmeyle), 1);
  };
  const yaricapIcin = (olcek) => Math.min(Math.max((tepeAralik * olcek - GORUNTU_ARA) / 2, EN_AZ), EN_COK);
  const tahmin = yaricapIcin(olcekIcin(ustBitis + satir));
  const tepeY = ustBitis + 2 + satir + TEPE_KALDIR + tahmin;
  const olcek = olcekIcin(tepeY), yuksekAlan = TEPE * olcek;
  const ekranY = (yu) => tepeY + yuksekAlan - yu * olcek;
  const firlatY = ekranY(0), yaricap = yaricapIcin(olcek), ivmeBoyu = IVME_BOYU * olcek;

  // Yatay yerleşim
  const cetvelGenler = CETVEL_ETIKETLERI.map((e) => olc(ctx, e.metin, AG.duz));
  const rakamGen = Math.max(...cetvelGenler.slice(0, -1)), ustEtiketGen = cetvelGenler[cetvelGenler.length - 1];
  const cetvelX = FOTO_SOL, cetvelYaziX = cetvelX + CETVEL_GEN + CETVEL_ARA;
  const basPay = BAS_YARI + HALE_PAYI, govdePay = 4 / 2 + HALE_PAYI;
  const ivmeXMin = Math.max(cetvelYaziX + rakamGen + 4 + basPay, cetvelYaziX + ustEtiketGen + 4 + govdePay);
  const tepeHizGen = olc(ctx, TEPE_HIZ, AG.etiket);
  const ciftGen = Math.max(...CIFT_HIZLARI.filter((s) => s).map((s) => olc(ctx, s, AG.etiket)));
  const notGen = Math.max(...NOT_SATIRLARI.map((s) => olc(ctx, s, AG.duz)));
  const aralikX = Math.max(ciftGen + basPay + YAZI_BASA + govdePay + YAZI_GOVDEYE, notGen + govdePay + YAZI_BASA + basPay + YAZI_BASA, 60);
  const sutunlar = (ivme, ekstra) => {
    const cikis = ivme + BAS_YARI + OK_TOP_ARA + yaricap, cikisOk = cikis + yaricap + TOP_OK_ARA;
    const inisOk = cikisOk + aralikX + ekstra, inis = inisOk + TOP_OK_ARA + yaricap;
    const inisIvme = inis + yaricap + OK_TOP_ARA + BAS_YARI;
    return { ivme, cikis, cikisOk, inisOk, inis, inisIvme, sag: inisIvme + basPay + FOTO_SAG };
  };
  const icerik = sutunlar(ivmeXMin, 0).sag;
  const pay = (w - PANEL_ARA - KART_PAY) * PANEL_PAYI;
  const panelGen = Math.min(Math.max(icerik, pay), icerik + PANEL_FAZLA), bosluk = panelGen - icerik;
  const x = sutunlar(ivmeXMin + bosluk * 0.2, bosluk * 0.6);
  const ortaX = (x.cikisOk + basPay + YAZI_BASA + x.inisOk - govdePay - YAZI_GOVDEYE) / 2;
  const notX = (x.cikisOk + govdePay + YAZI_BASA + x.inisOk - basPay - YAZI_BASA) / 2;
  const kart = { x: panelGen + PANEL_ARA, y: KART_PAY, w: Math.max(w - panelGen - PANEL_ARA - KART_PAY, 1), h: Math.max(h - 2 * KART_PAY, 1) };

  fotoZemin(ctx, 0, 0, panelGen, h);
  kagitKarti(ctx, kart.x, kart.y, kart.w, kart.h);
  grafik(ctx, kart, d);

  // Fotoğraf: başlık, cetvel, fırlatıcı
  katman(ctx, belirme, () => {
    yaz(ctx, BASLIK_METNI, cetvelX + 2, FOTO_UST, { ag: AG.duz, renk: BASLIK, capa: "topLeading" });
  });
  const durdu = yumusat(d.durdu);
  katman(ctx, belirme * (1 - durdu), () => yaz(ctx, YAVAS, cetvelX + 2, FOTO_UST + baslikYuk, { ag: AG.duz, renk: BASLIK, capa: "topLeading" }));
  if (durdu > 0) katman(ctx, durdu, () => {
    const ortaY = FOTO_UST + baslikYuk * 1.5, cubukYuk = baslikYuk * 0.55;
    for (let i = 0; i < 2; i++) {
      yuvarlakDikdortgen(ctx, cetvelX + 3 + i * (CUBUK_GEN + CUBUK_ARA), ortaY - cubukYuk / 2, CUBUK_GEN, cubukYuk, 1.2);
      ctx.fillStyle = DURAKLAT; ctx.fill();
    }
    yaz(ctx, DURAKLATILDI, cetvelX + 3 + 2 * CUBUK_GEN + CUBUK_ARA + 8, ortaY, { ag: AG.etiket, renk: DURAKLAT, capa: "leading" });
  });
  katman(ctx, belirme, () => {
    cetvel(ctx, cetvelX, ekranY(TEPE) - CETVEL_TASMA, CETVEL_GEN, firlatY - ekranY(TEPE) + 2 * CETVEL_TASMA, CETVEL_CIZGILERI.map((c) => ({ y: ekranY(c.m), major: c.major })));
    for (const e of CETVEL_ETIKETLERI) yaz(ctx, e.metin, cetvelYaziX, ekranY(e.m), { ag: AG.duz, renk: CETVEL_YAZI, capa: "leading" });
    firlatici(ctx, x.cikis, firlatY + yaricap - 1, yaricap);
  });

  // Eşlemeler, orta yazılar, not
  SEVIYE_CIFTLERI.forEach((c, k) => {
    const g = yumusat(d.ciftler[k]);
    if (!(g > 0)) return;
    const y = ekranY(c.yukseklik), sol = x.cikis + yaricap + 3, sag = x.inis - yaricap - 3, orta = (sol + sag) / 2, yarim = (sag - sol) / 2 * g;
    katman(ctx, g, () => {
      cizgi(ctx, [[orta - yarim, y], [orta + yarim, y]], CIFT_CIZGI, 1.6, { kesik: [5, 4], uc: "butt" });
      if (CIFT_HIZLARI[k]) yaz(ctx, CIFT_HIZLARI[k], ortaX, y - 4, { ag: AG.etiket, renk: HIZ_YAZI, capa: "bottom" });
    });
  });
  katman(ctx, yumusat(d.firlatmaOku), () => yaz(ctx, ILK_HIZ_YAZI, x.cikisOk - ILK_IC, firlatY - FIRLATMA_HIZI * OK_ZAMANI * olcek / 2 - ILK_KALDIR, { ag: AG.etiket, renk: HIZ_YAZI, capa: "bottomLeading" }));
  if (tepeG > 0) katman(ctx, tepeG, () => {
    const sol = x.cikis - tepeHizGen / 2, y = ekranY(TEPE) - yaricap - TEPE_KALDIR;
    yaz(ctx, TEPE_HIZ, sol, y, { ag: AG.etiket, renk: HIZ_YAZI, capa: "bottomLeading" });
    yaz(ctx, TEPE_IVME, sol + tepeHizGen + TEPE_ARA, y, { ag: AG.etiket, renk: IVME_YAZI, capa: "bottomLeading" });
  });
  const notG = yumusat(d.yanNot);
  if (notG > 0) katman(ctx, notG, () => NOT_SATIRLARI.forEach((s, i) => yaz(ctx, s, notX, firlatY + NOT_ARA + i * notYuk, { ag: AG.duz, renk: NOT, capa: "top" })));

  // Görüntüler ve top
  const sutunX = (inen) => (inen ? x.inis : x.cikis);
  const top = { x: sutunX(d.inis), y: ekranY(d.yukseklik) };
  const hayaletler = [];
  for (const g of d.goruntuler) {
    if (Math.abs(g.zaman - d.zaman) < 1e-6 && g.inen === d.inis) continue;
    const yas = (d.zaman - g.zaman) / OYNATMA;
    hayaletler.push({ x: sutunX(g.inen), y: ekranY(g.yukseklik), flas: Math.max(0, 1 - yas / FLAS_SONME) });
  }
  for (const g of hayaletler) isik(ctx, g.x, g.y, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * g.flas));
  katman(ctx, belirme, () => isik(ctx, top.x, top.y, yaricap * PARLAMA_KATI, PARLAMA, PARLAMA_OP));
  ctx.save(); ctx.filter = `blur(${HAYALET_BULANIK}px)`;
  for (const g of hayaletler) golgeliTop(ctx, g.x, g.y, yaricap, TOP, HAYALET_OP + (1 - HAYALET_OP) * g.flas);
  ctx.restore();
  golgeliTop(ctx, top.x, top.y, yaricap, TOP, belirme);

  // Hız okları
  const hizOku = (y, inen, v) => {
    const yarim = Math.abs(v) * OK_ZAMANI * olcek / 2, yon = v > 0 ? 1 : -1, ax = inen ? x.inisOk : x.cikisOk;
    haleliOk(ctx, ax, y - yon * yarim, ax, y + yon * yarim, R.hizKoyu, OK_HALESI);
  };
  for (const g of d.goruntuler) if (Math.abs(g.hiz) > 1e-9) hizOku(ekranY(g.yukseklik), g.inen, g.hiz);
  const firlatG = yumusat(d.firlatmaOku);
  if (!d.firlatildi && firlatG > 0) katman(ctx, firlatG, () => hizOku(top.y, false, d.hiz));

  // İvme okları
  const ivmeVektoru = (ox, oy, goster, nabiz) => {
    const bitis = oy + ivmeBoyu * goster;
    if (nabiz > 0) isik(ctx, ox, oy + ivmeBoyu / 2, ivmeBoyu / 2 + 18, R.ivmeKoyu, 0.55 * nabiz);
    haleliOk(ctx, ox, oy, ox, bitis, R.ivmeKoyu, OK_HALESI);
    katmanCarp(ctx, goster, () => yaz(ctx, G_YAZI, ox, oy + ivmeBoyu + 2, { ag: AG.etiket, renk: IVME_YAZI, capa: "top" }));
  };
  if (tepeG > 0 && d.inis) katman(ctx, tepeG, () => ivmeVektoru(x.ivme, ekranY(TEPE), 1, 0));
  const ivmeG = yumusat(d.ivmeOku);
  if (ivmeG > 0) ivmeVektoru(d.inis ? x.inisIvme : x.ivme, top.y, ivmeG, d.tepeNabiz);
}

// Sınama için (konsol)
export const model = { hiz, yukseklik, TEPE, SEVIYE_CIFTLERI, durum };
