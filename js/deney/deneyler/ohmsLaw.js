// Ohm Yasası: ohmsLaw deneyi (FİZ.10.3.3).
// Birebir taşıma: FizikKit/Simulations/OhmsLaw/OhmsLawExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/OhmsLaw/OhmsLawScene.swift (devre şeması ve iki gösterge).
// Düzenek: ayarlı üreteç, anahtar, direnç ve dirençle seri ampermetre tek ilmekte; voltmetre direncin iki ucuna paralel.
// "Ölçüm al" denince anahtar kapanır (0,4 s), göstergeler 1,2 s'ye kadar yumuşakça ölçülen değere çıkar, 1,6 s'de oturur.
// Fizik: I = V / R; üretecin iç direnci önemsenmez, voltmetre direncin uçlarındaki (= üretecin) potansiyel farkı gösterir.
import { RENK, yazi, zenginYazi, yaziGenisligi, ok, alfaRenk, nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, sigdir } from "../cizimYardim.js";

const KAPANMA = 0.4;          // anahtarın kapandığı an (s)
const YUKSELME_SONU = 1.2;    // göstergelerin ölçülen değere ulaştığı an (s)
const OTURMA = 1.6;           // canlandırmanın süresi (s)
const SURUKLENME = 0.035;     // 1 A'de saniyede ilmeğin bu kesri kadar (serbest moddaki çizimle aynı)
const NS = "\u202f";          // dar bölünmez boşluk (değer ile birim arası)

