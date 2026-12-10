// `horizontalThrow` sahnesi (11. sınıf, İki Boyutta Sabit İvmeli Hareket): bırakılan K ve yatay fırlatılan L bilyesinin stroboskop fotoğrafı.
// Swift: FizikKit/.../Animations/HorizontalThrow.swift (model) + FizikDers/.../Views/Animations/HorizontalThrowView.swift (çizim).
import { RENK, sayiTR } from "../anim/cizim.js";
import { hex, pencere, sirali, yumusat, yaz, olc, daire, fotoZemin, parlama, golgeliTop, yumusakGolge, haleliOk, bulanikCiz, dikGrad } from "./_kuvvet.js";

// ---------- Model (HorizontalThrow.swift) ----------
const g = 10, YUKSEKLIK = 3.2, YATAY_HIZ = 6, ARALIK = 0.2, OYNATMA = 0.25, DURAN_ARALIK = 3, INIS_SURESI = 3;
const dusmeSuresi = Math.sqrt(2 * YUKSEKLIK / g);
const aralikSayisi = Math.round(dusmeSuresi / ARALIK);
const durmaAni = DURAN_ARALIK * ARALIK;
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), dusmeSuresi) : 0);
const yatayKonum = (top, t) => (top === "L" ? YATAY_HIZ : 0) * kisit(t);
const yukseklik = (t) => { t = kisit(t); return YUKSEKLIK - 0.5 * g * t * t; };
const dusulen = (t) => YUKSEKLIK - yukseklik(t);
const dusey = (t) => g * kisit(t);
const menzil = yatayKonum("L", dusmeSuresi);
const parlamaZamanlari = Array.from({ length: aralikSayisi + 1 }, (_, i) => Math.min(i * ARALIK, dusmeSuresi));
const yatayAraliklar = parlamaZamanlari.slice(1).map((t, i) => yatayKonum("L", t) - yatayKonum("L", parlamaZamanlari[i]));

function durum(kare) {
  const birakildi = kare.basladi("fall");
  const inisGecen = kare.ilerleme("land") * INIS_SURESI;
  const hareket = durmaAni * kare.ilerleme("fall") + Math.min(inisGecen * OYNATMA, dusmeSuresi - durmaAni);
  const zaman = birakildi ? Math.min(hareket, dusmeSuresi) : 0;
  const goruntuler = birakildi
    ? parlamaZamanlari.map((t, i) => ({ t, i })).filter((o) => o.t <= zaman + 1e-9).map(({ t, i }) => ({
      zaman: t, dusulen: dusulen(t), yatay: yatayKonum("L", t), dusey: dusey(t), inis: i === aralikSayisi }))
    : [];
  const kurulum = kare.ilerleme("setup"), yatay = kare.ilerleme("horizontal"), dik = kare.ilerleme("vertical"), inis = kare.ilerleme("land");
  const oklu = DURAN_ARALIK;
  let durak;
  if (kare.basladi("land")) durak = 1 - pencere(inis, 0, 0.2 / INIS_SURESI);
  else if (kare.basladi("horizontal")) durak = pencere(yatay, 0, 0.08);
  else durak = 0;
  const inenAyrac = Array.from({ length: aralikSayisi - oklu }, () => pencere(inis, 0.3, 0.5));
  const sirala = (p, n, uz, son) => Array.from({ length: n }, (_, i) => sirali(p, i, n, uz, 0, son));
  return {
    zaman, dusulen: dusulen(zaman), yatay: yatayKonum("L", zaman), dusey: dusey(zaman),
    gorunum: pencere(kurulum, 0, 0.4), atisOku: pencere(kurulum, 0.35, 0.8), goruntuler,
    yatayOklar: sirala(yatay, oklu, 0.45, 0.75),
    aralar: [...sirala(yatay, oklu, 0.45, 0.75), ...inenAyrac],
    yatayYazi: pencere(yatay, 0.75, 1), deyOklar: sirala(dik, oklu, 0.4, 0.8), deyYazi: pencere(dik, 0.8, 1),
    durak, inis: pencere(inis, 0.3, 0.55), menzil: pencere(inis, 0.6, 0.9),
  };
}

