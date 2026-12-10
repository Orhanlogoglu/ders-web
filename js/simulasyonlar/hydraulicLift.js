// Hidrolik kaldırma (FİZ.9.3.3): iki şırınga hortumla bağlı; küçük pistona kuvvet uygulanır, büyük piston yükü kaldırır.
// Birebir taşıma: FizikKit/Simulations/HydraulicLift/HydraulicLiftExperiment.swift (model, serbest mod)
// ve FizikDers/Simulations/HydraulicLift/HydraulicLiftScene.swift (çizim). Serbest mod: canlandırma döngüyle oynar,
// göstergeler hatasız modeli yazar (ölçüm hatası yalnızca deney modundadır, web'de yok).
import { RENK } from "../anim/cizim.js";

// ---- Model (HydraulicLiftExperiment) ----
const KUCUK_YOL = 10;            // s₁ (mm), ölçümde hep aynı
const BEKLEME = 0.5, ITME = 2.5, OTURMA = 1.0;
const SURE = BEKLEME + ITME + OTURMA;   // 4 s
const TUR_SONU_BEKLEME = 1.5;    // serbest modda her turun sonunda son durumda bekleme (s)

export const ayarlar = [
  { id: "smallDiameter", ad: "Küçük şırınganın çapı *d*₁", min: 10, max: 30, adim: 5, varsayilan: 10, birim: "mm", ondalik: 0 },
  { id: "largeDiameter", ad: "Büyük şırınganın çapı *d*₂", min: 20, max: 60, adim: 10, varsayilan: 40, birim: "mm", ondalik: 0 },
  { id: "appliedForce", ad: "Uygulanan kuvvet *F*₁", min: 5, max: 50, adim: 5, varsayilan: 10, birim: "N", ondalik: 0 },
  { id: "loadWeight", ad: "Yükün ağırlığı *W*", min: 20, max: 400, adim: 20, varsayilan: 100, birim: "N", ondalik: 0 },
];
export const zamanli = true;
export const formuller = ["*F*₁/*A*₁ = *F*₂/*A*₂"];

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Ayarlar (Setup): değerler aralığa sıkıştırılır; hesaplanan alanlar modeldeki gibi. */
function kur(deger) {
  const al = (a) => {
    const ham = deger[a.id];
    return Number.isFinite(ham) ? sinir(ham, a.min, a.max) : a.varsayilan;
  };
  const [k, b, f, w] = ayarlar.map(al);
  const alanOrani = (b / k) * (b / k);
  const cikisKuvveti = f * alanOrani;
  const kalkar = cikisKuvveti + 1e-9 >= w;
  const idealYol = KUCUK_YOL / alanOrani;
  return { d1: k, d2: b, f1: f, w, alanOrani, cikisKuvveti, kalkar, idealYol };
}

/** `t` saniyedeki durum (HydraulicLiftExperiment.state). */
function durumHesapla(s, t) {
  const z = Number.isFinite(t) ? sinir(t, 0, SURE) : 0;
  const ham = sinir((z - BEKLEME) / ITME, 0, 1);
  const ilerleme = ham * ham * (3 - 2 * ham);
  return {
    kucukYol: s.kalkar ? KUCUK_YOL * ilerleme : 0,
    buyukYol: s.kalkar ? s.idealYol * ilerleme : 0,
    bitti: z >= SURE,
  };
}

// ---- Biçim (TRFormat) ----
const DAR = " ";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  let m = Math.abs(v).toFixed(ond);
  if (+m === 0) return m.includes(".") ? "0" : m;
  if (m.includes(".")) m = m.replace(/0+$/, "").replace(/\.$/, "");
  const [t, o] = m.split(".");
  const grup = t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : t;
  return (v < 0 ? "−" : "") + grup + (o ? "," + o : "");
}
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;

