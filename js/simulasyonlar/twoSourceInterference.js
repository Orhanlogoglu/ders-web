// Su dalgalarında girişim (12.3.1.2): dalga leğeninde aynı titreştiriciye bağlı iki noktasal kaynak, üstten görünüş.
// Düğüm çizgileri kesik (mavi), dal çizgileri kalın (turuncu); üstte sayaç, altta titreştirici, d ölçüsü, λ ölçeği, frekans.
// Birebir taşıma (serbest mod: canlandırma döngüyle oynar, sayım sonunda sayaç hatasız modeli yazar):
// FizikKit/Simulations/TwoSourceInterference/TwoSourceInterferenceExperiment.swift (model) ve
// FizikDers/Simulations/TwoSourceInterference/TwoSourceInterferenceScene.swift (çizim).
import { RENK, alfaRenk } from "../anim/cizim.js";

const HIZ = 0.20, SAYIM_YARICAPI = 0.16;
const YAYILMA = 1.5, SAYIM = 3.0, BEKLEME = 1.0, SURE = YAYILMA + SAYIM + BEKLEME;   // 5,5 s
const TUR_SONU_BEKLEME = 1.5, SINIR_PAYI = 1e-9;

export const ayarlar = [
  { id: "separation", ad: "Kaynaklar arası uzaklık *d*", min: 0.01, max: 0.1, adim: 0.005, varsayilan: 0.05, birim: "m", ondalik: 3 },
  { id: "wavelength", ad: "Dalga boyu *λ*", min: 0.02, max: 0.04, adim: 0.002, varsayilan: 0.03, birim: "m", ondalik: 3 },
];
export const zamanli = true;

const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);
const DAR = " ";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  let m = Math.abs(v).toFixed(ond);
  if (m.includes(".")) m = m.replace(/0+$/, "").replace(/\.$/, "");
  const [t, o] = m.split(".");
  return ((v < 0 && +m !== 0) ? "−" : "") + t + (o ? "," + o : "");
}
const frekansYazi = (v) => sayi(Math.round(v * 10) / 10, 1) + DAR + "Hz";

// ---- Model ----
function kur(deger) {
  const al = (a) => (Number.isFinite(deger[a.id]) ? sinirla(deger[a.id], a.min, a.max) : a.varsayilan);
  const d = al(ayarlar[0]), lambda = al(ayarlar[1]);
  return { d, lambda, frekans: HIZ / lambda, oran: d / lambda };
}

/** r₁ − r₂ değerleri: ±n·λ (dal) ya da ±(n+½)·λ (düğüm), |değer| < d; küçükten büyüğe. */
function farklar(d, lambda, yarimKayik) {
  if (!(d > 0) || !(lambda > 0)) return [];
  const sinir = d / lambda * (1 - SINIR_PAYI), sonuc = [];
  for (let k = 0; k < 1000; k++) {
    const kat = k + (yarimKayik ? 0.5 : 0);
    if (!(kat < sinir)) break;
    if (kat === 0) sonuc.push(0); else { sonuc.push(-kat * lambda); sonuc.push(kat * lambda); }
  }
  return sonuc.sort((a, b) => a - b);
}

/** Çizgi: r₁ − r₂ sabit olan hiperbol kolu (y ≥ 0 yarısı). */
function cizgiYap(tur, fark, d) {
  const enKucukUzak = (d + Math.abs(fark)) / 2;
  const nokta = (uzak) => {
    const yari = d / 2, delta = Math.abs(fark);
    if (!(yari > 0)) return [0, Math.max(uzak, 0)];
    const far = Math.max(uzak, enKucukUzak);
    const xb = delta * (2 * far - delta) / (4 * yari);
    const y2 = far * far - (xb + yari) * (xb + yari);
    return [fark < 0 ? -xb : xb, Math.sqrt(Math.max(y2, 0))];
  };
  const yaricapNoktasi = (r) => {
    const yari = d / 2, yd = Math.abs(fark) / 2;
    return nokta(yd + Math.sqrt(Math.max(yari * yari + r * r - yd * yd, 0)));
  };
  return {
    tur, fark, enKucukUzak, nokta, yaricapNoktasi,
    aci: (r) => { const p = yaricapNoktasi(r); return Math.atan2(p[1], p[0]); },
    ornekler(sinir, adet = 48) {
      if (!(Number.isFinite(sinir) && sinir > enKucukUzak && adet > 0)) return [];
      const aralik = sinir - enKucukUzak, o = [];
      for (let k = 0; k <= adet; k++) { const u = k / adet; o.push(nokta(enKucukUzak + aralik * u * u)); }
      return o;
    },
  };
}
function cizgiler(s) {
  const dugum = farklar(s.d, s.lambda, true).map((f) => cizgiYap("dugum", f, s.d));
  const dal = farklar(s.d, s.lambda, false).map((f) => cizgiYap("dal", f, s.d));
  return [...dugum, ...dal].sort((a, b) => a.fark - b.fark);
}

