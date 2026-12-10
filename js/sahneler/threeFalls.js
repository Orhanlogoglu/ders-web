// `threeFalls` sahnesi (11. sınıf, Serbest Düşme): aynı yükseklikten üç top (bırakılan, aşağı atılan, yukarı atılan) + hız–zaman grafiği.
// Swift: FizikKit/.../Animations/ThreeFalls.swift (model) + FizikDers/.../Views/Animations/ThreeFallsView.swift (çizim).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import {
  R, pencere, olc, yaz, satirYuksekligi, daire, cizgi, katman, isik, golgeliTop, fotoZemin, kagitKarti,
  cetvel, haleliOk, duzOk, harita, yumusat, alfaRenk, yuvarlakDikdortgen,
} from "./_dusme.js";

// ---------- Model (ThreeFalls.swift) ----------
const ASAGI_HIZ = 5, YUKARI_HIZ = 10, G = 10, ARALIK = 0.5, DUSME_SURESI = 2, OYNATMA = 0.5;
const BIRAKILAN = 0, ASAGI = 1, YUKARI = 2; // Ball sırası: released, thrownDown, thrownUp
const ILK_HIZLAR = [0, ASAGI_HIZ, -YUKARI_HIZ];
const ARALIK_SAYISI = Math.round(DUSME_SURESI / ARALIK);
const FLAS_ZAMANLARI = Array.from({ length: ARALIK_SAYISI + 1 }, (_, i) => i * ARALIK);
const TEPE_ZAMANI = YUKARI_HIZ / G;
const zamanSinirla = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), DUSME_SURESI) : 0);
const hiz = (top, t) => ILK_HIZLAR[top] + G * zamanSinirla(t);
const yerDegistirme = (top, t) => { const s = zamanSinirla(t); return ILK_HIZLAR[top] * s + 0.5 * G * s * s; };
const TEPE_YER = yerDegistirme(YUKARI, TEPE_ZAMANI), EN_ALT = yerDegistirme(ASAGI, DUSME_SURESI);
const EGIM_YATAY = 1, EGIM_DUSEY = G * EGIM_YATAY;
const EGIM_UCGENLERI = [
  { top: YUKARI, bas: 0, ustte: false }, { top: BIRAKILAN, bas: 0.5, ustte: false }, { top: ASAGI, bas: 1, ustte: true },
];
const EN_ALT_HIZ = hiz(ASAGI, DUSME_SURESI);

function durum(kare) {
  const birakildi = kare.basladi("fall");
  const zaman = DUSME_SURESI * kare.ilerleme("fall");
  const goruntuler = [];
  if (birakildi) for (const t of FLAS_ZAMANLARI.filter((x) => x <= zaman + 1e-9)) for (const b of [0, 1, 2]) goruntuler.push({ top: b, zaman: t, yer: yerDegistirme(b, t), hiz: hiz(b, t) });
  const setup = kare.ilerleme("setup"), slope = kare.ilerleme("slope"), peak = kare.ilerleme("peak");
  const bump = (p) => (p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0);
  return {
    zaman, birakildi, dusuyor: birakildi && zaman < DUSME_SURESI - 1e-9,
    yer: [0, 1, 2].map((b) => yerDegistirme(b, zaman)), hizlar: [0, 1, 2].map((b) => hiz(b, zaman)),
    belirme: pencere(setup, 0, 0.4), firlatmaOklari: pencere(setup, 0.3, 0.65), ivmeOklari: pencere(setup, 0.6, 0.95),
    goruntuler,
    ucgenler: [[0, 0.3], [0.4, 0.6], [0.55, 0.75]].map(([a, b]) => pencere(slope, a, b)),
    ucgenYazilari: pencere(slope, 0.25, 0.45), egimKutusu: pencere(slope, 0.75, 0.95), ivmeNabzi: bump(pencere(slope, 0.75, 1)),
    tepe: pencere(peak, 0, 0.3), tepeNabzi: bump(pencere(peak, 0.25, 0.85)),
  };
}

// ---------- Çizim (ThreeFallsView.swift) ----------
const HIZ_YAZI = "#8CC4FF", IVME_YAZI = "#FFB25E", OK_HALESI = "rgba(12,14,18,0.8)";
const BASLIK = "rgba(255,255,255,0.72)", CETVEL_YAZI = "rgba(255,255,255,0.8)", PARLAMA_OP = 0.55;
const TOPLAR = ["#93D32C", "#E380F4", "#0AE1D6"];      // koyu temanın optik / elektrikManyetizma / dalgalar renkleri
const DOGRULAR = ["#5C7A00", "#AB34C0", "#077C79"];    // açık tema
const AG = { duz: 500, etiket: 700, eksen: 600 };