// ---- Döngü zamanı: bir ayar değişince tur yeniden başlar ----
let turBasi = 0, sonImza = null;
const azHareket = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function turZamani(durum) {
  if (azHareket()) return SURE;   // Hareketi Azalt: son durum
  const imza = ayarlar.map((a) => durum.deger[a.id]).join("|");
  if (imza !== sonImza) { sonImza = imza; turBasi = durum.t; }
  if (durum.t < turBasi) turBasi = durum.t;   // Sıfırla
  const tur = SURE + TUR_SONU_BEKLEME;
  return Math.min(((durum.t - turBasi) % tur + tur) % tur, SURE);
}

export function sifirla(durum) { turBasi = 0; sonImza = null; }

// ---- Göstergeler ----
// Serbest modda "reading" hatasız model değeridir; canlandırma bitince göstergeler oradan okunur.
function gostergeMetinleri(s, d, t) {
  const kalktiOlcum = s.kalkar;
  if (!d.bitti) {
    return {
      kuvvet: nicelik(s.cikisKuvveti, "N", 1), kucuk: nicelik(d.kucukYol, "mm", 1),
      buyuk: nicelik(d.buyukYol, "mm", 2), durum: "", okuma: false,
    };
  }
  return {
    kuvvet: nicelik(s.cikisKuvveti, "N", 1),
    kucuk: nicelik(kalktiOlcum ? KUCUK_YOL : 0, "mm", 1),
    buyuk: nicelik(kalktiOlcum ? s.idealYol : 0, "mm", 2),
    durum: kalktiOlcum ? "Yük kalktı" : "Yük kalkmadı", okuma: true,
  };
}

export function okumalar(deger, t) {
  const s = kur(deger);
  return [
    { ad: "Büyük pistondaki kuvvet *F*₂", deger: sayi(s.cikisKuvveti, 1), birim: "N" },
    { ad: "Yük kalktı mı (1 evet, 0 hayır)", deger: s.kalkar ? "1" : "0", birim: "" },
    { ad: "Büyük pistonun yolu *s*₂", deger: sayi(s.idealYol, 2), birim: "mm" },
  ];
}

// ---- Çizim (HydraulicLiftCanvas) ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";

