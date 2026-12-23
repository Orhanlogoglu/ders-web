// `plateParticleMotion` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet: paralel levhalar arasında yüklü parçacık).
// Üstte (+), altta (−) levha; aralarında düzgün alan (yukarıdan aşağı). Parçacığa sabit kuvvet etki eder: F = q·E.
// (+) yüke alan yönünde (aşağı), (−) yüke zıt yönde (yukarı). Yerçekimi ihmal. Hesap yok; ilişki ve yön gösterilir.
// Alana dik giriş: yatayda sabit hız, düşeyde artan hız → parabol. Alana paralel giriş: doğrusal ivmeli hareket.
// Yalnızca web: Swift karşılığı yok.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, yaz, saydam, alfaRenk, yukIsareti, yukRengi, kart, kutu, tebesirCiz } from "../anim/teknikCizim.js";

export const fazlar = [
  { name: "setup", duration: 3 },
  { name: "horizontal", duration: 5 },
  { name: "horizontalNegative", duration: 5 },
  { name: "verticalAlong", duration: 4.5 },
  { name: "verticalAgainst", duration: 5.5 },
  { name: "summary", duration: 4 },
];

// ---------- Model (çizimden bağımsız) ----------
// Konum birimi: sahne pikseli (y aşağı); zaman: 0…1 boyutsuz (evrenin hareket süresi). Her yörünge
//   x = x₀ + vₓ·t,  y = y₀ + vᵧ₀·t + ½·aᵧ·t²   (aᵧ sabit; kuvvet sabit olduğundan ivme sabit).
// isaret: +1 (artı yük, kuvvet aşağı = alan yönü), −1 (eksi yük, kuvvet yukarı).
export const GIRISLER = {
  yatay:      { x0: 80,  y0: (s) => (s > 0 ? 100 : 230), vx: 370, vy0: 0,    a: 220 },  // alana dik giriş
  duseyAlan:  { x0: 304, y0: () => 76,                    vx: 0,   vy0: 40,   a: 178 },  // alan yönünde (aşağı) giriş
  duseyZit:   { x0: 304, y0: () => 220,                   vx: 0,   vy0: -520, a: 1040 }, // alana zıt (yukarı) giriş
};
export function parcacikKonumu(giris, isaret, t) {
  const g = GIRISLER[giris], ay = isaret * g.a, y0 = g.y0(isaret);
  return { x: g.x0 + g.vx * t, y: y0 + g.vy0 * t + 0.5 * ay * t * t, vx: g.vx, vy: g.vy0 + ay * t, ax: 0, ay };
}
/** Düşey hızın sıfır olduğu an (0…1 içinde varsa), yoksa null. */
export function durmaAni(giris, isaret) {
  const g = GIRISLER[giris], ay = isaret * g.a;
  const t = -g.vy0 / ay;
  return ay !== 0 && t > 0 && t < 1 ? t : null;
}

// ---------- Düzen ----------
const MOR = TC.konum, KIRMIZI = TC.kuvvet, HIZ = TC.cisim; // alan E sarı, kuvvet sıcak, hız beyaz
const PX0 = 60, PX1 = 525, UST_Y = 40, ALT_Y = 292, KALIN = 16; // levhalar: [PX0,PX1], üst y 40…56, alt y 292…308
const ALAN_X = Array.from({ length: 10 }, (_, k) => 88 + 48 * k); // alan çizgileri (88…520)
const ALAN_Y0 = UST_Y + KALIN, ALAN_Y1 = ALT_Y;
const R = 13; // parçacık yarıçapı

const parcacik = (ctx, x, y, isaret, alfa = 1) => yukIsareti(ctx, x, y, isaret, R, alfa);

function cizLevhalarVeAlan(ctx, a) {
  saydam(ctx, a, () => {
    for (const x of ALAN_X) {
      kalem(ctx, [[x, ALAN_Y0 + 4], [x, ALAN_Y1 - 4]], alfaRenk(MOR, 0.4), 1.6);
      for (const y of [120, 200, 270]) { ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x - 5.5, y - 4); ctx.lineTo(x + 5.5, y - 4); ctx.closePath(); ctx.fillStyle = alfaRenk(MOR, 0.6); ctx.fill(); }
    }
    for (const [y, c, s] of [[UST_Y, TC.kuvvet, +1], [ALT_Y, TC.hiz, -1]]) {
      kutu(ctx, PX0, y, PX1 - PX0, KALIN, { r: 4, renk: c, dolgu: alfaRenk(c, 0.18) });
      for (const x of ALAN_X) yukIsareti(ctx, x, y + KALIN / 2, s, 6.5);
    }
    ok(ctx, 26, 110, 26, 220, MOR, 4);
    yaz(ctx, "*E*", 26, 244, { ag: 800, renk: MOR, capa: "center" });
  });
}

const haleYazi = (ctx, metin, x, y, renk, hiza = "center") => yaz(ctx, `*${metin.replace("ₓ", "*ₓ").replace("ᵧ", "*ᵧ")}${/[ₓᵧ]$/.test(metin) ? "" : "*"}`, x, y, { ag: 800, renk, capa: hiza === "left" ? "leading" : "center" });