const PANEL_ARA = 12, KART_PAY = 8, PANEL_PAYI = 0.3, PANEL_FAZLA = 60;
const FOTO_UST = 10, FOTO_SOL = 12, FOTO_SAG = 10, FOTO_ALT = 8, TEPE_YAZI_UST = 4, YAVAS_ARA = 4;
const CETVEL_GEN = 22, CETVEL_TASMA = 8, CETVEL_ARA = 6, YAZI_SUTUN = 5;
const GORUNTU_ARA = 1.5, EN_AZ = 3, EN_COK = 6.5, PARLAMA_KATI = 2.6;
const OK_ZAMANI = 0.25, TOP_OK_ARA = 3, IVME_BOYU = 3, IVME_KAYMA = 26, BAS_YARI = 2.6 * 4, HALE_PAYI = 2.5, SUTUN_ARA = 2;
const INIS_ARA = 4, INIS_KAYMA = 0.25, OK_ALT = 4, TEPE_YAZI_ARA = 6, TEPE_ARA = 12;
const FLAS_SONME = 0.35, HAYALET_OP = 0.62, HAYALET_PARLAMA = 0.6, HAYALET_BULANIK = 0.6;
const KART_YAN = 14, KART_SAG = 16, KART_UST = 4, KART_ALT = 10, TIK_ARA = 13, ZAMAN_TIK_ARA = 6, EKSEN_TASMA = 12, HIZ_PAYI = 1.25, KAGIT_HUCRE = 12;
const GRAFIK_KALINLIK = 4.5, GRAFIK_TOP = 6.5, SIMDI = 7, TEPE_HALKA = 11;
const LEJ_UST = 6, LEJ_ARA_X = 14, LEJ_ARA_Y = 2, LEJ_SIMGE = 6, LEJ_SIMGE_ARA = 5;
const UCGEN_KALINLIK = 3, UCGEN_DOLGU = 0.16, BIR_SN_ZAMANI = 0.72, BIR_SN_ARA = 4, HIZ_ETIKET_ARA = 6;
const KUTU_IC = 3, KUTU_EKSEN = 10, KUTU_PAD = [{ w: 10, h: 5 }, { w: 6, h: 3 }, { w: 2, h: 2 }];

