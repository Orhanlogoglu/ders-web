import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { kilavuz } from "../anim/isi.js";
// `coolingRoom` sahnesi (9. sınıf Enerji, "Çorba soğuyor, süt ılınıyor"): masada çorba ve süt, ısı okları, tanecik kutuları, sıcaklık–zaman grafiği.
// Swift: FizikKit/.../Animations/CoolingRoom.swift (model) + FizikDers/.../Views/Animations/CoolingRoomView.swift (çizim).
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok, nicelikTR, sayiTR, splitMix64 } from "../anim/cizim.js";

// ---------- Model (CoolingRoom.swift) ----------
const ODA = 24, KAYNAK = { corba: { bas: 90, tau: 17 }, sut: { bas: 4, tau: 19 } };
const SICAKLIK_MAX = 100, SICAKLIK_ADIM = 20, TOPLAM_DAKIKA = 60, DAKIKA_ADIM = 10, DAKIKA_SANIYE = 6, HIZLANMA = 360;
const FAZ_SURELERI = { setup: 2.5, heat: 3, flow: 5, settle: 5 };
const AKIS_BASI = FAZ_SURELERI.setup + FAZ_SURELERI.heat, AKIS_SURESI = FAZ_SURELERI.flow + FAZ_SURELERI.settle;
const KUTU_SUTUN = 3, KUTU_SIRA = 2, TANECIK_CAPI = 0.34, TEMEL_HIZ = 1.1;
const OK_SOLMA_BAS = 5, OK_SOLMA_SON = 2;

const sicaklik = (k, dakika) => ODA + (KAYNAK[k].bas - ODA) * Math.exp(-Math.max(dakika, 0) / KAYNAK[k].tau);
const hizOlcegi = (t) => 0.3 + 0.7 * Math.max(t, 0) / 90;
const kinetik = (hiz) => 0.5 * hiz * hiz;

function tanecikleriYap(tur, tohum) {
  const g = splitMix64(tohum), yaricap = TANECIK_CAPI / 2, hamlar = [];
  for (let sira = 0; sira < KUTU_SIRA; sira++) {
    for (let sutun = 0; sutun < KUTU_SUTUN; sutun++) {
      const u1 = g.birim(), u2 = g.birim(), u3 = g.birim(), u4 = g.birim();
      hamlar.push({ sutun, sira, ham: 0.7 + 0.6 * u4, aci: 2 * Math.PI * u3, bx: u1, by: u2 });
    }
  }
  const olcek = Math.sqrt(hamlar.length / hamlar.reduce((a, r) => a + r.ham * r.ham, 0));
  return hamlar.map((r) => ({ tur, sutun: r.sutun, sira: r.sira, carpan: r.ham * olcek, aci: r.aci, bx: r.bx, by: r.by,
    minX: r.sutun + yaricap, maxX: r.sutun + 1 - yaricap, minY: r.sira + yaricap, maxY: r.sira + 1 - yaricap }));
}
const TANECIKLER = { corba: tanecikleriYap("corba", 0xC0DE), sut: tanecikleriYap("sut", 0x01CE) };

