// `earthMoonFall` sahnesi (11. sınıf, Serbest Düşme): Dünya'da ve Ay'da 20 m'den bırakılan iki top + hız–zaman grafiği.
// Swift: FizikKit/.../Animations/EarthMoonFall.swift (model) + FizikDers/.../Views/Animations/EarthMoonFallView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import {
  R, pencere, olc, yaz, satirYuksekligi, daire, cizgi, katman, isik, golgeliTop, fotoZemin, kagitKarti, yumusakGolge,
  cetvel, duzOk, harita, yumusat, alfaRenk, yuvarlakDikdortgen, grad,
} from "./_dusme.js";

// ---------- Model (EarthMoonFall.swift) ----------
const DUNYA = 0, AY = 1;
const G_YER = [10, 1.6], YUKSEKLIK = 20, ARALIK = 1;
const dusmeSuresi = (y) => Math.sqrt(2 * YUKSEKLIK / G_YER[y]);
const EN_UZUN = Math.max(dusmeSuresi(DUNYA), dusmeSuresi(AY));
const zamanSinirla = (t, y) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), dusmeSuresi(y)) : 0);
const dusulen = (y, t) => { const s = zamanSinirla(t, y); return 0.5 * G_YER[y] * s * s; };
const hiz = (y, t) => G_YER[y] * zamanSinirla(t, y);
const alanAlti = (y, t) => { const s = zamanSinirla(t, y); return 0.5 * s * hiz(y, s); };
const CARPMA_HIZI = (y) => hiz(y, dusmeSuresi(y));
const EGIM = (y) => (hiz(y, dusmeSuresi(y)) - hiz(y, 0)) / dusmeSuresi(y);
const goruntuZamanlari = (y) => { const l = []; for (let t = 0; t <= dusmeSuresi(y) + 1e-9; t += ARALIK) l.push(t); return l; };
const EGIM_BASI = 1, EGIM_YATAY = 1;
const egimDikey = (y) => hiz(y, EGIM_BASI + EGIM_YATAY) - hiz(y, EGIM_BASI);
const ADI_ONCE = 0.3, ALAN_YAZI_ONCE = 0.25, BELIRME_SONU = 0.5;

function durum(kare) {
  const saniye = (ad) => kare.ilerleme(ad) * (kare.fazlar.find((f) => f.name === ad)?.duration ?? 0);
  const birakildi = kare.basladi("drop");
  const zaman = birakildi ? Math.min(saniye("drop"), EN_UZUN) : 0;
  const toplar = [DUNYA, AY].map((y) => {
    const indi = birakildi && zaman >= dusmeSuresi(y) - 1e-9;
    return { yer: y, konum: dusulen(y, zaman), dusuyor: birakildi && !indi, indi };
  });
  const goruntuler = [];
  if (birakildi) for (const t of goruntuZamanlari(AY)) for (const y of [DUNYA, AY]) {
    if (t <= Math.min(zaman, dusmeSuresi(y)) + 1e-9) goruntuler.push({ yer: y, zaman: t, konum: dusulen(y, t), hiz: hiz(y, t) });
  }
  const slope = kare.ilerleme("slope");
  const alanZamani = Math.min(saniye("area"), EN_UZUN), alanBasladi = kare.basladi("area");
  return {
    belirme: pencere(kare.ilerleme("setup"), 0, BELIRME_SONU), birakildi, zaman, toplar, goruntuler,
    dogruZamani: [DUNYA, AY].map((y) => Math.min(zaman, dusmeSuresi(y))),
    adlar: [DUNYA, AY].map((y) => (birakildi ? pencere(zaman, dusmeSuresi(y) - ADI_ONCE, dusmeSuresi(y)) : 0)),
    ucgenler: [pencere(slope, 0, 0.25), pencere(slope, 0.35, 0.55)],
    ucgenYazilari: [pencere(slope, 0.2, 0.38), pencere(slope, 0.5, 0.68)],
    egimKutusu: pencere(slope, 0.72, 0.92),
    alanZamani, alanlar: [DUNYA, AY].map((y) => alanAlti(y, alanZamani)),
    alanYazilari: [DUNYA, AY].map((y) => (alanBasladi ? pencere(alanZamani, dusmeSuresi(y) - ALAN_YAZI_ONCE, dusmeSuresi(y)) : 0)),
    yukseklikYazisi: alanBasladi ? pencere(alanZamani, EN_UZUN - ALAN_YAZI_ONCE, EN_UZUN) : 0,
  };
}