// ---------- Çizim (HorizontalThrowView.swift) ----------
const C = {
  top: "#F28A2A", isik: "#FFD9A8", isikOpak: 0.55, hiz: "#3EA6FF", hale: "rgba(12,14,18,0.8)", hizYazi: "#8CC4FF",
  baslik: "rgba(255,255,255,0.72)", durak: "rgba(255,255,255,0.92)", ad: "rgba(255,255,255,0.88)", esle: "rgba(255,255,255,0.55)",
  izgara: "rgba(255,255,255,0.085)", zeminCizgi: "rgba(169,178,188,0.85)", zeminUst: "#4B535E", zeminOrta: "#333A43", zeminAlt: "#181B20",
  isaret: "rgba(255,255,255,0.72)", ayrac: "rgba(255,255,255,0.6)", mesafe: "rgba(255,255,255,0.88)", vurgu: "rgba(255,255,255,0.95)",
  tablaUst: "#5D6570", tablaAlt: "#3A414B", tablaKenar: "#B7C0CA", govdeSol: "#1A1E24", govdeSag: "#2C323B", govdeKenar: "#4A525C",
  direkKenar: "#3A414B", direkIsik: "#8D96A1", direkKoyu: "#2A3038", celikUst: "#A9B2BC", celikAlt: "#4A525C", tetik: "#D0574C",
};
const KOSE = 14, FOTO_UST = 8, FOTO_SAG = 12, FOTO_ALT = 5, KOL_ARA = 3, KOL_KALINLIK = 5, BASLANGIC_ARA = 0.6, KARE = 0.2;
const GORUNTU_ARA = 3.5, MIN_R = 5.5, MAX_R = 8, PARLAMA_OLCEK = 2.6, OK_ZAMANI = 0.12;
const TEZGAH_MIN = 26, KENAR_ARA = 5, TABLA_KALINLIK = 12, GOVDE_IC = 6, DIREK_IC = 15, DIREK_EN = 10, KOL_TASMA = 3;
const ATIS_YAZI_IC = 16, GOLGE_DUS = 3, ISARET_UST = 3, ISARET_YUK = 7, ISARET_YARI = 4.5, SIRA_ARA = 15;
const AYRAC_CENTIK = 5, AYRAC_IC = 3, YAZI_ARA = 2, SIRA2_ARA = 7, ESLE_IC = 3, BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, YAZI_BOSLUK = 4, HIZ_DUS = 3;
const CUBUK_EN = 4.5, CUBUK_ARA = 4, DURAK_YAZI_ARA = 8, HALKA_ARA = 5, INIS_YUKSELT = 6;
const PARLAMA_SOLMA = 0.35, HAYALET = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), gorunum = yumusat(d.gorunum);
  const satir = 24, baslikY = 24;
  const bilyeUst = FOTO_UST + satir + KOL_ARA + KOL_KALINLIK;
  const zeminBandi = SIRA_ARA + YAZI_ARA + satir + SIRA2_ARA + YAZI_ARA + satir + FOTO_ALT;
  const aralikM = BASLANGIC_ARA + menzil;
  const dikOlcek = (r) => (h - zeminBandi - bilyeUst - 2 * r) / YUKSEKLIK;
  const yatayOlcek = (r) => (w - TEZGAH_MIN - KENAR_ARA - 2 * r - FOTO_SAG) / aralikM;
  const yaricapOlcek = (o) => Math.min(Math.max((dusulen(ARALIK) * o - GORUNTU_ARA) / 2, MIN_R), MAX_R);
  const tahmin = Math.max(Math.min(dikOlcek(MAX_R), yatayOlcek(MAX_R)), 1);
  const r = yaricapOlcek(tahmin);
  const olcek = Math.max(Math.min(dikOlcek(r), yatayOlcek(r)), 1);
  const icerik = TEZGAH_MIN + KENAR_ARA + 2 * r + aralikM * olcek + FOTO_SAG;
  const sol = TEZGAH_MIN + KENAR_ARA + r + Math.max(w - icerik, 0) / 2;
  const ust = bilyeUst + r;
  const nokta = (x, dus) => [sol + (x + BASLANGIC_ARA) * olcek, ust + dus * olcek];
  const uz = (m) => m * olcek;
  const birakX = nokta(-BASLANGIC_ARA, 0)[0], atisX = nokta(0, 0)[0];
  const zeminY = nokta(0, YUKSEKLIK)[1] + r;
  const kenarX = birakX - r - KENAR_ARA;

  ctx.save();
  ctx.beginPath(); ctx.roundRect(0, 0, w, h, KOSE); ctx.clip();
  fotoZemin(ctx, 0, 0, w, h, KOSE);

  // Kareli kağıt, zemin, tezgâh, fırlatıcı
  ctx.save(); ctx.globalAlpha = gorunum;
  izgara(ctx, uz(KARE), nokta(0, 0), kenarX, w, zeminY);
  zemin(ctx, zeminY, w, h);
  tezgah(ctx, kenarX, ust + r, zeminY);
  const kolUst = ust - r - KOL_KALINLIK;
  firlatici(ctx, { x: kenarX - DIREK_IC, y: kolUst, g: DIREK_EN, h: ust + r - kolUst }, atisX + r + KOL_TASMA);

  // Başlık
  const sag = w - FOTO_SAG, durak = yumusat(d.durak), a = gorunum;
  yaz(ctx, "Görüntüler " + sayiTR(ARALIK, 1) + " s arayla", sag, FOTO_UST, { kalin: false, agirlik: 500, renk: C.baslik, bag: [1, 0], opaklik: a });
  yaz(ctx, "×¼ yavaş", sag, FOTO_UST + baslikY, { kalin: false, agirlik: 500, renk: C.baslik, bag: [1, 0], opaklik: a * (1 - durak) });
  ctx.restore();
  if (durak > 0) {
    ctx.save(); ctx.globalAlpha = durak;
    const metin = "an durduruldu", orta = FOTO_UST + baslikY * 1.5, cubukH = baslikY * 0.55;
    const solCubuk = sag - olc(ctx, metin).g - DURAK_YAZI_ARA - 2 * CUBUK_EN - CUBUK_ARA;
    for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.roundRect(solCubuk + i * (CUBUK_EN + CUBUK_ARA), orta - cubukH / 2, CUBUK_EN, cubukH, 1.2); ctx.fillStyle = C.durak; ctx.fill(); }
    yaz(ctx, metin, sag, orta, { renk: C.durak, bag: [1, 0.5] });
    ctx.restore();
  }
  yaz(ctx, "1 kare = " + sayiTR(KARE, 1) + " m", sag, FOTO_UST + 2 * baslikY, { kalin: false, agirlik: 500, renk: C.baslik, bag: [1, 0], opaklik: a });

  // Adlar ve atış hızı
  yaz(ctx, "K", birakX, FOTO_UST, { renk: C.ad, bag: [0.5, 0], opaklik: a });
  yaz(ctx, "L", atisX, FOTO_UST, { renk: C.ad, bag: [0.5, 0], opaklik: a });
  const atisGosterilen = yumusat(d.atisOku);
  yaz(ctx, "*v*ₓ = " + sayiTR(YATAY_HIZ, 0) + " m/s", atisX + ATIS_YAZI_IC, FOTO_UST, { renk: C.hizYazi, bag: [0, 0], opaklik: atisGosterilen });

  // Zemin: gölgeler, işaretler, ayraçlar
  const atilanSimdi = nokta(d.yatay, d.dusulen);
  for (const x of [birakX, atilanSimdi[0]]) yumusakGolge(ctx, x, zeminY + GOLGE_DUS, 3.4 * r, 5, 0.75 * gorunum);
  for (const im of d.goruntuler) {
    const x = nokta(im.yatay, 0)[0];
    ctx.beginPath(); ctx.moveTo(x, zeminY + ISARET_UST); ctx.lineTo(x + ISARET_YARI, zeminY + ISARET_UST + ISARET_YUK); ctx.lineTo(x - ISARET_YARI, zeminY + ISARET_UST + ISARET_YUK); ctx.closePath();
    ctx.fillStyle = C.isaret; ctx.fill();
  }
  const sira = zeminY + SIRA_ARA;
  d.aralar.forEach((gos0, k) => {
    if (!(k + 1 < parlamaZamanlari.length)) return;
    const gos = yumusat(gos0);
    if (!(gos > 0)) return;
    const x0 = nokta(yatayKonum("L", parlamaZamanlari[k]), 0)[0] + AYRAC_IC, x1 = nokta(yatayKonum("L", parlamaZamanlari[k + 1]), 0)[0] - AYRAC_IC;
    ctx.save(); ctx.globalAlpha = gos;
    ayrac(ctx, x0, x1, sira, C.ayrac);
    yaz(ctx, sayiTR(yatayAraliklar[0], 1) + " m", (x0 + x1) / 2, sira + YAZI_ARA, { renk: C.mesafe, bag: [0.5, 0] });
    ctx.restore();
  });
  const menzilGos = yumusat(d.menzil);
  if (menzilGos > 0) {
    const x0 = atisX + AYRAC_IC, x1 = nokta(menzil, 0)[0] - AYRAC_IC, y = sira + YAZI_ARA + satir + SIRA2_ARA;
    ctx.save(); ctx.globalAlpha = menzilGos;
    ayrac(ctx, x0, x1, y, C.ayrac);
    yaz(ctx, "*x* = " + sayiTR(menzil, 1) + " m", (x0 + x1) / 2, y + YAZI_ARA, { renk: C.mesafe, bag: [0.5, 0] });
    ctx.restore();
  }

  // Eşleme çizgileri
  for (const im of d.goruntuler) {
    const y = nokta(0, im.dusulen)[1], x0 = birakX + r + ESLE_IC, x1 = nokta(im.yatay, im.dusulen)[0] - r - ESLE_IC;
    if (!(x1 - x0 > 4)) continue;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y);
    ctx.strokeStyle = C.esle; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  }

  // Hız okları
  const yatayUz = uz(YATAY_HIZ * OK_ZAMANI), deyUz = (im) => uz(im.dusey * OK_ZAMANI);
  const ok = (o, dx, dy) => haleliOk(ctx, o, [o[0] + dx, o[1] + dy], C.hiz, C.hale);
  if (atisGosterilen > 0) { ctx.save(); ctx.globalAlpha = atisGosterilen; ok(nokta(0, 0), yatayUz, 0); ctx.restore(); }
  d.goruntuler.forEach((im, k) => {
    if (k < 1) return;
    const m = nokta(im.yatay, im.dusulen);
    if (k - 1 < d.yatayOklar.length) { const s = yumusat(d.yatayOklar[k - 1]); if (s > 0) ok(m, yatayUz * s, 0); }
    if (k - 1 < d.deyOklar.length) {
      const s = yumusat(d.deyOklar[k - 1]);
      if (s > 0) { const uzn = deyUz(im) * s; ok([birakX, m[1]], 0, uzn); ok(m, 0, uzn); }
    }
  });

  // Görüntüler ve bilyeler
  const hayaletler = [];
  for (const im of d.goruntuler) {
    if (!(Math.abs(im.zaman - d.zaman) > 1e-6)) continue;
    const yas = (d.zaman - im.zaman) / OYNATMA, parlak = Math.max(0, 1 - yas / PARLAMA_SOLMA), y = nokta(0, im.dusulen)[1];
    hayaletler.push({ c: [birakX, y], parlak }, { c: [nokta(im.yatay, 0)[0], y], parlak });
  }
  const bilyeler = [[birakX, atilanSimdi[1]], atilanSimdi];
  for (const hy of hayaletler) parlama(ctx, hy.c[0], hy.c[1], r * PARLAMA_OLCEK, C.isik, C.isikOpak * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * hy.parlak));
  for (const b of bilyeler) parlama(ctx, b[0], b[1], r * PARLAMA_OLCEK, C.isik, C.isikOpak * gorunum);
  bulanikCiz(ctx, HAYALET_BULANIK, () => { for (const hy of hayaletler) golgeliTop(ctx, hy.c[0], hy.c[1], r, C.top, HAYALET + (1 - HAYALET) * hy.parlak); });
  for (const b of bilyeler) golgeliTop(ctx, b[0], b[1], r, C.top, gorunum);

  // Ok yazıları
  const basPayi = BAS_YARI + HALE_PAYI, govdePayi = 4 / 2 + HALE_PAYI;
  d.goruntuler.forEach((im, k) => {
    if (!(k >= 1 && k - 1 < d.deyOklar.length)) return;
    const s = yumusat(d.deyOklar[k - 1]);
    if (!(s > 0) || !(k - 1 < DURAN_ARALIK)) return;
    yaz(ctx, sayiTR(dusey(k * ARALIK), 1) + " m/s", birakX + basPayi + YAZI_BOSLUK, nokta(0, im.dusulen)[1] + HIZ_DUS, { renk: C.hizYazi, bag: [0, 0], opaklik: s });
  });
  if (DURAN_ARALIK < d.goruntuler.length) {
    const im = d.goruntuler[DURAN_ARALIK], m = nokta(im.yatay, im.dusulen);
    const hy = yumusat(d.yatayYazi);
    yaz(ctx, "*v*ₓ", m[0] + yatayUz / 2 - YAZI_BOSLUK, m[1] - govdePayi - 2, { renk: C.hizYazi, bag: [0.5, 1], opaklik: hy });
    const vy = yumusat(d.deyYazi);
    yaz(ctx, "*v*ᵧ", m[0] - basPayi - YAZI_BOSLUK, m[1] + deyUz(im) / 2 + 2, { renk: C.hizYazi, bag: [1, 0.5], opaklik: vy });
  }

  // Yere değme
  const inis = yumusat(d.inis);
  if (inis > 0) {
    ctx.save(); ctx.globalAlpha = inis;
    const halka = r + HALKA_ARA;
    for (const b of bilyeler) { daire(ctx, b[0], b[1], halka); ctx.strokeStyle = "rgba(255,255,255,0.808)"; ctx.lineWidth = 2; ctx.stroke(); }
    yaz(ctx, "*t* = " + sayiTR(dusmeSuresi, 1) + " s", (bilyeler[0][0] + bilyeler[1][0]) / 2, bilyeler[0][1] - INIS_YUKSELT, { renk: C.vurgu, bag: [0.5, 1] });
    ctx.restore();
  }
  ctx.restore();
}