function ucgen(deger, aralik) {
  if (!(aralik > 0) || !Number.isFinite(deger)) return 0;
  const periyot = 2 * aralik; let m = deger % periyot; if (m < 0) m += periyot;
  return m <= aralik ? m : periyot - m;
}
function ucgenEgimi(deger, aralik) {
  if (!(aralik > 0) || !Number.isFinite(deger)) return 1;
  const periyot = 2 * aralik; let m = deger % periyot; if (m < 0) m += periyot;
  return m < aralik ? 1 : -1;
}
/** Ayarlı zaman Φ, gerçek zamana (s) göre, kapalı form. */
function ayarliZaman(k, zaman) {
  const t = Math.max(zaman, 0), a = 0.3, b = 0.7 / 90, { bas, tau } = KAYNAK[k];
  let toplam = hizOlcegi(bas) * Math.min(t, AKIS_BASI);
  const u = sinirla(t - AKIS_BASI, 0, AKIS_SURESI);
  if (u > 0) toplam += (a + b * ODA) * u + b * (bas - ODA) * (tau / DAKIKA_SANIYE) * (1 - Math.exp(-DAKIKA_SANIYE * u / tau));
  const sonra = t - AKIS_BASI - AKIS_SURESI;
  if (sonra > 0) toplam += hizOlcegi(sicaklik(k, TOPLAM_DAKIKA)) * sonra;
  return toplam;
}
function hareket(p, faz, t) {
  const taban = TEMEL_HIZ * p.carpan, aralikX = p.maxX - p.minX, aralikY = p.maxY - p.minY;
  const ux = p.bx * aralikX + taban * Math.cos(p.aci) * faz, uy = p.by * aralikY + taban * Math.sin(p.aci) * faz;
  const hiz = taban * hizOlcegi(t);
  return { x: p.minX + ucgen(ux, aralikX), y: p.minY + ucgen(uy, aralikY),
    vx: hiz * Math.cos(p.aci) * ucgenEgimi(ux, aralikX), vy: hiz * Math.sin(p.aci) * ucgenEgimi(uy, aralikY) };
}

const BUHARLAR = [
  { x: -0.5, periyot: 2.6, kayma: 0.0, salinim: 0.07, hiz: 1.3 }, { x: -0.25, periyot: 3.2, kayma: 0.27, salinim: 0.09, hiz: 1.1 },
  { x: 0.0, periyot: 2.9, kayma: 0.52, salinim: 0.08, hiz: 1.5 }, { x: 0.25, periyot: 3.5, kayma: 0.77, salinim: 0.07, hiz: 1.2 },
];

// Ortam saati ile ayarlı zamanları biriktirir (Swift AmbientClock): Φ += s·Δt
const SAAT = { son: null, corba: 0, sut: 0 };
function saatIlerlet(ortam, dakika) {
  if (SAAT.son != null && ortam < SAAT.son) { SAAT.son = null; SAAT.corba = 0; SAAT.sut = 0; } // yeni görünüm
  if (SAAT.son != null && ortam > SAAT.son) {
    const dt = ortam - SAAT.son;
    SAAT.corba += dt * hizOlcegi(sicaklik("corba", dakika));
    SAAT.sut += dt * hizOlcegi(sicaklik("sut", dakika));
  }
  SAAT.son = Math.max(SAAT.son ?? ortam, ortam);
}

/** CoolingRoom.state(frame, ambient:, soupPhase:, milkPhase:) */
function durum(kare, ortam) {
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const dakika = DAKIKA_SANIYE * (FAZ_SURELERI.flow * kare.ilerleme("flow") + FAZ_SURELERI.settle * kare.ilerleme("settle"));
  const kurulum = kare.ilerleme("setup"), isi = kare.ilerleme("heat"), yerles = kare.ilerleme("settle");
  if (ortam != null) saatIlerlet(ortam, dakika);

  const kap = (k, gorunum) => {
    const t = sicaklik(k, dakika);
    const tanecikler = TANECIKLER[k].map((p) => {
      const faz = ortam != null ? (k === "corba" ? SAAT.corba : SAAT.sut) : ayarliZaman(k, zaman);
      return hareket(p, faz, t);
    });
    const fark = Math.abs(t - ODA), solma = pencere(fark, OK_SOLMA_SON, OK_SOLMA_BAS), okDegeri = pencere(isi, 0, 0.45);
    let buhar = [];
    if (k === "corba") {
      const saat = ortam ?? zaman, siddet = pencere(t, 40, 85) * pencere(kurulum, 0.4, 0.8);
      buhar = BUHARLAR.map((w) => {
        const tur = saat / w.periyot + w.kayma, yuksel = tur - Math.floor(tur), sonme = Math.sin(Math.PI * yuksel);
        return { x: w.x + w.salinim * Math.sin(2 * Math.PI * (tur * w.hiz)), yuksel, opaklik: siddet * sonme * Math.sqrt(sonme) };
      });
    }
    return { gorunum, sicaklik: t, fark, ok: okDegeri * solma, tanecikler, buhar };
  };
  return {
    zaman, dakika, oda: pencere(kurulum, 0, 0.3), gostergeler: pencere(kurulum, 0.45, 0.8), grafik: pencere(kurulum, 0.3, 0.7),
    baslangicNoktalari: pencere(kurulum, 0.75, 1), kutular: pencere(kurulum, 0.5, 0.9), enerjiNotlari: pencere(isi, 0.5, 0.95),
    hizNotu: pencere(kare.ilerleme("flow"), 0, 0.2), denge: pencere(yerles, 0.55, 0.9),
    corba: kap("corba", pencere(kurulum, 0.1, 0.45)), sut: kap("sut", pencere(kurulum, 0.2, 0.55)),
  };
}

