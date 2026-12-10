// Fotoelektrik olay (12.5.3.2 c, 12.5.3.3, 12.5.3.4): okuldaki fotosel düzeneği. Ortada vakum tüp; solda metal katot, sağda anot.
// Üstte ışık kaynağı ve renk (dalga boyu) göstergesi; altta voltmetre, ampermetre ve ters yönde de gerilim verebilen üreteç.
// Birebir taşıma: FizikKit/Simulations/Photoelectric/PhotoelectricExperiment.swift (model, serbest mod: göstergeler hatasız
// değerleri yazar) ve FizikDers/Simulations/Photoelectric/PhotoelectricScene.swift (çizim). Serbest mod: "Ölçüm al"
// canlandırması (4,5 s) döngüyle oynar, her turun sonunda 1,5 s (× hız) son durumda bekler; bir ayar değişince tur baştan başlar.
// Birimler: frekans 10¹⁴ Hz, enerji eV, gerilim V, akım mA, ışık şiddeti göreli birim.
import { alfaRenk, sayiTR, nicelikTR, yuvarlakDikdortgen, ok } from "../anim/cizim.js";
import { RENKLER, BOY, YAZI } from "./_devre.js";

// ---- Model ----
const METALLER = [
  { ad: "Potasyum", esik: 2.3 }, { ad: "Kalsiyum", esik: 2.9 },
  { ad: "Magnezyum", esik: 3.7 }, { ad: "Çinko", esik: 4.3 },
];
const HC = 1240, ISIK_HIZI = 3000, PLANCK = HC / ISIK_HIZI;   // PLANCK: 10¹⁴ Hz başına eV
const DOYMA_BASINA = 0.2, ESIK_PAYI = 1e-9;
const F_ARALIK = [4, 15], SIDDET_ARALIK = [1, 10], V_ARALIK = [-4, 4];
const T = { foton: 0.4, aramaBas: 1.2, aramaSon: 2.1, bekleSon: 2.8, donusSon: 3.3, son: 4.5 };
const SURE = T.son, TUR_SONU_BEKLEME = 1.5;
const FOTON_HIZI = 2.5, KUTLE = 0.5, ADIM = 1 / 120;
const GORUNUR_SINIR = 380;

export const ayarlar = [
  { id: "frequency", ad: "Frekans *f*", min: 4, max: 15, adim: 0.1, varsayilan: 7.5, birim: "10¹⁴ Hz", ondalik: 1 },
  { id: "intensity", ad: "Işık şiddeti", min: 1, max: 10, adim: 1, varsayilan: 5, birim: "birim", ondalik: 0 },
  { id: "metal", ad: "Metal", tur: "secim", secenekler: METALLER.map((m) => m.ad), varsayilan: 0 },
  { id: "voltage", ad: "Gerilim *V*", min: -4, max: 4, adim: 0.1, varsayilan: 1, birim: "V", ondalik: 1 },
];
export const zamanli = true;

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const deger = (x, [a, b], yedek) => (Number.isFinite(x) ? sinir(x, a, b) : yedek);

/** Setup: ayarlar aralığa sıkıştırılır, metal en yakın seçenektir. */
function kur(d) {
  const f = deger(d.frequency, F_ARALIK, 7.5), siddet = deger(d.intensity, SIDDET_ARALIK, 5), v = deger(d.voltage, V_ARALIK, 1);
  const metalSira = sinir(Math.round(deger(d.metal, [0, 3], 0)), 0, METALLER.length - 1);
  const metal = METALLER[metalSira];
  const foton = PLANCK * f;
  const sokulur = foton > metal.esik + ESIK_PAYI;
  const ekk = sokulur ? foton - metal.esik : 0;
  const doyma = sokulur ? DOYMA_BASINA * siddet : 0;
  const s = {
    f, siddet, v, metal, foton, dalga: ISIK_HIZI / f, sokulur, ekk, durdurma: ekk, doyma,
    akim(gerilim) {
      if (!sokulur || !(s.durdurma > 0)) return 0;
      if (gerilim >= 0) return doyma;
      if (gerilim <= -s.durdurma) return 0;
      return doyma * (1 + gerilim / s.durdurma);
    },
  };
  return s;
}

const yumusakGecis = (x) => { const s = sinir(x, 0, 1); return s * s * (3 - 2 * s); };
const kesir = (x) => x - Math.floor(x);
const enerjiOrani = (k) => kesir(0.5 + (k + 1) * 0.5698402909980532);
const seritYeri = (k) => kesir(0.5 + (k + 1) * 0.7548776662466927);

