// Yay sarkacının periyodu: springPendulum deneyi (FİZ.10.4.1; 12.2.1.4–12.2.1.5).
// Birebir taşıma: FizikKit/Simulations/SpringPendulum/SpringPendulumExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/SpringPendulum/SpringPendulumScene.swift (düzenek, cetvel, kronometre, salınım sayacı).
// "Ölçüm al" denince cisim denge konumundan genlik kadar aşağı çekilip bırakılır; kronometre 10 tam salınımın süresini ölçer.
// Fizik: T = 2π·√(m/k); y(t) = A·cos(2π·t/T), aşağı +. 10 salınım 3,1–14,0 s sürer: 8 s'yi aşarsa canlandırma 2 kat hızlanır.
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, paragrafYaz, satirlaraBol, sigdir } from "../cizimYardim.js";

const G = 10;                  // m/s²
const DOGAL_BOY = 0.25;        // m; yayın yüksüz boyu (yalnızca çizim)
const SALINIM = 10;            // bir ölçümde sayılan tam salınım
const EN_UZUN_SURE = 8;        // canlandırmanın en uzun süresi (s)
const KUTLE_ARALIK = [0.2, 1];       // SpringPendulum.massRange
const SERTLIK_ARALIK = [20, 80];     // SpringPendulum.stiffnessRange
const GENLIK_ENUZUN = 0.1;           // m (10 cm)
const CETVEL_CENTIK = 5, CETVEL_ETIKET = 20;   // cm
const NS = " ";           // dar bölünmez boşluk (değer ile birim arası)

export const tanim = {
  id: "springPendulum",
  baslik: "Yay sarkacının periyodu",
  konular: ["g10-dalgalar-periyodik-hareketler", "g12-basit-harmonik-basit-harmonik-hareket", "g12-fen-basit-harmonik-basit-harmonik-hareket"],
  parametreler: [
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "kg", aralik: KUTLE_ARALIK, adim: 0.1, varsayilan: 0.4 },
    { id: "stiffness", ad: "Yay sertliği", simge: "*k*", birim: "N/m", aralik: SERTLIK_ARALIK, adim: 10, varsayilan: 40 },
    { id: "amplitude", ad: "Genlik", simge: "*A*", birim: "cm", aralik: [2, 10], adim: 1, varsayilan: 6 },
  ],
  // Ölçüm hatası yalnızca kronometrede (%1,2); periyot türetilir (hata 0).
  olculen: [
    { id: "tenOscillationTime", ad: "10 salınımın süresi", simge: "*t*", birim: "s", ondalik: 1, bagilHata: 0.012 },
    { id: "period", ad: "Periyot", simge: "*T*", birim: "s", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // Yay sabit: başlangıçtan geçen doğru, eğim 4π²/k (40 N/m'de ≈ 0,99 s²/kg).
    { x: "mass", y: "period", yDonusum: "kare", orijin: true },
    // Kütle sabit: başlangıçtan geçen doğru, eğim 4π²·m (0,4 kg'da ≈ 15,8 kg).
    { x: "stiffness", y: "period", xDonusum: "ters", yDonusum: "kare", orijin: true },
    // Eğri: yay sertleştikçe periyot azalır.
    { x: "stiffness", y: "period" },
    // Yatay doğru: periyot genlikten bağımsız.
    { x: "amplitude", y: "period" },
  ],
  sorular: [
    {
      tahmin: "Yaya asılı cismin kütlesini 4 katına çıkarırsak periyot kaç katına çıkar?",
      dene: `Yay sertliğini 40${NS}N/m'de, genliği 6${NS}cm'de bırakın. *m* = 0,2${NS}kg ve *m* = 0,8${NS}kg ile ölçüm alın; başka kütlelerle de ölçüp *T*–*m* grafiğini çizin.`,
      acikla: `Periyot 4 katına değil, 2 katına çıkar (10 salınım 4,4${NS}s'den 8,9${NS}s'ye çıkar). Kütle arttıkça periyot artar ama kütleyle aynı oranda artmaz. 12. sınıfta *T*²–*m* grafiği çizilir; o başlangıçtan geçen bir doğrudur.`,
    },
    {
      tahmin: "Aynı cismi daha sert bir yaya asarsak periyot artar mı, azalır mı?",
      dene: `Kütleyi 0,4${NS}kg'da, genliği 6${NS}cm'de bırakın. *k* = 20${NS}N/m ve *k* = 80${NS}N/m ile ölçüm alın; başka yaylarla da ölçüp *T*–*k* grafiğini çizin.`,
      acikla: `Periyot azalır: sert yay cismi denge konumuna daha güçlü çeker, cisim daha çabuk gidip gelir. Yay 4 kat sert olunca 10 salınımın süresi 8,9${NS}s'den 4,4${NS}s'ye, yarısına iner.`,
    },
    {
      tahmin: `Cismi 3${NS}cm yerine 6${NS}cm aşağı çekip bırakırsak periyot nasıl değişir?`,
      dene: `Kütleyi ve yayı değiştirmeden genlik 3${NS}cm ve 6${NS}cm iken ölçüm alın; başka genliklerle de ölçüp *T*–*A* grafiğini çizin.`,
      acikla: "Periyot değişmez; *T*–*A* grafiği yatay bir doğrudur. Daha çok çekilen cisim daha uzun yol alır ama yay onu daha güçlü çektiği için daha hızlı gider; bir tam salınım aynı sürer.",
    },
    {
      tahmin: "Basit sarkaçta topun kütlesi periyodu değiştirmiyordu. Yay sarkacında da öyle mi?",
      dene: `Yay sertliğini 40${NS}N/m'de, genliği 6${NS}cm'de bırakıp kütleyi 0,2${NS}kg'dan 1${NS}kg'a kadar değiştirerek ölçüm alın; *T* sütununa bakın.`,
      acikla: "Hayır: yay sarkacında kütle arttıkça periyot artar. Yayın çekme kuvveti cismin kütlesine bağlı değildir; aynı yay ağır cismi daha yavaş hızlandırır. Basit sarkaçta ise cismi geri çeken ağırlık da kütleyle birlikte arttığı için kütlenin etkisi yoktur.",
    },
  ],
};