export const tanim = {
  id: "ohmsLaw",
  baslik: "Ohm Yasası",
  konular: ["g10-elektrik-ohm-yasasi"],
  parametreler: [
    // Simgesi yok: tablo başlığında adı görünür; voltmetrenin okuması *V* simgesini taşır.
    { id: "voltage", ad: "Üretecin potansiyel farkı", simge: "", birim: "V", aralik: [0, 12], adim: 1, varsayilan: 6 },
    { id: "resistance", ad: "Direnç", simge: "*R*", birim: "Ω", aralik: [2, 12], adim: 1, varsayilan: 4 },
  ],
  // İkisi de aletin doğrudan okumasıdır: ölçüm hatası ikisine de eklenir.
  olculen: [
    { id: "voltmeterReading", ad: "Voltmetrenin gösterdiği potansiyel fark", simge: "*V*", birim: "V", ondalik: 2, bagilHata: 0.01 },
    { id: "current", ad: "Ampermetrenin gösterdiği akım", simge: "*I*", birim: "A", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    // V–I (bankadaki eksen yönü: V düşey, I yatay): başlangıçtan geçen doğru, eğim R.
    { x: "current", y: "voltmeterReading", orijin: true },
    // I–1/R (aynı V'de): başlangıçtan geçen doğru, eğim V.
    { x: "resistance", y: "current", xDonusum: "ters", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Direnci değiştirmeden üretecin potansiyel farkını 2 katına çıkarırsak dirençten geçen akım ne olur?",
      dene: `*R* = 4${NS}Ω iken üretecin potansiyel farkını önce 3${NS}V, sonra 6${NS}V yapıp ölçüm alın. Sonra 0${NS}V'tan 12${NS}V'a kadar birkaç ölçüm daha alıp *V*–*I* grafiğini çizin.`,
      acikla: `Akım da 2 katına çıkar: 3${NS}V'ta 0,75${NS}A, 6${NS}V'ta 1,5${NS}A. Her ölçümde *V* / *I* oranı aynıdır (4${NS}Ω): bu oran direncin değeridir. *V*–*I* grafiği başlangıç noktasından geçen bir doğrudur; eğimi direnci verir.`,
    },
    {
      tahmin: "Potansiyel farkı değiştirmeden direnci 2 katına çıkarırsak dirençten geçen akım ne olur?",
      dene: `Üretecin potansiyel farkı 12${NS}V iken *R* = 4${NS}Ω ve *R* = 8${NS}Ω ile ölçüm alın. Sonra direnci 2${NS}Ω'dan 12${NS}Ω'a kadar değiştirerek birkaç ölçüm daha alıp *I*–1/*R* grafiğini çizin.`,
      acikla: `Akım yarıya iner: 4${NS}Ω'da 3${NS}A, 8${NS}Ω'da 1,5${NS}A. Potansiyel fark sabitken akım dirençle ters orantılıdır. *I*–1/*R* grafiği başlangıç noktasından geçen bir doğrudur; eğimi potansiyel farka (12${NS}V) eşittir.`,
    },
    {
      tahmin: `4${NS}Ω'luk ve 12${NS}Ω'luk iki direncin *V*–*I* grafiklerini çizersek hangisinin doğrusu daha dik olur?`,
      dene: `*R* = 4${NS}Ω iken 0${NS}V'tan 12${NS}V'a kadar birkaç ölçüm alıp *V*–*I* grafiğini çizin, eğimi not edin. Tabloyu silip aynı ölçümleri *R* = 12${NS}Ω ile tekrarlayın.`,
      acikla: `12${NS}Ω'luk direncin doğrusu daha diktir. Grafikte potansiyel fark düşey, akım yatay eksendedir; eğim Δ*V* / Δ*I* direnci verir. 12${NS}V'ta 4${NS}Ω'luk dirençten 3${NS}A, 12${NS}Ω'luk dirençten 1${NS}A geçer: eğimler 4${NS}Ω ve 12${NS}Ω'dur.`,
    },
    {
      tahmin: "Üretecin potansiyel farkı değişmezken direnci büyütürsek voltmetrenin ve ampermetrenin gösterdiği değerler nasıl değişir?",
      dene: `Üretecin potansiyel farkı 8${NS}V iken direnci 2${NS}Ω, 4${NS}Ω ve 8${NS}Ω yapıp ölçüm alın; voltmetre ve ampermetre sütunlarını karşılaştırın.`,
      acikla: `Voltmetre hep 8${NS}V gösterir; yalnızca akım değişir: 4${NS}A, 2${NS}A, 1${NS}A. Voltmetre direncin iki ucuna paralel bağlıdır ve üretecin iç direnci önemsenmediği için direncin uçları arasındaki potansiyel fark üretecinkine eşittir. Direnç büyüdükçe akım küçülür; *I*·*R* çarpımı hep 8${NS}V'tur.`,
    },
  ],
};

// ---- Model (OhmsLawExperiment.Setup) ----

/** Ayarlardan düzenek: aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { voltaj: a.voltage, direnc: a.resistance, akim: a.voltage / a.resistance, direncGerilimi: a.voltage };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { voltmeterReading: k.direncGerilimi, current: k.akim };
}

/** Her ayarda 1,6 s: anahtarın kapanması ve göstergelerin oturması. */
export function sure(_ayar) { return OTURMA; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0'da anahtar açık, akım ve okumalar sıfır. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const kapali = t >= KAPANMA - 1e-9;
  const oturdu = t >= OTURMA - 1e-9;
  const p = Math.min(Math.max((t - KAPANMA) / (YUKSELME_SONU - KAPANMA), 0), 1);
  const yumusak = p * p * (3 - 2 * p);
  const akim = kapali ? k.akim : 0;
  const pay = oturdu ? 1 : yumusak;
  return {
    zaman: t, kapali, akim, oturdu,
    ampermetre: kapali ? akim * pay : 0,
    voltmetre: kapali ? k.direncGerilimi * pay : 0,
    surukleme: kapali ? SURUKLENME * akim * Math.max(t - KAPANMA, 0) : 0,
  };
}

// ---- Sahne (OhmsLawScene) ----
// ctx 640×420 mantıksal; üstte devre şeması, altta voltmetre ve ampermetre göstergeleri.

const YAZI_IKINCIL = 24, YAZI_KUCUK = 21, YAZI_OLCER = 24, YAZI_GOSTERGE = 28;
const gen = (ctx, metin, boyut, kalin = false) => yaziGenisligi(ctx, metin.replace(/\*/g, ""), boyut, kalin);

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  // Ölçülen değerler yalnızca okumalar oturmuşken geçerli.
  const gosterilen = basladi && d.oturdu ? okuma : null;
  const gostergeH = 88, aralik = 8;
  devre(ctx, w, h - gostergeH - aralik, k, d);
  gostergeler(ctx, 0, h - gostergeH, w, gostergeH, d, basladi, gosterilen);
}

