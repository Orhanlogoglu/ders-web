// `obliqueThrow` sahnesi (11. sınıf, İki Boyutta Sabit İvmeli Hareket): yerden 37° ile atılan topun stroboskop fotoğrafı + hız bileşenleri grafiği.
// Swift: FizikKit/.../Animations/ObliqueThrow.swift (model) + FizikDers/.../Views/Animations/ObliqueThrowView.swift (çizim).
import { RENK, ok as okCiz, sayiTR } from "../anim/cizim.js";
import { R, hex, pencere, sirali, yumusat, yaz, olc, daire, parlama, golgeliTop, yumusakGolge, haleliOk, bulanikCiz, bulanik, dikGrad, kagitKarti, cetvel } from "./_kuvvet.js";
import { tema } from "../anim/enerjiTema.js";
import { etema } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/enerji3d.js";
// Görsel stil: top ve zemin ile cetvel 3B laboratuvarda (lab); yörünge işaretleri, oklar, ızgara, etiketler ve grafik 2B üst katmanda. WebGL yoksa 2B yedek.

// ---------- Model (ObliqueThrow.swift) ----------
const g = 10, ILK_HIZ = 10, ACI = 37, SIN = 0.6, COS = 0.8, ARALIK = 0.2, OYNATMA = 0.25, INIS_SURESI = 3.2, OK_BUYUME = 0.4;
const yatayHiz = ILK_HIZ * COS, ilkDusey = ILK_HIZ * SIN, cikisSuresi = ilkDusey / g, ucusSuresi = 2 * cikisSuresi;
const bacakAralik = Math.round(cikisSuresi / ARALIK), aralikSayisi = 2 * bacakAralik;
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), ucusSuresi) : 0);
const konum = (zaman) => { const t = kisit(zaman); return { x: yatayHiz * t, y: ilkDusey * t - 0.5 * g * t * t }; };
const hiz = (zaman) => ({ x: yatayHiz, y: ilkDusey - g * kisit(zaman) });
const tepeYuksekligi = konum(cikisSuresi).y, menzil = konum(ucusSuresi).x;
const parlamaZamanlari = Array.from({ length: aralikSayisi + 1 }, (_, i) => Math.min(i * ARALIK, ucusSuresi));
const yatayAraliklar = parlamaZamanlari.slice(1).map((t, i) => konum(t).x - konum(parlamaZamanlari[i]).x);
const seviyeCiftleri = Array.from({ length: bacakAralik }, (_, i) => ({ cikis: parlamaZamanlari[i], inis: parlamaZamanlari[aralikSayisi - i] }));
const sirala = (p, i, n, uz, son) => sirali(p, i, n, uz, 0, son);

function durum(kare) {
  const atildi = kare.basladi("rise");
  const inisGecen = kare.ilerleme("fall") * INIS_SURESI;
  const hareket = cikisSuresi * kare.ilerleme("rise") + Math.min(inisGecen * OYNATMA, ucusSuresi - cikisSuresi);
  const zaman = atildi ? Math.min(hareket, ucusSuresi) : 0;
  const goruntuler = atildi
    ? parlamaZamanlari.map((t, i) => ({ t, i })).filter((o) => o.t <= zaman + 1e-9).map(({ t, i }) => {
      const p = konum(t), vy = hiz(t).y;
      return { zaman: t, yatay: p.x, yukseklik: p.y, dusey: vy, iniyor: i > bacakAralik, inis: i === aralikSayisi,
        bileske: i > 0 && i < aralikSayisi && Math.abs(vy) >= yatayHiz / 2 - 1e-9 };
    }) : [];
  const kurulum = kare.ilerleme("setup"), bilesenler = kare.ilerleme("components"), tepe = kare.ilerleme("top"), simetri = kare.ilerleme("symmetry");
  const ayri = pencere(kurulum, 0.6, 0.85);
  const yatay = [], dusey = [], aralar = [];
  for (let k = 0; k <= aralikSayisi; k++) {
    if (k === 0) { yatay.push(ayri); dusey.push(ayri); }
    else if (k <= bacakAralik) {
      const gos = sirala(bilesenler, k - 1, bacakAralik, 0.45, 0.45);
      const j = Math.min(k, bacakAralik - 1) - 1;
      yatay.push(gos); dusey.push(pencere(bilesenler, 0.5 + 0.2 * j, 0.75 + 0.2 * j)); aralar.push(gos);
    } else {
      const alindi = (parlamaZamanlari[k] - cikisSuresi) / OYNATMA;
      const gos = pencere(inisGecen, alindi, alindi + OK_BUYUME);
      yatay.push(k === aralikSayisi ? 0 : gos); dusey.push(k === aralikSayisi ? 0 : gos); aralar.push(gos);
    }
  }
  let durak;
  if (kare.basladi("fall")) durak = 1 - pencere(inisGecen, 0, 0.2);
  else if (kare.basladi("components")) durak = pencere(bilesenler, 0, 0.08);
  else durak = 0;
  const simdi = konum(zaman);
  return {
    zaman, yatay: simdi.x, yukseklik: simdi.y, dusey: hiz(zaman).y, atildi,
    gorunum: pencere(kurulum, 0, 0.3), atisOku: pencere(kurulum, 0.2, 0.45), aci: pencere(kurulum, 0.4, 0.6), ayri,
    ayriYazi: pencere(kurulum, 0.75, 1), goruntuler, yatayOklar: yatay, deyOklar: dusey, aralar, durak,
    tepe: pencere(tepe, 0, 0.35), tepeCizgisi: pencere(tepe, 0.35, 0.7), inisHalka: pencere(inisGecen, 2.5, 3),
    cift: pencere(simetri, 0, 0.3), eksen: pencere(simetri, 0.3, 0.6), menzil: pencere(simetri, 0.6, 0.9),
  };
}