function evre(t) {
  if (!(t > 0)) return "off";
  if (t < T.aramaBas) return "lightOn";
  if (t < T.aramaSon) return "searching";
  if (t < T.bekleSon) return "stopped";
  if (t < T.donusSon) return "returning";
  if (t < T.son) return "settling";
  return "done";
}

/** t anındaki anot–katot gerilimi (V): ayarlanan değer → −Vₛ (yumuşak geçiş) → bekler → ayarlanan değer. */
function gerilimAni(s, t) {
  const hedef = -s.durdurma;
  if (t < T.aramaBas) return s.v;
  if (t < T.aramaSon) return s.v + (hedef - s.v) * yumusakGecis((t - T.aramaBas) / (T.aramaSon - T.aramaBas));
  if (t < T.bekleSon) return hedef;
  if (t < T.donusSon) return hedef + (s.v - hedef) * yumusakGecis((t - T.bekleSon) / (T.donusSon - T.bekleSon));
  return s.v;
}

/** `baslangic`ta katottan `enerji` (eV) ile çıkan elektronun `bitis` anındaki konumu/hızı; anoda ulaştı ya da döndüyse null. */
function ucus(s, enerji, baslangic, bitis) {
  let konum = 0, hiz = Math.sqrt(2 * Math.max(enerji, 0) / KUTLE);
  const sure = bitis - baslangic;
  if (!(sure > 0)) return { konum, hiz };
  const adim = Math.max(1, Math.ceil(sure / ADIM)), hh = sure / adim;
  for (let n = 0; n < adim; n++) {
    const orta = baslangic + (n + 0.5) * hh;
    const a = gerilimAni(s, orta) / KUTLE;
    konum += hiz * hh + 0.5 * a * hh * hh;
    hiz += a * hh;
    if (konum >= 1 || konum <= 0) return null;
  }
  return { konum, hiz };
}

/** PhotoelectricExperiment.state: t saniyedeki düzenek durumu. */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, SURE) : 0;
  const e = evre(t);
  if (e === "off") return { time: 0, phase: e, voltage: s.v, current: 0, photons: [], electrons: [] };
  const gerilim = gerilimAni(s, t);
  const oran = FOTON_HIZI * s.siddet;
  const photons = [], electrons = [];
  if (oran > 0) {
    const ilk = Math.max(0, Math.ceil((t - T.foton) * oran)), son = Math.floor(t * oran);
    for (let k = ilk; k <= son; k++) {
      const ilerleme = (t - k / oran) / T.foton;
      if (ilerleme >= 0 && ilerleme < 1) photons.push({ index: k, lane: seritYeri(k), progress: ilerleme });
    }
    const varan = Math.floor((t - T.foton) * oran);
    if (s.sokulur && varan >= 0) {
      for (let k = 0; k <= varan; k++) {
        const cikis = k / oran + T.foton;
        if (!(cikis <= t)) continue;
        const enerji = s.ekk * enerjiOrani(k);
        const yol = ucus(s, enerji, cikis, t);
        if (!yol) continue;
        electrons.push({ index: k, lane: seritYeri(k), position: yol.konum, velocity: yol.hiz });
      }
    }
  }
  const akim = t >= T.foton ? s.akim(gerilim) : 0;
  return { time: t, phase: e, voltage: gerilim, current: akim, photons, electrons, isLightOn: true, isComplete: e === "done", found: t >= T.aramaSon };
}

export function okumalar(d) {
  const s = kur(d);
  return [
    { ad: "Durdurma gerilimi *V*ₛ", deger: sayiTR(s.durdurma, 2), birim: "V" },
    { ad: "Maksimum kinetik enerji *E*ₖ,ₘₐₖₛ", deger: sayiTR(s.ekk, 2), birim: "eV" },
    { ad: "Akım *I*", deger: sayiTR(s.akim(s.v), 2), birim: "mA" },
  ];
}

export function aciklama(d) {
  const s = kur(d);
  return `Fotosel: vakum tüpte ${s.metal.ad.toLowerCase()} katot ve anot, ışık kaynağı, ayarlı üreteç, ampermetre ve voltmetre; ışığın dalga boyu ${nicelikTR(s.dalga, "nanometre", 0)}, gerilim ${nicelikTR(s.v, "volt", 1)}`;
}