// ---------- Çizim (EarthMoonFallView.swift) ----------
const PARLAMA_OP = 0.55, BASLIK = "rgba(255,255,255,0.72)", CETVEL_YAZI = "rgba(255,255,255,0.8)", YUKSEKLIK_YAZI = "rgba(255,255,255,0.88)";
const TOPLAR = ["#93D32C", "#E380F4"], DOGRULAR = ["#5C7A00", "#AB34C0"];
const ZEMIN = [{ ust: "#4B463F", alt: "#2B2825", kenar: "#7D766B" }, { ust: "#9A9A95", alt: "#62625E", kenar: "#C8C8C2" }];
const AG = { duz: 500, etiket: 700, eksen: 600 };

const PANEL_ARA = 12, KART_PAY = 8, PANEL_PAYI = 0.3, PANEL_FAZLA = 60;
const FOTO_UST = 10, FOTO_SOL = 12, FOTO_SAG = 16, AD_ARA = 2, BIRAKMA_ARA = 10, ZEMIN_YUK = 20, ZEMIN_KENAR = 1.5;
const CETVEL_GEN = 22, CETVEL_TASMA = 8, CETVEL_ARA = 6, YAZI_TOP = 10, YARICAP = 6.5, PARLAMA_KATI = 2.6;
const AYRAC_ARA = 7, AYRAC_CENTIK = 8, AYRAC_KALINLIK = 2.5, AYRAC_YAZI_ARA = 4, GOLGE_MENZIL = 3;
const FLAS_SONME = 0.35, HAYALET_OP = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;
const KART_YAN = 14, KART_SAG = 16, KART_UST = 4, KART_ALT = 10, TIK_ARA = 13, ZAMAN_TIK_ARA = 6, EKSEN_TASMA = 12, KAGIT_HUCRE = 12;
const GRAFIK_KALINLIK = 4.5, GRAFIK_TOP = 6.5, SIMDI = 7, NOKTA_HALE = 1.5, AD_CIZGI_ARA = 8, AD_NOKTA_ARA = 4;
const UCGEN_KALINLIK = 3, ETIKET_ARA = 6, BIR_SN_ARA = 4, AY_CIZGI_ARA = 4, AY_NOKTA_ARA = 2;
const KUTU_PAD = { w: 10, h: 5 }, KUTU_IC = 3, KUTU_ARA = 4, DUNYA_ALAN = { zaman: 1.45, hiz: 6.4 }, ALAN_ETIKET_ARA = 4;