const aralik = (bas, son, adim) => { const l = []; for (let v = bas; v <= son + 1e-9; v += adim) l.push(v); return l; };
const BASLIK_METNI = "Görüntüler " + nicelikTR(ARALIK, "s", 1) + " arayla", YAVAS = "×½ yavaş";
const yazili = (m) => { const r = Math.round(m); return r < 0 || r % 10 === 0; };
const CETVEL_CIZGILERI = aralik(TEPE_YER, EN_ALT, 5).map((m) => ({ m, major: yazili(m) }));
const CETVEL_ETIKETLERI = aralik(TEPE_YER, EN_ALT, 5).filter(yazili).map((m) => ({ m, metin: Math.abs(m - EN_ALT) < 1e-9 ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
const TEPE_HIZ = "*v* = 0", TEPE_IVME = "*a* = *g*";
const ISIMLER = ["bırakılan", "aşağı atılan", "yukarı atılan"];
const ZAMAN_TIKLERI = aralik(0, DUSME_SURESI, 0.5).map((v) => ({ v, metin: sayiTR(v, 1) }));
const HIZ_TIKLERI = aralik(-YUKARI_HIZ, EN_ALT_HIZ, 5).map((v) => ({ v, metin: sayiTR(v, 0) }));
const EGIM_ZAMAN = nicelikTR(EGIM_YATAY, "s", 0), EGIM_HIZ = nicelikTR(EGIM_DUSEY, "m/s", 0);
const EGIM_SATIRLARI = ["eğim = *g*", "= " + nicelikTR(G, "m/s²", 0)];
const SUTUN = [1, 2, 0]; // top → soldan sütun sırası: yukarı 0, bırakılan 1, aşağı 2

function kareliIzgara(ctx, m) {
  const r = m.rect;
  const kucuk = (a) => (a > 1 ? a / Math.max(2, Math.round(a / KAGIT_HUCRE)) : Math.max(a, 1));
  const zamanAdim = kucuk(m.sx(0.5) - m.sx(0)), hizAdim = kucuk(m.sy(0) - m.sy(5)), sifir = m.sy(0);
  ctx.save();
  ctx.beginPath();
  for (let x = r.x; x <= r.x + r.w + 0.5; x += zamanAdim) { ctx.moveTo(x, r.y); ctx.lineTo(x, r.y + r.h); }
  for (const yon of [-1, 1]) for (let y = sifir; y >= r.y - 0.5 && y <= r.y + r.h + 0.5; y += yon * hizAdim) { ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.55); ctx.lineWidth = 0.6; ctx.stroke();
  ctx.beginPath();
  for (const t of ZAMAN_TIKLERI) if (t.v !== 0) { ctx.moveTo(m.sx(t.v), r.y); ctx.lineTo(m.sx(t.v), r.y + r.h); }
  for (const t of HIZ_TIKLERI) if (t.v !== 0) { ctx.moveTo(r.x, m.sy(t.v)); ctx.lineTo(r.x + r.w, m.sy(t.v)); }
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

function eksenler(ctx, m, kart) {
  const r = m.rect, sifir = m.sy(0);
  duzOk(ctx, r.x, r.y + r.h, r.x, r.y - EKSEN_TASMA, R.mürekkep, 2.5);
  duzOk(ctx, r.x, sifir, r.x + r.w + EKSEN_TASMA, sifir, R.mürekkep, 2.5);
  for (const t of HIZ_TIKLERI) yaz(ctx, t.metin, r.x - TIK_ARA, m.sy(t.v), { ag: AG.duz, renk: R.ikincil, capa: "trailing" });
  for (const t of ZAMAN_TIKLERI) yaz(ctx, t.metin, m.sx(t.v), r.y + r.h + ZAMAN_TIK_ARA, { ag: AG.duz, renk: R.ikincil, capa: "top" });
  yaz(ctx, "*v* (m/s)", r.x + 10, r.y - KART_UST, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomLeading" });
  yaz(ctx, "aşağı +", kart.x + kart.w - KART_YAN, r.y - KART_UST, { ag: AG.eksen, renk: R.ikincil, capa: "bottomTrailing" });
  yaz(ctx, "*t* (s)", r.x + r.w + 6, sifir - 6, { ag: AG.eksen, renk: R.mürekkep, capa: "bottomTrailing" });
}

function egim(ctx, m, d) {
  EGIM_UCGENLERI.forEach((u, i) => {
    const g = yumusat(d.ucgenler[i]);
    if (!(g > 0)) return;
    const t0 = u.bas, t1 = t0 + EGIM_YATAY, v0 = hiz(u.top, t0), v1 = v0 + EGIM_DUSEY;
    const a = m.p(t0, v0), c = m.p(t1, v1), b = u.ustte ? m.p(t0, v1) : m.p(t1, v0);
    const dolgu = Math.max(g - 0.5, 0) * 2;
    if (dolgu > 0) {
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.closePath();
      ctx.fillStyle = alfaRenk(R.ivme, UCGEN_DOLGU * dolgu); ctx.fill();
    }
    const nk = [a];
    if (g <= 0.5) { const k = g * 2; nk.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    else { const k = (g - 0.5) * 2; nk.push(b); nk.push([b[0] + (c[0] - b[0]) * k, b[1] + (c[1] - b[1]) * k]); }
    cizgi(ctx, nk, R.ivme, UCGEN_KALINLIK);
  });
  const yazilar = yumusat(d.ucgenYazilari), ilk = EGIM_UCGENLERI[0];
  if (yazilar > 0) katman(ctx, yazilar, () => {
    const v0 = hiz(ilk.top, ilk.bas);
    yaz(ctx, EGIM_ZAMAN, m.sx(ilk.bas + BIR_SN_ZAMANI * EGIM_YATAY), m.sy(v0) - UCGEN_KALINLIK / 2 - BIR_SN_ARA, { ag: AG.etiket, renk: R.ivme, capa: "bottom" });
    yaz(ctx, EGIM_HIZ, m.sx(ilk.bas + EGIM_YATAY) + UCGEN_KALINLIK / 2 + HIZ_ETIKET_ARA, m.sy(v0 + EGIM_DUSEY / 2), { ag: AG.etiket, renk: R.ivme, capa: "leading" });
  });
  const kutu = yumusat(d.egimKutusu);
  if (!(kutu > 0)) return;
  const sy = satirYuksekligi(), gen0 = Math.max(...EGIM_SATIRLARI.map((s) => olc(ctx, s, AG.etiket))), yuk0 = sy * EGIM_SATIRLARI.length;
  const sol = m.rect.x + 2.5 / 2 + KUTU_EKSEN, uygun = m.sx(EGIM_YATAY) - UCGEN_KALINLIK / 2 - KUTU_IC - sol;
  const pad = KUTU_PAD.find((p) => gen0 + 2 * p.w <= uygun) ?? KUTU_PAD[KUTU_PAD.length - 1];
  const x = sol, y = m.rect.y + KUTU_IC;
  katman(ctx, kutu, () => {
    yuvarlakDikdortgen(ctx, x, y, gen0 + 2 * pad.w, yuk0 + 2 * pad.h, 10);
    ctx.fillStyle = R.hale; ctx.fill(); ctx.strokeStyle = alfaRenk(R.ivme, 0.45); ctx.lineWidth = 1; ctx.stroke();
    EGIM_SATIRLARI.forEach((s, i) => yaz(ctx, s, x + pad.w, y + pad.h + i * sy, { ag: AG.etiket, renk: R.ivme, capa: "topLeading" }));
  });
}

function grafik(ctx, kart, d) {
  const belirme = yumusat(d.belirme), sy = satirYuksekligi();
  kagitKarti(ctx, kart.x, kart.y, kart.w, kart.h);
  const hizTikGen = Math.max(...HIZ_TIKLERI.map((t) => olc(ctx, t.metin, AG.duz)));
  // Lejant
  const lejSol = kart.x + KART_YAN, lejSag = kart.x + kart.w - KART_YAN, lej = [];
  let lx = lejSol, satir = 0;
  for (const b of [0, 1, 2]) {
    const gen = 2 * LEJ_SIMGE + LEJ_SIMGE_ARA + olc(ctx, ISIMLER[b], AG.eksen);
    if (lx > lejSol && lx + gen > lejSag) { satir++; lx = lejSol; }
    lej.push({ b, x: lx, satir }); lx += gen + LEJ_ARA_X;
  }
  const satirSayisi = satir + 1, lejYuk = LEJ_UST + satirSayisi * sy + (satirSayisi - 1) * LEJ_ARA_Y;
  const sol = kart.x + KART_YAN + hizTikGen + TIK_ARA, sag = kart.x + kart.w - KART_SAG;
  const ust = kart.y + KART_UST + sy + KART_UST, alt = kart.y + kart.h - KART_ALT - lejYuk - sy - ZAMAN_TIK_ARA;
  const plot = { x: sol, y: ust, w: Math.max(sag - sol, 40), h: Math.max(alt - ust, 40) };
  const m = harita(plot, 0, DUSME_SURESI, -YUKARI_HIZ - HIZ_PAYI, EN_ALT_HIZ + HIZ_PAYI);
  kareliIzgara(ctx, m);
  katman(ctx, belirme, () => {
    eksenler(ctx, m, kart);
    const ly = plot.y + plot.h + ZAMAN_TIK_ARA + sy + LEJ_UST;
    for (const e of lej) {
      const cy = ly + e.satir * (sy + LEJ_ARA_Y) + sy / 2, cx = e.x + LEJ_SIMGE;
      daire(ctx, cx, cy, LEJ_SIMGE + 1.5, DOGRULAR[e.b]); golgeliTop(ctx, cx, cy, LEJ_SIMGE, TOPLAR[e.b]);
      yaz(ctx, ISIMLER[e.b], e.x + 2 * LEJ_SIMGE + LEJ_SIMGE_ARA, cy, { ag: AG.eksen, renk: DOGRULAR[e.b], capa: "leading" });
    }
  });
  egim(ctx, m, d);
  if (d.birakildi && d.zaman > 0) for (const b of [0, 1, 2]) cizgi(ctx, [m.p(0, hiz(b, 0)), m.p(d.zaman, d.hizlar[b])], DOGRULAR[b], GRAFIK_KALINLIK);
  for (const g of d.goruntuler) {
    const [cx, cy] = m.p(g.zaman, g.hiz);
    daire(ctx, cx, cy, GRAFIK_TOP + 1.5, R.hale); golgeliTop(ctx, cx, cy, GRAFIK_TOP, TOPLAR[g.top]);
  }
  if (!d.birakildi || d.dusuyor) katman(ctx, belirme, () => {
    for (const b of [0, 1, 2]) {
      const [cx, cy] = m.p(d.zaman, d.hizlar[b]);
      daire(ctx, cx, cy, SIMDI + 1.5, R.hale); daire(ctx, cx, cy, SIMDI, DOGRULAR[b]);
    }
  });
  const tepe = yumusat(d.tepe);
  if (tepe > 0) {
    const [cx, cy] = m.p(TEPE_ZAMANI, 0);
    ctx.beginPath(); ctx.arc(cx, cy, TEPE_HALKA, 0, Math.PI * 2);
    ctx.strokeStyle = alfaRenk(R.mürekkep, 0.7 * tepe); ctx.lineWidth = 2; ctx.stroke();
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare), belirme = yumusat(d.belirme), sy = satirYuksekligi();
  const ust = TEPE_YER, alt = EN_ALT;

  // Düşey ölçek
  const tepeY = FOTO_UST + sy + TEPE_YAZI_UST + sy / 2, aralikPx = alt - ust;
  const altSinir = h - FOTO_ALT - sy - YAVAS_ARA - Math.max(sy / 2, CETVEL_TASMA);
  const etiketle = (altSinir - tepeY) / aralikPx, enUzun = EN_ALT_HIZ * OK_ZAMANI;
  const oklaOlc = (h - OK_ALT - HALE_PAYI - EN_COK - TOP_OK_ARA - tepeY) / (aralikPx + enUzun);
  const olcek = Math.max(Math.min(etiketle, oklaOlc), 1);
  const ekranY = (m) => tepeY + (m - ust) * olcek;
  const ikinciAralik = (yerDegistirme(BIRAKILAN, 2 * ARALIK) - yerDegistirme(BIRAKILAN, ARALIK)) * olcek;
  const yaricap = Math.min(Math.max((ikinciAralik - GORUNTU_ARA) / 2, EN_AZ), EN_COK);
  const ivmeBoyu = IVME_BOYU * olcek;

  // Yatay yerleşim
  const rakamGen = Math.max(...CETVEL_ETIKETLERI.slice(0, -1).map((e) => olc(ctx, e.metin, AG.duz)));
  const baslikGen = olc(ctx, BASLIK_METNI, AG.duz), tepeHizGen = olc(ctx, TEPE_HIZ, AG.etiket), tepeIvmeGen = olc(ctx, TEPE_IVME, AG.etiket);
  const solUzak = BAS_YARI + HALE_PAYI, sagUzak = IVME_KAYMA + BAS_YARI + HALE_PAYI, adim = solUzak + sagUzak + SUTUN_ARA;
  const ilk = FOTO_SOL + CETVEL_GEN + CETVEL_ARA + rakamGen + YAZI_SUTUN + solUzak;
  const tepeYaziX = IVME_KAYMA + BAS_YARI + HALE_PAYI + TEPE_YAZI_ARA;
  const inis = 2 * yaricap + INIS_ARA;
  const icerik = Math.max(ilk + 2 * adim + inis + sagUzak + FOTO_SAG, ilk + tepeYaziX + tepeHizGen + TEPE_ARA + tepeIvmeGen + FOTO_SAG);
  const gerek = Math.max(icerik, FOTO_SOL + baslikGen + FOTO_SAG);
  const pay = (w - PANEL_ARA - KART_PAY) * PANEL_PAYI;
  const panelGen = Math.min(Math.max(gerek, pay), gerek + PANEL_FAZLA), bosluk = panelGen - icerik;
  const sutunX = (b) => ilk + bosluk * 0.2 + SUTUN[b] * (adim + bosluk * 0.3) + (SUTUN[b] > 0 ? inis : 0);
  const topX = (b, t) => {
    if (b !== YUKARI) return sutunX(b);
    const k = Math.min(Math.max((t - TEPE_ZAMANI) / INIS_KAYMA, 0), 1);
    return sutunX(b) + inis * yumusat(k);
  };

  fotoZemin(ctx, 0, 0, panelGen, h);
  grafik(ctx, { x: panelGen + PANEL_ARA, y: KART_PAY, w: Math.max(w - panelGen - PANEL_ARA - KART_PAY, 1), h: Math.max(h - 2 * KART_PAY, 1) }, d);

  // Fotoğraf: başlık, yavaşlatma, cetvel
  katman(ctx, belirme, () => {
    yaz(ctx, BASLIK_METNI, FOTO_SOL + 2, FOTO_UST, { ag: AG.duz, renk: BASLIK, capa: "topLeading" });
    yaz(ctx, YAVAS, FOTO_SOL + 2, h - FOTO_ALT, { ag: AG.duz, renk: BASLIK, capa: "bottomLeading" });
    cetvel(ctx, FOTO_SOL, ekranY(ust) - CETVEL_TASMA, CETVEL_GEN, ekranY(alt) - ekranY(ust) + 2 * CETVEL_TASMA, CETVEL_CIZGILERI.map((c) => ({ y: ekranY(c.m), major: c.major })));
    for (const e of CETVEL_ETIKETLERI) yaz(ctx, e.metin, FOTO_SOL + CETVEL_GEN + CETVEL_ARA, ekranY(e.m), { ag: AG.duz, renk: CETVEL_YAZI, capa: "leading" });
  });

  // Görüntüler ve toplar
  const hayaletler = [];
  for (const g of d.goruntuler) {
    const yas = (d.zaman - g.zaman) / OYNATMA;
    if (yas < 1e-6) continue;
    let flas = d.dusuyor ? Math.max(0, 1 - yas / FLAS_SONME) : 0;
    if (g.top === YUKARI && Math.abs(g.zaman - TEPE_ZAMANI) < 1e-9) flas = Math.max(flas, d.tepeNabzi);
    hayaletler.push({ x: topX(g.top, g.zaman), y: ekranY(g.yer), flas, renk: TOPLAR[g.top] });
  }
  const toplar = [0, 1, 2].map((b) => [topX(b, d.zaman), ekranY(d.yer[b])]);
  for (const g of hayaletler) isik(ctx, g.x, g.y, yaricap * PARLAMA_KATI, g.renk, PARLAMA_OP * (HAYALET_PARLAMA + (1 - HAYALET_PARLAMA) * g.flas));
  for (const b of [0, 1, 2]) isik(ctx, toplar[b][0], toplar[b][1], yaricap * PARLAMA_KATI, TOPLAR[b], PARLAMA_OP * belirme);
  ctx.save(); ctx.filter = `blur(${HAYALET_BULANIK}px)`;
  for (const g of hayaletler) golgeliTop(ctx, g.x, g.y, yaricap, g.renk, HAYALET_OP + (1 - HAYALET_OP) * g.flas);
  ctx.restore();
  for (const b of [0, 1, 2]) golgeliTop(ctx, toplar[b][0], toplar[b][1], yaricap, TOPLAR[b], belirme);

  // Hız okları
  const firlatma = d.birakildi ? 1 : yumusat(d.firlatmaOklari);
  if (firlatma > 0) katman(ctx, firlatma * belirme, () => {
    for (const b of [0, 1, 2]) {
      const v = d.hizlar[b];
      if (!(Math.abs(v) > 1e-9)) continue;
      const yon = v > 0 ? 1 : -1, [cx, cy] = toplar[b], kuyrukY = cy + yon * (yaricap + TOP_OK_ARA);
      haleliOk(ctx, cx, kuyrukY, cx, kuyrukY + yon * Math.abs(v) * OK_ZAMANI * olcek, R.hizKoyu, OK_HALESI);
    }
  });

  // İvme okları
  const ivmeVektoru = (merkez, goster, nabiz) => {
    const x = merkez[0] + IVME_KAYMA;
    if (nabiz > 0) isik(ctx, x, merkez[1] + ivmeBoyu / 2, ivmeBoyu / 2 + 18, R.ivmeKoyu, 0.55 * nabiz);
    haleliOk(ctx, x, merkez[1], x, merkez[1] + ivmeBoyu * goster, R.ivmeKoyu, OK_HALESI);
  };
  const ivmeG = yumusat(d.ivmeOklari);
  if (ivmeG > 0) katman(ctx, belirme, () => { for (const t of toplar) ivmeVektoru(t, ivmeG, d.ivmeNabzi); });
  const tepeG = yumusat(d.tepe);
  if (tepeG > 0) katman(ctx, tepeG, () => {
    const tepe = [sutunX(YUKARI), ekranY(ust)];
    ivmeVektoru(tepe, 1, 0);
    const x = tepe[0] + tepeYaziX;
    yaz(ctx, TEPE_HIZ, x, tepe[1], { ag: AG.etiket, renk: HIZ_YAZI, capa: "leading" });
    yaz(ctx, TEPE_IVME, x + tepeHizGen + TEPE_ARA, tepe[1], { ag: AG.etiket, renk: IVME_YAZI, capa: "leading" });
  });
}

// Sınama için (konsol)
export const model = { hiz, yerDegistirme, TEPE_YER, EN_ALT, durum };
