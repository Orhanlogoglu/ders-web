// Su dalgalarında kırınım (12.3.1.1): dalga leğeni üstten; soldaki doğrusal üreteç düz dalgalar gönderir,
// ortadaki iki engelin arasındaki aralıktan geçen dalgalar yayılır; açı ölçer yayılma açısını gösterir.
// Birebir taşıma (serbest mod: canlandırma döngüyle oynar, göstergeler hatasız modeli yazar):
// FizikKit/Simulations/RippleDiffraction/RippleDiffractionExperiment.swift (model) ve
// FizikDers/Simulations/RippleDiffraction/RippleDiffractionScene.swift (çizim).
import { RENK, alfaRenk } from "../anim/cizim.js";

const HIZ = 0.20, CM = 0.01, URETEC_UZAKLIK = 0.10, EN_BUYUK_ACI = 90;
const YAYILMA = 2.0, TARAMA = 1.5, BEKLEME = 1.0, SURE = YAYILMA + TARAMA + BEKLEME;   // 4,5 s
const TUR_SONU_BEKLEME = 1.5;

export const ayarlar = [
  { id: "gapWidth", ad: "Aralığın genişliği *w*", min: 1, max: 10, adim: 0.5, varsayilan: 4, birim: "cm", ondalik: 1 },
  { id: "wavelength", ad: "Dalga boyu *λ*", min: 1, max: 4, adim: 0.5, varsayilan: 2, birim: "cm", ondalik: 1 },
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
const derece = (v, ond = 0) => sayi(v, ond) + "°";
const frekansYazi = (v) => sayi(Math.round(v * 10) / 10, 1) + DAR + "Hz";

// ---- Model ----
function kur(deger) {
  const al = (a) => (Number.isFinite(deger[a.id]) ? sinirla(deger[a.id], a.min, a.max) : a.varsayilan);
  const w = al(ayarlar[0]) * CM, lambda = al(ayarlar[1]) * CM;
  const oran = lambda / w, yarimCember = oran >= 1;
  const aci = Number.isNaN(oran) ? 0 : (oran >= 1 ? Math.PI / 2 : Math.asin(Math.max(oran, 0)));
  const s = {
    w, lambda, frekans: HIZ / lambda, oran, yarimCember, aci,
    aciDerece: yarimCember ? EN_BUYUK_ACI : aci * 180 / Math.PI,
  };
  // |sin β / β| (β = π·w·sin φ / λ): tek aralığın uzak alan bağıl genliği; yayılmanın ötesinde 0.
  s.genlik = (a) => {
    if (!Number.isFinite(a)) return 0;
    const phi = Math.abs(a);
    if (phi > s.aci) return 0;
    const beta = Math.PI * s.w * Math.sin(phi) / s.lambda;
    if (beta <= 1e-12) return 1;
    return Math.min(Math.abs(Math.sin(beta) / beta), 1);
  };
  return s;
}

function tepeler(onCephe, lambda) {
  const gelen = [], gecen = [];
  if (!(onCephe > 0) || !(lambda > 0)) return { gelen, gecen };
  for (let k = 0; k < 10000; k++) {
    const yol = onCephe - (k + 0.25) * lambda;
    if (!(yol > 0)) break;
    if (yol > URETEC_UZAKLIK) gecen.push(yol - URETEC_UZAKLIK);
    else if (yol < URETEC_UZAKLIK) gelen.push(URETEC_UZAKLIK - yol);
  }
  return { gelen: gelen.sort((a, b) => a - b), gecen: gecen.sort((a, b) => a - b) };
}

function durumHesapla(s, zaman) {
  const t = Number.isNaN(zaman) ? 0 : sinirla(zaman, 0, SURE);
  const cephe = HIZ * t, r = tepeler(cephe, s.lambda);
  let gosterge = null;
  if (t >= YAYILMA) {
    const ilerleme = Math.min((t - YAYILMA) / TARAMA, 1);
    gosterge = s.aciDerece * ilerleme * ilerleme * (3 - 2 * ilerleme);
  }
  return { t, cephe, gelen: r.gelen, gecen: r.gecen, gosterge, olculdu: t >= YAYILMA + TARAMA };
}

// Serbest mod turu: bir ayar değişince tur baştan; sonunda 1,5 s (× hız) son durumda bekleme.
function turZamani(durum) {
  if (durum.azHareket) return SURE;
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  const dongu = SURE + TUR_SONU_BEKLEME * durum.hiz;
  return Math.min(Math.max(durum.t - y.basi, 0) % dongu, SURE);
}

export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Yayılma açısı *θ*", deger: derece(s.aciDerece, 0), birim: "" },
    { ad: "Oran *λ*/*w*", deger: sayi(s.oran, 2), birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Dalga leğeninde su dalgalarının iki engel arasındaki aralıktan geçerken kırınımı: aralığın genişliği ${sayi(s.w / CM, 1)} santimetre, dalga boyu ${sayi(s.lambda / CM, 1)} santimetre`;
}

// ---- Çizim ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
const fontu = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;

/** *eğik* işaretli metnin genişliği. */
function olc(ctx, metin, boyut, kalin) {
  let toplam = 0;
  for (const p of metin.split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.length > 2;
    ctx.font = fontu(boyut, kalin, i); toplam += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return toplam;
}
/** *eğik* işaretli metin; hiza "left"|"center"|"right", dikeyde ortalı. */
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

const KOK_SOL = -0.115, KOK_SAG = 0.17, KOK_YARI_YUK = 0.13, SERIT = 54, ACI_OLCER_YARICAP = 0.07, ENGEL_GEN = 8, SEVIYE = 6;

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const d = durumHesapla(s, turZamani(durum));
  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, su = RENK.dalgalar, vurgu = RENK.vurgu, aciRenk = RENK.uyari;
  const yuzey = RENK.yuzey, kenar = RENK.cizgi;
  const cizgiGen = 3;
  const olculdu = d.olculdu;
  const gosterilen = d.gosterge;   // serbest modda okuma = hatasız açı; kenara varınca da aynı değer

  const suDikdortgen = { x: 2, y: 2, g: Math.max(w - 4, 10), y2: Math.max(h - SERIT - 4, 10) };
  const sMaxX = suDikdortgen.x + suDikdortgen.g, sMaxY = suDikdortgen.y + suDikdortgen.y2;
  const olcek = Math.max(Math.min(suDikdortgen.g / (KOK_SAG - KOK_SOL), suDikdortgen.y2 / (2 * KOK_YARI_YUK)), 1);
  const orijin = { x: suDikdortgen.x - KOK_SOL * olcek, y: suDikdortgen.y + suDikdortgen.y2 / 2 };
  const P = (x, y) => [orijin.x + x * olcek, orijin.y - y * olcek];
  const yariAralik = s.w / 2, engelYari = ENGEL_GEN / 2;
  const sagErisim = Math.max(sMaxX - orijin.x, 0) / olcek;
  const dikeyErisim = suDikdortgen.y2 / 2 / olcek + yariAralik;
  const erisim = Math.hypot(sagErisim, dikeyErisim);
  const tepeGen = Math.min(cizgiGen, Math.max(1.5, s.lambda * olcek * 0.25));
  const uretecX = P(-URETEC_UZAKLIK, 0)[0];
  const suYolu = () => { ctx.beginPath(); ctx.rect(suDikdortgen.x, suDikdortgen.y, suDikdortgen.g, suDikdortgen.y2); };

  ctx.save();
  ctx.lineJoin = "miter"; ctx.lineCap = "butt";
  suYolu(); ctx.fillStyle = alfaRenk(su, 0.12); ctx.fill();

  ctx.save(); suYolu(); ctx.clip();
  // Aralığa varmamış dalga tepeleri: engellerin solunda düz çizgiler; aralıktan geçenlerin düz parçası.
  ctx.beginPath();
  for (const uz of d.gelen) {
    const x = P(-uz, 0)[0];
    if (!(x < orijin.x - engelYari)) continue;
    ctx.moveTo(x, suDikdortgen.y); ctx.lineTo(x, sMaxY);
  }
  // Aralıktan geçen dalga tepeleri: ortada aralık genişliğinde düz parça, iki ucunda kenar merkezli yaylar.
  // Yaylar genliğe göre basamaklı saydamlıkla çizilir; aynı basamaktaki ardışık parçalar tek çizgidir.
  const parca = Math.min(Math.max(Math.trunc(s.aci * erisim * olcek / 8), 6), 120);
  const kosular = [];
  for (let k = 0; k < parca; k++) {
    const orta = s.aci * (k + 0.5) / parca;
    const seviye = Math.round(s.genlik(orta) * SEVIYE);
    const son = kosular[kosular.length - 1];
    if (son && son.seviye === seviye) son.bit = k + 1; else kosular.push({ seviye, bas: k, bit: k + 1 });
  }
  const kos = [], sin = [];
  for (let i = 0; i <= parca; i++) { kos.push(Math.cos(s.aci * i / parca)); sin.push(Math.sin(s.aci * i / parca)); }
  const yaylar = Array.from({ length: SEVIYE + 1 }, () => []);   // seviye → [[x,y] kesimleri]
  for (const sg of d.gecen) {
    if (sg > erisim) continue;
    ctx.moveTo(...P(sg, -yariAralik)); ctx.lineTo(...P(sg, yariAralik));
    for (const k of kosular) {
      if (k.seviye <= 0) continue;
      for (const yan of [1, -1]) {
        const nk = [];
        for (let i = k.bas; i <= k.bit; i++) nk.push(P(sg * kos[i], yan * (yariAralik + sg * sin[i])));
        yaylar[k.seviye].push(nk);
      }
    }
  }
  ctx.strokeStyle = vurgu; ctx.lineWidth = tepeGen; ctx.stroke();
  for (let sv = 1; sv <= SEVIYE; sv++) {
    if (!yaylar[sv].length) continue;
    ctx.beginPath();
    for (const nk of yaylar[sv]) { ctx.moveTo(...nk[0]); for (let i = 1; i < nk.length; i++) ctx.lineTo(...nk[i]); }
    ctx.strokeStyle = alfaRenk(vurgu, sv / SEVIYE); ctx.lineWidth = tepeGen; ctx.stroke();
  }
  // Dalgaların ilerleme yönü: üretecin yanında ok.
  ok(ctx, uretecX + 14, suDikdortgen.y + 22, uretecX + 58, suDikdortgen.y + 22, vurgu);
  ctx.restore();

  // Engeller: aralığın üstünde ve altında, leğenin kenarlarına kadar.
  const aralikUst = P(0, yariAralik)[1], aralikAlt = P(0, -yariAralik)[1];
  for (const [ry, rh] of [[suDikdortgen.y, Math.max(aralikUst - suDikdortgen.y, 0)], [aralikAlt, Math.max(sMaxY - aralikAlt, 0)]]) {
    yuvarlak(ctx, orijin.x - engelYari, ry, ENGEL_GEN, rh, 2);
    ctx.fillStyle = yuzey; ctx.fill(); ctx.fillStyle = alfaRenk(ikincil, 0.5); ctx.fill();
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();
  }

  // Dalga üreteci: sol kenarda kalın çubuk.
  ctx.beginPath(); ctx.moveTo(uretecX, suDikdortgen.y + 8); ctx.lineTo(uretecX, sMaxY - 8);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";

  // Açı ölçer: merkezi aralığın üst kenarı. 0° düz ilerleme doğrultusu (kesik), 90° engelin yüzü.
  const merkez = P(0, yariAralik);
  const yaricap = Math.max(Math.min(ACI_OLCER_YARICAP * olcek, merkez[1] - suDikdortgen.y - 6), 24);
  const Q = (der, r) => { const a = der * Math.PI / 180; return [merkez[0] + r * Math.cos(a), merkez[1] - r * Math.sin(a)]; };
  ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(sMaxX, merkez[1]);
  ctx.strokeStyle = alfaRenk(mürekkep, 0.6); ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(...Q(0, yaricap));
  for (let k = 1; k <= 45; k++) ctx.lineTo(...Q(k * 2, yaricap));
  for (let der = 0; der <= 90; der += 10) {
    const uz = der % 30 === 0 ? 14 : 8;
    ctx.moveTo(...Q(der, yaricap - uz)); ctx.lineTo(...Q(der, yaricap));
  }
  ctx.strokeStyle = alfaRenk(mürekkep, 0.85); ctx.lineWidth = 2; ctx.stroke();

  if (gosterilen !== null) {
    ctx.beginPath(); ctx.moveTo(...merkez);
    for (let k = 0; k <= 30; k++) ctx.lineTo(...Q(gosterilen * k / 30, yaricap));
    ctx.closePath(); ctx.fillStyle = alfaRenk(aciRenk, 0.2); ctx.fill();
    // Gösterge kenara varınca yayılmanın kenarı leğen boyunca kesik çizgiyle uzar.
    if (olculdu) {
      ctx.save(); suYolu(); ctx.clip();
      ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(...Q(gosterilen, erisim * olcek));
      ctx.strokeStyle = alfaRenk(aciRenk, 0.7); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.setLineDash([10, 7]); ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(...Q(gosterilen, yaricap + 12));
    ctx.strokeStyle = aciRenk; ctx.lineWidth = cizgiGen; ctx.lineCap = "round"; ctx.setLineDash([]); ctx.stroke(); ctx.lineCap = "butt";
  }
  ctx.fillStyle = mürekkep; ctx.beginPath(); ctx.arc(merkez[0], merkez[1], 5, 0, Math.PI * 2); ctx.fill();

  // Aralığın genişliği w: engellerin solunda ölçü çizgisi.
  const olcuX = orijin.x - engelYari - 14;
  ctx.beginPath(); ctx.moveTo(olcuX, aralikUst); ctx.lineTo(olcuX, aralikAlt);
  for (const y of [aralikUst, aralikAlt]) { ctx.moveTo(olcuX - 6, y); ctx.lineTo(orijin.x - engelYari, y); }
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();
  const wg = olc(ctx, "*w*", 24, false), wMerkezX = olcuX - 12 - wg / 2;
  yuvarlak(ctx, wMerkezX - wg / 2 - 4, orijin.y - 14, wg + 8, 28, 6);
  ctx.fillStyle = alfaRenk(yuzey, 0.85); ctx.fill();
  yaz(ctx, "*w*", wMerkezX, orijin.y, mürekkep, { hiza: "center" });

  // Leğenin çerçevesi.
  suYolu(); ctx.strokeStyle = alfaRenk(mürekkep, 0.8); ctx.lineWidth = 2.5; ctx.stroke();

  // Alt şerit. Dalga boyu ölçeği (solda).
  const satirY = sMaxY + (h - sMaxY) / 2;
  const lamBas = suDikdortgen.x + 36, lamSon = lamBas + s.lambda * olcek;
  yaz(ctx, "*λ*", suDikdortgen.x + 10, satirY, vurgu, { hiza: "left" });
  ctx.beginPath(); ctx.moveTo(lamBas, satirY); ctx.lineTo(lamSon, satirY);
  for (const x of [lamBas, lamSon]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = vurgu; ctx.lineWidth = 3; ctx.stroke();

  // Açı ölçerin göstergesi ve frekans. Dar alanda önce gösterge adı kısalır, sonra frekans yazılmaz.
  const bosluk = 12, okumaX = lamSon + 24;
  const deg = gosterilen === null ? "—" : derece(olculdu ? s.aciDerece : gosterilen, 0);
  const uzun = "Yayılma açısı *θ* = " + deg, kisa = "*θ* = " + deg, frekansEtiket = "*f* = " + frekansYazi(s.frekans);
  const uzunG = olc(ctx, uzun, 24, true), kisaG = olc(ctx, kisa, 24, true), frekG = olc(ctx, frekansEtiket, 24, false);
  const frekBas = sMaxX - 8 - frekG;
  const uzunSon = okumaX + uzunG + 2 * bosluk, kisaSon = okumaX + kisaG + 2 * bosluk;
  const uzunKullan = uzunSon + 16 <= frekBas || (kisaSon + 16 > frekBas && uzunSon <= sMaxX);
  const metin = uzunKullan ? uzun : kisa, mg = uzunKullan ? uzunG : kisaG;
  const kutu = { x: okumaX, y: satirY - 29 / 2 - 6, g: mg + 2 * bosluk, y2: 29 + 12 };
  yuvarlak(ctx, kutu.x, kutu.y, kutu.g, kutu.y2, 10);
  ctx.fillStyle = yuzey; ctx.fill();
  ctx.strokeStyle = olculdu ? vurgu : kenar; ctx.lineWidth = olculdu ? 3 : 1.5; ctx.stroke();
  yaz(ctx, metin, kutu.x + bosluk, satirY, mürekkep, { kalin: true });
  if (kutu.x + kutu.g + 16 <= frekBas) yaz(ctx, frekansEtiket, sMaxX - 8, satirY, ikincil, { hiza: "right" });
  ctx.restore();
}

/** Swift ArrowPaths (başlık 4,5×, yarı genişlik 2,6×; halesiz); uzunluk ne olursa çizilir. */
function ok(ctx, x0, y0, x1, y1, renk, kalinlik = 4) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari);
  ctx.closePath(); ctx.fillStyle = renk; ctx.fill();
}