// ---- Model (SpringPendulumExperiment.Setup) ----

/** Ayarlardan düzenek (genlik cm girer, m olur): aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const kutle = a.mass, sertlik = a.stiffness, genlik = a.amplitude / 100;
  const periyot = 2 * Math.PI * Math.sqrt(kutle / sertlik);
  const onSalinim = SALINIM * periyot;
  let hizlanma = 1;
  if (Number.isFinite(onSalinim) && onSalinim > 0) hizlanma = Math.max(1, Math.trunc(Math.min(Math.ceil(onSalinim / EN_UZUN_SURE - 1e-9), 1000)));
  return { kutle, sertlik, genlik, periyot, onSalinim, hizlanma, sure: onSalinim / hizlanma, dengeUzama: kutle * G / sertlik };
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

/** 10 salınımın (gerekirse hızlandırılmış) canlandırma süresi (s): 3,1–8 s. */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0'da bırakma anı, sure ve sonrasında son durum. yerDegistirme aşağı +, m. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), k.sure) : 0;
  const bitti = t >= k.sure - 1e-9;
  const gecen = bitti ? k.onSalinim : t * k.hizlanma;
  const tamam = bitti ? SALINIM : Math.min(Math.trunc(gecen / k.periyot + 1e-9), SALINIM);
  // Sonda tam 10 salınım: cisim bırakıldığı yerde (cos 20π = 1).
  const yerDegistirme = k.genlik * Math.cos(2 * Math.PI * (bitti ? 0 : gecen) / k.periyot);
  return { zaman: t, gecen, yerDegistirme, tamamlanan: Math.max(tamam, 0), hizlanma: k.hizlanma, bitti };
}

// ---- Sahne (SpringPendulumScene) ----
// ctx 640×420 mantıksal; solda düzenek ve altında not, sağda göstergeler (kronometre, salınım sayacı).

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0);
  const olcuyor = zaman !== null;
  const panelG = Math.min(Math.max(w * 0.36, 180), 280), bosluk = 12;
  const solG = w - panelG - bosluk;

  const notSatirlari = satirlaraBol(ctx, "Hava direnci yok; yayın kütlesi önemsenmiyor.", solG, 22).slice(0, 2);
  const notY = notSatirlari.length * 27;
  duzenek(ctx, solG, h - notY - 4, k, d);
  notSatirlari.forEach((s, i) => yazi(ctx, s, solG / 2, h - notY + i * 27, { boyut: 22, renk: RENK.ikincil, hiza: "center", taban: "top" }));

  gostergeler(ctx, solG + bosluk, 0, panelG, d, olcuyor, okuma?.tenOscillationTime ?? null);
}