// ---------- Çizim (CoolingRoomView.swift) ----------
const R = {
  ink: tema.yazi, ikincil: tema.ikincil, labUst: tema.ust, labAlt: tema.alt, kagit: "#FFFFFF", izgara: tema.ince, izgaraKoyu: tema.kalin,
  corba: tema.sicak, sut: tema.soguk, oda: "#4A5464", isi: tema.sicak,
  masaUst: "#DAD3C6", masaOn: "#C4BCAD", masaKenar: "#8F8777",
  corbaSivi: "#C8662B", corbaKenar: "#8E4A1E", serAcik: "#FBF8EF", serOrta: "#EEE8D9", serKoyu: "#CFC7B3", agiz: "#E8E1D0",
  sutAcik: "#FFFEF9", sutOrta: "#F6F1E3", sutKoyu: "#DDD5C0", sutYuzey: "#FBF8EE", sutKenar: "#BDB49C", buhar: "#76828F",
};
const SATIR = 24, FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const PAD = 8, SUTUN_ARA = 8, ODA_GOSTERGE_UST = 4, GOSTERGE_YUK = 30, GOSTERGELER_UST = 38, SAHNE_UST = 72, MASA_YUK = 36, MASA_YUZEY = 8;
const KAP_GOSTERGE_GEN = 96, ODA_GOSTERGE_GEN = 130, BUHAR_YUK = 60, ETIKET_SOLMA_BAS = 8, ETIKET_SOLMA_SON = 14, KASE_AYAK = 6;

function yz(ctx, metin, x, y, renk, agirlik, hiza = "center") {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
function elips(ctx, x, y, w, h) { ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); }
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function golgeliTop(ctx, cx, cy, r, renk) {
  daire(ctx, cx, cy, r); ctx.fillStyle = renk; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.fill();
}
const yatayGrad = (ctx, x0, x1, duraklar) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); duraklar.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
const gostergeMetni = (t) => nicelikTR(Math.round(t), "°C", 0);

function yerlesim(w, h) {
  const odaGen = Math.round(0.455 * w), sutunGen = (odaGen - 2 * PAD - SUTUN_ARA) / 2;
  const merkezler = [PAD + sutunGen / 2, PAD + sutunGen + SUTUN_ARA + sutunGen / 2];
  const birim = Math.min((sutunGen - 6) / 3, 64), kutuYuk = 2 * birim, kutuAlt = h - 4 - 2 * SATIR - 2, kutuUst = kutuAlt - kutuYuk;
  const etiketUst = kutuAlt + 2, masaAlt = kutuUst - 8, masaUst = masaAlt - MASA_YUK, sahne = masaUst - SAHNE_UST;
  const kaseGen = sutunGen - 8, kaseYuk = 0.5 * kaseGen, bardakGen = 0.6 * sutunGen, bardakYuk = Math.min(sahne - 50, 1.5 * bardakGen);
  const kartX = odaGen + 4, kart = { x: kartX, y: 6, w: w - 8 - kartX, h: h - 12 };
  return { w, h, odaGen, sutunGen, merkezler, birim, kutuUst, etiketUst, masaUst, sahne, kaseGen, kaseYuk, bardakGen, bardakYuk, kart,
    eksenX: kart.x + 8 + 36 + 6, sagSinir: kart.x + kart.w - 12, ustSinir: kart.y + 52, altSinir: kart.y + kart.h - 113 };
}
const kaseAgzi = (L, taban) => taban - KASE_AYAK - (L.kaseYuk - KASE_AYAK);