/** "*F*₁ = 10 N" gibi metni (yıldız arası italik) çizer; hiza "orta" ya da "sol", dikeyde ortalı. */
function zenginYazi(ctx, metin, x, y, renk, hiza) {
  const parcalar = [];
  metin.split(/(\*[^*]+\*)/).forEach((p) => {
    if (!p) return;
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) parcalar.push([p.slice(1, -1), true]);
    else parcalar.push([p, false]);
  });
  const yaz = (italik) => `${italik ? "italic " : ""}bold 20px ${YAZI}`;
  let toplam = 0;
  for (const [m, i] of parcalar) { ctx.font = yaz(i); toplam += ctx.measureText(m).width; }
  let px = hiza === "orta" ? x - toplam / 2 : x;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const [m, i] of parcalar) { ctx.font = yaz(i); ctx.fillText(m, px, y); px += ctx.measureText(m).width; }
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const t = turZamani(durum);
  const d = durumHesapla(s, t);
  const g = gostergeMetinleri(s, d, t);

  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, kuvvetRenk = RENK.kuvvet, basincRenk = RENK.vurgu;
  const vurgu = RENK.vurgu, metal = RENK.genel, suRenk = "#B9D8F4";
  const zeminRenk = "rgba(103,107,113,0.25)";
  const cizgi = 3;
  const okumaRenk = g.okuma ? vurgu : mürekkep;
  const basincUzunluk = 10 + 28 * Math.min(1, (s.f1 / (s.d1 * s.d1)) / 0.5);

  // Tasarım alanı 500×360; alana sığacak biçimde ölçeklenir ve ortalanır.
  const u = Math.min(w / 500, h / 360);
  const ox = (w - 500 * u) / 2, oy = (h - 360 * u) / 2;
  const X = (x) => ox + x * u, Y = (y) => oy + y * u;
  const dik = (x1, y1, x2, y2) => [X(x1), Y(y1), (x2 - x1) * u, (y2 - y1) * u];
  const ok = (ax, ay, bx, by, renk, kalin) => {
    ctx.save();
    ctx.strokeStyle = renk; ctx.lineWidth = kalin; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    const aci = Math.atan2(by - ay, bx - ax), bas = 9 * u;
    ctx.fillStyle = renk; ctx.beginPath(); ctx.moveTo(bx, by);
    ctx.lineTo(bx - bas * Math.cos(aci - 0.45), by - bas * Math.sin(aci - 0.45));
    ctx.lineTo(bx - bas * Math.cos(aci + 0.45), by - bas * Math.sin(aci + 0.45));
    ctx.closePath(); ctx.fill(); ctx.restore();
  };

  // Ölçü: şırınga genişliği 3 pt/mm; piston yolu 4 pt/mm.
  const w1 = s.d1 * 3, w2 = s.d2 * 3;
  const cx1 = 85, cx2 = 365, kenar = 125, dip = 300, baslangicYuz = 165, hortum = 322;
  const yuz1 = baslangicYuz + d.kucukYol * 4;
  const yuz2 = baslangicYuz - d.buyukYol * 4;

  ctx.save();
  ctx.lineJoin = "miter"; ctx.lineCap = "butt";

  // Zemin.
  ctx.fillStyle = zeminRenk; ctx.fillRect(...dik(0, 338, 500, 360));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.beginPath(); ctx.moveTo(X(0), Y(338)); ctx.lineTo(X(500), Y(338)); ctx.stroke();

  // Sıvı: iki şırınga, boyunlar ve hortum.
  ctx.fillStyle = suRenk;
  ctx.fillRect(...dik(cx1 - w1 / 2, yuz1, cx1 + w1 / 2, dip));
  ctx.fillRect(...dik(cx2 - w2 / 2, yuz2, cx2 + w2 / 2, dip));
  ctx.fillRect(...dik(cx1 - 7, dip, cx1 + 7, hortum + 7));
  ctx.fillRect(...dik(cx2 - 7, dip, cx2 + 7, hortum + 7));
  ctx.fillRect(...dik(cx1 - 7, hortum - 7, cx2 + 7, hortum + 7));

  // Duvarlar.
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi; ctx.lineJoin = "round";
  ctx.beginPath();
  for (const [cx, ww] of [[cx1, w1], [cx2, w2]]) {
    ctx.moveTo(X(cx - ww / 2), Y(kenar));
    ctx.lineTo(X(cx - ww / 2), Y(dip));
    ctx.lineTo(X(cx - 7), Y(dip));
    ctx.lineTo(X(cx - 7), Y(hortum - 7 + (cx === cx1 ? 14 : 0)));
    ctx.moveTo(X(cx + ww / 2), Y(kenar));
    ctx.lineTo(X(cx + ww / 2), Y(dip));
    ctx.lineTo(X(cx + 7), Y(dip));
    ctx.lineTo(X(cx + 7), Y(hortum - 7 + (cx === cx2 ? 14 : 0)));
  }
  // Hortumun alt ve üst çizgileri (iki boyun arasında).
  ctx.moveTo(X(cx1 - 7), Y(hortum + 7)); ctx.lineTo(X(cx2 + 7), Y(hortum + 7));
  ctx.moveTo(X(cx1 + 7), Y(hortum - 7)); ctx.lineTo(X(cx2 - 7), Y(hortum - 7));
  ctx.stroke();

  // Basınç okları: her pistonun altında yukarı, aynı uzunlukta (basınç aynı).
  for (const [cx, ww, yuz] of [[cx1, w1, yuz1], [cx2, w2, yuz2]]) {
    const adet = Math.max(Math.floor(ww / 24), 1), aralik = ww / adet;
    for (let k = 0; k < adet; k++) {
      const x = cx - ww / 2 + aralik * (k + 0.5);
      const uc = yuz + 6, kuyruk = Math.min(uc + basincUzunluk, dip - 4);
      ok(X(x), Y(kuyruk), X(x), Y(uc), basincRenk, 2.5 * u);
    }
  }

  // Pistonlar: gövde, çubuk.
  const levha1 = yuz1 - 70, levha2 = yuz2 - 58;
  ctx.fillStyle = metal;
  ctx.fillRect(...dik(cx1 - w1 / 2 + 1, yuz1 - 10, cx1 + w1 / 2 - 1, yuz1));
  ctx.fillRect(...dik(cx2 - w2 / 2 + 1, yuz2 - 10, cx2 + w2 / 2 - 1, yuz2));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi + 2; ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(X(cx1), Y(yuz1 - 10)); ctx.lineTo(X(cx1), Y(levha1));
  ctx.moveTo(X(cx2), Y(yuz2 - 10)); ctx.lineTo(X(cx2), Y(levha2));
  ctx.stroke();
  ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx1 - w1 / 2 + 1, yuz1 - 10, cx1 + w1 / 2 - 1, yuz1));
  ctx.strokeRect(...dik(cx2 - w2 / 2 + 1, yuz2 - 10, cx2 + w2 / 2 - 1, yuz2));

  // Küçük pistonun tutacağı ve elle uygulanan kuvvet oku (uzunluk ∝ F₁).
  ctx.fillStyle = metal; ctx.fillRect(...dik(cx1 - 26, levha1 - 8, cx1 + 26, levha1));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx1 - 26, levha1 - 8, cx1 + 26, levha1));
  const okBoyu = 8 + s.f1 * 0.7;
  ok(X(cx1), Y(levha1 - 8 - okBoyu), X(cx1), Y(levha1 - 9), kuvvetRenk, 4 * u);
  zenginYazi(ctx, `*F*₁ = ${sayi(s.f1, 0)}${DAR}N`, X(cx1), Y(levha1 - 8 - okBoyu - 14), kuvvetRenk, "orta");

  // Büyük pistonun levhası ve yük: yüksekliği ağırlıkla orantılı.
  const tepsiYari = Math.max(w2 / 2 + 4, 60);
  ctx.fillStyle = metal; ctx.fillRect(...dik(cx2 - tepsiYari, levha2 - 8, cx2 + tepsiYari, levha2));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx2 - tepsiYari, levha2 - 8, cx2 + tepsiYari, levha2));
  const yukYuksekligi = 24 + s.w / 400 * 46;
  const [yx, yy, yw, yh] = dik(cx2 - 52, levha2 - 8 - yukYuksekligi, cx2 + 52, levha2 - 8);
  const r = 4 * u;
  const yol = () => {
    ctx.beginPath(); ctx.moveTo(yx + r, yy); ctx.arcTo(yx + yw, yy, yx + yw, yy + yh, r);
    ctx.arcTo(yx + yw, yy + yh, yx, yy + yh, r); ctx.arcTo(yx, yy + yh, yx, yy, r);
    ctx.arcTo(yx, yy, yx + yw, yy, r); ctx.closePath();
  };
  yol(); ctx.fillStyle = "rgba(74,84,100,0.35)"; ctx.fill();
  yol(); ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7; ctx.stroke();
  zenginYazi(ctx, `*W* = ${sayi(s.w, 0)}${DAR}N`, yx + yw / 2, yy + yh / 2, mürekkep, "orta");
  if (g.durum) {
    zenginYazi(ctx, g.durum, X(cx2), Y(levha2 - 8 - yukYuksekligi - 16), s.kalkar ? okumaRenk : kuvvetRenk, "orta");
  }

  // Göstergeler (üst orta): F₂ ve iki pistonun yolu.
  zenginYazi(ctx, `*F*₂ = ${g.kuvvet}`, X(140), Y(24), okumaRenk, "sol");
  zenginYazi(ctx, `*s*₁ = ${g.kucuk}`, X(140), Y(52), okumaRenk, "sol");
  zenginYazi(ctx, `*s*₂ = ${g.buyuk}`, X(140), Y(80), okumaRenk, "sol");
  ctx.restore();
}