/** Tavan, cetvel, denge ve genlik çizgileri, yay ve blok (SpringPendulumCanvas). */
function duzenek(ctx, w, h, k, d) {
  const mur = RENK.yazi, yumusak = RENK.ikincil, yuzey = RENK.yuzey;
  const yayRenk = RENK.kuvvet, blokRenk = RENK.hareketKuvvet, genlikRenk = RENK.uyari;
  const kutlePayi = Math.min(Math.max((k.kutle - KUTLE_ARALIK[0]) / (KUTLE_ARALIK[1] - KUTLE_ARALIK[0]), 0), 1);
  // En uzun durum: yüksüz boy + en büyük uzama (1 kg, 20 N/m: 0,5 m) + en büyük genlik (0,1 m).
  const enUzun = DOGAL_BOY + KUTLE_ARALIK[1] * G / SERTLIK_ARALIK[0] + GENLIK_ENUZUN;
  const durgunBoy = DOGAL_BOY + k.dengeUzama;
  const birim = Math.max(Math.min(w / 300, h / 300), 0.7);
  const ust = 22 * birim;
  const enBuyukBlok = 54 * birim;
  const metre = Math.max((h - ust - enBuyukBlok - 8) / enUzun, 10);
  const blokY = (34 + 20 * kutlePayi) * birim, blokG = (52 + 28 * kutlePayi) * birim;
  const cx = w / 2 + 10 * birim;
  const cetvelX = cx - 70 * birim;
  const cizgiSonu = cx + 58 * birim;

  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";

  // Tavan.
  const tavanSol = cetvelX - 12 * birim, tavanSag = cx + 70 * birim;
  ctx.strokeStyle = mur; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(tavanSol, ust); ctx.lineTo(tavanSag, ust); ctx.stroke();
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let hx = tavanSol + 6; hx < tavanSag; hx += 14 * birim) { ctx.moveTo(hx, ust); ctx.lineTo(hx + 10 * birim, ust - 10 * birim); }
  ctx.stroke();

  // Cetvel: tavandan aşağı, 5 cm'de çentik, 20 cm'de etiket.
  const cetvelAlt = ust + enUzun * metre + enBuyukBlok;
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cetvelX, ust); ctx.lineTo(cetvelX, cetvelAlt); ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  const etiketler = [];
  for (let cm = CETVEL_CENTIK; ust + cm / 100 * metre <= cetvelAlt; cm += CETVEL_CENTIK) {
    const y = ust + cm / 100 * metre;
    const etiketli = Math.round(cm) % CETVEL_ETIKET === 0;
    ctx.moveTo(cetvelX, y); ctx.lineTo(cetvelX + (etiketli ? 12 : 7) * birim, y);
    if (etiketli) etiketler.push([cm, y]);
  }
  ctx.stroke();
  for (const [cm, y] of etiketler) yazi(ctx, sayiTR(cm, 0), cetvelX - 4 * birim, y, { boyut: 20, renk: yumusak, hiza: "right", taban: "middle" });
  yazi(ctx, "cm", cetvelX - 4 * birim, ust + 4 * birim, { boyut: 20, renk: yumusak, hiza: "right", taban: "top" });

  // Denge konumu (kesik) ve genliğin uçları (noktalı, turuncu), bloğun ortası hizasında.
  const dengeUcu = ust + durgunBoy * metre;
  const dengeOrta = dengeUcu + blokY / 2;
  const genlikU = k.genlik * metre;
  ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([10, 6]);
  ctx.beginPath(); ctx.moveTo(cetvelX, dengeOrta); ctx.lineTo(cizgiSonu, dengeOrta); ctx.stroke();
  yazi(ctx, "denge", cizgiSonu + 4 * birim, dengeOrta, { boyut: 20, renk: yumusak, hiza: "left", taban: "middle" });
  ctx.strokeStyle = alfaRenk(genlikRenk, 0.85); ctx.lineWidth = 2; ctx.setLineDash([2, 6]);
  ctx.beginPath();
  for (const isaret of [-1, 1]) { ctx.moveTo(cetvelX, dengeOrta + isaret * genlikU); ctx.lineTo(cizgiSonu, dengeOrta + isaret * genlikU); }
  ctx.stroke();
  ctx.setLineDash([]);
  // Genlik işareti: denge ile alt uç arasında, sağda.
  if (genlikU > 10 * birim) {
    const isaretX = cizgiSonu - 6 * birim;
    ctx.strokeStyle = genlikRenk; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(isaretX, dengeOrta); ctx.lineTo(isaretX, dengeOrta + genlikU); ctx.stroke();
  }
  zenginYazi(ctx, "*A*", cizgiSonu + 4 * birim, dengeOrta + Math.max(genlikU, 14 * birim), { boyut: 24, renk: genlikRenk, hiza: "left", taban: "top" });

  // Yay: kısa düz uçlar arasında zikzak; cismin üst kenarına bağlı.
  const uc = dengeUcu + d.yerDegistirme * metre;
  const dugum = 10 * birim, sarim = 12, yarimG = 14 * birim;
  const aralik = Math.max(uc - ust - 2 * dugum, 10);
  ctx.strokeStyle = yayRenk; ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(cx, ust); ctx.lineTo(cx, ust + dugum);
  for (let i = 1; i <= 2 * sarim; i++) {
    const y = ust + dugum + aralik * i / (2 * sarim);
    ctx.lineTo(i === 2 * sarim ? cx : cx + (i % 2 === 1 ? yarimG : -yarimG), y);
  }
  ctx.lineTo(cx, uc);
  ctx.stroke();
  ctx.lineJoin = "miter";

  // Blok.
  ctx.beginPath(); ctx.roundRect(cx - blokG / 2, uc, blokG, blokY, 8 * birim);
  ctx.fillStyle = blokRenk; ctx.fill();
  ctx.strokeStyle = mur; ctx.lineWidth = 2.5 * 0.8; ctx.stroke();
  zenginYazi(ctx, "*m*", cx, uc + blokY / 2, { boyut: 24, renk: yuzey, hiza: "center", taban: "middle" });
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
