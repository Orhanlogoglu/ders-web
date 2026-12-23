// `powerGridLoss` sahnesi (11. sınıf Elektrik: Transformatörler; program içi): santralden eve iletim, aynı enerjiyi iki yoldan gönderme.
// Yalnızca web (Swift karşılığı yok). Üst yarı A yolu (düşük gerilim, büyük akım, tel ısınır); alt yarı B yolu (yükseltici trafo,
// yüksek gerilim, küçük akım, tel soğuk; şehirde alçaltıcı trafolar).
// Model (göreli, sayı yazılmaz): aynı güç P = V·I ⇒ V ne kadar büyükse I o kadar küçüktür. Teldeki ısı kaybı akım büyüdükçe çok hızlı
// artar (P_kayıp = I²R). Çizimde akım kalınlığı (görsel) A: 8, B: 2 (4 kat küçük) ⇒ kayıp çubuğu A: 16, B: 1 (16 kat az); metinde sayı yok.
// Kademeli alçaltma: yüksek gerilim → trafo merkezi (yüksek) → mahalle trafosu → ev (220 V). Akım kalınlığı 2 → 4 → 8 (gerilim düştükçe akım büyür).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { yumusat, alfaRenk, pencere, sinirla, karistir } from "../anim/cizim.js";
import { TC } from "../anim/teknikCizim.js";
import { arka, cokgen, tel as ciftTel } from "./_manyetikKuvvet.js";
import { hat, nokta, kapsa, akimOku as kalinOk, uc, etiketS as etiket } from "./_induksiyon.js";

export const fazlar = [
  { name: "distance", duration: 4.0 },
  { name: "lowVoltage", duration: 6.0 },
  { name: "highVoltage", duration: 6.0 },
  { name: "stepDown", duration: 6.0 },
  { name: "compare", duration: 5.0 },
];

// ---------- Model (saf işlevler) ----------
export const AKIM_A = 8, AKIM_B = 2;               // görsel akım kalınlığı (göreli akım)
/** Akımın yönü ve büyüklüğü: aynı güç için gerilim ve akım ters orantılı (gerilim 4 kat ⇒ akım 4 kat az). */
export const akimOrani = (gerilimOrani) => 1 / gerilimOrani;
/** Teldeki ısı kaybı ∝ I² (aynı tel). */
export const isiKaybi = (akim) => akim * akim;
/** B yolu akım kalınlıkları: yüksek gerilim hattı 2; trafo merkezinden sonra 4; mahalle trafosundan sonra 8. */
export function kalinliklarB(m1, m2) {
  const k1 = karistir(AKIM_B, 4, m1), k2 = karistir(k1, AKIM_A, m2);
  return { hat: AKIM_B, merkezSonrasi: k1, mahalleSonrasi: k2 };
}

// ---------- Geometri ve renk ----------
const INK = TC.cizgi, TURUNCU = TC.ivme, ISI = TC.kuvvet, KOR = "#FF7A4A", TEL = TC.cizgi;
const YA = 88, YB = 288;                // şerit eksenleri
const PX = 32, X_TEL0 = 54;             // santral merkezi, telin başı
const X_ST = 135;                       // yükseltici trafo
const X_MERKEZ = 300, X_MAHALLE = 400, X_EV = 540;
const BAS_X = 110, BAR_A = 336, BAR_B = 21;