function halkaYaricaplari(cephe, lambda, geri) {
  const sonuc = [];
  if (!(cephe > 0) || !(lambda > 0)) return sonuc;
  for (let n = 0; n < 10000; n++) {
    const r = cephe - (geri + n) * lambda;
    if (!(r > 0)) break;
    sonuc.push(r);
  }
  return sonuc.reverse();
}

function durumHesapla(s, cizgiListe, zaman) {
  const t = Number.isNaN(zaman) ? 0 : sinirla(zaman, 0, SURE);
  const cephe = HIZ * t;
  let tarama = null, dugum = 0, dal = 0;
  if (t >= YAYILMA) {
    const ilerleme = Math.min((t - YAYILMA) / SAYIM, 1);
    const aci = Math.PI * (1 - ilerleme);
    tarama = aci;
    for (const c of cizgiListe) if (c.aci(SAYIM_YARICAPI) >= aci) { if (c.tur === "dugum") dugum++; else dal++; }
  }
  return {
    t, cephe, tepeler: halkaYaricaplari(cephe, s.lambda, 0.25), cukurlar: halkaYaricaplari(cephe, s.lambda, 0.75),
    tarama, dugum, dal, bitti: t >= YAYILMA + SAYIM,
  };
}

function turZamani(durum) {
  if (durum.azHareket) return SURE;
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  const dongu = SURE + TUR_SONU_BEKLEME * durum.hiz;
  return Math.min(Math.max(durum.t - y.basi, 0) % dongu, SURE);
}