function devre(ctx, w, h, k, d) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey;
  const direncRenk = RENK.uyari, akimRenk = RENK.vurgu;
  const tel = 3;
  const kapali = d.kapali, akiyor = kapali && d.akim > 1e-12;

  // Yerleşim: solda üreteç kolu, ortada direnç kolu, sağda voltmetre kolu.
  const sol = Math.max(w * 0.1, 40), voltX = w - Math.max(w * 0.1, 36);
  const sag = sol + (voltX - sol) * 0.62;
  const ust = Math.max(h * 0.2, 38), alt = Math.max(h - Math.max(h * 0.1, 22), ust + 90);
  const ortaY = (ust + alt) / 2, ilmekH = alt - ust;
  const olcerR = Math.min(Math.max(Math.min(w, h) * 0.07, 16), 26);
  const direncUz = Math.min(ilmekH * 0.42, 90);
  const vUst = ortaY - direncUz / 2 - 14, vAlt = ortaY + direncUz / 2 + 14;
  const ampX = (sol + sag) / 2, anahtarX = sol + (sag - sol) * 0.42, yarim = 16, levha = 6;

  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);

  // Elektronlar: ana ilmek boyunca (TL → TR → BR → BL), geleneksel akımın tersine; anahtar açıkken yerinde durur.
  const koseler = [[sol, ust], [sag, ust], [sag, alt], [sol, alt]];
  const kenarlar = [sag - sol, alt - ust, sag - sol, alt - ust];
  const cevre = Math.max(kenarlar.reduce((s, v) => s + v, 0), 1);
  const ilmekNokta = (kesir) => {
    let f = kesir % 1; if (f < 0) f += 1;
    let kalan = f * cevre;
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = koseler[i], [bx, by] = koseler[(i + 1) % 4];
      if (kalan <= kenarlar[i] || i === 3) {
        const t = kenarlar[i] > 0 ? Math.min(kalan / kenarlar[i], 1) : 0;
        return [ax + (bx - ax) * t, ay + (by - ay) * t];
      }
      kalan -= kenarlar[i];
    }
    return koseler[0];
  };
  const elektronSayisi = Math.max(Math.trunc(cevre / 30), 8);
  ctx.fillStyle = alfaRenk(ikincil, 0.75);
  ctx.beginPath();
  for (let i = 0; i < elektronSayisi; i++) {
    const [px, py] = ilmekNokta(i / elektronSayisi - d.surukleme);
    ctx.moveTo(px + 4, py); ctx.arc(px, py, 4, 0, Math.PI * 2);
  }
  ctx.fill();

  // Teller.
  ctx.strokeStyle = ink; ctx.lineWidth = tel;
  ctx.beginPath();
  ctx.moveTo(sol, ortaY - levha); ctx.lineTo(sol, ust); ctx.lineTo(ampX - olcerR, ust);
  ctx.moveTo(ampX + olcerR, ust); ctx.lineTo(sag, ust); ctx.lineTo(sag, ortaY - direncUz / 2);
  ctx.moveTo(sag, ortaY + direncUz / 2); ctx.lineTo(sag, alt); ctx.lineTo(anahtarX + yarim, alt);
  ctx.moveTo(anahtarX - yarim, alt); ctx.lineTo(sol, alt); ctx.lineTo(sol, ortaY + levha);
  ctx.moveTo(sag, vUst); ctx.lineTo(voltX, vUst); ctx.lineTo(voltX, ortaY - olcerR);
  ctx.moveTo(voltX, ortaY + olcerR); ctx.lineTo(voltX, vAlt); ctx.lineTo(sag, vAlt);
  ctx.stroke();
  ctx.fillStyle = ink; ctx.beginPath();
  for (const y of [vUst, vAlt]) { ctx.moveTo(sag + 5, y); ctx.arc(sag, y, 5, 0, Math.PI * 2); }
  ctx.fill();

  // Üreteç: uzun ince çizgi artı kutup (üstte), kısa kalın çizgi eksi kutup.
  ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(sol - 22, ortaY - levha); ctx.lineTo(sol + 22, ortaY - levha); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(sol - 11, ortaY + levha); ctx.lineTo(sol + 11, ortaY + levha); ctx.stroke();
  ctx.lineCap = "round";
  zenginYazi(ctx, "+", sol - 24, ortaY - levha - 2, { boyut: YAZI_IKINCIL, kalin: true, renk: ink, hiza: "right", taban: "bottom" });

  // Direnç: sağ kolda zikzak.
  const zigUst = ortaY - direncUz / 2, adim = 10;
  ctx.strokeStyle = direncRenk; ctx.lineWidth = 3.5; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(sag, zigUst);
  for (let i = 1; i < adim; i++) ctx.lineTo(sag + (i % 2 === 1 ? 11 : -11), zigUst + direncUz * i / adim);
  ctx.lineTo(sag, zigUst + direncUz); ctx.stroke();
  ctx.lineCap = "round";

  // Ölçü aletleri: içinde harf yazan daire (ampermetre üst telde, voltmetre kendi kolunda).
  for (const [cx, cy, harf] of [[ampX, ust, "A"], [voltX, ortaY, "V"]]) {
    ctx.beginPath(); ctx.arc(cx, cy, olcerR, 0, Math.PI * 2);
    ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    zenginYazi(ctx, harf, cx, cy, { boyut: YAZI_OLCER, kalin: true, renk: ink, hiza: "center", taban: "middle" });
  }

  // Anahtar: iki uç ve kol; açıkken kol yukarı kalkık.
  ctx.fillStyle = ink; ctx.beginPath();
  for (const x of [anahtarX - yarim, anahtarX + yarim]) { ctx.moveTo(x + 4, alt); ctx.arc(x, alt, 4, 0, Math.PI * 2); }
  ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(anahtarX - yarim, alt);
  if (kapali) ctx.lineTo(anahtarX + yarim, alt);
  else { const uz = 2 * yarim + 2; ctx.lineTo(anahtarX - yarim + uz * 0.82, alt - uz * 0.57); }
  ctx.stroke();

  const anahtarYazi = "Anahtar", anahtarG = gen(ctx, anahtarYazi, YAZI_KUCUK), anahtarH = YAZI_KUCUK * 1.2;

  // Akım oku (geleneksel yön: artı kutuptan çıkıp üst telde sağa) ve elektronların yönü (alt telde sağa): yalnızca akım geçerken.
  if (akiyor) {
    const okBas = ampX + olcerR + 14, okSon = Math.min(okBas + 40, sag - 30);
    if (okSon > okBas + 16) {
      const y = ust - 18;
      ok(ctx, okBas, y, okSon, y, { renk: akimRenk, kalinlik: 4, hale: false });
      zenginYazi(ctx, "*I*", okSon + 6, y, { boyut: YAZI_IKINCIL, renk: akimRenk, taban: "middle" });
    }
    const eg = gen(ctx, "e⁻", YAZI_KUCUK);
    const ex0 = anahtarX + Math.max(yarim, anahtarG / 2) + 12, ey = alt - 18;
    if (ex0 + eg + 6 + 34 <= sag - 12) {
      yazi(ctx, "e⁻", ex0, ey, { boyut: YAZI_KUCUK, renk: ikincil, taban: "middle" });
      ok(ctx, ex0 + eg + 6, ey, ex0 + eg + 6 + 34, ey, { renk: ikincil, kalinlik: 3, hale: false });
    }
  }

  // Etiketler: direncin değeri (direnç kolunun solunda), üretecin adı ve değeri (üreteç kolunun sağında), anahtarın adı.
  const direncMetni = `*R* = ${nicelikTR(k.direnc, "Ω", 0)}`;
  const direncG = gen(ctx, direncMetni, YAZI_IKINCIL);
  const direncMinX = sag - 20 - direncG;
  zenginYazi(ctx, direncMetni, sag - 20, ortaY, { boyut: YAZI_IKINCIL, renk: direncRenk, hiza: "right", taban: "middle" });

  const degerMetni = nicelikTR(k.voltaj, "V", 0);
  const degerG = gen(ctx, degerMetni, YAZI_IKINCIL, true), degerH = YAZI_IKINCIL * 1.2;
  const adG = gen(ctx, "Üreteç", YAZI_KUCUK), adH = YAZI_KUCUK * 1.2;
  const kaynakX = sol + 30;
  if (kaynakX + degerG + 8 <= direncMinX) {
    const adGorunur = kaynakX + adG + 8 <= direncMinX && ortaY - levha - adH - 2 > ust + 6;
    zenginYazi(ctx, degerMetni, kaynakX, ortaY + 2, { boyut: YAZI_IKINCIL, kalin: true, renk: ink, taban: "middle" });
    if (adGorunur) yazi(ctx, "Üreteç", kaynakX, ortaY - degerH / 2 - 2, { boyut: YAZI_KUCUK, renk: ikincil, taban: "bottom" });
  }
  const anahtarYaziY = alt - 26;
  if (anahtarYaziY - anahtarH > ortaY + degerH / 2 + 4 && anahtarX - anahtarG / 2 >= sol + 6) {
    yazi(ctx, anahtarYazi, anahtarX, anahtarYaziY, { boyut: YAZI_KUCUK, renk: ikincil, hiza: "center", taban: "bottom" });
  }
  ctx.restore();
}

