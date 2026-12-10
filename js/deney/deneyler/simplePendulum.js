// Basit sarkacın periyodu: simplePendulum deneyi (FİZ.10.4.1; 12.2.1.4–12.2.1.5).
// Birebir taşıma: FizikKit/Simulations/SimplePendulum/SimplePendulumExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/SimplePendulum/SimplePendulumScene.swift (düzenek, kronometre, salınım sayacı).
// "Ölçüm al" denince top genlik kadar yana çekilip bırakılır; kronometre 10 tam salınımın süresini ölçer.
// Fizik: küçük açı, T = 2π·√(L/g), g = 10 m/s²; θ(t) = θ₀·cos(2π·t/T). 10 salınım 9,9–31,4 s sürer: canlandırma zamanı
// tam sayı katıyla (×2–×4) hızlandırılır, en çok 8 s; kronometre gerçek süreyi gösterir.
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, paragrafYaz, satirlaraBol, sigdir } from "../cizimYardim.js";

const G = 10;                  // m/s²
const SALINIM = 10;            // bir ölçümde sayılan tam salınım
const EN_UZUN_SURE = 8;        // canlandırmanın en uzun süresi (s)
const NS = " ";           // dar bölünmez boşluk (değer ile birim arası)

export const tanim = {
  id: "simplePendulum",
  baslik: "Basit sarkacın periyodu",
  konular: ["g10-dalgalar-periyodik-hareketler", "g12-basit-harmonik-basit-harmonik-hareket", "g12-fen-basit-harmonik-basit-harmonik-hareket"],
  parametreler: [
    { id: "length", ad: "İp uzunluğu", simge: "*L*", birim: "m", aralik: [0.25, 2.5], adim: 0.25, varsayilan: 1 },
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "kg", aralik: [0.1, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "amplitude", ad: "Genlik", simge: "*θ*₀", birim: "°", aralik: [2, 10], adim: 1, varsayilan: 8 },
  ],
  // Ölçüm hatası yalnızca kronometrede (%0,5); periyot türetilir (hata 0).
  olculen: [
    { id: "tenOscillationTime", ad: "10 salınımın süresi", simge: "*t*", birim: "s", ondalik: 1, bagilHata: 0.005 },
    { id: "period", ad: "Periyot", simge: "*T*", birim: "s", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // Başlangıçtan geçen doğru; eğim 4π²/g ≈ 3,95 s²/m.
    { x: "length", y: "period", yDonusum: "kare", orijin: true },
    // Eğri: uzunluk artınca periyot artar, uzunlukla aynı oranda değil.
    { x: "length", y: "period" },
    // Yatay doğru: periyot kütleden bağımsız.
    { x: "mass", y: "period" },
    // Yatay doğru: küçük açılarda periyot genlikten bağımsız.
    { x: "amplitude", y: "period" },
  ],
  sorular: [
    {
      tahmin: "Topun kütlesini 2 katına çıkarırsak sarkacın periyodu nasıl değişir?",
      dene: `İp uzunluğunu 1${NS}m'de, genliği 8°'de bırakın. Kütle 0,5${NS}kg ve 1${NS}kg iken ölçüm alın; sonra başka kütlelerle de ölçüp *T*–*m* grafiğini çizin.`,
      acikla: "Periyot değişmez; *T*–*m* grafiği yatay bir doğrudur. Basit sarkacın periyodu topun kütlesine bağlı değildir. Ağır top da hafif top da aynı sürede bir tam salınım yapar.",
    },
    {
      tahmin: "İpi 4 kat uzatırsak periyot kaç katına çıkar?",
      dene: `Kütleyi ve genliği değiştirmeden *L* = 0,5${NS}m ve *L* = 2${NS}m ile ölçüm alın. Sonra başka uzunluklarla da ölçüp *T*–*L* grafiğini çizin.`,
      acikla: "Periyot 4 katına değil, 2 katına çıkar. İp uzadıkça periyot artar ama uzunlukla aynı oranda artmaz: *T*–*L* grafiği eğridir. 12. sınıfta *T*²–*L* grafiği çizilir; o başlangıçtan geçen bir doğrudur.",
    },
    {
      tahmin: "Sarkacı 5° yerine 10° yana çekip bırakırsak periyot artar mı, azalır mı?",
      dene: "İp uzunluğunu ve kütleyi değiştirmeden genlik 5° ve 10° iken ölçüm alın; *T* sütununu karşılaştırın. Başka genliklerle de ölçüp *T*–*θ*₀ grafiğini çizin.",
      acikla: "Periyot değişmez. 10° çekilen top daha uzun yol alır ama daha hızlı gider; bir tam salınım aynı sürer. Küçük açılarda periyot genliğe bağlı değildir: Galileo'nun kandilde gözlediği gibi salınımlar küçülse de bir gidip gelme aynı sürer.",
    },
    {
      tahmin: "Periyodu doğrudan tek salınımla ölçmek yerine neden 10 salınımın süresini ölçüp 10'a bölüyoruz?",
      dene: "“Ölçüm hatası”nı açın. Ayarları değiştirmeden beş ölçüm alın; *t* ve *T* sütunlarındaki değerlerin ne kadar değiştiğine bakın.",
      acikla: "Kronometreyi başlatıp durdururken tepki süremiz yüzünden her ölçüm birkaç onda bir saniye şaşabilir. Bu şaşma 10 salınımın süresine bir kez karışır; 10'a bölünce periyottaki payı 10 kat küçülür. Çok salınım saymak ölçüm hatasını küçültür.",
    },
  ],
};

// ---- Model (SimplePendulumExperiment.Setup) ----

/** Ayarlardan düzenek: aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const uzunluk = a.length, kutle = a.mass, genlik = a.amplitude;
  const periyot = 2 * Math.PI * Math.sqrt(uzunluk / G);
  const onSalinim = SALINIM * periyot;
  const toplam = onSalinim;
  let hizlanma = 1;
  if (Number.isFinite(toplam) && toplam > 0) hizlanma = Math.max(1, Math.trunc(Math.min(Math.ceil(toplam / EN_UZUN_SURE - 1e-9), 1000)));
  return { uzunluk, kutle, genlik, periyot, onSalinim, hizlanma, sure: onSalinim / hizlanma };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { tenOscillationTime: k.onSalinim, period: k.periyot };
}

/** Türetilmiş büyüklük, öğrencinin hesabıyla: T = t / 10, tablodaki (hatalı, yuvarlanmış) süreden. */
export function turet(degerler, _ayar) {
  const r = { ...degerler };
  const t = degerler.tenOscillationTime;
  if (!Number.isFinite(t)) return r;
  r.period = t / SALINIM;
  return r;
}

/** 10 salınımın hızlandırılmış canlandırma süresi (s): 4,97–7,85 s. */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0'da bırakma anı, sure ve sonrasında son durum. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), k.sure) : 0;
  const bitti = t >= k.sure - 1e-9;
  const gecen = bitti ? k.onSalinim : t * k.hizlanma;
  const tamam = bitti ? SALINIM : Math.min(Math.trunc(gecen / k.periyot + 1e-9), SALINIM);
  // Sonda tam 10 salınım: top bırakıldığı yerde (cos 20π = 1).
  const aci = k.genlik * Math.PI / 180 * Math.cos(2 * Math.PI * (bitti ? 0 : gecen) / k.periyot);
  return { zaman: t, gecen, aci, tamamlanan: Math.max(tamam, 0), hizlanma: k.hizlanma, bitti };
}