// ---------- Çizim (ObliqueThrowView.swift) ----------
const C = {
  top: "#F28A2A", isik: "#FFB05C", isikOpak: 0.38, hiz: etema.hiz, hale: "rgba(255,255,255,0.92)", bileske: "#6F9FD8", hizYazi: etema.hiz,
  baslik: tema.ikincil, esle: "rgba(52,69,91,0.55)", izgara: "rgba(182,208,203,0.45)", izgaraBuyuk: "rgba(182,208,203,0.95)",
  zeminCizgi: "rgba(80,101,121,0.7)", yuzeyArka: "#D3E0DB", yuzeyOn: "#BFD1CB", zeminUst: "#C9D9D3", zeminOrta: "#BBCEC7", zeminAlt: "#A9BEB7",
  isaret: "rgba(52,69,91,0.78)", ayrac: "rgba(52,69,91,0.72)", mesafe: tema.yazi, vurgu: tema.yazi, yay: "rgba(52,69,91,0.85)", halka: "rgba(52,69,91,0.8)",
  cetvelGolge: "#6B5A2E", grafikHiz: RENK.vurgu, ink: R.ink, ikincil: R.ikincilYazi,
};
const INSET = 8, PANEL_ARA = 10, KART_MIN = 140, KOSE = 14, FOTO_UST = 8, FOTO_SOL = 10, FOTO_SAG = 10, FOTO_ALT = 5;
const KARE = 0.2, BUYUK_HER = 5, YARICAP_ORAN = 0.14, MIN_R = 5.5, MAX_R = 8, PARLAMA_OLCEK = 2.6, OK_ZAMANI = 0.12;
const BILESKE_KALINLIK = 2.2, BILESKE_OPAK = 0.9, BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, YAZI_BOSLUK = 4, KENAR_BOSLUK = 3, YUZEY_SOLMA = 4;
const YAY_ARA = 8, YAY_TASMA = 3, YAY_YAZI_ARA = 6, TEPE_YAZI_IC = 8;
const CETVEL_EN = 14, CETVEL_TASMA = 10, ISARET_BOY = 7, ISARET_EN = 9, ISARET_ARA = 2, CETVEL_ARA = 4;
const ISARET_UST = 3, ISARET_YUK = 7, ISARET_YARI = 4.5, SIRA_ARA = 15, AYRAC_CENTIK = 5, AYRAC_IC = 3, YAZI_ARA = 2, SIRA2_ARA = 7, ESLE_IC = 3, HALKA_ARA = 5;
const CUBUK_EN = 4.5, CUBUK_ARA = 4, DURAK_YAZI_ARA = 8, PARLAMA_SOLMA = 0.35, HAYALET = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;
const KART_IC = 4, GRAFIK_BASLIK_ARA = 2, ZAMAN_TIK_ARA = 2, HIZ_TIK_ARA = 8, EKSEN_TASMA = 8, ZAMAN_EKSEN_TASMA = 14, BASLIK_ARA = 6, ZAMAN_BASLIK_ARA = 20;
const GRAFIK_CIZGI = 3.5, GRAFIK_TOP = 4.5, GRAFIK_HALE = 1.5, GRAFIK_SIMDI = 5.2, KART_HALKA = 10, SURE_KAYMA = 9, SURE_TIK = 5, SIMGE_ARA = 8, KART_SAG = 10;
const HIZ_ARALIGI = [-7, 9];
const satir = 24;