function masaCiz(ctx, L, opaklik, adOpaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const x0 = 4, x1 = L.odaGen - 2, ust = L.masaUst;
  yumusakGolge(ctx, (x0 + x1) / 2, ust + MASA_YUK + 4, x1 - x0, 10, 0.25);
  yuvarlakDikdortgen(ctx, x0, ust, x1 - x0, MASA_YUZEY, 3); ctx.fillStyle = R.masaUst; ctx.fill(); ctx.strokeStyle = R.masaKenar; ctx.lineWidth = 1.5; ctx.stroke();
  yuvarlakDikdortgen(ctx, x0, ust + MASA_YUZEY, x1 - x0, MASA_YUK - MASA_YUZEY, 3); ctx.fillStyle = R.masaOn; ctx.fill(); ctx.stroke();
  if (adOpaklik > 0.003) {
    ctx.globalAlpha = adOpaklik;
    const y = ust + MASA_YUZEY + (MASA_YUK - MASA_YUZEY) / 2;
    yz(ctx, "Çorba", L.merkezler[0], y, R.ink, "700"); yz(ctx, "Süt", L.merkezler[1], y, R.ink, "700");
  }
  ctx.restore();
}

function kaseCiz(ctx, L, opaklik, taban) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const x = L.merkezler[0], bw = L.kaseGen, rimY = kaseAgzi(L, taban), govde = L.kaseYuk - KASE_AYAK, ayakY = taban - KASE_AYAK;
  yumusakGolge(ctx, x, taban + 2, bw + 8, 9, 0.28);
  ctx.beginPath(); ctx.moveTo(x - bw / 2, rimY);
  ctx.bezierCurveTo(x - bw / 2, rimY + govde * 0.95, x - bw * 0.22, ayakY, x - bw * 0.17, ayakY);
  ctx.lineTo(x + bw * 0.17, ayakY);
  ctx.bezierCurveTo(x + bw * 0.22, ayakY, x + bw / 2, rimY + govde * 0.95, x + bw / 2, rimY);
  ctx.closePath();
  ctx.fillStyle = yatayGrad(ctx, x - bw / 2, x + bw / 2, [[0, R.serAcik], [0.55, R.serOrta], [1, R.serKoyu]]); ctx.fill();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
  yuvarlakDikdortgen(ctx, x - bw * 0.19, ayakY, bw * 0.38, KASE_AYAK, 2); ctx.fillStyle = R.serKoyu; ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
  elips(ctx, x - bw / 2, rimY - 8, bw, 16); ctx.fillStyle = R.agiz; ctx.fill(); ctx.lineWidth = 2.2; ctx.stroke();
  elips(ctx, x - bw / 2 + 5, rimY + 1.2 - 6, bw - 10, 12); ctx.fillStyle = R.corbaSivi; ctx.fill(); ctx.strokeStyle = R.corbaKenar; ctx.lineWidth = 1.2; ctx.stroke();
  elips(ctx, x - bw * 0.12 - bw * 0.22, rimY - 0.5 - 1.8, bw * 0.44, 3.6); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fill();
  ctx.restore();
}

function buharCiz(ctx, L, d, taban) {
  const gorun = yumusat(d.gorunum), rimY = kaseAgzi(L, taban), x = L.merkezler[0];
  for (const w of d.buhar) {
    if (!(w.opaklik > 0.01)) continue;
    const y = rimY - 4 - w.yuksel * BUHAR_YUK, wx = x + w.x * L.kaseGen / 2;
    ctx.save(); ctx.globalAlpha = Math.min(w.opaklik * gorun, 1) * 0.9;
    ctx.beginPath(); ctx.moveTo(wx, y + 14); ctx.quadraticCurveTo(wx + 5, y + 7, wx, y); ctx.quadraticCurveTo(wx - 5, y - 7, wx, y - 14);
    ctx.strokeStyle = R.buhar; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
  }
}