/** Parçacık, kuvvet ve hız okları. hiz: [{dx, dy, ad, ...}] (piksel uzunluk). */
function cizParcacik(ctx, k, isaret, { alfa = 1, kuvvet = 0, bilesen = null, toplam = null }) {
  saydam(ctx, alfa, () => {
    if (kuvvet > 0) {
      const yon = isaret > 0 ? 1 : -1, L = 44 * kuvvet, fx = k.x - 24;
      ok(ctx, fx, k.y, fx, k.y + yon * L, KIRMIZI, 3.8);
      saydam(ctx, pencere(kuvvet, 0.6, 1), () => haleYazi(ctx, "F", fx - 15, k.y + yon * (L + 8) * 0.9 + (yon > 0 ? 4 : -4), KIRMIZI));
    }
    if (bilesen) for (const b of bilesen) {
      ok(ctx, k.x, k.y, k.x + b.dx, k.y + b.dy, HIZ, 3.4);
      if (Math.hypot(b.dx, b.dy) > 14) haleYazi(ctx, b.ad, k.x + b.dx + (b.dx ? 8 : 18), k.y + b.dy + (b.dy ? (b.dy > 0 ? 8 : -8) : 0), HIZ, b.dx ? "left" : "center");
    }
    if (toplam) {
      ok(ctx, k.x, k.y, k.x + toplam.dx, k.y + toplam.dy, HIZ, 3.4);
      if (toplam.ad) haleYazi(ctx, toplam.ad, k.x + toplam.dx + 14, k.y + toplam.dy + (toplam.dy >= 0 ? 6 : -4), HIZ, "left");
    }
    parcacik(ctx, k.x, k.y, isaret);
  });
}

/** Silik yörünge (0…t) ve eşit zaman aralıklı stroboskop noktaları (konum aralığı hareketi gösterir). */
function cizIz(ctx, giris, isaret, t, { alfa = 1, adet = 8, ayir = 0 } = {}) {
  if (!(t > 0)) return;
  saydam(ctx, alfa, () => {
    const dur = durmaAni(giris, isaret), f = (u) => parcacikKonumu(giris, isaret, u);
    const nk = []; for (let i = 0; i <= 48; i++) { const p = f(t * i / 48); nk.push([p.x, p.y]); }
    kalem(ctx, nk, alfaRenk(TC.cizgi, 0.6), 2, { kesik: [6, 6] });
    for (let j = 1; j <= adet; j++) {
      const u = j / adet; if (u > t + 1e-9) break;
      const p = f(u), geri = dur !== null && u > dur + 1e-9;
      const x = p.x + (ayir ? (geri ? ayir : -ayir) : 0);
      ctx.beginPath(); ctx.arc(x, p.y, 4, 0, Math.PI * 2); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, yukRengi(isaret), 1.8);
    }
  });
}

const zenginEtiket = (ctx, metin, cx, cy, { renk = TC.cizgi, opaklik = 1, sinirW = 585 } = {}) => kart(ctx, metin, cx, cy, { renk, a: opaklik, w: sinirW });

// ---------- Çizim ----------
const MESAJ = {
  setup: ["düzgün alan *E*; yüklü parçacık", "parçacık çok hafif: yerçekimi ihmal"],
  horizontal: ["alana dik giriş: *v*ₓ sabit, *v*ᵧ artar", "kuvvet sabit: yörünge parabol"],
  horizontalNegative: ["(−) yük: kuvvet alana zıt, yukarı", "yörünge (+) levhaya doğru bükülür"],
  verticalAlong: ["alana paralel giriş, alan yönünde", "hız hep artar: hızlanan doğrusal hareket"],
  verticalAgainst: ["alana zıt giriş: yavaşlar, durur, döner", "en üstte *v* = 0; kuvvet hep aşağı"],
  summary: [null, "ortak neden: kuvvet sabit, alan doğrultusunda"],
};

export function ciz(ctx, w, h, kare) {
  zemin(ctx, w, h, acilisOrani(kare));
  cizHepsi(ctx, w, h, kare);
}