/** İki gösterge: voltmetre ve ampermetre. Ölçüm başlamadan "—"; okuma artarken o anki değer; oturunca tablodaki değer ("…": yazılıyor). */
function gostergeler(ctx, x, y, w, h, d, basladi, okunan) {
  const bosluk = 12, kutuG = (w - bosluk) / 2;
  const ikisi = [
    ["Voltmetre", tanim.olculen[0], d.voltmetre],
    ["Ampermetre", tanim.olculen[1], d.ampermetre],
  ];
  ikisi.forEach(([baslik, olcu, canli], i) => {
    const kx = x + i * (kutuG + bosluk);
    const deger = okunan?.[olcu.id];
    const okundu = deger != null && Number.isFinite(deger);
    let metin;
    if (!basladi) metin = "—";
    else if (!d.oturdu) metin = nicelikTR(canli, olcu.birim, olcu.ondalik);
    else if (okundu) metin = nicelikTR(deger, olcu.birim, olcu.ondalik);
    else metin = "…";
    const tam = `${olcu.simge} = ${metin}`;
    const vurgu = okundu ? RENK.vurgu : null;
    const renk = okundu ? RENK.vurgu : (basladi ? RENK.yazi : RENK.ikincil);
    kutu(ctx, kx, y, kutuG, h, vurgu);
    const ic = 14, icG = kutuG - 2 * ic;
    const bB = sigdir(ctx, baslik, icG, YAZI_IKINCIL), dB = sigdir(ctx, tam, icG, YAZI_GOSTERGE, true);
    yazi(ctx, baslik, kx + ic, y + 12, { boyut: bB, renk: RENK.ikincil, taban: "top" });
    zenginYazi(ctx, tam, kx + ic, y + 12 + Math.round(YAZI_IKINCIL * 1.2) + 6 + dB * 0.6, { boyut: dB, kalin: true, renk, taban: "middle" });
  });
}