// ---- Işık rengi (DoubleSlitExperiment.visibleColor) ----
function gorunurRenk(nm) {
  const w = Number.isNaN(nm) ? 550 : sinir(nm, 380, 780);
  let r = 0, g = 0, b = 0;
  if (w < 440) { r = (440 - w) / 60; b = 1; }
  else if (w < 490) { g = (w - 440) / 50; b = 1; }
  else if (w < 510) { g = 1; b = (510 - w) / 20; }
  else if (w < 580) { r = (w - 510) / 70; g = 1; }
  else if (w < 645) { r = 1; g = (645 - w) / 65; }
  else r = 1;
  const f = w < 420 ? 0.8 + 0.2 * (w - 380) / 40 : w <= 700 ? 1 : 0.8 + 0.2 * (780 - w) / 80;
  const ayar = (c) => (c <= 0 ? 0 : Math.pow(Math.min(c * f, 1), 0.8));
  return [ayar(r), ayar(g), ayar(b)];
}
const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
/** PhotoelectricDrawing.lightColor (açık tema): görünürde dalga boyu rengi ×0,78; morötesinde soluk lavanta. */
function isikRengi(nm) {
  if (nm < GORUNUR_SINIR) return [0.50, 0.42, 0.70];
  return gorunurRenk(nm).map((c) => 0.78 * c);
}

// ---- Biçim ----
/** "+1 V", "0 V", "−1,42 V" (artı değerde işaret yazılır). */
function isaretli(v, birim, basamak) {
  const m = nicelikTR(v, birim, basamak);
  const sifir = sayiTR(Math.abs(v), basamak) === "0";
  return v > 0 && !sifir ? "+" + m : m;
}

// ---- Yerleşim (PhotoelectricLayout) ----
const KENAR = 8, OLCER_R = 19;
function yerlesim(w, h) {
  const m = KENAR;
  w = Math.max(w, 320); h = Math.max(h, 260);
  const ustBant = Math.max(64, h * 0.17), tupAlt = Math.max(ustBant + 110, h * 0.54);
  const tup = { x: m, y: ustBant, w: w - 2 * m, h: tupAlt - ustBant };
  tup.maxY = tup.y + tup.h; tup.midY = tup.y + tup.h / 2; tup.maxX = tup.x + tup.w;
  const kat = { x: tup.x + 18, y: tup.midY - 0.33 * tup.h, w: 12, h: 0.66 * tup.h };
  const an = { x: tup.maxX - 26, y: tup.midY - 0.30 * tup.h, w: 8, h: 0.60 * tup.h };
  const katSag = kat.x + kat.w, anSol = an.x;
  const aralik = anSol - katSag;
  const lambaW = 64, lambaMerkez = katSag + Math.min(0.25 * aralik, 220);
  const lamba = { x: lambaMerkez - lambaW / 2, y: 6, w: lambaW, h: Math.max(ustBant - 28, 24) };
  const mercek = { x: lamba.x + lamba.w / 2 - 10, y: lamba.y + lamba.h + 2 };
  const tayfX = lamba.x + lamba.w + 20, tayfW = Math.min(Math.max(w - m - tayfX, 60), 320);
  const tayf = { x: tayfX, y: ustBant - 22, w: tayfW, h: 14 };
  const solTel = kat.x + kat.w / 2, sagTel = an.x + an.w / 2;
  const altSatir = h - 24, ustSatir = tupAlt + 0.52 * (altSatir - tupAlt);
  const yay = sagTel - solTel;
  return {
    width: w, height: h, tup, kat, an, katSag, anSol, lamba, mercek, tayf, solTel, sagTel, satir1: ustSatir, satir2: altSatir,
    voltmetre: { x: solTel + yay / 2, y: ustSatir }, ampermetre: { x: solTel + 0.78 * yay, y: altSatir }, uretec: { x: solTel + 0.3 * yay, y: altSatir },
    seritY: (l) => tup.midY + (l - 0.5) * 0.4 * tup.h,
    elektronX: (k) => (katSag + 5) + sinir(k, 0, 1) * ((anSol - 5) - (katSag + 5)),
  };
}

// ---- Döngü zamanı ----
function turZamani(durum) {
  if (durum.azHareket) return SURE;
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  const dongu = SURE + TUR_SONU_BEKLEME * durum.hiz;
  return Math.min(Math.max(durum.t - y.basi, 0) % dongu, SURE);
}

// ---- Çizim ----
function daire(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }

/** *eğik* parçalı yazı; ölçü ve çizim. hiza sol|orta|sag, dikey ust|orta|alt. Genişlik döndürür. */
function yaz(ctx, metin, x, y, { boyut = BOY.secondary, kalin = false, renk, hiza = "orta", dikey = "orta", ciz = true } = {}) {
  const font = (i) => `${i ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
  const parcalar = metin.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2, t = i ? p.slice(1, -1) : p;
    ctx.font = font(i); return { t, i, g: ctx.measureText(t).width };
  });
  const toplam = parcalar.reduce((a, p) => a + p.g, 0), yuk = boyut * 1.2;
  if (!ciz) return { g: toplam, y: yuk };
  let px = hiza === "sol" ? x : hiza === "sag" ? x - toplam : x - toplam / 2;
  const py = dikey === "ust" ? y + yuk / 2 : dikey === "alt" ? y - yuk / 2 : y;
  ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, px, py); px += p.g; }
  ctx.restore();
  return { g: toplam, y: yuk };
}

function foton(ctx, bas, son, ilerleme, renk, kesik) {
  const dx = son.x - bas.x, dy = son.y - bas.y, uz = Math.hypot(dx, dy);
  if (!(uz > 0)) return;
  const ux = dx / uz, uy = dy / uz;
  const mx = bas.x + ilerleme * dx, my = bas.y + ilerleme * dy;
  const aralik = 24, genlik = 4, n = 18;
  ctx.save(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash(kesik ? [4, 3] : []);
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const s = i / n, boyunca = (s - 0.5) * aralik, kayma = genlik * Math.sin(s * 4 * Math.PI);
    const x = mx + ux * boyunca - uy * kayma, y = my + uy * boyunca + ux * kayma;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke(); ctx.restore();
}

function olcer(ctx, merkez, r, harf, dolgu, cizgiRengi, kalinlik) {
  daire(ctx, merkez.x, merkez.y, r); ctx.fillStyle = dolgu; ctx.fill();
  ctx.strokeStyle = cizgiRengi; ctx.lineWidth = kalinlik; ctx.stroke();
  yaz(ctx, harf, merkez.x, merkez.y, { kalin: true, renk: RENKLER.ink });
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const zaman = turZamani(durum);
  const st = durumHesapla(s, zaman);
  const L = yerlesim(w, h);
  const r = OLCER_R;
  const { ink, accent, warning } = RENKLER, ikincil = RENKLER.soft, yuzey = "#FFFFFF", kenar = "#DCD7CB";
  const kalinTel = 3;
  const isik = st.phase !== "off", tamam = !!st.isComplete;

  // Göstergeler (serbest modda "reading" hatasız model değeridir).
  const okuAkim = s.akim(s.v);
  const gosterAkim = tamam ? okuAkim : st.current;
  const gerilimMetni = isaretli(st.voltage, "V", 2);
  const ters = gerilimMetni.startsWith("−");
  const voltajYazi = "*V* = " + gerilimMetni;
  const akimOkuma = tamam;
  const akimYazi = "*I* = " + nicelikTR(gosterAkim, "mA", 2);
  const durdurmaYazi = st.found ? "*V*ₛ = " + nicelikTR(s.durdurma, "V", 2) : null;
  const morotesi = s.dalga < GORUNUR_SINIR;
  const dalgaYazi = "*λ* = " + nicelikTR(s.dalga, "nm", 0) + (morotesi ? " (morötesi)" : "");
  const voltajRenk = ters ? warning : ink, akimRenk = akimOkuma ? accent : ink;
  const isikRgb = isikRengi(s.dalga), isikRenk = (a = 1) => rgba(isikRgb, a);
  const tayfPay = sinir((s.f - F_ARALIK[0]) / (F_ARALIK[1] - F_ARALIK[0]), 0, 1);
  const ileri = !ters;
  const tup = L.tup;
  const yuzX = L.katSag + 1;

  // Vakum tüp (cam).
  const tupYol = () => yuvarlakDikdortgen(ctx, tup.x, tup.y, tup.w, tup.h, Math.min(tup.h * 0.35, 48));
  tupYol(); ctx.fillStyle = alfaRenk(ikincil, 0.06); ctx.fill();

  // Işık demeti: mercekten katodun yüzüne. Morötesi görünmez: kesik çizgi.
  if (isik) {
    ctx.beginPath();
    ctx.moveTo(L.mercek.x - 7, L.mercek.y); ctx.lineTo(L.mercek.x + 7, L.mercek.y);
    ctx.lineTo(yuzX, L.seritY(1)); ctx.lineTo(yuzX, L.seritY(0)); ctx.closePath();
    if (morotesi) { ctx.save(); ctx.strokeStyle = isikRenk(0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.restore(); }
    else { ctx.fillStyle = isikRenk(0.2); ctx.fill(); }
  }

  // Devre: teller.
  ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = kalinTel; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
  ctx.moveTo(L.solTel, L.kat.y + L.kat.h); ctx.lineTo(L.solTel, L.satir2); ctx.lineTo(L.uretec.x - 6, L.satir2);
  ctx.moveTo(L.uretec.x + 6, L.satir2); ctx.lineTo(L.ampermetre.x - r, L.satir2);
  ctx.moveTo(L.ampermetre.x + r, L.satir2); ctx.lineTo(L.sagTel, L.satir2); ctx.lineTo(L.sagTel, L.an.y + L.an.h);
  ctx.moveTo(L.solTel, L.satir1); ctx.lineTo(L.voltmetre.x - r, L.satir1);
  ctx.moveTo(L.voltmetre.x + r, L.satir1); ctx.lineTo(L.sagTel, L.satir1);
  ctx.stroke(); ctx.restore();
  ctx.fillStyle = ink;
  for (const x of [L.solTel, L.sagTel]) { daire(ctx, x, L.satir1, 4.5); ctx.fill(); }

  // Elektrotlar.
  for (const p of [L.kat, L.an]) {
    yuvarlakDikdortgen(ctx, p.x, p.y, p.w, p.h, 3);
    ctx.fillStyle = alfaRenk(ikincil, 0.55); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
  }

  // Fotonlar.
  for (const f of st.photons) foton(ctx, L.mercek, { x: yuzX + 2, y: L.seritY(f.lane) }, f.progress, isikRenk(), morotesi);
  // Elektronlar.
  ctx.fillStyle = accent;
  for (const e of st.electrons) { daire(ctx, L.elektronX(e.position), L.seritY(e.lane), 5); ctx.fill(); }

  tupYol(); ctx.strokeStyle = ikincil; ctx.lineWidth = 2.5; ctx.stroke();

  // Işık kaynağı: gövde ve mercek.
  yuvarlakDikdortgen(ctx, L.lamba.x, L.lamba.y, L.lamba.w, L.lamba.h, 8);
  ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
  if (isik) {
    const g = ctx.createRadialGradient(L.mercek.x, L.mercek.y, 0, L.mercek.x, L.mercek.y, 24);
    g.addColorStop(0, isikRenk(0.55)); g.addColorStop(1, isikRenk(0));
    ctx.fillStyle = g; daire(ctx, L.mercek.x, L.mercek.y, 24); ctx.fill();
  }
  daire(ctx, L.mercek.x, L.mercek.y, 7); ctx.fillStyle = isik ? isikRenk() : isikRenk(0.3); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();

  // Renk göstergesi: frekans aralığının tayfı (solda kırmızı, sağda morötesi); işaretçi ışığın frekansında.
  const bar = L.tayf, dilim = 110, dilimW = bar.w / dilim;
  for (let i = 0; i < dilim; i++) {
    const pay = (i + 0.5) / dilim, f = F_ARALIK[0] + pay * (F_ARALIK[1] - F_ARALIK[0]);
    ctx.fillStyle = rgba(isikRengi(ISIK_HIZI / f)); ctx.fillRect(bar.x + i * dilimW, bar.y, dilimW + 0.5, bar.h);
  }
  yuvarlakDikdortgen(ctx, bar.x, bar.y, bar.w, bar.h, 3); ctx.strokeStyle = kenar; ctx.lineWidth = 1.5; ctx.stroke();
  const imX = bar.x + tayfPay * bar.w;
  ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(imX - 7, bar.y - 9); ctx.lineTo(imX + 7, bar.y - 9); ctx.lineTo(imX, bar.y - 1); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(imX, bar.y); ctx.lineTo(imX, bar.y + bar.h + 4); ctx.stroke(); ctx.restore();
  yaz(ctx, dalgaYazi, bar.x, bar.y - 11, { renk: ink, hiza: "sol", dikey: "alt" });

  // Ölçerler.
  const vVurgu = st.phase === "stopped", aVurgu = akimOkuma;
  olcer(ctx, L.voltmetre, r, "V", yuzey, vVurgu ? accent : ink, vVurgu ? 3.5 : 2);
  olcer(ctx, L.ampermetre, r, "A", yuzey, aVurgu ? accent : ink, aVurgu ? 3.5 : 2);

  // Üreteç: uzun levha (+) anoda bakıyorsa anot artı; ters gerilimde kutuplar yer değiştirir.
  const ur = ileri ? ink : warning, u = L.uretec;
  const artiX = u.x + (ileri ? 6 : -6), eksiX = u.x + (ileri ? -6 : 6);
  ctx.save(); ctx.setLineDash([]); ctx.strokeStyle = ur; ctx.lineCap = "round"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(artiX, u.y - 17); ctx.lineTo(artiX, u.y + 17); ctx.stroke();
  ctx.lineCap = "butt"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(eksiX, u.y - 9); ctx.lineTo(eksiX, u.y + 9); ctx.stroke(); ctx.restore();
  ok(ctx, u.x - 18, u.y + 14, u.x + 18, u.y - 16, { renk: ur, kalinlik: 2.5, hale: false });
  yaz(ctx, "+", u.x + (ileri ? 6 : -6), L.satir2 - 30, { renk: ur });
  if (ters) yaz(ctx, "ters", u.x - 24, L.satir2 - 6, { renk: warning, hiza: "sag", dikey: "alt" });

  // Elektrot adları (yer varsa).
  const vOlcu = yaz(ctx, voltajYazi, 0, 0, { kalin: true, ciz: false });
  const okumaUst = L.satir1 - 4 - vOlcu.y;
  if (tup.maxY + 4 + BOY.secondary * 1.2 + 2 <= okumaUst) {
    yaz(ctx, `Katot (${s.metal.ad})`, L.solTel + 8, tup.maxY + 4, { renk: ikincil, hiza: "sol", dikey: "ust" });
    yaz(ctx, "Anot", L.sagTel - 8, tup.maxY + 4, { renk: ikincil, hiza: "sag", dikey: "ust" });
  }

  // Tüpün içinde: elektron sökülmüyorsa bunu, yoksa ölçümün evresini yaz.
  const aralikOrta = (L.katSag + L.anSol) / 2, aralikW = L.anSol - L.katSag;
  const yazi = { searching: "Durdurma gerilimi aranıyor", stopped: "Akım sıfır: durdurma gerilimi", returning: "Gerilim ayarlanan değere dönüyor" }[st.phase];
  if (isik && !s.sokulur) {
    const o = yaz(ctx, "Elektron sökülmüyor", 0, 0, { kalin: true, ciz: false });
    yuvarlakDikdortgen(ctx, aralikOrta - o.g / 2 - 10, tup.midY - o.y / 2 - 4, o.g + 20, o.y + 8, 10);
    ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fill();
    yaz(ctx, "Elektron sökülmüyor", aralikOrta, tup.midY, { kalin: true, renk: ink });
  } else if (yazi) {
    const o = yaz(ctx, yazi, 0, 0, { boyut: 21, ciz: false });
    if (o.g <= aralikW - 16) yaz(ctx, yazi, aralikOrta, tup.maxY - 6, { boyut: 21, renk: ikincil, dikey: "alt" });
  }

  // Göstergeler: voltmetrenin sağında gerilim, solunda (ölçüldüyse) durdurma gerilimi; ampermetrenin üstünde akım.
  yaz(ctx, voltajYazi, L.voltmetre.x + r + 6, L.satir1 - 4, { kalin: true, renk: voltajRenk, hiza: "sol", dikey: "alt" });
  if (durdurmaYazi) {
    const o = yaz(ctx, durdurmaYazi, 0, 0, { kalin: true, ciz: false });
    const sagUc = L.voltmetre.x - r - 6;
    if (sagUc - o.g >= L.solTel + 6) yaz(ctx, durdurmaYazi, sagUc, L.satir1 - 4, { kalin: true, renk: accent, hiza: "sag", dikey: "alt" });
  }
  const ao = yaz(ctx, akimYazi, 0, 0, { kalin: true, ciz: false });
  const ax = Math.min(Math.max(L.ampermetre.x, KENAR + ao.g / 2), Math.max(L.width - KENAR - ao.g / 2, KENAR));
  yaz(ctx, akimYazi, ax, L.satir2 - r - 4, { kalin: true, renk: akimRenk, dikey: "alt" });
}