function bardakCiz(ctx, L, opaklik, taban) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  const x = L.merkezler[1], gw = L.bardakGen, gh = L.bardakYuk, ust = taban - gh, wb = gw * 0.82;
  yumusakGolge(ctx, x, taban + 2, gw + 10, 9, 0.28);
  ctx.beginPath(); ctx.moveTo(x - gw / 2, ust); ctx.lineTo(x - wb / 2, taban - 4); ctx.quadraticCurveTo(x - wb / 2, taban, x - wb / 2 + 4, taban);
  ctx.lineTo(x + wb / 2 - 4, taban); ctx.quadraticCurveTo(x + wb / 2, taban, x + wb / 2, taban - 4); ctx.lineTo(x + gw / 2, ust); ctx.closePath();
  ctx.fillStyle = yatayGrad(ctx, x - gw / 2, x + gw / 2, [[0, "rgba(255,255,255,0.75)"], [0.5, "rgba(234,243,248,0.35)"], [1, "rgba(201,216,226,0.6)"]]); ctx.fill();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();

  const sutUst = taban - 9 - (gh - 9) * 0.78, t = (sutUst - ust) / (taban - ust), sutGen = gw + (wb - gw) * t;
  ctx.beginPath(); ctx.moveTo(x - sutGen / 2, sutUst); ctx.lineTo(x - wb / 2 + 2, taban - 4); ctx.quadraticCurveTo(x - wb / 2 + 2, taban - 2, x - wb / 2 + 5, taban - 2);
  ctx.lineTo(x + wb / 2 - 5, taban - 2); ctx.quadraticCurveTo(x + wb / 2 - 2, taban - 2, x + wb / 2 - 2, taban - 4); ctx.lineTo(x + sutGen / 2, sutUst); ctx.closePath();
  ctx.fillStyle = yatayGrad(ctx, x - gw / 2, x + gw / 2, [[0, R.sutAcik], [0.6, R.sutOrta], [1, R.sutKoyu]]); ctx.fill();
  ctx.strokeStyle = R.sutKenar; ctx.lineWidth = 1; ctx.stroke();
  elips(ctx, x - sutGen / 2, sutUst - 5, sutGen, 10); ctx.fillStyle = R.sutYuzey; ctx.fill(); ctx.stroke();
  elips(ctx, x - gw / 2, ust - 6, gw, 12); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
}

