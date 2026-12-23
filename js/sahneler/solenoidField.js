// `solenoidField` sahnesi (11. sınıf Elektrik, Manyetik Alan): akım makarasının (bobin) alanı.
// Yalnızca web (Swift karşılığı yok). Kesit görünüşü, eksen yatay. Üst sıra ⊙ (akım okuyucuya), alt sıra ⊗ (içe):
// içeride alan sağa (N sağda). Akım ters çevrilince işaretler, alan yönü ve kutuplar yer değiştirir.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23). Makara 2B perspektifle: uçlar elips, sarımların arka
//   yarısı kesikli; alan çizgileri sarı, akım turuncu, N sıcak / S soğuk renk.
import { yumusat, pencere } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, alfaRenk, taraliBlok } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cizgi, yay, ucOk, sayfaSimge, kutup, ALAN, AKIM } from "./_manyetikKuvvet.js";

export const fazlar = [
  { name: "coil", duration: 1.4 },
  { name: "inside", duration: 1.6 },
  { name: "outside", duration: 1.8 },
  { name: "rightHand", duration: 1.8 },
  { name: "reverse", duration: 1.8 },
  { name: "core", duration: 1.8 },
];

// ---------- Model (saf işlevler) ----------
/** Akım yönü işareti s: +1 → üst sıra ⊙, alt sıra ⊗ (içeride alan sağa, N sağda); −1 → ters. */
export function telIsaretleri(s) { return { ust: s > 0 ? 1 : -1, alt: s > 0 ? -1 : 1 }; }   // +1 ⊙, −1 ⊗
/** İçeride alanın yönü: +1 = sağa. (Üstte ⊙ olan telin altında alan sağa gider: saat yönünün tersi.) */
export function icAlanYonu(s) { return s > 0 ? 1 : -1; }
/** N kutbunun tarafı ("sag" | "sol"): alanın makaradan çıktığı uç. */
export function nKutbu(s) { return icAlanYonu(s) > 0 ? "sag" : "sol"; }
/** Sağ el kuralı: dört parmak sarımlarda akım yönünde (ön yarıda üstten alta ⇔ üst ⊙) kıvrılır; başparmak N'yi gösterir. */
export function basparmakYonu(s) { return icAlanYonu(s); }
/** Şematik demir çekirdek oranı (yalnızca ölçer çubuğu; gerçekte çok daha büyük): çekirdeksiz 1. */
export const CEKIRDEK_ORANI = 4;

export function durum(kare) {
  const rev = kare.ilerleme("reverse"), core = kare.ilerleme("core");
  const s = rev >= 0.5 ? -1 : 1;
  const dip = rev > 0 && rev < 1 ? Math.max(0, 1 - Math.abs(rev - 0.5) / 0.3) : 0;
  const cekirdek = yumusat(core);
  return { s, dip, cekirdek, alan: 1 + (CEKIRDEK_ORANI - 1) * cekirdek };
}

// ---------- Geometri ----------
const CY = 205, XL = 150, XR = 420, H = 44, XM = 285;
const TELX = [170, 216, 262, 308, 354, 400];

/** Alan çizgisinin çokgeni: |a| = eksenden içerideki uzaklık (a>0 yukarı), dönüş yüksekliği makaranın dışında. */
export function cizgiYolu(a, buyut = 1) {
  const yukari = a >= 0 ? -1 : 1, m = Math.abs(a);
  const yIc = CY + yukari * m;
  const yDis = CY + yukari * ((H + 18 + 92 * (1 - m / 32)) * buyut);
  const ex = 26 + 0.45 * Math.abs(yDis - yIc);
  const nokta = [];
  const N = 24;
  for (let i = 0; i <= N; i++) nokta.push([XL + (XR - XL) * i / N, yIc]);                                  // içeride sağa
  for (let i = 1; i <= N; i++) { const f = Math.PI * i / N; nokta.push([XR + ex * Math.sin(f), yIc + (yDis - yIc) * (1 - Math.cos(f)) / 2]); }
  for (let i = 1; i <= N; i++) nokta.push([XR - (XR - XL) * i / N, yDis]);                                 // dışarıda sola
  for (let i = 1; i < N; i++) { const f = Math.PI * i / N; nokta.push([XL - ex * Math.sin(f), yDis + (yIc - yDis) * (1 - Math.cos(f)) / 2]); }
  return { nokta, yIc, yDis };
}