function izgara(ctx, hucre, orijin, sol, sag, alt) {
  if (!(hucre > 2)) return;
  ctx.beginPath();
  let x = sol + ((orijin[0] - sol) % hucre);
  if (x < sol) x += hucre;
  while (x <= sag) { ctx.moveTo(x, 0); ctx.lineTo(x, alt); x += hucre; }
  let y = orijin[1] - Math.floor(orijin[1] / hucre) * hucre;
  while (y <= alt + 0.5) { ctx.moveTo(sol, y); ctx.lineTo(sag, y); y += hucre; }
  ctx.strokeStyle = C.izgara; ctx.lineWidth = 1; ctx.lineCap = "butt"; ctx.stroke();
}

function zemin(ctx, ust, w, h) {
  const bant = Math.max(h - ust, 1);
  const gr = ctx.createLinearGradient(0, ust, 0, ust + bant);
  gr.addColorStop(0, C.zeminUst); gr.addColorStop(0.15, C.zeminOrta); gr.addColorStop(1, C.zeminAlt);
  ctx.fillStyle = gr; ctx.fillRect(0, ust, w, bant);
  ctx.beginPath(); ctx.moveTo(0, ust); ctx.lineTo(w, ust); ctx.strokeStyle = C.zeminCizgi; ctx.lineWidth = 1.5; ctx.stroke();
}