const basYariGen = (uz, lw) => { const bas = Math.min(4.5 * lw, uz * 0.6); return 2.6 * lw * bas / (4.5 * lw); };
const yariKutu = (ctx, metin, o = {}) => olc(ctx, metin, o).g;

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), gorunum = yumusat(d.gorunum);
  const basPayi = BAS_YARI + HALE_PAYI;

  // Ölçek
  const deyDegerGen = yariKutu(ctx, sayiTR(ilkDusey, 1) + " m/s");
  const solMenzil = FOTO_SOL + deyDegerGen + YAZI_BOSLUK + basPayi;
  const inisMenzil = MAX_R + HALKA_ARA;
  const sagMenzil = inisMenzil + CETVEL_ARA + ISARET_BOY + ISARET_ARA + CETVEL_EN + ISARET_ARA + ISARET_BOY + FOTO_SAG;
  const kenarDerinlik = basPayi + 3;
  const zeminBandi = SIRA_ARA + YAZI_ARA + satir + SIRA2_ARA + YAZI_ARA + satir + FOTO_ALT;
  const yaricap = (s) => Math.min(Math.max(YARICAP_ORAN * s, MIN_R), MAX_R);
  const fotoYuk = (s) => zeminBandi + kenarDerinlik + tepeYuksekligi * s + Math.max(yaricap(s) + HALKA_ARA, basPayi) + YAZI_BOSLUK + satir + FOTO_UST;
  let olcek = Math.max((w - solMenzil - sagMenzil) / menzil, 5);
  while (olcek > 5 && h - INSET - PANEL_ARA - fotoYuk(olcek) < KART_MIN) olcek -= 0.25;
  const r = yaricap(olcek);
  const artan = Math.max(w - (solMenzil + menzil * olcek + sagMenzil), 0);
  const atisX = solMenzil + artan / 2, atisY = h - zeminBandi - kenarDerinlik;
  const temasY = atisY + r, kenarY = atisY + kenarDerinlik;
  const foto = { x: 0, y: h - fotoYuk(olcek), g: w, h: fotoYuk(olcek) };
  const kart = { x: INSET, y: INSET, g: Math.max(w - 2 * INSET, 1), h: Math.max(foto.y - PANEL_ARA - INSET, 40) };
  const nokta = (x, y) => [atisX + x * olcek, atisY - y * olcek];
  const uz = (m) => m * olcek;
  const atis = nokta(0, 0), tepe = nokta(konum(cikisSuresi).x, tepeYuksekligi);
  const yatayUz = uz(yatayHiz * OK_ZAMANI), deyUz = (s) => uz(s * OK_ZAMANI);
  const cetvelX = nokta(menzil, 0)[0] + inisMenzil + CETVEL_ARA + ISARET_BOY + ISARET_ARA + CETVEL_EN / 2;
  const cetvelUst = tepe[1] - CETVEL_TASMA;
  const cet = { x: cetvelX - CETVEL_EN / 2, y: cetvelUst, g: CETVEL_EN, h: temasY + 1 - cetvelUst };

  // Zemin (açık laboratuvar geçişi) ve grafik kartı
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, tema.ust); fon.addColorStop(1, tema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  kart_(ctx, kart, d, (t) => nokta(konum(t).x, 0)[0], r);

  // Fotoğraf
  ctx.save();
  ctx.beginPath(); ctx.roundRect(foto.x, foto.y, foto.g, foto.h, KOSE); ctx.clip();
  ctx.save(); ctx.globalAlpha = gorunum;
  izgara(ctx, uz(KARE), atis, foto.y, w, temasY - YUZEY_SOLMA);
  ctx.restore();
  // 3B: zemin ve cetvel (yedek: 2B)
  const tikSayisi = Math.round(tepeYuksekligi / KARE);
  const tikler = Array.from({ length: tikSayisi + 1 }, (_, i) => ({ y: nokta(0, i * KARE)[1], buyuk: i % BUYUK_HER === 0 }));
  const zeminBoyutlu = lab?.ciz(ctx, (L) => {
    const alt = h - temasY + 30;
    L.kutu(w / 2, temasY + alt / 2, 27, w + 120, alt, 75, 0xbfd1cb, gorunum, .25);
    L.kutu(cet.x + cet.g / 2, cet.y + cet.h / 2, 0, cet.g, cet.h, 10, 0xf3d27e, gorunum, .6);
  });
  ctx.save(); ctx.globalAlpha = gorunum;
  if (!zeminBoyutlu) { zemin(ctx, temasY - YUZEY_SOLMA, kenarY, w, h); cetvel(ctx, cet.x, cet.y, cet.g, cet.h, tikler); }
  else {
    ctx.beginPath(); for (const t of tikler) { ctx.moveTo(cet.x, t.y); ctx.lineTo(cet.x + (t.buyuk ? cet.g * 0.55 : cet.g * 0.32), t.y); }
    ctx.strokeStyle = "#4A3208"; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, temasY); ctx.lineTo(w, temasY); ctx.strokeStyle = C.zeminCizgi; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
  yaz(ctx, "Görüntüler " + sayiTR(ARALIK, 1) + " s arayla", FOTO_SOL, foto.y + FOTO_UST, { kalin: false, agirlik: 500, renk: C.baslik, bag: [0, 0], opaklik: gorunum });
  yaz(ctx, "1 kare = " + sayiTR(KARE, 1) + " m", FOTO_SOL, foto.y + FOTO_UST + satir, { kalin: false, agirlik: 500, renk: C.baslik, bag: [0, 0], opaklik: gorunum });

  // Gölgeler ve işaretler
  const simdi = nokta(d.yatay, d.yukseklik);
  yumusakGolge(ctx, simdi[0], temasY + 1.5, 3.4 * r, 5, 0.4 * gorunum);
  bulanik(ctx, 1.5, `rgba(74,50,8,${0.35 * gorunum})`, () => { daire(ctx, cetvelX, simdi[1], 0.95 * r); ctx.fill(); });
  for (const im of d.goruntuler) {
    const c = nokta(im.yatay, im.yukseklik);
    ctx.beginPath(); ctx.moveTo(c[0], kenarY + ISARET_UST); ctx.lineTo(c[0] + ISARET_YARI, kenarY + ISARET_UST + ISARET_YUK); ctx.lineTo(c[0] - ISARET_YARI, kenarY + ISARET_UST + ISARET_YUK); ctx.closePath();
    ctx.fillStyle = C.isaret; ctx.fill();
    const yan = im.iniyor ? 1 : -1, ucX = im.iniyor ? cet.x + cet.g + ISARET_ARA : cet.x - ISARET_ARA;
    ctx.beginPath(); ctx.moveTo(ucX, c[1]); ctx.lineTo(ucX + yan * ISARET_BOY, c[1] - ISARET_EN / 2); ctx.lineTo(ucX + yan * ISARET_BOY, c[1] + ISARET_EN / 2); ctx.closePath();
    ctx.fillStyle = C.isaret; ctx.fill();
  }

  // Zemin: ayraçlar
  const sira = kenarY + SIRA_ARA;
  d.aralar.forEach((gos0, k) => {
    if (!(k + 1 < parlamaZamanlari.length)) return;
    const gos = yumusat(gos0);
    if (!(gos > 0)) return;
    const x0 = nokta(konum(parlamaZamanlari[k]).x, 0)[0] + AYRAC_IC, x1 = nokta(konum(parlamaZamanlari[k + 1]).x, 0)[0] - AYRAC_IC;
    ctx.save(); ctx.globalAlpha = gos;
    ayrac(ctx, x0, x1, sira, C.ayrac);
    yaz(ctx, sayiTR(yatayAraliklar[0], 1) + " m", (x0 + x1) / 2, sira + YAZI_ARA, { renk: C.mesafe, bag: [0.5, 0] });
    ctx.restore();
  });
  const menzilGos = yumusat(d.menzil);
  if (menzilGos > 0) {
    const x0 = atis[0] + AYRAC_IC, x1 = nokta(menzil, 0)[0] - AYRAC_IC, y = sira + YAZI_ARA + satir + SIRA2_ARA;
    ctx.save(); ctx.globalAlpha = menzilGos;
    ayrac(ctx, x0, x1, y, C.ayrac);
    yaz(ctx, "*x* = " + sayiTR(menzil, 1) + " m", (x0 + x1) / 2, y + YAZI_ARA, { renk: C.mesafe, bag: [0.5, 0] });
    ctx.restore();
  }

  // Kesik çizgiler
  const ciftGos = yumusat(d.cift);
  if (ciftGos > 0 && seviyeCiftleri.length > 1) {
    const sol = nokta(konum(seviyeCiftleri[1].cikis).x, konum(seviyeCiftleri[1].cikis).y), sag = nokta(konum(seviyeCiftleri[1].inis).x, konum(seviyeCiftleri[1].inis).y);
    const a = sol[0] + r + ESLE_IC, b = sag[0] - r - ESLE_IC, orta = (a + b) / 2, yari = (b - a) / 2 * ciftGos;
    ctx.save(); ctx.globalAlpha = ciftGos; kesikCizgi(ctx, [orta - yari, sol[1]], [orta + yari, sol[1]], C.esle); ctx.restore();
  }
  const eksenGos = yumusat(d.eksen);
  if (eksenGos > 0) { ctx.save(); ctx.globalAlpha = eksenGos; kesikCizgi(ctx, [tepe[0], tepe[1] + r + ESLE_IC + 1], [tepe[0], temasY], C.esle); ctx.restore(); }
  const tepeCizgi = yumusat(d.tepeCizgisi);
  if (tepeCizgi > 0) {
    const a = tepe[0] + r + ESLE_IC, b = cet.x - ISARET_ARA - ISARET_BOY - 2;
    kesikCizgi(ctx, [a, tepe[1]], [a + (b - a) * tepeCizgi, tepe[1]], C.esle);
    yaz(ctx, sayiTR(tepeYuksekligi, 1) + " m", b, tepe[1] - YAZI_BOSLUK, { renk: C.mesafe, bag: [1, 1], opaklik: tepeCizgi });
  }

  // Atış: bileşenlere ayrılış
  const tarama = Math.atan2(ilkDusey, yatayHiz), yon = [Math.cos(tarama), -Math.sin(tarama)];
  const atisDey = deyUz(ilkDusey);
  const atisKuyruk = [atis[0] + r * yon[0], atis[1] + r * yon[1]], atisUc = [atisKuyruk[0] + yatayUz, atisKuyruk[1] - atisDey];
  const ayri = yumusat(d.ayri);
  if (ayri > 0) {
    ctx.beginPath(); ctx.moveTo(atisUc[0], atis[1]); ctx.lineTo(...atisUc); ctx.lineTo(atis[0], atisUc[1]);
    ctx.strokeStyle = `rgba(52,69,91,${0.55 * ayri})`; ctx.lineWidth = 1.4; ctx.lineCap = "butt"; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
  }

  // Hız okları
  const ok = (o, dx, dy) => haleliOk(ctx, o, [o[0] + dx, o[1] + dy], C.hiz, C.hale);
  const bileske = (o, dx, dy, opak) => { ctx.save(); ctx.globalAlpha = opak * BILESKE_OPAK; haleliOk(ctx, o, [o[0] + dx, o[1] + dy], C.bileske, C.hale, BILESKE_KALINLIK); ctx.restore(); };
  const kenar = (c, dx, dy) => { const u = Math.max(Math.hypot(dx, dy), 1e-6); return [c[0] + r * dx / u, c[1] + r * dy / u]; };
  const atisGos = yumusat(d.atisOku);
  if (atisGos > 0) {
    const dx = atisUc[0] - atisKuyruk[0], dy = atisUc[1] - atisKuyruk[1];
    if (ayri < 1) { ctx.save(); ctx.globalAlpha = atisGos * (1 - ayri); ok(atisKuyruk, dx, dy); ctx.restore(); }
    if (ayri > 0) bileske(atisKuyruk, dx, dy, atisGos * ayri);
  }
  const ilkY = yumusat(d.yatayOklar[0]), ilkD = yumusat(d.deyOklar[0]);
  if (ilkY > 0) ok(kenar(atis, 1, 0), yatayUz * ilkY, 0);
  if (ilkD > 0) ok(kenar(atis, 0, -1), 0, -atisDey * ilkD);
  d.goruntuler.forEach((im, k) => {
    if (k < 1) return;
    const c = nokta(im.yatay, im.yukseklik);
    if (k < d.yatayOklar.length) {
      const s = yumusat(d.yatayOklar[k]);
      if (s > 0) { ctx.save(); ctx.globalAlpha = s; ok(kenar(c, 1, 0), yatayUz, 0); ctx.restore(); }
    }
    if (k < d.deyOklar.length) {
      const s = yumusat(d.deyOklar[k]);
      if (s > 0 && Math.abs(im.dusey) > 1e-9) {
        const dy = -deyUz(im.dusey);
        ok(kenar(c, 0, dy), 0, dy * s);
        if (im.bileske) bileske(kenar(c, yatayUz, dy), yatayUz * s, dy * s, 1);
      }
    }
  });

  // Açı
  const acıGos = yumusat(d.aci);
  const yayR = r + Math.hypot(yatayUz, atisDey) + YAY_ARA;
  if (acıGos > 0) {
    ctx.save(); ctx.globalAlpha = acıGos;
    ctx.beginPath();
    ctx.moveTo(atis[0] + r + yatayUz + HALE_PAYI + 2, atis[1]); ctx.lineTo(atis[0] + yayR + YAY_TASMA, atis[1]);
    ctx.moveTo(atisUc[0] + 3 * yon[0], atisUc[1] + 3 * yon[1]); ctx.lineTo(atis[0] + (yayR + YAY_TASMA) * yon[0], atis[1] + (yayR + YAY_TASMA) * yon[1]);
    ctx.strokeStyle = C.esle; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const a = tarama * i / 24; const x = atis[0] + yayR * Math.cos(a), y = atis[1] - yayR * Math.sin(a); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = C.hale; ctx.lineWidth = 5; ctx.lineCap = "butt"; ctx.stroke();
    ctx.strokeStyle = C.yay; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }

  // Görüntüler ve top
  const hayaletler = [];
  for (const im of d.goruntuler) {
    if (!(Math.abs(im.zaman - d.zaman) > 1e-6)) continue;
    const yas = (d.zaman - im.zaman) / OYNATMA;
    hayaletler.push({ c: nokta(im.yatay, im.yukseklik), parlak: Math.max(0, 1 - yas / PARLAMA_SOLMA) });
  }
  for (const hy of hayaletler) parlama(ctx, hy.c[0], hy.c[1], r * PARLAMA_OLCEK, C.isik, C.isikOpak * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * hy.parlak));
  parlama(ctx, simdi[0], simdi[1], r * PARLAMA_OLCEK, C.isik, C.isikOpak * gorunum);
  const topBoyutlu = lab?.ciz(ctx, (L) => {
    for (const hy of hayaletler) L.top(hy.c[0], hy.c[1], 0, r, 0xf28a2a, HAYALET + (1 - HAYALET) * hy.parlak, .5);
    L.top(simdi[0], simdi[1], 0, r, 0xf28a2a, gorunum, .6);
  });
  if (!topBoyutlu) {
    bulanikCiz(ctx, HAYALET_BULANIK, () => { for (const hy of hayaletler) golgeliTop(ctx, hy.c[0], hy.c[1], r, C.top, HAYALET + (1 - HAYALET) * hy.parlak); });
    golgeliTop(ctx, simdi[0], simdi[1], r, C.top, gorunum);
  }

  // Atış yazıları
  if (atisGos > 0) {
    const alt = Math.min(atisUc[1], atis[1] - r - atisDey) - HALE_PAYI - YAZI_BOSLUK;
    const ikinciOk = deyUz(hiz(ARALIK).y), ikinciBas = basYariGen(ikinciOk, 4);
    let sag = nokta(konum(ARALIK).x, 0)[0] - ikinciBas - HALE_PAYI - YAZI_BOSLUK;
    for (let i = 0; i <= 40; i++) {
      const p = konum(ARALIK * i / 40), b = nokta(p.x, p.y);
      if (b[1] - r < alt && b[1] + r > alt - satir) sag = Math.min(sag, b[0] - r - YAZI_BOSLUK);
    }
    yaz(ctx, "*v*₀ = " + sayiTR(ILK_HIZ, 0) + " m/s", sag, alt, { renk: C.hizYazi, bag: [1, 1], opaklik: atisGos });
  }
  if (acıGos > 0) yaz(ctx, sayiTR(ACI, 0) + "°", atis[0] + yayR * Math.cos(tarama / 2) + YAY_YAZI_ARA, atis[1] - yayR * Math.sin(tarama / 2), { renk: C.vurgu, bag: [0, 0.5], opaklik: acıGos });
  const ayriYazi = yumusat(d.ayriYazi);
  if (ayriYazi > 0) {
    yaz(ctx, sayiTR(yatayHiz, 1) + " m/s", atis[0] + yayR + YAY_YAZI_ARA, atis[1], { renk: C.hizYazi, bag: [0, 0.5], opaklik: ayriYazi });
    yaz(ctx, sayiTR(ilkDusey, 1) + " m/s", atis[0] - basPayi - YAZI_BOSLUK, atis[1] - r - atisDey / 2, { renk: C.hizYazi, bag: [1, 0.5], opaklik: ayriYazi });
  }

  // Tepe ve yere değme
  const tepeGos = yumusat(d.tepe);
  if (tepeGos > 0) {
    ctx.save(); ctx.globalAlpha = tepeGos;
    halka(ctx, tepe[0], tepe[1], r + HALKA_ARA, C.halka);
    ctx.restore();
    yaz(ctx, "*v* = *v*ₓ = " + sayiTR(Math.hypot(hiz(cikisSuresi).x, hiz(cikisSuresi).y), 1) + " m/s", tepe[0] - TEPE_YAZI_IC, tepe[1] - Math.max(r + HALKA_ARA, basPayi) - YAZI_BOSLUK,
      { renk: C.hizYazi, bag: [0, 1], opaklik: tepeGos });
  }
  const inisGos = yumusat(d.inisHalka);
  if (inisGos > 0) { ctx.save(); ctx.globalAlpha = inisGos; const p = nokta(menzil, 0); halka(ctx, p[0], p[1], r + HALKA_ARA, C.halka); ctx.restore(); }
  ctx.restore();
}