function cizHepsi(ctx, w, h, kare) {
  const ad = kare.faz, i = kare.indeks, p = kare.oynayanIlerleme ?? 1;
  const girdi = i === 0 ? yumusat(pencere(p, 0, 0.5)) : 1;
  const hareket = pencere(p, 0.12, 1);          // parçacık kısa bir bekleyişten sonra gider
  const onceki = i > 0 ? 1 - pencere(p, 0, 0.15) : 0; // önceki evrenin bitmiş görüntüsü yumuşakça söner
  cizLevhalarVeAlan(ctx, girdi);

  // önceki evrenin sonu (yalnız ilk 0,15'te)
  if (onceki > 0) {
    const e = { horizontal: ["yatay", +1, 1], horizontalNegative: ["yatay", -1, 1], verticalAlong: ["duseyAlan", +1, 1], verticalAgainst: ["duseyZit", +1, 1] };
    const onc = fazlar[i - 1]?.name;
    if (onc === "setup") cizParcacik(ctx, parcacikKonumu("yatay", +1, 0), +1, { alfa: onceki, kuvvet: 1 });
    if (onc === "horizontal" || onc === "horizontalNegative" || onc === "verticalAlong" || onc === "verticalAgainst") {
      const [g, s] = e[onc]; cizIz(ctx, g, s, 1, { alfa: onceki, adet: onc === "verticalAlong" ? 6 : onc === "verticalAgainst" ? 16 : 8, ayir: onc === "verticalAgainst" ? 12 : 0 });
      cizParcacik(ctx, parcacikKonumu(g, s, 1), s, { alfa: onceki });
    }
  }

  if (ad === "setup") {
    const k = parcacikKonumu("yatay", +1, 0);
    cizParcacik(ctx, k, +1, { alfa: girdi, kuvvet: yumusat(pencere(p, 0.55, 0.85)) });
  } else if (ad === "horizontal" || ad === "horizontalNegative") {
    const s = ad === "horizontal" ? +1 : -1, k = parcacikKonumu("yatay", s, hareket), K = 0.18;
    cizIz(ctx, "yatay", s, hareket);
    cizParcacik(ctx, parcacikKonumu("yatay", s, hareket), s, {
      alfa: pencere(p, 0, 0.12), kuvvet: 1,
      bilesen: [{ dx: k.vx * K, dy: 0, ad: "vₓ" }, { dx: 0, dy: k.vy * K, ad: "vᵧ" }],
    });
  } else if (ad === "verticalAlong") {
    const k = parcacikKonumu("duseyAlan", +1, hareket);
    cizIz(ctx, "duseyAlan", +1, hareket, { adet: 6 });
    cizParcacik(ctx, k, +1, { alfa: pencere(p, 0, 0.12), kuvvet: 1, toplam: { dx: 0, dy: k.vy * 0.3, ad: "v" } });
  } else if (ad === "verticalAgainst") {
    const k = parcacikKonumu("duseyZit", +1, hareket);
    cizIz(ctx, "duseyZit", +1, hareket, { adet: 16, ayir: 12 });
    cizParcacik(ctx, k, +1, { alfa: pencere(p, 0, 0.12), kuvvet: 1, toplam: { dx: 0, dy: k.vy * 0.08, ad: Math.abs(k.vy) > 60 ? "v" : "" } });
    const dur = durmaAni("duseyZit", +1);
    saydam(ctx, pencere(hareket, dur - 0.08, dur - 0.03) * (1 - pencere(hareket, dur + 0.1, dur + 0.16)), () => yaz(ctx, "*v* = 0", k.x + 30, k.y - 14, { ag: 800, renk: HIZ }));
  } else if (ad === "summary") {
    const a1 = pencere(p, 0, 0.5), a2 = pencere(p, 0.4, 0.8), ko = (s) => parcacikKonumu("yatay", s, 0);
    cizIz(ctx, "yatay", +1, a1, { adet: 0 }); cizIz(ctx, "yatay", -1, a1, { adet: 0 });
    parcacik(ctx, ko(+1).x, ko(+1).y, +1, pencere(p, 0, 0.2)); parcacik(ctx, ko(-1).x, ko(-1).y, -1, pencere(p, 0, 0.2));
    // alana paralel: tek doğru
    const x = 496, y0 = 96, y1 = 250;
    if (a2 > 0) kalem(ctx, [[x, y0], [x, karistir(y0, y1 - 24, a2)]], alfaRenk(TC.cizgi, 0.6), 2, { kesik: [6, 6] });
    saydam(ctx, pencere(a2, 0.85, 1), () => ok(ctx, x, y1 - 40, x, y1, HIZ, 3.4));
    parcacik(ctx, x, y0, +1, pencere(p, 0.3, 0.5));
    const sa = pencere(p, 0.7, 0.95);
    zenginEtiket(ctx, "alana dik: parabol", 250, 335, { opaklik: sa, renk: TC.cizgi, sinirW: w });
    zenginEtiket(ctx, "alana paralel: doğru", 480, 335, { opaklik: sa, renk: TC.cizgi, sinirW: w });
  }

  // mesajlar (önceki evreninki yumuşakça söner)
  if (i > 0) for (const [j, m] of MESAJ[fazlar[i - 1].name].entries()) if (m) zenginEtiket(ctx, m, w / 2, j ? 372 : 335, { opaklik: 1 - pencere(p, 0, 0.1), sinirW: w });
  const [m1, m2] = MESAJ[ad], op = pencere(p, ad === "setup" ? 0.5 : 0.1, ad === "setup" ? 0.8 : 0.3);
  if (m1) zenginEtiket(ctx, m1, w / 2, 335, { opaklik: op, sinirW: w });
  zenginEtiket(ctx, m2, w / 2, 372, { opaklik: op, sinirW: w });
}

export const model = { parcacikKonumu, durmaAni };