const TEMEL = [0, 9, -9, 22, -22];
const CEKIRDEKLI = [4, -4, 13, -13, 18, -18, 27, -27];

function alanCizgisi(ctx, a, buyut, s, alfaIc, alfaDis) {
  const { nokta } = cizgiYolu(a, buyut), ac = s > 0 ? 0 : Math.PI;
  saydam(ctx, alfaIc, () => {
    cizgi(ctx, nokta.slice(0, 25), ALAN, 2.2);
    const p = nokta[7 + (Math.round(Math.abs(a)) % 9) * 2]; ucOk(ctx, p[0], p[1], ac, 12);
  });
  saydam(ctx, alfaDis, () => {
    cizgi(ctx, [...nokta.slice(24), nokta[0]], ALAN, 2.2);
    const p = nokta[24 + 24 + 6 + (Math.round(Math.abs(a)) % 9) * 2]; ucOk(ctx, p[0], p[1], ac + Math.PI, 12);
  });
}

/** Makara gövdesi: yandan silindir, uçlar elips (arka yay kesikli). */
function govde(ctx) {
  const x0 = XL - 6, x1 = XR + 6, r = H - 11, soluk = alfaRenk(TC.cizgi, 0.6);
  ctx.fillStyle = alfaRenk(TC.cizgi, 0.07); ctx.fillRect(x0, CY - r, x1 - x0, 2 * r);
  cizgi(ctx, [[x0, CY - r], [x1, CY - r]], soluk, 1.5); cizgi(ctx, [[x0, CY + r], [x1, CY + r]], soluk, 1.5);
  for (const x of [x0, x1]) {
    yay(ctx, x, CY, 10, r, Math.PI / 2, 1.5 * Math.PI, soluk, 1.5, x === x0 ? null : [4, 4]);
    yay(ctx, x, CY, 10, r, -Math.PI / 2, Math.PI / 2, soluk, 1.5, x === x1 ? null : [4, 4]);
  }
}
/** ⊙/⊗ arkasına zemin: çizgiler simgenin içinden geçmesin. */
function daireZemin(ctx, x, y, r, a) { saydam(ctx, a, () => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = TC.alt; ctx.fill(); }); }
/** Bir sarım: üst (⊙/⊗) noktadan alta; ön yarı düz (sağa şişkin), arka yarı kesikli. Ön yarıda akım oku: s > 0 → aşağı. */
function sarim(ctx, x, s, a) {
  saydam(ctx, a, () => {
    yay(ctx, x, CY, 12, H, Math.PI / 2, 1.5 * Math.PI, alfaRenk(TC.cizgi, 0.45), 1.8, [5, 5]);
    yay(ctx, x, CY, 12, H, -Math.PI / 2, Math.PI / 2, TC.cizgi, 3);
    const t = -0.42, px = x + 12 * Math.cos(t), py = CY + H * Math.sin(t);
    ucOk(ctx, px, py, s > 0 ? -Math.PI / 2 - 0.12 : Math.PI / 2 - 0.12, 13, AKIM);
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const d = durum(kare);
  const ic = yumusat(kare.ilerleme("inside")), dis = yumusat(kare.ilerleme("outside")), el = yumusat(kare.ilerleme("rightHand"));
  const s = d.s, cek = d.cekirdek;
  const kalan = 1 - 0.85 * d.dip;
  const telGorunum = (k) => yumusat(pencere(kare.ilerleme("coil"), k / 7, k / 7 + 0.35));
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  govde(ctx);
  // demir çekirdek
  saydam(ctx, cek, () => { taraliBlok(ctx, XL + 2, CY - 29, XR - XL - 4, 58); });
  TELX.forEach((x, k) => sarim(ctx, x, s, telGorunum(k)));

  // başlık / sağ üst ölçer
  const baslik = cek > 0.05 ? "Demir çekirdek" : "Makara kesiti";
  if (el * (1 - yumusat(kare.ilerleme("core"))) < 0.02) yazi(ctx, baslik, 16, 26, { ag: 700 });

  // alan çizgileri
  if (ic > 0.01) {
    for (const a of TEMEL) {
      if (a === 0) continue;
      alanCizgisi(ctx, a, 1 + 0.12 * cek, s, ic * kalan, dis * kalan);
    }
    // eksen (iç kısım her zaman; dış parçalar "outside" ile)
    saydam(ctx, ic * kalan, () => { cizgi(ctx, [[XL, CY], [XR, CY]], ALAN, 2.6); ucOk(ctx, XM + 30, CY, s > 0 ? 0 : Math.PI, 15); });
    saydam(ctx, dis * kalan, () => {
      for (const [a, b] of [[XL - 118, XL - 52], [XR + 52, XR + 118]]) { cizgi(ctx, [[a, CY], [b, CY]], ALAN, 2.6); ucOk(ctx, (a + b) / 2, CY, s > 0 ? 0 : Math.PI, 15); }
    });
    // ek çizgiler (çekirdek)
    for (const a of CEKIRDEKLI) alanCizgisi(ctx, a, 1.12, s, cek * ic * kalan, cek * dis * kalan);
  }
  saydam(ctx, ic, () => {
    etik(ctx, "*B*", 392, 26, { renk: ALAN });
    okCiz(ctx, 412, 26, 412 + 40 * d.alan, 26, ALAN, 5);
  });

  // teller
  const t = telIsaretleri(s);
  for (let k = 0; k < TELX.length; k++) {
    daireZemin(ctx, TELX[k], CY - H, 11, telGorunum(k)); sayfaSimge(ctx, TELX[k], CY - H, t.ust, { r: 11, a: telGorunum(k), renk: AKIM });
    daireZemin(ctx, TELX[k], CY + H, 11, telGorunum(k)); sayfaSimge(ctx, TELX[k], CY + H, t.alt, { r: 11, a: telGorunum(k), renk: AKIM });
  }

  // kutuplar
  if (dis > 0.01) {
    const sagN = s > 0;
    kutup(ctx, XR + 32, CY, sagN ? "N" : "S", { a: dis * kalan });
    kutup(ctx, XL - 32, CY, sagN ? "S" : "N", { a: dis * kalan });
  }

  // sağ el kuralı: kıvrılan parmaklar (elips) + başparmak
  const elGor = el * (1 - yumusat(kare.ilerleme("core")));
  saydam(ctx, elGor, () => {
    const rx = 17, ry = H + 24, ac = s > 0 ? 1 : -1; // ön yay: sağda; s>0 → aşağı
    yay(ctx, XM, CY, rx, ry, -Math.PI / 2, Math.PI / 2, AKIM, 5);
    yay(ctx, XM, CY, rx, ry, Math.PI / 2, 1.5 * Math.PI, alfaRenk(AKIM, 0.5), 4, [7, 6]);
    const tt = -0.8 * ac, vx = ac * -rx * Math.sin(tt), vy = ac * ry * Math.cos(tt);
    ucOk(ctx, XM + rx * Math.cos(tt), CY + ry * Math.sin(tt), Math.atan2(-vy, vx), 20, AKIM);
    okCiz(ctx, XM - 62 * ac, CY, XM + 62 * ac, CY, AKIM, 6);
    etik(ctx, "Dört parmak: akım", 16, 26, { hiza: "left", renk: AKIM });
    etik(ctx, "Başparmak: N kutbu", 16, 54, { hiza: "left", renk: AKIM });
  });

  // gösterge
  const lx = 292, ly = 376;
  sayfaSimge(ctx, lx - 150, ly, 1, { r: 9, renk: AKIM }); etik(ctx, "akım dışarı", lx - 134, ly, { hiza: "left" });
  sayfaSimge(ctx, lx + 28, ly, -1, { r: 9, renk: AKIM }); etik(ctx, "akım içeri", lx + 44, ly, { hiza: "left" });
  ctx.restore();
}

export const model = { durum, telIsaretleri, icAlanYonu, nKutbu, basparmakYonu, cizgiYolu };