function halka(ctx, x, y, r, renk) { daire(ctx, x, y, r); ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.stroke(); }
function kesikCizgi(ctx, a, b, renk) {
  ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.strokeStyle = renk; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
}
function ayrac(ctx, a, b, y, renk) {
  ctx.beginPath(); ctx.moveTo(a, y - AYRAC_CENTIK); ctx.lineTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b, y - AYRAC_CENTIK);
  ctx.strokeStyle = renk; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineCap = "butt";
}

function izgara(ctx, hucre, orijin, ust, sag, alt) {
  if (!(hucre > 2)) return;
  const kucuk = [], buyuk = [];
  let i = Math.ceil(-orijin[0] / hucre);
  while (orijin[0] + i * hucre <= sag) { const x = orijin[0] + i * hucre; ((i % BUYUK_HER + BUYUK_HER) % BUYUK_HER === 0 ? buyuk : kucuk).push([x, ust, x, alt]); i++; }
  let j = Math.ceil((orijin[1] - alt) / hucre);
  while (orijin[1] - j * hucre >= ust) { const y = orijin[1] - j * hucre; ((j % BUYUK_HER + BUYUK_HER) % BUYUK_HER === 0 ? buyuk : kucuk).push([0, y, sag, y]); j++; }
  for (const [liste, renk] of [[kucuk, C.izgara], [buyuk, C.izgaraBuyuk]]) {
    ctx.beginPath(); for (const [a, b, c, e] of liste) { ctx.moveTo(a, b); ctx.lineTo(c, e); }
    ctx.strokeStyle = renk; ctx.lineWidth = 1; ctx.lineCap = "butt"; ctx.stroke();
  }
}

