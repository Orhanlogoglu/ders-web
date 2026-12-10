// İlerleyen dalga (FİZ.10.4.2–10.4.3): ipte enine ya da yayda boyuna ilerleyen sinüs biçimli dalga.
// Birebir taşıma: FizikKit/Physics/Waves.swift (TravelingWave, model) ve
// FizikDers/Views/WaveSimulations.swift (TravelingWaveSimulation + WaveCanvas, çizim ve denetimler).
// Tepe/çukur (sıkışma/seyrelme), dalga boyu cetveli, genlik oku, yalnızca yerinde titreşen kırmızı nokta.
import { RENK, ok } from "../anim/cizim.js";

const UZUNLUK = 4;               // görünen ip/yay uzunluğu (m)
const GENLIK_USTU = 0.3;         // genlik aralığının üst sınırı (ölçek için)
const ISARETLI_X = 2.0;

export const ayarlar = [
  { id: "kind", ad: "Dalga türü", tur: "secim", secenekler: ["Enine (ip)", "Boyuna (yay)"], varsayilan: 0 },
  { id: "frequency", ad: "Frekans *f*", min: 0.5, max: 2, adim: 0.25, varsayilan: 1, birim: "Hz", ondalik: 2 },
  { id: "speed", ad: "Yayılma sürati *v*", min: 0.5, max: 2, adim: 0.25, varsayilan: 1, birim: "m/s", ondalik: 2 },
  // Swift kaydırıcısı cm gösterir (10–30 cm); slayt `start` değeri metredir (0,2), kimlik aynı kalsın diye metre.
  { id: "amplitude", ad: "Genlik *A*", min: 0.1, max: 0.3, adim: 0.05, varsayilan: 0.2, birim: "m", ondalik: 2 },
];
export const zamanli = true;

const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);

// ---- Biçim (TRFormat, WaveFormat.trimmed) ----
const DAR = " ";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  let m = Math.abs(v).toFixed(ond);
  if (m.includes(".")) m = m.replace(/0+$/, "").replace(/\.$/, "");
  const [t, o] = m.split(".");
  const grup = t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : t;
  return ((v < 0 && +m !== 0) ? "−" : "") + grup + (o ? "," + o : "");
}
function kesik(v, birim) {   // 3 → "3", 1,5 → "1,5", 0,75 → "0,75"
  const yakin = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  const ond = yakin(v) ? 0 : yakin(v * 10) ? 1 : 2;
  return sayi(v, ond) + DAR + birim;
}

// ---- Model (TravelingWave) ----
function dalga(deger, zaman) {
  const f = Number.isFinite(deger.frequency) ? sinirla(deger.frequency, 0.5, 2) : 1;
  const v = Number.isFinite(deger.speed) ? sinirla(deger.speed, 0.5, 2) : 1;
  const A = Number.isFinite(deger.amplitude) ? sinirla(deger.amplitude, 0.1, 0.3) : 0.2;
  const boyuna = deger.kind === 1;
  const lambda = v / f;
  let time = zaman;
  // Uzun çalışmada sayısal büyümeyi önle (Swift step): cephe dolduktan sonra 100 periyot geri al.
  const doluluk = UZUNLUK / v, T = 1 / f;
  if (time > doluluk + 100 * T) time -= Math.ceil((time - doluluk) / (100 * T) - 1) * 100 * T;
  const gosterimGenligi = boyuna ? A / 4 : A;
  const yerDegistirme = (x) => {
    if (!Number.isFinite(x) || x < 0 || x > v * time) return 0;
    return gosterimGenligi * Math.sin(2 * Math.PI * (f * time - x / lambda));
  };
  const konumlar = (ofset) => {
    const sinir = Math.min(v * time, UZUNLUK);
    const sonuc = [];
    let n = Math.floor(f * time - ofset);
    for (let g = 0; g < 100000; g++) {
      const x = lambda * (f * time - ofset - n);
      if (x > sinir + 1e-9) break;
      if (x >= -1e-9) sonuc.push(Math.max(x, 0));
      n -= 1;
    }
    return sonuc.sort((a, b) => a - b);
  };
  return {
    f, v, A, boyuna, lambda, T, yerDegistirme,
    tepeler: konumlar(boyuna ? 0 : 0.25),
    cukurlar: konumlar(boyuna ? 0.5 : 0.75),
  };
}