// ---- Sahne (SimplePendulumScene) ----
// ctx 640×420 mantıksal; solda düzenek ve altında not, sağda göstergeler (kronometre, salınım sayacı).

const ACI_OLCER = 15;   // açı ölçerin iki yana açıklığı (derece)
const ETIKETLI = 10;    // etiketli çentik (derece): genliğin üst sınırı

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0);
  const olcuyor = zaman !== null;
  const panelG = Math.min(Math.max(w * 0.36, 180), 280), bosluk = 12;
  const solG = w - panelG - bosluk;

  // Sol sütun: düzenek + alt not.
  const notSatirlari = satirlaraBol(ctx, "Hava direnci yok; ip hafif ve esnemez.", solG, 22);
  const notY = notSatirlari.length * 27;
  duzenek(ctx, solG, h - notY - 4, k, d);
  notSatirlari.forEach((s, i) => yazi(ctx, s, solG / 2, h - notY + i * 27, { boyut: 22, renk: RENK.ikincil, hiza: "center", taban: "top" }));

  gostergeler(ctx, solG + bosluk, 0, panelG, d, olcuyor, okuma?.tenOscillationTime ?? null);
}

function duzenek(ctx, w, h, k, d) {
  const mur = RENK.yazi, yumusak = RENK.ikincil, yuzey = RENK.yuzey, izgara = RENK.izgara;
  const topRenk = RENK.hareketKuvvet, genlikRenk = RENK.uyari;
  const birim = Math.max(Math.min(w / 300, h / 300), 0.7);
  const ust = 22 * birim;
  const px = w / 2, py = ust;
  const enBuyukTop = 20 * birim;
  const musait = Math.max(h - ust - enBuyukTop - 6, 40);
  const metre = musait / 2.5;
  const ip = k.uzunluk * metre;
  const kutlePayi = Math.min(Math.max((k.kutle - 0.1) / (1 - 0.1), 0), 1);
  const topYaricap = (10 + 10 * kutlePayi) * birim;
  const aciOlcerYaricap = Math.min(musait * 0.45, 150 * birim);
  const teta0 = k.genlik * Math.PI / 180;
  const nokta = (rad, r) => [px + r * Math.sin(rad), py + r * Math.cos(rad)];
  const derece = (der, r) => nokta(der * Math.PI / 180, r);

  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";

  // Tavan.
  const yarim = 80 * birim;
  ctx.strokeStyle = mur; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(px - yarim, py); ctx.lineTo(px + yarim, py); ctx.stroke();
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let hx = px - yarim + 6; hx < px + yarim; hx += 14 * birim) { ctx.moveTo(hx, py); ctx.lineTo(hx + 10 * birim, py - 10 * birim); }
  ctx.stroke();

  // Açı ölçer: asma noktasında ±15°'lik dilim, 1° aralıklı çentikler (5°'de uzun).
  ctx.beginPath(); ctx.moveTo(px, py);
  for (let der = -ACI_OLCER; der <= ACI_OLCER; der++) ctx.lineTo(...derece(der, aciOlcerYaricap));
  ctx.closePath();
  ctx.fillStyle = alfaRenk(yumusak, 0.08); ctx.fill();
  ctx.strokeStyle = izgara; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = yumusak; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let der = -ACI_OLCER; der <= ACI_OLCER; der++) {
    const uzun = der % 5 === 0;
    ctx.moveTo(...derece(der, aciOlcerYaricap - (uzun ? 14 : 7) * birim));
    ctx.lineTo(...derece(der, aciOlcerYaricap));
  }
  ctx.stroke();
  // Etiketler ±10° çentiğinin dışında, ipten uzak yana yaslı.
  for (const isaret of [-1, 1]) {
    const [ax, ay] = derece(isaret * ETIKETLI, aciOlcerYaricap + 4 * birim);
    yazi(ctx, `${ETIKETLI}°`, ax + isaret * 4 * birim, ay, { boyut: 20, renk: yumusak, hiza: isaret > 0 ? "left" : "right", taban: "top" });
  }

  // Denge çizgisi (düşey, kesik) ve topun gidip geldiği yay (genliğin uçları arası).
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ip + topYaricap + 6 * birim); ctx.stroke();
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) { const [x, y] = nokta(-teta0 + 2 * teta0 * i / 24, ip); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();

  // Bırakma doğrultusu ve θ₀ işareti (turuncu).
  ctx.strokeStyle = alfaRenk(genlikRenk, 0.8); ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(...nokta(teta0, Math.max(ip, aciOlcerYaricap))); ctx.stroke();
  ctx.setLineDash([]);
  const isaretYaricap = Math.max(Math.min(Math.max(ip * 0.5, 36 * birim), aciOlcerYaricap - 34 * birim), 24 * birim);
  ctx.strokeStyle = genlikRenk; ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) { const [x, y] = nokta(teta0 * i / 12, isaretYaricap); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();
  const [ex, ey] = nokta(teta0, isaretYaricap);
  zenginYazi(ctx, "*θ*₀", ex + 6 * birim, ey, { boyut: 24, renk: genlikRenk, taban: "middle" });

  // İp ve top.
  const [bx, by] = nokta(d.aci, ip);
  ctx.strokeStyle = mur; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
  ctx.fillStyle = mur; ctx.beginPath(); ctx.arc(px, py, 5 * birim, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = topRenk; ctx.beginPath(); ctx.arc(bx, by, topYaricap, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = mur; ctx.lineWidth = 2.5 * 0.8; ctx.stroke();
  ctx.fillStyle = alfaRenk(yuzey, 0.6);
  ctx.beginPath();
  ctx.ellipse(bx - topYaricap * 0.45 + topYaricap * 0.25, by - topYaricap * 0.55 + topYaricap * 0.2, topYaricap * 0.25, topYaricap * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Uzunluk etiketi: ipin ortasında, solunda (ip yeterince uzunsa).
  if (ip > 60 * birim) zenginYazi(ctx, "*L*", (px + bx) / 2 - 12 * birim, (py + by) / 2 + 20 * birim, { boyut: 24, renk: yumusak, hiza: "right", taban: "middle" });
  ctx.restore();
}

/** Kronometre (okumadan ya da çalışırken gerçek süre), salınım sayacı, hızlandırma katı ve not. */
function gostergeler(ctx, x, y, w, d, olcuyor, okunan) {
  const ondalik = tanim.olculen[0].ondalik;
  // Salınımlar bitince tablodaki değer; henüz yazılmadıysa "…"; çalışırken akan süre.
  const gosterilen = (d.bitti || !olcuyor) ? okunan : null;
  const bekliyor = gosterilen === null && olcuyor && d.bitti;
  const sureMetni = bekliyor ? "…" : `${sayiTR(gosterilen ?? d.gecen, ondalik)}${NS}s`;
  const okumaVar = gosterilen !== null;
  const ic = 12, ikon = 26;

  ctx.save();
  const satirG = w - 2 * ic - ikon - 8;
  const t1 = `*t* = ${sureMetni}`, t2 = `Salınım: ${d.tamamlanan} / ${SALINIM}`;
  const boyut = Math.min(sigdir(ctx, t1, satirG, 24, true), sigdir(ctx, t2, satirG, 24, true));
  const kutuH = 12 + 22 + 6 + 2 * 34 + 8 - 6;
  kutu(ctx, x, y + 4, w, kutuH, okumaVar ? RENK.vurgu : null);
  yazi(ctx, "Kronometre", x + ic, y + 4 + 10, { boyut: 22, renk: RENK.ikincil, taban: "top" });
  const renk1 = okumaVar ? RENK.vurgu : RENK.yazi;
  const y1 = y + 4 + 10 + 22 + 8 + 14, y2 = y1 + 34;
  kronometreSimgesi(ctx, x + ic + ikon / 2, y1, 10, renk1);
  zenginYazi(ctx, t1, x + ic + ikon + 8, y1, { boyut, kalin: true, renk: renk1, taban: "middle" });
  oklarSimgesi(ctx, x + ic + ikon / 2, y2, 10, RENK.yazi);
  zenginYazi(ctx, t2, x + ic + ikon + 8, y2, { boyut, kalin: true, renk: RENK.yazi, taban: "middle" });

  let yy = y + 4 + kutuH + 10;
  if (olcuyor && d.hizlanma > 1) yy = paragrafYaz(ctx, `Canlandırma ×${d.hizlanma} hızlı`, x, yy, w, { boyut: 22, renk: RENK.uyari }) + 4;
  paragrafYaz(ctx, "Kronometre 10 tam salınımın süresini ölçer.", x, yy, w, { boyut: 20, renk: RENK.ikincil });
  ctx.restore();
}

function kronometreSimgesi(ctx, cx, cy, r, renk) {
  ctx.save();
  ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(cx, cy + 2, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r - 1); ctx.lineTo(cx, cy - r - 4); ctx.moveTo(cx - 3, cy - r - 4); ctx.lineTo(cx + 3, cy - r - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy + 2); ctx.lineTo(cx + r * 0.55, cy + 2 - r * 0.55); ctx.stroke();
  ctx.restore();
}

function oklarSimgesi(ctx, cx, cy, r, renk) {
  ctx.save();
  ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(cx - r - 2, cy); ctx.lineTo(cx + r + 2, cy);
  ctx.moveTo(cx - r + 3, cy - 5); ctx.lineTo(cx - r - 2, cy); ctx.lineTo(cx - r + 3, cy + 5);
  ctx.moveTo(cx + r - 3, cy - 5); ctx.lineTo(cx + r + 2, cy); ctx.lineTo(cx + r - 3, cy + 5);
  ctx.stroke();
  ctx.restore();
}