function zemin(ctx, yuzey, kenarY, w, h) {
  const ust = Math.max(kenarY - yuzey, 1);
  let gr = ctx.createLinearGradient(0, yuzey, 0, yuzey + ust);
  gr.addColorStop(0, "rgba(211,224,219,0)"); gr.addColorStop(0.3, C.yuzeyArka); gr.addColorStop(1, C.yuzeyOn);
  ctx.fillStyle = gr; ctx.fillRect(0, yuzey, w, ust);
  const bant = Math.max(h - kenarY, 1);
  gr = ctx.createLinearGradient(0, kenarY, 0, kenarY + bant);
  gr.addColorStop(0, C.zeminUst); gr.addColorStop(0.15, C.zeminOrta); gr.addColorStop(1, C.zeminAlt);
  ctx.fillStyle = gr; ctx.fillRect(0, kenarY, w, bant);
  ctx.beginPath(); ctx.moveTo(0, kenarY); ctx.lineTo(w, kenarY); ctx.strokeStyle = C.zeminCizgi; ctx.lineWidth = 1.5; ctx.stroke();
}

// ---- Grafik kartı: hız bileşenleri–zaman ----
function kart_(ctx, kart, d, zamanX, r) {
  const gorunum = yumusat(d.gorunum), ink = C.ink, ikincil = C.ikincil;
  kagitKarti(ctx, kart.x, kart.y, kart.g, kart.h);
  const ustCiz = kart.y + KART_IC + satir + GRAFIK_BASLIK_ARA, altCiz = kart.y + kart.h - KART_IC - satir - ZAMAN_TIK_ARA;
  const sol = zamanX(0), sag = zamanX(ucusSuresi);
  const harita = { x: sol, y: ustCiz, g: Math.max(sag - sol, 1), h: Math.max(altCiz - ustCiz, 1) };
  const sx = (t) => harita.x + harita.g * (t / ucusSuresi);
  const sy = (v) => harita.y + harita.h - harita.h * ((v - HIZ_ARALIGI[0]) / (HIZ_ARALIGI[1] - HIZ_ARALIGI[0]));
  const nk = (t, v) => [sx(t), sy(v)];
  const sifir = sy(0);

  const kucuk = [], buyuk = [];
  const adim = Math.round(ucusSuresi / (ARALIK / 2));
  for (let i = 0; i <= adim; i++) { const x = sx(i * ARALIK / 2); (i % 2 === 0 ? buyuk : kucuk).push([x, ustCiz, x, altCiz]); }
  for (let v = -ilkDusey; v <= yatayHiz + 1e-9; v += 2) kucuk.push([sol, sy(v), sag, sy(v)]);
  ctx.lineCap = "butt";
  ctx.beginPath(); for (const [a, b, c, e] of kucuk) { ctx.moveTo(a, b); ctx.lineTo(c, e); }
  ctx.strokeStyle = "rgba(156,203,214,0.55)"; ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath(); for (const [a, b, c, e] of buyuk) { ctx.moveTo(a, b); ctx.lineTo(c, e); }
  ctx.strokeStyle = "rgba(111,179,196,0.7)"; ctx.lineWidth = 1; ctx.stroke();

  // Eksenler, bölmeler, başlıklar
  ctx.save(); ctx.globalAlpha = gorunum;
  okCiz(ctx, sol, altCiz, sol, ustCiz - EKSEN_TASMA, { renk: ink, kalinlik: 2.5, hale: false });
  okCiz(ctx, sol, sifir, sag + ZAMAN_EKSEN_TASMA, sifir, { renk: ink, kalinlik: 2.5, hale: false });
  ctx.restore();
  for (const v of [yatayHiz, 0, -ilkDusey]) yaz(ctx, sayiTR(v, 1), sol - HIZ_TIK_ARA, sy(v), { kalin: false, agirlik: 500, renk: ikincil, bag: [1, 0.5], opaklik: gorunum });
  for (const t of [0, cikisSuresi, ucusSuresi]) yaz(ctx, sayiTR(t, 1), sx(t), altCiz + ZAMAN_TIK_ARA, { kalin: false, agirlik: 500, renk: ikincil, bag: [0.5, 0], opaklik: gorunum });
  yaz(ctx, "*v* (m/s)", sol + SIMGE_ARA, ustCiz - BASLIK_ARA, { kalin: false, agirlik: 600, renk: ink, bag: [0, 1], opaklik: gorunum });
  yaz(ctx, "*t* (s)", sag + ZAMAN_BASLIK_ARA, sifir, { kalin: false, agirlik: 600, renk: ink, bag: [0, 0.5], opaklik: gorunum });
  yaz(ctx, "*v*ₓ", sag + SIMGE_ARA, sy(yatayHiz), { renk: C.grafikHiz, bag: [0, 0.5], opaklik: gorunum });
  yaz(ctx, "*v*ᵧ", sag + SIMGE_ARA, sy(hiz(ucusSuresi).y), { renk: C.grafikHiz, bag: [0, 0.5], opaklik: gorunum });

  // Oynatma durumu
  const durumSag = kart.x + kart.g - KART_SAG, durumAlt = ustCiz - BASLIK_ARA, durak = yumusat(d.durak);
  yaz(ctx, "×¼ yavaş", durumSag, durumAlt, { kalin: false, agirlik: 500, renk: ikincil, bag: [1, 1], opaklik: gorunum * (1 - durak) });
  if (durak > 0) {
    ctx.save(); ctx.globalAlpha = durak;
    const metin = "an durduruldu", orta = durumAlt - satir / 2, cubukH = satir * 0.55;
    const solC = durumSag - olc(ctx, metin).g - DURAK_YAZI_ARA - 2 * CUBUK_EN - CUBUK_ARA;
    for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.roundRect(solC + i * (CUBUK_EN + CUBUK_ARA), orta - cubukH / 2, CUBUK_EN, cubukH, 1.2); ctx.fillStyle = ink; ctx.fill(); }
    yaz(ctx, metin, durumSag, orta, { renk: ink, bag: [1, 0.5] });
    ctx.restore();
  }

  // Süreler
  const sureler = yumusat(d.eksen);
  if (sureler > 0) {
    ctx.save(); ctx.globalAlpha = sureler;
    for (const b of [{ a: 0, b: cikisSuresi, yan: 1, t: "çıkış " + sayiTR(cikisSuresi, 1) + " s" }, { a: cikisSuresi, b: ucusSuresi, yan: -1, t: "iniş " + sayiTR(ucusSuresi - cikisSuresi, 1) + " s" }]) {
      const a = sx(b.a) + 3, c = sx(b.b) - 3, y = sifir + b.yan * SURE_KAYMA;
      ctx.beginPath(); ctx.moveTo(a, y - b.yan * SURE_TIK); ctx.lineTo(a, y); ctx.lineTo(c, y); ctx.lineTo(c, y - b.yan * SURE_TIK);
      ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineCap = "butt";
      yaz(ctx, b.t, (a + c) / 2, y + b.yan * 2, { renk: ink, bag: [0.5, b.yan > 0 ? 0 : 1] });
    }
    ctx.restore();
  }

  // Doğrular, görüntü noktaları, şimdiki an
  if (d.atildi) {
    if (d.zaman > 0) {
      ctx.beginPath(); ctx.moveTo(...nk(0, yatayHiz)); ctx.lineTo(...nk(d.zaman, yatayHiz)); ctx.moveTo(...nk(0, ilkDusey)); ctx.lineTo(...nk(d.zaman, d.dusey));
      ctx.strokeStyle = C.grafikHiz; ctx.lineWidth = GRAFIK_CIZGI; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
    }
    for (const im of d.goruntuler) for (const v of [yatayHiz, im.dusey]) {
      const c = nk(im.zaman, v);
      daire(ctx, c[0], c[1], GRAFIK_TOP + GRAFIK_HALE); ctx.fillStyle = R.hale; ctx.fill();
      golgeliTop(ctx, c[0], c[1], GRAFIK_TOP, C.top);
    }
    if (d.zaman < ucusSuresi - 1e-9) for (const v of [yatayHiz, d.dusey]) {
      const c = nk(d.zaman, v);
      daire(ctx, c[0], c[1], GRAFIK_SIMDI + GRAFIK_HALE); ctx.fillStyle = R.hale; ctx.fill();
      daire(ctx, c[0], c[1], GRAFIK_SIMDI); ctx.fillStyle = C.grafikHiz; ctx.fill();
    }
  }
  const tepe = yumusat(d.tepe);
  if (tepe > 0) { const c = nk(cikisSuresi, 0); daire(ctx, c[0], c[1], KART_HALKA); ctx.strokeStyle = hex(ink, 0.7 * tepe); ctx.lineWidth = 2; ctx.stroke(); }
}

export const model = { yatayHiz, ilkDusey, cikisSuresi, ucusSuresi, tepeYuksekligi, menzil, yatayAraliklar, parlamaZamanlari, durum, konum, hiz };