const aralik = (bas, son, adim) => { const l = []; for (let v = bas; v <= son + 1e-9; v += adim) l.push(v); return l; };
const BASLIK_METNI = "Görüntüler " + nicelikTR(ARALIK, "s", 1) + " arayla";
const ADLAR = ["Dünya", "Ay"];
const CETVEL_CIZGILERI = aralik(0, YUKSEKLIK, 1).map((m) => ({ m, major: Math.round(m) % 5 === 0 }));
const CETVEL_ETIKETLERI = aralik(0, YUKSEKLIK, 5).map((m) => ({ m, metin: Math.abs(m - YUKSEKLIK) < 1e-9 ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
const YUKSEKLIK_METNI = nicelikTR(alanAlti(AY, dusmeSuresi(AY)), "m", 0);
const EGIM_ZAMAN = nicelikTR(EGIM_YATAY, "s", 0);
const EGIM_DIKEY = [DUNYA, AY].map((y) => nicelikTR(egimDikey(y), "m/s", 1));
const EGIM_SATIRLARI = ["eğim = *g*", ...[DUNYA, AY].map((y) => nicelikTR(EGIM(y), "m/s²", 1))];
const ZAMAN_TIKLERI = aralik(1, EN_UZUN, 1).map((v) => ({ v, metin: sayiTR(v, 0) }));
const HIZ_TIKLERI = aralik(5, CARPMA_HIZI(DUNYA), 5).map((v) => ({ v, metin: sayiTR(v, 0) }));

function kareliIzgara(ctx, m) {
  const r = m.rect;
  const kucuk = (a) => (a > 1 ? a / Math.max(2, Math.round(a / KAGIT_HUCRE)) : Math.max(a, 1));
  const zamanAdim = kucuk(m.sx(1) - m.sx(0)), hizAdim = kucuk(m.sy(0) - m.sy(5));
  ctx.save();
  ctx.beginPath();
  for (let x = r.x; x <= r.x + r.w + 0.5; x += zamanAdim) { ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); }
  for (let y = r.y + r.h; y >= r.y - 0.5; y -= hizAdim) { ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of ZAMAN_TIKLERI) { ctx.moveTo(m.sx(t.v), r.y); ctx.lineTo(m.sx(t.v), r.y + r.h); }
  for (const t of HIZ_TIKLERI) { ctx.moveTo(r.x, m.sy(t.v)); ctx.lineTo(r.x + r.w, m.sy(t.v)); }
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

/** Eksenler; "t (s)" çerçevesini döndürür. */
function eksenler(ctx, m, kart) {
  const r = m.rect, [ox, oy] = m.p(0, 0), sy = satirYuksekligi();
  duzOk(ctx, ox, oy, ox, r.y - EKSEN_TASMA, R.mürekkep, 2.5);
  duzOk(ctx, ox, oy, r.x + r.w + EKSEN_TASMA, oy, R.mürekkep, 2.5);
  yaz(ctx, "0", ox - TIK_ARA, oy, { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
  for (const t of HIZ_TIKLERI) yaz(ctx, t.metin, ox - TIK_ARA, m.sy(t.v), { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
  for (const t of ZAMAN_TIKLERI) yaz(ctx, t.metin, m.sx(t.v), oy + ZAMAN_TIK_ARA, { ag: AG.duz, renk: R.ikincil, capa: "top" });
  yaz(ctx, "*v* (m/s)", r.x + 10, r.y - KART_UST, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomLeading" });
  yaz(ctx, "aşağı +", kart.x + kart.w - KART_YAN, r.y - KART_UST, { ag: AG.eksen, renk: R.ikincil, capa: "bottomTrailing" });
  const gen = olc(ctx, "*t* (s)", AG.eksen), kx = r.x + r.w + 6, ky = oy - 6;
  yaz(ctx, "*t* (s)", kx, ky, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomTrailing" });
  return { x: kx - gen, y: ky - sy, w: gen, h: sy };
}

function kutuCercevesi(ctx, m) {
  const sy = satirYuksekligi();
  const gen = Math.max(...EGIM_SATIRLARI.map((s) => olc(ctx, s, AG.etiket))) + 2 * KUTU_PAD.w, yuk = sy * EGIM_SATIRLARI.length + 2 * KUTU_PAD.h;
  return { x: m.rect.x + m.rect.w - KUTU_IC - gen, y: m.rect.y + KUTU_IC, w: gen, h: yuk };
}

/** Eğim üçgenleri ve yazıları; "1,6 m/s" çerçevesini döndürür. */
function egim(ctx, m, d, kutu) {
  const t0 = EGIM_BASI, t1 = EGIM_BASI + EGIM_YATAY, sy = satirYuksekligi();
  for (const y of [DUNYA, AY]) {
    const g = yumusat(d.ucgenler[y]);
    if (!(g > 0)) continue;
    const v0 = hiz(y, t0), v1 = hiz(y, t1), a = m.p(t0, v0), b = m.p(t1, v0), c = m.p(t1, v1);
    const nk = [a];
    if (g <= 0.5) nk.push([a[0] + (b[0] - a[0]) * g * 2, a[1]]);
    else { nk.push(b); nk.push([b[0], b[1] + (c[1] - b[1]) * (g - 0.5) * 2]); }
    cizgi(ctx, nk, R.ivme, UCGEN_KALINLIK);
  }
  const yazX = m.sx(t1) + UCGEN_KALINLIK / 2 + ETIKET_ARA;
  const dunyaGen = olc(ctx, EGIM_DIKEY[DUNYA], AG.etiket);
  const dunyaYazi = yumusat(d.ucgenYazilari[DUNYA]);
  if (dunyaYazi > 0) katman(ctx, dunyaYazi, () => {
    yaz(ctx, EGIM_ZAMAN, m.sx((t0 + t1) / 2), m.sy(hiz(DUNYA, t0)) + UCGEN_KALINLIK / 2 + BIR_SN_ARA, { ag: AG.etiket, renk: R.ivme, capa: "top" });
    let cy = m.sy(hiz(DUNYA, (t0 + t1) / 2));
    if (yazX + dunyaGen > kutu.x - KUTU_ARA && cy - sy / 2 < kutu.y + kutu.h + KUTU_ARA) {
      cy = Math.min(kutu.y + kutu.h + KUTU_ARA + sy / 2, m.sy(hiz(DUNYA, t0)) - sy / 2);
    }
    yaz(ctx, EGIM_DIKEY[DUNYA], yazX, cy, { ag: AG.etiket, renk: R.ivme, capa: "leading" });
  });
  // "1,6 m/s": Ay doğrusunun ve 2 s noktasının altına iner.
  const ayGen = olc(ctx, EGIM_DIKEY[AY], AG.etiket);
  const yuk = m.sy(0) - m.sy(G_YER[AY]), kos = m.sx(1) - m.sx(0);
  const sonY = m.sy(hiz(AY, t1)), cizgiY = sonY - (yazX - m.sx(t1)) * yuk / Math.max(kos, 1);
  const ust = Math.max(m.sy(hiz(AY, (t0 + t1) / 2)) - sy / 2, cizgiY + GRAFIK_KALINLIK / 2 + AY_CIZGI_ARA, sonY + GRAFIK_TOP + NOKTA_HALE + AY_NOKTA_ARA);
  const cerceve = { x: yazX, y: ust, w: ayGen, h: sy };
  const ayYazi = yumusat(d.ucgenYazilari[AY]);
  if (ayYazi > 0) katman(ctx, ayYazi, () => yaz(ctx, EGIM_DIKEY[AY], cerceve.x, cerceve.y, { ag: AG.etiket, renk: R.ivme, capa: "topLeading" }));
  return cerceve;
}

function grafik(ctx, kart, d) {
  const belirme = yumusat(d.belirme), sy = satirYuksekligi();
  kagitKarti(ctx, kart.x, kart.y, kart.w, kart.h);
  const tikGen = Math.max(...[...HIZ_TIKLERI.map((t) => t.metin), "0"].map((s) => olc(ctx, s, AG.duz)));
  const sol = kart.x + KART_YAN + tikGen + TIK_ARA, sag = kart.x + kart.w - KART_SAG;
  const ust = kart.y + KART_UST + sy + KART_UST, alt = kart.y + kart.h - KART_ALT - sy - ZAMAN_TIK_ARA;
  const plot = { x: sol, y: ust, w: Math.max(sag - sol, 40), h: Math.max(alt - ust, 40) };
  const enHiz = CARPMA_HIZI(DUNYA), m = harita(plot, 0, EN_UZUN, 0, enHiz);
  kareliIzgara(ctx, m);

  // Alanlar (önce Ay)
  if (d.alanZamani > 0) for (const y of [AY, DUNYA]) {
    const kenar = Math.min(d.alanZamani, dusmeSuresi(y)), renk = DOGRULAR[y];
    ctx.beginPath(); ctx.moveTo(...m.p(0, 0)); ctx.lineTo(...m.p(kenar, hiz(y, kenar))); ctx.lineTo(...m.p(kenar, 0)); ctx.closePath();
    ctx.fillStyle = alfaRenk(renk, 0.2); ctx.fill();
    if (kenar < dusmeSuresi(y) - 1e-9) cizgi(ctx, [m.p(kenar, 0), m.p(kenar, hiz(y, kenar))], alfaRenk(renk, 0.7), 2);
  }
  let tCerceve;
  katman(ctx, belirme, () => { tCerceve = eksenler(ctx, m, kart); });
  const kutu = kutuCercevesi(ctx, m);
  const ayYazi = egim(ctx, m, d, kutu);

  // Doğrular
  if (d.birakildi) for (const y of [DUNYA, AY]) {
    const son = d.dogruZamani[y];
    if (son > 0) cizgi(ctx, [m.p(0, 0), m.p(son, hiz(y, son))], DOGRULAR[y], GRAFIK_KALINLIK);
  }
  // Görüntü noktaları (Dünya'nınki üstte)
  for (const g of [...d.goruntuler].sort((a, b) => b.yer - a.yer)) {
    const [cx, cy] = m.p(g.zaman, g.hiz);
    daire(ctx, cx, cy, GRAFIK_TOP + NOKTA_HALE, R.hale); golgeliTop(ctx, cx, cy, GRAFIK_TOP, TOPLAR[g.yer]);
  }
  // Şimdiki an
  for (const y of [AY, DUNYA]) {
    const top = d.toplar[y];
    if (d.birakildi && !top.dusuyor) continue;
    const [cx, cy] = m.p(d.dogruZamani[y], hiz(y, d.dogruZamani[y]));
    katman(ctx, belirme, () => { daire(ctx, cx, cy, SIMDI + NOKTA_HALE, R.hale); daire(ctx, cx, cy, SIMDI, DOGRULAR[y]); });
  }
  // Adlar
  const sy2 = sy, dunyaAd = yumusat(d.adlar[DUNYA]);
  if (dunyaAd > 0) {
    const son = m.p(dusmeSuresi(DUNYA), enHiz), yuk = m.sy(0) - m.sy(G_YER[DUNYA]), kos = m.sx(1) - m.sx(0);
    const cy = Math.max(son[1], plot.y + sy2 / 2), alt2 = cy + sy2 / 2, cizgiX = son[0] - (alt2 - son[1]) * kos / Math.max(yuk, 1);
    katman(ctx, dunyaAd, () => yaz(ctx, ADLAR[DUNYA], cizgiX - GRAFIK_KALINLIK / 2 - AD_CIZGI_ARA, cy, { ag: AG.etiket, renk: DOGRULAR[DUNYA], capa: "trailing" }));
  }
  const ayAd = yumusat(d.adlar[AY]);
  if (ayAd > 0) {
    const son = m.p(dusmeSuresi(AY), CARPMA_HIZI(AY));
    katman(ctx, ayAd, () => yaz(ctx, ADLAR[AY], son[0], son[1] - GRAFIK_TOP - NOKTA_HALE - AD_NOKTA_ARA, { ag: AG.etiket, renk: DOGRULAR[AY], capa: "bottomTrailing" }));
  }
  // Eğim kutusu
  const kutuG = yumusat(d.egimKutusu);
  if (kutuG > 0) katman(ctx, kutuG, () => {
    yuvarlakDikdortgen(ctx, kutu.x, kutu.y, kutu.w, kutu.h, 10);
    ctx.fillStyle = R.hale; ctx.fill(); ctx.strokeStyle = alfaRenk(R.ivme, 0.45); ctx.lineWidth = 1; ctx.stroke();
    const renkler = [R.ivme, DOGRULAR[DUNYA], DOGRULAR[AY]];
    EGIM_SATIRLARI.forEach((s, i) => yaz(ctx, s, kutu.x + KUTU_PAD.w, kutu.y + KUTU_PAD.h + i * sy, { ag: AG.etiket, renk: renkler[i], capa: "topLeading" }));
  });
  // Alan yazıları
  const dunyaAlan = yumusat(d.alanYazilari[DUNYA]);
  if (dunyaAlan > 0) katman(ctx, dunyaAlan, () => yaz(ctx, YUKSEKLIK_METNI, m.sx(DUNYA_ALAN.zaman), m.sy(DUNYA_ALAN.hiz), { ag: AG.etiket, renk: DOGRULAR[DUNYA], capa: "center" }));
  const ayAlan = yumusat(d.alanYazilari[AY]);
  if (ayAlan > 0) katman(ctx, ayAlan, () => yaz(ctx, YUKSEKLIK_METNI, (ayYazi.x + ayYazi.w + plot.x + plot.w) / 2, tCerceve.y - ALAN_ETIKET_ARA, { ag: AG.etiket, renk: DOGRULAR[AY], capa: "bottom" }));
}

function zeminCiz(ctx, panelGen, h, zeminY, bolme) {
  ctx.save();
  yuvarlakDikdortgen(ctx, 0, 0, panelGen, h, 14); ctx.clip();
  [{ x: 0, w: bolme }, { x: bolme, w: panelGen - bolme }].forEach((p, i) => {
    const z = ZEMIN[i];
    ctx.fillStyle = grad(ctx, 0, zeminY, 0, h, [[0, z.ust], [1, z.alt]]);
    ctx.fillRect(p.x, zeminY, p.w, h - zeminY);
    cizgi(ctx, [[p.x, zeminY + ZEMIN_KENAR / 2], [p.x + p.w, zeminY + ZEMIN_KENAR / 2]], z.kenar, ZEMIN_KENAR, { uc: "butt" });
  });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), belirme = yumusat(d.belirme), sy = satirYuksekligi();

  // Düşey ölçek
  const adlarUst = FOTO_UST + sy + AD_ARA, birakmaY = adlarUst + sy + BIRAKMA_ARA, zeminY = h - ZEMIN_YUK;
  const olcek = Math.max((zeminY - YARICAP - birakmaY) / YUKSEKLIK, 1);
  const ekranY = (m) => birakmaY + m * olcek;

  // Yatay yerleşim
  const rakamGen = Math.max(...CETVEL_ETIKETLERI.map((e) => olc(ctx, e.metin, AG.duz)));
  const yukGen = olc(ctx, YUKSEKLIK_METNI, AG.etiket), baslikGen = olc(ctx, BASLIK_METNI, AG.duz);
  const dunyaTaban = FOTO_SOL + CETVEL_GEN + CETVEL_ARA + rakamGen + YAZI_TOP + YARICAP;
  const adim = 2 * (YARICAP + AYRAC_ARA + AYRAC_CENTIK + AYRAC_YAZI_ARA) + yukGen;
  const icerik = dunyaTaban + adim + YARICAP + FOTO_SAG, gerek = Math.max(icerik, FOTO_SOL + baslikGen + FOTO_SAG);
  const pay = (w - PANEL_ARA - KART_PAY) * PANEL_PAYI;
  const panelGen = Math.min(Math.max(gerek, pay), gerek + PANEL_FAZLA), bosluk = panelGen - icerik;
  const sutunX = [dunyaTaban + bosluk * 0.3, dunyaTaban + bosluk * 0.3 + adim + bosluk * 0.4];
  const ayracX = [sutunX[0] + YARICAP + AYRAC_ARA, sutunX[1] - YARICAP - AYRAC_ARA];
  const bolme = (sutunX[0] + sutunX[1]) / 2;

  fotoZemin(ctx, 0, 0, panelGen, h);
  grafik(ctx, { x: panelGen + PANEL_ARA, y: KART_PAY, w: Math.max(w - panelGen - PANEL_ARA - KART_PAY, 1), h: Math.max(h - 2 * KART_PAY, 1) }, d);

  // Fotoğraf: zemin, başlık, adlar, cetvel
  katman(ctx, belirme, () => {
    zeminCiz(ctx, panelGen, h, zeminY, bolme);
    yaz(ctx, BASLIK_METNI, FOTO_SOL + 2, FOTO_UST, { ag: AG.duz, renk: BASLIK, capa: "topLeading" });
    for (const y of [DUNYA, AY]) yaz(ctx, ADLAR[y], sutunX[y], adlarUst, { ag: AG.etiket, renk: TOPLAR[y], capa: "top" });
    cetvel(ctx, FOTO_SOL, ekranY(0) - CETVEL_TASMA, CETVEL_GEN, zeminY - ekranY(0) + CETVEL_TASMA, CETVEL_CIZGILERI.map((c) => ({ y: ekranY(c.m), major: c.major })));
    for (const e of CETVEL_ETIKETLERI) {
      const y = Math.min(ekranY(e.m), zeminY - 1 - sy / 2);
      yaz(ctx, e.metin, FOTO_SOL + CETVEL_GEN + CETVEL_ARA, y, { ag: AG.duz, renk: CETVEL_YAZI, capa: "leading" });
    }
  });

  // Ayraçlar ve "20 m"
  if (d.alanZamani > 0) for (const y of [DUNYA, AY]) {
    const x = ayracX[y], ic = y === DUNYA ? 1 : -1, alt = ekranY(d.alanlar[y]);
    cizgi(ctx, [[x + ic * AYRAC_CENTIK, ekranY(0)], [x, ekranY(0)], [x, alt], [x + ic * AYRAC_CENTIK, alt]], TOPLAR[y], AYRAC_KALINLIK);
  }
  const yukG = yumusat(d.yukseklikYazisi);
  if (yukG > 0) katman(ctx, yukG, () => yaz(ctx, YUKSEKLIK_METNI, (ayracX[0] + ayracX[1]) / 2, ekranY(YUKSEKLIK / 2), { ag: AG.etiket, renk: YUKSEKLIK_YAZI, capa: "center" }));

  // Gölgeler, görüntüler, toplar
  for (const t of d.toplar) {
    const yakin = Math.min(Math.max((t.konum - (YUKSEKLIK - GOLGE_MENZIL)) / GOLGE_MENZIL, 0), 1) * belirme;
    if (yakin > 0) yumusakGolge(ctx, sutunX[t.yer], zeminY + 1, 2 * YARICAP + 5, 5, 0.4 * yakin);
  }
  const hayaletler = [];
  for (const g of d.goruntuler) {
    const top = d.toplar[g.yer];
    if (Math.abs(g.zaman - d.dogruZamani[g.yer]) < 1e-6) continue;
    const flas = top.dusuyor ? Math.max(0, 1 - (d.zaman - g.zaman) / FLAS_SONME) : 0;
    hayaletler.push({ x: sutunX[g.yer], y: ekranY(g.konum), flas, renk: TOPLAR[g.yer] });
  }
  const merkezler = d.toplar.map((t) => [sutunX[t.yer], ekranY(t.konum)]);
  for (const g of hayaletler) isik(ctx, g.x, g.y, YARICAP * PARLAMA_KATI, g.renk, PARLAMA_OP * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * g.flas));
  for (const y of [DUNYA, AY]) isik(ctx, merkezler[y][0], merkezler[y][1], YARICAP * PARLAMA_KATI, TOPLAR[y], PARLAMA_OP * belirme);
  ctx.save(); ctx.filter = `blur(${HAYALET_BULANIK}px)`;
  for (const g of hayaletler) golgeliTop(ctx, g.x, g.y, YARICAP, g.renk, HAYALET_OP + (1 - HAYALET_OP) * g.flas);
  ctx.restore();
  for (const y of [DUNYA, AY]) golgeliTop(ctx, merkezler[y][0], merkezler[y][1], YARICAP, TOPLAR[y], belirme);
}

// Sınama için (konsol)
export const model = { dusmeSuresi, dusulen, hiz, alanAlti, EGIM, durum };