function gostergeCiz(ctx, cx, cy, gen, metin, renk, sicak) {
  const kx = cx - gen / 2, ky = cy - GOSTERGE_YUK / 2;
  yuvarlakDikdortgen(ctx, kx, ky, gen, GOSTERGE_YUK, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
  const gx = kx + 15, sapUst = ky + 6, sapYuk = GOSTERGE_YUK - 18, dolu = sinirla(sicak / 100, 0.08, 1);
  yuvarlakDikdortgen(ctx, gx - 2.5, sapUst, 5, sapYuk, 2.5); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = renk; ctx.fillRect(gx - 1.5, sapUst + sapYuk * (1 - dolu), 3, sapYuk * dolu + 1);
  daire(ctx, gx, ky + GOSTERGE_YUK - 8, 4.6); ctx.fillStyle = renk; ctx.fill();
  yz(ctx, metin, kx + 28 + (gen - 28 - 6) / 2, cy, renk, "700");
}

function gostergelerCiz(ctx, L, d, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  gostergeCiz(ctx, L.odaGen / 2, ODA_GOSTERGE_UST + GOSTERGE_YUK / 2, ODA_GOSTERGE_GEN, gostergeMetni(ODA), R.oda, ODA);
  [[d.corba, R.corba], [d.sut, R.sut]].forEach(([k, renk], i) =>
    gostergeCiz(ctx, L.merkezler[i], GOSTERGELER_UST + GOSTERGE_YUK / 2, KAP_GOSTERGE_GEN, gostergeMetni(k.sicaklik), renk, k.sicaklik));
  ctx.restore();
}

function oklarCiz(ctx, L, d, taban) {
  const olcek = Math.min((L.sahne - L.kaseYuk - 28 - 8) / 66, 1.6);
  const kaseUst = kaseAgzi(L, taban) - 8 - 6, bardakUst = taban - L.bardakYuk - 6 - 6;
  for (const [k, ad] of [[d.corba, "corba"], [d.sut, "sut"]]) {
    const g = yumusat(k.ok); if (!(g > 0.01)) continue;
    const uz = k.fark * olcek, yaziOp = sinirla((uz - ETIKET_SOLMA_BAS) / (ETIKET_SOLMA_SON - ETIKET_SOLMA_BAS));
    ctx.save(); ctx.globalAlpha = g;
    if (ad === "corba") {
      const x = L.merkezler[0] + 0.3 * L.kaseGen;
      ok(ctx, x, kaseUst, x, kaseUst - uz, { renk: R.isi, kalinlik: 4 });
      ctx.globalAlpha = g * yaziOp; yz(ctx, "ısı", x + 12, kaseUst - Math.max(uz / 2, 14), R.isi, "700", "left");
    } else {
      const x = L.merkezler[1];
      ok(ctx, x, bardakUst - uz, x, bardakUst, { renk: R.isi, kalinlik: 4 });
      ctx.globalAlpha = g * yaziOp; yz(ctx, "ısı", x + 12, bardakUst - Math.max(uz / 2, 14), R.isi, "700", "left");
    }
    ctx.restore();
  }
}

function kutularCiz(ctx, L, d) {
  const gorun = yumusat(d.kutular), notlar = yumusat(d.enerjiNotlari), birim = L.birim, r = TANECIK_CAPI / 2 * birim;
  [[d.corba, R.corba, "azalır"], [d.sut, R.sut, "artar"]].forEach(([k, renk, not], i) => {
    if (gorun > 0.003) {
      ctx.save(); ctx.globalAlpha = gorun;
      const kx = L.merkezler[i] - 1.5 * birim, ky = L.kutuUst;
      yuvarlakDikdortgen(ctx, kx - 3, ky - 3, 3 * birim + 6, 2 * birim + 6, 8);
      ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
      for (const p of k.tanecikler) golgeliTop(ctx, kx + p.x * birim, ky + 2 * birim - p.y * birim, r, renk);
      ctx.restore();
    }
    if (notlar > 0.003) {
      ctx.save(); ctx.globalAlpha = notlar;
      yz(ctx, "iç enerji", L.merkezler[i], L.etiketUst + SATIR / 2, R.ink, "500");
      yz(ctx, not, L.merkezler[i], L.etiketUst + SATIR * 1.5, renk, "700");
      ctx.restore();
    }
  });
}

function grafikCiz(ctx, L, d) {
  const gorun = yumusat(d.grafik); if (!(gorun > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gorun;
  const k = L.kart, ex = L.eksenX, sag = L.sagSinir, ust = L.ustSinir, alt = L.altSinir;
  const px = (m) => ex + (sag - ex) * (m / TOPLAM_DAKIKA), py = (t) => alt - (alt - ust) * (t / SICAKLIK_MAX);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, 12); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();

  const ince = new Path2D(), kalin = new Path2D();
  for (let i = 0; i <= 12; i++) { const x = px(i * DAKIKA_ADIM / 2), p = i % 2 === 0 ? kalin : ince; p.moveTo(x, ust); p.lineTo(x, alt); }
  for (let i = 0; i <= 10; i++) { const y = py(i * SICAKLIK_ADIM / 2), p = i % 2 === 0 ? kalin : ince; p.moveTo(ex, y); p.lineTo(sag, y); }
  ctx.strokeStyle = alfaRenk(R.izgara, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
  ctx.strokeStyle = alfaRenk(R.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke(kalin);

  ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();

  for (let v = SICAKLIK_ADIM; v <= SICAKLIK_MAX; v += SICAKLIK_ADIM) yz(ctx, sayiTR(v, 0), ex - 6, py(v), R.ikincil, "500", "right");
  for (let v = 0; v <= TOPLAM_DAKIKA; v += DAKIKA_ADIM) yz(ctx, sayiTR(v, 0), px(v), alt + 14, R.ikincil, "500");
  yz(ctx, "Zaman (dk)", sag, alt + 44, R.ink, "700", "right");
  yz(ctx, "Sıcaklık (°C)", k.x + 12, k.y + 20, R.ink, "700", "left");
  const hiz = yumusat(d.hizNotu);
  if (hiz > 0.003) { ctx.save(); ctx.globalAlpha = gorun * hiz; yz(ctx, `×${HIZLANMA} hızlı`, k.x + k.w - 12, k.y + 20, R.ikincil, "700", "right"); ctx.restore(); }
  yz(ctx, "Örnek veri", k.x + 12, alt + 72, R.ikincil, "500", "left");
  yz(ctx, "(gerçek ölçüm değildir).", k.x + 12, alt + 96, R.ikincil, "500", "left");

  ctx.beginPath(); ctx.moveTo(ex, py(ODA)); ctx.lineTo(sag, py(ODA));
  ctx.strokeStyle = R.oda; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
  yz(ctx, "Oda 24 °C", px(1.0), py(ODA) - 14, R.oda, "700", "left");
  yz(ctx, "Çorba", px(3.2), py(93), R.corba, "700", "left");
  yz(ctx, "Süt", px(13), py(7), R.sut, "700", "left");

  const dakika = d.dakika, noktalar = yumusat(d.baslangicNoktalari);
  for (const [ad, renk] of [["corba", R.corba], ["sut", R.sut]]) {
    if (dakika > 0 && px(dakika) < sag) kilavuz(ctx, ex, alt, px(dakika), py(sicaklik(ad, dakika)), renk);
    const adim = Math.trunc(dakika * 4);
    ctx.beginPath(); ctx.moveTo(px(0), py(sicaklik(ad, 0)));
    for (let i = 1; i <= adim; i++) { const m = i / 4; ctx.lineTo(px(m), py(sicaklik(ad, m))); }
    if (dakika > adim / 4) ctx.lineTo(px(dakika), py(sicaklik(ad, dakika)));
    if (dakika > 0) { ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); }
    if (noktalar > 0.003) {
      ctx.save(); ctx.globalAlpha = gorun * noktalar;
      const cx = px(dakika), cy = py(sicaklik(ad, dakika));
      daire(ctx, cx, cy, 8.5); ctx.fillStyle = "#FFFFFF"; ctx.fill(); daire(ctx, cx, cy, 7); ctx.fillStyle = renk; ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const oda = yumusat(d.oda), gostergeler = yumusat(d.gostergeler), taban = L.masaUst + 3;
  masaCiz(ctx, L, oda, oda * gostergeler);
  if (!lab?.ciz(ctx, g => {
    const [x,y] = L.merkezler, r = L.kaseGen/2, h = L.kaseYuk;
    const a = yumusat(d.corba.gorunum), b = yumusat(d.sut.gorunum);
    g.nesne("kase",x,taban-h/2,0,r,h,r,0xf0dfc4,a,.6);
    g.halka(x,taban-h,r,g.celik,a);
    g.sil(x,taban-h,0,r-3,2,0xf49352,a);
    for (let i=0;i<8;i++) g.top(x+Math.sin(i*7)*r*.6,taban-h-1,Math.cos(i*2)*r*.56,2.3,0x628331,a);
    g.beher(y,L.bardakGen/2,taban-L.bardakYuk,taban-3,taban-.82*L.bardakYuk,b,0xfffcdf);
    g.sil(y,taban-.41*L.bardakYuk,0,L.bardakGen/2-4,.8*L.bardakYuk,0xfffae5,b);
  })) {
    kaseCiz(ctx, L, yumusat(d.corba.gorunum), taban);
    bardakCiz(ctx, L, yumusat(d.sut.gorunum), taban);
  }
  buharCiz(ctx, L, d.corba, taban);
  gostergelerCiz(ctx, L, d, oda * gostergeler);
  oklarCiz(ctx, L, d, taban);
  const denge = yumusat(d.denge);
  if (denge > 0.003) { ctx.save(); ctx.globalAlpha = denge; yz(ctx, "ısı akışı neredeyse yok", L.odaGen / 2, SAHNE_UST + 24, R.ink, "700"); ctx.restore(); }
  kutularCiz(ctx, L, d);
  grafikCiz(ctx, L, d);
  ctx.restore();
}

// Sınama için (konsol): CoolingRoomTests ile karşılaştırılır.
export const model = { sicaklik, ayarliZaman, TANECIKLER, durum };