function tel(ctx, pts, renk, lw) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
/** Yatay akım oku (sağa); kalınlık k = akım büyüklüğü. */
const akimOku = (ctx, cx, cy, k, alfa) => kalinOk(ctx, cx, cy, 1, k, alfa);
/** Bir tel parçasında akan oklar: [xa, xb], aralık S, hız sp (px/sn), zaman t. */
function akis(ctx, xa, xb, y, k, S, alfa, t) {
  const uz = xb - xa, n = Math.max(1, Math.floor(uz / S)), aralik = uz / n;
  for (let j = 0; j < n; j++) {
    const p = (((j * aralik + t * 45) % uz) + uz) % uz;
    akimOku(ctx, xa + p, y, k, alfa * sinirla(Math.min(p, uz - p) / 8));
  }
}
function santral(ctx, cy) {
  for (const [x, y, w, h] of [[14, cy - 32, 10, 20], [34, cy - 26, 10, 14]]) cokgen(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  cokgen(ctx, [[8, cy - 14], [52, cy - 14], [52, cy + 14], [8, cy + 14]]);
  cokgen(ctx, [[33, cy - 10], [25, cy + 2], [31, cy + 2], [27, cy + 11], [39, cy - 2], [33, cy - 2]], { renk: TC.konum, dolgu: TC.konum, kal: 1.2 });
}
function ev(ctx, cx, cy, yanik) {
  cokgen(ctx, [[cx - 18, cy - 8], [cx + 18, cy - 8], [cx + 18, cy + 16], [cx - 18, cy + 16]]);
  cokgen(ctx, [[cx - 25, cy - 8], [cx, cy - 28], [cx + 25, cy - 8]], { dolgu: alfaRenk(TC.kuvvet, 0.35) });
  for (const x of [cx - 12, cx + 3]) { ctx.fillStyle = yanik > 0.5 ? "#FFD84A" : alfaRenk(TC.cizgi, 0.25); ctx.fillRect(x, cy - 1, 10, 9); }
}
/** Trafo simgesi: sol/sağ bobin sarım sayıları (az–çok ⇒ yükseltici ya da alçaltıcı). */
function trafo(ctx, cx, cy, nSol, nSag, alfa) {
  kapsa(ctx, alfa, () => {
    const x0 = cx - 22, y0 = cy - 26;
    ctx.beginPath(); ctx.rect(x0, y0, 44, 52); ctx.rect(x0 + 12, y0 + 12, 20, 28);
    ctx.fillStyle = TC.alt; ctx.fill("evenodd"); ctx.fillStyle = alfaRenk(TC.cizgi, 0.18); ctx.fill("evenodd");
    hat(ctx, [[x0, y0], [x0 + 44, y0], [x0 + 44, y0 + 52], [x0, y0 + 52], [x0, y0]], INK, 2);
    hat(ctx, [[x0 + 12, y0 + 12], [x0 + 32, y0 + 12], [x0 + 32, y0 + 40], [x0 + 12, y0 + 40], [x0 + 12, y0 + 12]], INK, 1.6);
    for (const [xl, n] of [[x0, nSol], [x0 + 32, nSag]]) for (let i = 0; i < n; i++) {
      const y = cy + (i - (n - 1) / 2) * 5.2;
      hat(ctx, [[xl - 3, y + 1], [xl + 15, y - 1]], INK, 2.6);
    }
  });
}
function isiDalgalari(ctx, h, t) {
  kapsa(ctx, h, () => {
    for (let x = 100; x <= 460; x += 40) hat(ctx, Array.from({ length: 13 }, (_, i) => [x + 3.5 * Math.sin(i * 0.9 + t * 3 + x * 0.1), 74 - i * 1.6]), ISI, 2.2);
  });
}

// ---------- Ana çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const il = (ad) => kare.ilerleme(ad);
  const t = ortam ?? 0;
  const ilk = il("distance"), b = il("lowVoltage"), c = il("highVoltage"), d = il("stepDown"), e = il("compare");
  const isi = yumusat(pencere(b, 0.1, 0.8));
  const ayn = 1 - pencere(b, 0, 0.2);                  // (a) enerji paketleri ve "aynı enerji" etiketi
  const m1 = yumusat(pencere(d, 0.0, 0.25)), m2 = yumusat(pencere(d, 0.35, 0.6));
  const kb = kalinliklarB(m1, m2);

  ctx.save();
  arka(ctx, w, h, kare, ortam);
  // ayırıcı
  hat(ctx, [[8, 190], [577, 190]], alfaRenk(TC.cizgi, 0.45), 1.6, [8, 7]);

  // teller (parıltılar 2B, tel gövdesi 3B ya da 2B)
  const yanikB = kare.basladi("highVoltage") ? 1 : 0;
  kapsa(ctx, pencere(c, 0, 0.4), () => tel(ctx, [[X_ST + 22, YB], [515, YB]], alfaRenk(TC.hiz, 0.3), 14));
  kapsa(ctx, isi, () => {
    for (const [lw, a] of [[30, 0.1], [20, 0.18], [12, 0.3]]) tel(ctx, [[X_TEL0, YA], [515, YA]], alfaRenk(KOR, a), lw);
  });
  ciftTel(ctx, [[X_TEL0, YB], [515, YB]], 7);
  ciftTel(ctx, [[X_TEL0, YA], [515, YA]], 7, isi > 0 ? `rgb(${Math.round(234 + 21 * isi)},${Math.round(244 - 122 * isi)},${Math.round(255 - 181 * isi)})` : TEL);

  // santraller ve evler
  santral(ctx, YA); santral(ctx, YB);
  ev(ctx, X_EV, YA, b); ev(ctx, X_EV, YB, yanikB);

  // (a) enerji paketleri
  kapsa(ctx, ayn, () => {
    for (const y of [YA, YB]) for (let j = 0; j < 4; j++) {
      const x = X_TEL0 + 12 + ((j * 113 + t * 60) % 452);
      nokta(ctx, x, y, 8, TC.konum);
    }
  });

  // A yolu: akım okları ve ısı
  isiDalgalari(ctx, isi, t);
  akis(ctx, X_TEL0 + 6, 512, YA, AKIM_A, 100, pencere(b, 0, 0.2), t);

  // B yolu: akım okları (çok yüksek gerilim hattı ince), trafolar
  const aB = pencere(c, 0, 0.25);
  akis(ctx, X_TEL0 + 6, X_ST - 24, YB, AKIM_A, 40, aB, t);
  akis(ctx, X_ST + 24, X_MERKEZ - 24, YB, kb.hat, 70, aB, t);
  akis(ctx, X_MERKEZ + 24, X_MAHALLE - 24, YB, kb.merkezSonrasi, 40, aB, t);
  akis(ctx, X_MAHALLE + 24, 512, YB, kb.mahalleSonrasi, 40, aB, t);
  {
    trafo(ctx, X_ST, YB, 3, 6, pencere(c, 0, 0.25));
    trafo(ctx, X_MERKEZ, YB, 6, 4, m1);
    trafo(ctx, X_MAHALLE, YB, 4, 2, pencere(d, 0.35, 0.6));
  }

  // evre etiketleri (A)
  etiket(ctx, "A", 24, 34); etiket(ctx, "B", 24, 234);
  etiket(ctx, "Santral", PX, 128, { opaklik: 1 - pencere(b, 0, 0.25), sinirW: 585 });
  etiket(ctx, "Şehir", X_EV, 128, { opaklik: 1 - pencere(b, 0, 0.25), sinirW: 585 });
  etiket(ctx, "aynı enerji", 292, YA, { opaklik: ayn }); etiket(ctx, "aynı enerji", 292, YB, { opaklik: ayn });
  // uzaklık oku (a)
  kapsa(ctx, pencere(ilk, 0.1, 0.5), () => {
    const y = 190, p = pencere(ilk, 0.1, 0.6);
    hat(ctx, [[292 - 248 * p, y], [292 + 248 * p, y]], TC.konum, 2.4);
    uc(ctx, 292 + 248 * p, y, 1, 0, 14); uc(ctx, 292 - 248 * p, y, -1, 0, 14);
  });
  etiket(ctx, "yüzlerce km", 292, 190, { opaklik: pencere(ilk, 0.3, 0.6), renk: TC.konum });
  etiket(ctx, "düşük gerilim", 150, 34, { opaklik: pencere(b, 0.05, 0.3) });
  etiket(ctx, "büyük akım", 340, 34, { opaklik: pencere(b, 0.2, 0.45) });
  etiket(ctx, "ısı kaybı", 292, 124, { opaklik: pencere(b, 0.4, 0.7), renk: ISI });
  // B
  etiket(ctx, "yükseltici", X_ST, 332, { opaklik: pencere(c, 0.1, 0.35) });
  etiket(ctx, "küçük akım", 114, 234, { opaklik: pencere(c, 0.45, 0.7) });
  etiket(ctx, "çok yüksek", 248, 234, { opaklik: pencere(c, 0.25, 0.5) });
  etiket(ctx, "merkez", 300, 332, { opaklik: m1 });
  etiket(ctx, "yüksek", 350, 234, { opaklik: pencere(d, 0.2, 0.45) });
  etiket(ctx, "mahalle", 400, 332, { opaklik: pencere(d, 0.35, 0.6) });
  etiket(ctx, "220 V", 545, 234, { opaklik: pencere(d, 0.65, 0.9), sinirW: 585 });

  // (e) kayıp çubukları
  const p = yumusat(pencere(e, 0.05, 0.6));
  kapsa(ctx, pencere(e, 0, 0.1), () => {
    for (const [y, uz] of [[155, BAR_A], [364, BAR_B]]) {
      ctx.fillStyle = alfaRenk(ISI, 0.85); ctx.fillRect(BAS_X, y - 9, Math.max(2, uz * p), 18);
      const x1 = BAS_X + Math.max(2, uz * p); hat(ctx, [[BAS_X, y - 9], [x1, y - 9], [x1, y + 9], [BAS_X, y + 9], [BAS_X, y - 9]], INK, 1.8);
    }
  });
  etiket(ctx, "kayıp", 50, 155, { opaklik: pencere(e, 0, 0.2), renk: ISI });
  etiket(ctx, "kayıp", 50, 364, { opaklik: pencere(e, 0, 0.2), renk: ISI });
  ctx.restore();
}