// ---- Dalga zamanı: frekans, sürat ya da tür değişince ve Sıfırla'da dalga baştan başlar (genlik başlatmaz) ----
function dalgaZamani(durum) {
  const y = durum.yerel, d = durum.deger;
  const imza = `${d.kind}|${d.frequency}|${d.speed}`;
  if (y.imza !== imza) { y.imza = imza; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  if (durum.azHareket) {   // Hareketi Azalt: cephe doldu, dalga ipin her yerinde
    const v = Number.isFinite(d.speed) ? d.speed : 1, f = Number.isFinite(d.frequency) ? d.frequency : 1;
    return UZUNLUK / v + 3 / f;
  }
  return Math.max(durum.t - y.basi, 0);
}

export function okumalar(deger) {
  const w = dalga(deger, 0);
  return [
    { ad: "*f*", deger: kesik(w.f, "Hz").split(DAR)[0], birim: "Hz" },
    { ad: "*T*", deger: sayi(w.T, 2), birim: "s" },
    { ad: "*λ*", deger: sayi(w.lambda, 2), birim: "m" },
    { ad: "*v*", deger: kesik(w.v, "m/s").split(DAR)[0], birim: "m/s" },
  ];
}

export function aciklama(deger) {
  const w = dalga(deger, 0);
  return `${w.boyuna ? "Yayda boyuna dalga" : "İpte enine dalga"}, dalga boyu ${sayi(w.lambda, 2)} metre`;
}

// ---- Çizim (WaveCanvas) ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";

function yaz(ctx, metin, x, y, renk, { boyut = 20, italik = false, hiza = "center", taban = "middle" } = {}) {
  ctx.font = `${italik ? "italic " : ""}${boyut}px ${YAZI}`;
  ctx.textAlign = hiza; ctx.textBaseline = taban; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}

export function ciz(ctx, w, h, durum) {
  const dl = dalga(durum.deger, dalgaZamani(durum));
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil;
  const ortam = RENK.dalgalar, isaret = RENK.kuvvet, tepeRenk = RENK.vurgu, cukurRenk = RENK.uyari;

  const sol = 70, sag = 24;
  const olcekX = Math.max((w - sol - sag) / UZUNLUK, 1);
  const ortaY = h / 2 + 12;
  const olcekY = Math.max((h / 2 - 60) / GENLIK_USTU, 1);
  const sx = (x) => sol + x * olcekX;
  const yy = (x) => ortaY - dl.yerDegistirme(x) * olcekY;
  const cifteOk = (ax, ay, bx, by, renk) => {
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    ok(ctx, mx, my, ax, ay, { renk, kalinlik: 3, hale: false });
    ok(ctx, mx, my, bx, by, { renk, kalinlik: 3, hale: false });
  };
  const orta = (xs) => xs.reduce((en, x) => (en === undefined || Math.abs(x - 2.2) < Math.abs(en - 2.2) ? x : en), undefined);

  ctx.save();
  // Denge çizgisi.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(sx(0), ortaY); ctx.lineTo(sx(UZUNLUK), ortaY); ctx.stroke();
  ctx.setLineDash([]);

  const tepeUstu = ortaY - dl.A * olcekY, cukurAlti = ortaY + dl.A * olcekY;
  const merkezTepe = orta(dl.tepeler), merkezCukur = orta(dl.cukurlar);

  if (!dl.boyuna) {
    // İp.
    ctx.strokeStyle = ortam; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= 400; i++) {
      const x = UZUNLUK * i / 400;
      if (i === 0) ctx.moveTo(sx(x), yy(x)); else ctx.lineTo(sx(x), yy(x));
    }
    ctx.stroke();

    // Kaynak: aşağı yukarı hareket eden el.
    const kaynakY = yy(0);
    ctx.strokeStyle = yumusak; ctx.lineWidth = 3; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(sol - 34, ortaY - dl.A * olcekY - 18); ctx.lineTo(sol - 34, ortaY + dl.A * olcekY + 18); ctx.stroke();
    ctx.fillStyle = mürekkep;
    ctx.beginPath(); ctx.roundRect(sol - 48, kaynakY - 14, 28, 28, 6); ctx.fill();
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sol - 20, kaynakY); ctx.lineTo(sx(0), yy(0)); ctx.stroke();

    // Tepe ve çukur noktaları.
    for (const [xs, renk] of [[dl.tepeler, tepeRenk], [dl.cukurlar, cukurRenk]]) {
      ctx.fillStyle = renk;
      for (const x of xs) { ctx.beginPath(); ctx.arc(sx(x), yy(x), 6, 0, Math.PI * 2); ctx.fill(); }
    }
    if (merkezTepe !== undefined) {
      yaz(ctx, "tepe", sx(merkezTepe), tepeUstu - 10, tepeRenk, { taban: "bottom" });
      // Genlik oku: denge çizgisinden tepeye.
      const ax = sx(merkezTepe) - 22;
      cifteOk(ax, ortaY, ax, tepeUstu, cukurRenk);
      yaz(ctx, "A", ax - 8, (ortaY + tepeUstu) / 2, cukurRenk, { boyut: 24, italik: true, hiza: "right" });
    }
    if (merkezCukur !== undefined) yaz(ctx, "çukur", sx(merkezCukur), cukurAlti + 10, cukurRenk, { taban: "top" });
    // Dalga boyu cetveli: ardışık iki tepe arası, ipin üstünde.
    if (dl.tepeler.length >= 2 && merkezTepe !== undefined) {
      const i = dl.tepeler.indexOf(merkezTepe), j = i + 1 < dl.tepeler.length ? i + 1 : i - 1;
      const a = Math.min(dl.tepeler[i], dl.tepeler[j]), b = Math.max(dl.tepeler[i], dl.tepeler[j]);
      const y = tepeUstu - 44;
      cifteOk(sx(a), y, sx(b), y, ortam);
      ctx.strokeStyle = ortam + "99"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (const x of [a, b]) { ctx.moveTo(sx(x), y - 10); ctx.lineTo(sx(x), tepeUstu - 4); }
      ctx.stroke(); ctx.setLineDash([]);
      yaz(ctx, "λ", (sx(a) + sx(b)) / 2, y - 6, ortam, { boyut: 24, italik: true, taban: "bottom" });
    }
    // İşaretli nokta: yalnızca aşağı yukarı titreşir.
    const my = yy(ISARETLI_X);
    ctx.strokeStyle = isaret + "59"; ctx.lineWidth = 2; ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.moveTo(sx(ISARETLI_X), tepeUstu); ctx.lineTo(sx(ISARETLI_X), cukurAlti); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isaret; ctx.beginPath(); ctx.arc(sx(ISARETLI_X), my, 10, 0, Math.PI * 2); ctx.fill();
  } else {
    // Yay halkaları: her biri yalnızca sağa sola titreşir.
    const halkaYari = Math.min(h / 2 - 70, 80);
    ctx.strokeStyle = ortam + "66"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx(0), ortaY); ctx.lineTo(sx(UZUNLUK), ortaY); ctx.stroke();
    const aralik = 0.04, adet = Math.round(UZUNLUK / aralik);
    ctx.strokeStyle = ortam; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    let isaretliX = null;
    for (let i = 0; i <= adet; i++) {
      const x0 = i * aralik, x = sx(x0 + dl.yerDegistirme(x0));
      if (Math.abs(x0 - ISARETLI_X) < aralik / 2) { isaretliX = x; continue; }
      ctx.moveTo(x, ortaY - halkaYari); ctx.lineTo(x, ortaY + halkaYari);
    }
    ctx.stroke();
    if (isaretliX !== null) {
      ctx.strokeStyle = isaret; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(isaretliX, ortaY - halkaYari); ctx.lineTo(isaretliX, ortaY + halkaYari); ctx.stroke();
    }
    // Kaynak: sağa sola itilen levha.
    const levhaX = sx(dl.yerDegistirme(0)) - 14;
    ctx.fillStyle = mürekkep;
    ctx.beginPath(); ctx.roundRect(levhaX - 12, ortaY - halkaYari - 6, 12, 2 * halkaYari + 12, 4); ctx.fill();
    // Sıkışma ve seyrelme işaretleri (üstte üçgen), birer etiket.
    const isaretY = ortaY - halkaYari - 16;
    for (const [xs, renk] of [[dl.tepeler, tepeRenk], [dl.cukurlar, cukurRenk]]) {
      ctx.fillStyle = renk;
      for (const x of xs) {
        ctx.beginPath(); ctx.moveTo(sx(x), isaretY + 8); ctx.lineTo(sx(x) - 8, isaretY - 6); ctx.lineTo(sx(x) + 8, isaretY - 6);
        ctx.closePath(); ctx.fill();
      }
    }
    // Etiketler üçgenin sağına; yakın iki etiket birbirinin üstüne binmesin.
    const tepeX = merkezTepe !== undefined ? sx(merkezTepe) + 12 : undefined;
    const cukurX = merkezCukur !== undefined ? sx(merkezCukur) + 12 : undefined;
    let tepeEtiketX = tepeX, cukurEtiketX = cukurX;
    if (tepeX !== undefined && cukurX !== undefined) {
      if (cukurX >= tepeX) cukurEtiketX = Math.max(cukurX, tepeX + 94);
      else tepeEtiketX = Math.max(tepeX, cukurX + 104);
    }
    if (tepeEtiketX !== undefined) yaz(ctx, "sıkışma", tepeEtiketX, isaretY, tepeRenk, { hiza: "left" });
    if (cukurEtiketX !== undefined) yaz(ctx, "seyrelme", cukurEtiketX, isaretY, cukurRenk, { hiza: "left" });
    if (dl.tepeler.length >= 2 && merkezTepe !== undefined) {
      const i = dl.tepeler.indexOf(merkezTepe), j = i + 1 < dl.tepeler.length ? i + 1 : i - 1;
      const a = Math.min(dl.tepeler[i], dl.tepeler[j]), b = Math.max(dl.tepeler[i], dl.tepeler[j]);
      const y = isaretY - 26;
      cifteOk(sx(a), y, sx(b), y, ortam);
      yaz(ctx, "λ", (sx(a) + sx(b)) / 2, y - 6, ortam, { boyut: 24, italik: true, taban: "bottom" });
    }
  }

  // Ölçek: metre çizgileri.
  const cetvelY = h - 14;
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(sx(0), cetvelY); ctx.lineTo(sx(UZUNLUK), cetvelY);
  for (let m = 0; m <= UZUNLUK; m++) { ctx.moveTo(sx(m), cetvelY - 8); ctx.lineTo(sx(m), cetvelY); }
  ctx.stroke();
  for (let m = 0; m <= UZUNLUK; m++) {
    const son = m === UZUNLUK;   // son etiket sağ kenarda kesilmesin
    yaz(ctx, `${m} m`, sx(m) + (son ? -4 : 4), cetvelY - 10, yumusak, { hiza: son ? "right" : "left", taban: "bottom" });
  }
  ctx.restore();
}