export function okumalar(deger) {
  const s = kur(deger), c = cizgiler(s);
  return [
    { ad: "Düğüm çizgisi sayısı", deger: String(c.filter((x) => x.tur === "dugum").length), birim: "" },
    { ad: "Dal çizgisi sayısı", deger: String(c.filter((x) => x.tur === "dal").length), birim: "" },
    { ad: "Oran *d*/*λ*", deger: sayi(s.oran, 2), birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Dalga leğeninde iki noktasal kaynağın oluşturduğu girişim deseni: kaynaklar arası uzaklık ${sayi(s.d, 3)} metre, dalga boyu ${sayi(s.lambda, 3)} metre`;
}

// ---- Çizim ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
const fontu = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
function olc(ctx, metin, boyut, kalin) {
  let toplam = 0;
  for (const p of metin.split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.length > 2;
    ctx.font = fontu(boyut, kalin, i); toplam += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return toplam;
}
function yaz(ctx, metin, x, y, renk, { boyut = 24, kalin = false, hiza = "left" } = {}) {
  const g = olc(ctx, metin, boyut, kalin);
  let px = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of metin.split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.length > 2, m = i ? p.slice(1, -1) : p;
    ctx.font = fontu(boyut, kalin, i); ctx.fillText(m, px, y); px += ctx.measureText(m).width;
  }
}
const yuvarlak = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

const KOK_YARI_GEN = 0.18, KOK_YUK = 0.22, SERIT = 48;
const SAYAC_YUK = 45, SAYAC_BOSLUK = 8;   // sayaç satırı (24 pt yazı + 2×8 dolgu) ve altındaki boşluk

/** Sayaç: kesik mavi çizgi düğüm, kalın turuncu çizgi dal; sayım başlamadan "—". Dar alanda adlar kısalır. */
function sayac(ctx, w, d) {
  const dugumRenk = RENK.vurgu, dalRenk = RENK.uyari;
  const deger = (n) => (d.tarama === null ? "—" : String(n));
  const dugum = deger(d.dugum), dal = deger(d.dal);
  const secenekler = [["Düğüm çizgisi", "Dal çizgisi"], ["Düğüm", "Dal"]];
  const olcuGen = (baslik, v) => 16 + 40 + 8 + olc(ctx, baslik, 24, false) + 8 + Math.max(olc(ctx, v, 24, true), 32) + 16;
  let adlar = secenekler[secenekler.length - 1];
  for (const sec of secenekler) {
    if (olcuGen(sec[0], dugum) + 16 + olcuGen(sec[1], dal) <= w) { adlar = sec; break; }
  }
  let x = 0;
  [[adlar[0], dugum, true], [adlar[1], dal, false]].forEach(([baslik, v, kesik]) => {
    const g = olcuGen(baslik, v), renk = kesik ? dugumRenk : dalRenk;
    yuvarlak(ctx, x, 0, g, SAYAC_YUK, 16); ctx.fillStyle = RENK.yuzey; ctx.fill();
    ctx.strokeStyle = d.bitti ? RENK.vurgu : RENK.cizgi; ctx.lineWidth = d.bitti ? 3 : 1.5; ctx.stroke();
    // Çizgi örneği: desendeki çizimle aynı renk ve biçim.
    ctx.beginPath(); ctx.moveTo(x + 16 + 2, SAYAC_YUK / 2); ctx.lineTo(x + 16 + 38, SAYAC_YUK / 2);
    ctx.strokeStyle = renk; ctx.lineWidth = 3 + (kesik ? 0 : 1); ctx.lineCap = "round";
    ctx.setLineDash(kesik ? [8, 6] : []); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "butt";
    yaz(ctx, baslik, x + 16 + 40 + 8, SAYAC_YUK / 2, RENK.ikincil);
    yaz(ctx, v, x + g - 16, SAYAC_YUK / 2, RENK.yazi, { kalin: true, hiza: "right" });
    x += g + 16;
  });
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger), liste = cizgiler(s);
  const d = durumHesapla(s, liste, turZamani(durum));
  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, su = RENK.dalgalar, yuzey = RENK.yuzey;
  const tepeRenk = "#FFFFFF", cukurRenk = "#151B26";   // iki temada da aynı: kâğıt beyazı ve koyu mürekkep
  const dugumRenk = RENK.vurgu, dalRenk = RENK.uyari;
  const cizgiGen = 3;

  ctx.save();
  sayac(ctx, w, d);

  // Leğen çerçevesi: sayaçtan sonraki alan (Swift VStack).
  ctx.translate(0, SAYAC_YUK + SAYAC_BOSLUK);
  const alanW = w, alanH = h - SAYAC_YUK - SAYAC_BOSLUK;
  const suD = { x: 2, y: 2, g: Math.max(alanW - 4, 10), y2: Math.max(alanH - SERIT - 2, 10) };
  const olcek = Math.max(Math.min(suD.g / (2 * KOK_YARI_GEN), suD.y2 / KOK_YUK), 1);
  const orijin = { x: suD.x + suD.g / 2, y: suD.y + suD.y2 };
  const P = (x, y) => [orijin.x + x * olcek, orijin.y - y * olcek];
  const yari = s.d / 2;
  const enGeniş = Math.max(orijin.x - suD.x, suD.x + suD.g - orijin.x);
  const erisim = Math.hypot(enGeniş, orijin.y - suD.y) / olcek + yari;
  const suYolu = () => { ctx.beginPath(); ctx.rect(suD.x, suD.y, suD.g, suD.y2); };

  suYolu(); ctx.fillStyle = alfaRenk(su, 0.45); ctx.fill();

  ctx.save(); suYolu(); ctx.clip();
  // Tepe ve çukur çemberleri (iki kaynakta aynı yarıçaplar).
  for (const [yaricaplar, renk, alfa] of [[d.cukurlar, cukurRenk, 0.55], [d.tepeler, tepeRenk, 0.9]]) {
    ctx.beginPath();
    for (const kx of [-yari, yari]) {
      const [cx, cy] = P(kx, 0);
      for (const r of yaricaplar) {
        if (r > erisim) continue;
        const rr = r * olcek; ctx.moveTo(cx + rr, cy); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      }
    }
    ctx.strokeStyle = alfaRenk(renk, alfa); ctx.lineWidth = 2.5; ctx.stroke();
  }

  // Çizgiler: iki dalganın da ulaştığı yere kadar.
  const sinir = Math.min(d.cephe, erisim);
  for (const c of liste) {
    const pts = c.ornekler(sinir, 64);
    if (pts.length < 2) continue;
    ctx.beginPath();
    pts.forEach((q, i) => { const [x, y] = P(q[0], q[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    // Açık bir alt çizgi: çizgiler tepe ve çukur çemberlerinden ayrılsın.
    ctx.lineCap = "round";
    ctx.strokeStyle = alfaRenk(yuzey, 0.7); ctx.lineWidth = cizgiGen + 5; ctx.stroke();
    if (c.tur === "dugum") { ctx.strokeStyle = dugumRenk; ctx.lineWidth = cizgiGen + 0.5; ctx.setLineDash([10, 7]); }
    else { ctx.strokeStyle = dalRenk; ctx.lineWidth = cizgiGen + 1.5; }
    ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "butt";
  }

  // Sayım yayı, sayım çizgisi ve sayılan çizgilerin işaretleri.
  if (d.tarama !== null) {
    const son = d.bitti ? 0 : d.tarama;
    ctx.beginPath();
    for (let k = 0; k <= 72; k++) {
      const a = Math.PI - (Math.PI - son) * k / 72;
      const [x, y] = P(SAYIM_YARICAPI * Math.cos(a), SAYIM_YARICAPI * Math.sin(a));
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = alfaRenk(mürekkep, 0.75); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.setLineDash([2, 7]); ctx.stroke();
    ctx.setLineDash([]);
    if (!d.bitti) {
      const uc = SAYIM_YARICAPI + 0.02;
      ctx.beginPath(); ctx.moveTo(...P(0, 0)); ctx.lineTo(...P(uc * Math.cos(d.tarama), uc * Math.sin(d.tarama)));
      ctx.strokeStyle = alfaRenk(mürekkep, 0.8); ctx.stroke();
    }
    ctx.lineCap = "butt";
    for (const c of liste) {
      if (!(c.aci(SAYIM_YARICAPI) >= d.tarama)) continue;
      const nk = c.yaricapNoktasi(SAYIM_YARICAPI), [qx, qy] = P(nk[0], nk[1]);
      ctx.beginPath(); ctx.arc(qx, qy, 7, 0, Math.PI * 2);
      if (c.tur === "dugum") { ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = dugumRenk; ctx.lineWidth = 3; ctx.stroke(); }
      else { ctx.fillStyle = dalRenk; ctx.fill(); ctx.strokeStyle = yuzey; ctx.lineWidth = 2; ctx.stroke(); }
    }
  }
  ctx.restore();

  // Leğenin çerçevesi.
  suYolu(); ctx.strokeStyle = alfaRenk(mürekkep, 0.8); ctx.lineWidth = 2.5; ctx.stroke();

  // Titreştirici: kaynakların altında çubuk; kaynaklar titreşirken biraz büyüyüp küçülür.
  const s1 = P(-yari, 0), s2 = P(yari, 0), barY = orijin.y + 10;
  ctx.beginPath(); ctx.moveTo(s1[0] - 14, barY); ctx.lineTo(s2[0] + 14, barY);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  const faz = d.cephe > 0 ? Math.sin(2 * Math.PI * d.cephe / s.lambda) : 0;
  const kaynakYaricap = 7 + 1.5 * faz;
  for (const q of [s1, s2]) {
    ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], barY); ctx.strokeStyle = mürekkep; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], kaynakYaricap, 0, Math.PI * 2);
    ctx.fillStyle = mürekkep; ctx.fill(); ctx.strokeStyle = yuzey; ctx.lineWidth = 2; ctx.stroke();
  }

  // Kaynaklar arası uzaklık d: çubuğun altında ölçü çizgisi.
  const satirY = orijin.y + 28;
  ctx.beginPath(); ctx.moveTo(s1[0], satirY); ctx.lineTo(s2[0], satirY);
  for (const x of [s1[0], s2[0]]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.stroke();
  yaz(ctx, "*d*", s2[0] + 22, satirY, ikincil);

  // Dalga boyu ölçeği (solda): tepe çemberlerinin aralığı.
  const lamBas = suD.x + 36, lamSon = lamBas + s.lambda * olcek;
  yaz(ctx, "*λ*", suD.x + 10, satirY, su);
  ctx.beginPath(); ctx.moveTo(lamBas, satirY); ctx.lineTo(lamSon, satirY);
  for (const x of [lamBas, lamSon]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = su; ctx.lineWidth = 3; ctx.stroke();

  // Titreştiricinin frekansı (sağda); yer yoksa yazılmaz.
  const frekans = "*f* = " + frekansYazi(s.frekans), fg = olc(ctx, frekans, 24, false);
  if (suD.x + suD.g - 8 - fg > s2[0] + 52) yaz(ctx, frekans, suD.x + suD.g - 8, satirY, ikincil, { hiza: "right" });
  ctx.restore();
}