function tezgah(ctx, kenarX, ust, zeminY) {
  const tabla = { x: -2, y: ust, g: kenarX + 2, h: TABLA_KALINLIK };
  const govde = { x: -2, y: tabla.y + tabla.h, g: Math.max(kenarX - GOVDE_IC + 2, 0), h: Math.max(zeminY - (tabla.y + tabla.h), 0) };
  const yatayGrad = (x0, x1, a, b) => { const gr = ctx.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
  ctx.fillStyle = yatayGrad(govde.x, govde.x + govde.g, C.govdeSol, C.govdeSag); ctx.fillRect(govde.x, govde.y, govde.g, govde.h);
  ctx.beginPath(); ctx.moveTo(govde.x + govde.g, govde.y); ctx.lineTo(govde.x + govde.g, govde.y + govde.h);
  ctx.strokeStyle = C.govdeKenar; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(tabla.x, tabla.y, tabla.g, tabla.h, 1.5);
  ctx.fillStyle = dikGrad(ctx, tabla.y, tabla.y + tabla.h, C.tablaUst, C.tablaAlt); ctx.fill();
  ctx.beginPath(); ctx.moveTo(tabla.x, tabla.y + 0.5); ctx.lineTo(tabla.x + tabla.g, tabla.y + 0.5);
  ctx.strokeStyle = C.tablaKenar; ctx.lineWidth = 1.2; ctx.stroke();
}

function firlatici(ctx, direk, kolSonu) {
  const gr = ctx.createLinearGradient(direk.x, 0, direk.x + direk.g, 0);
  gr.addColorStop(0, C.direkKenar); gr.addColorStop(0.35, C.direkIsik); gr.addColorStop(1, C.direkKoyu);
  ctx.fillStyle = gr; ctx.fillRect(direk.x, direk.y, direk.g, direk.h);
  const kolG = Math.max(kolSonu - direk.x, 1);
  ctx.beginPath(); ctx.roundRect(direk.x, direk.y, kolG, KOL_KALINLIK, 1.5);
  ctx.fillStyle = dikGrad(ctx, direk.y, direk.y + KOL_KALINLIK, C.celikUst, C.celikAlt); ctx.fill();
  ctx.beginPath(); ctx.roundRect(direk.x + 2, direk.y - 3.5, 6, 3.5, 1); ctx.fillStyle = C.tetik; ctx.fill();
}

function ayrac(ctx, a, b, y, renk) {
  ctx.beginPath(); ctx.moveTo(a, y - AYRAC_CENTIK); ctx.lineTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b, y - AYRAC_CENTIK);
  ctx.strokeStyle = renk; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineCap = "butt";
}

export const model = { dusmeSuresi, aralikSayisi, menzil, yatayAraliklar, parlamaZamanlari, durum, dusulen, dusey };
