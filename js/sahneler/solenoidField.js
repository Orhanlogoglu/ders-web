// `solenoidField` sahnesi (11. sınıf Elektrik, Manyetik Alan): akım makarasının (bobin) alanı.
// Yalnızca web (Swift karşılığı yok). Kesit görünüşü, eksen yatay. Üst sıra ⊙ (akım okuyucuya), alt sıra ⊗ (içe):
// içeride alan sağa (N sağda). Akım ters çevrilince işaretler, alan yönü ve kutuplar yer değiştirir.
// Görünüş (Enerji ünitesi stili): makara gövdesi, sarımlar ve demir çekirdek 3B laboratuvarda (elektrik3d.js); alan çizgileri,
//   ⊙/⊗ işaretleri, kutup rozetleri, sağ el ve yazılar 2B üst katmanda. Sarımlar z = 0 düzlemini ⊙/⊗ noktalarında keser.
//   WebGL yoksa aynı sahne 2B çizilir.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, dikeyGrad, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, bobin } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const MOR = etema.alan, TURUNCU = etema.akim, TURUNCU_YAZI = etema.akimYazi, INK = etema.yazi, KIRMIZI = etema.kuzey, MAVI = etema.guney;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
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

function uc(ctx, x, y, aciMat, boy = 12, renk = MOR) {
  const dx = Math.cos(aciMat), dy = -Math.sin(aciMat);
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function noktaIsareti(ctx, x, y, r, tur, renk = INK) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill();
  ctx.lineWidth = 2.6; ctx.strokeStyle = renk; ctx.stroke();
  ctx.fillStyle = renk; ctx.lineCap = "round";
  if (tur > 0) { ctx.beginPath(); ctx.arc(x, y, r * 0.32, 0, 7); ctx.fill(); }
  else { const k = r * 0.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.stroke(); }
}
function kutupRozeti(ctx, x, y, ad, renk, alfa) {
  ctx.save(); ctx.globalAlpha *= alfa;
  ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fillStyle = renk; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  yazi(ctx, ad, x, y + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  ctx.restore();
}

function alanCizgisi(ctx, a, buyut, s, alfaIc, alfaDis, kalin = 3) {
  const { nokta } = cizgiYolu(a, buyut), ac = s > 0 ? 0 : Math.PI;
  ctx.save(); ctx.strokeStyle = MOR; ctx.lineWidth = kalin; ctx.lineJoin = "round";
  const parca = (bas, son, alfa) => {
    if (alfa < 0.01) return;
    ctx.globalAlpha = alfa; ctx.beginPath();
    for (let i = bas; i <= son; i++) (i === bas ? ctx.moveTo(nokta[i][0], nokta[i][1]) : ctx.lineTo(nokta[i][0], nokta[i][1]));
    ctx.stroke();
  };
  parca(0, 24, alfaIc); parca(24, nokta.length - 1, alfaDis); parca(nokta.length - 1, nokta.length - 1, 0);
  if (alfaIc > 0.01) { ctx.globalAlpha = alfaIc; const p = nokta[7 + (Math.round(Math.abs(a)) % 9) * 2]; uc(ctx, p[0], p[1], ac, 13); }
  if (alfaDis > 0.01) { ctx.globalAlpha = alfaDis; const p = nokta[24 + 24 + 6 + (Math.round(Math.abs(a)) % 9) * 2]; uc(ctx, p[0], p[1], ac + Math.PI, 13); }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  const ic = yumusat(kare.ilerleme("inside")), dis = yumusat(kare.ilerleme("outside")), el = yumusat(kare.ilerleme("rightHand"));
  const s = d.s, cek = d.cekirdek;
  const kalan = 1 - 0.85 * d.dip;
  const telGorunum = (k) => yumusat(pencere(kare.ilerleme("coil"), k / 7, k / 7 + 0.35));
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // 3B: saydam makara gövdesi, demir çekirdek ve bakır sarımlar (her sarım "coil" evresinde sırayla belirir)
  const boyutlu = lab?.ciz(ctx, g => {
    const govde = g.nesne("cam", XM, CY, 0, H - 11, XR - XL + 16, H - 11, 0xdfe7ec, 0.42, 0.6);
    govde.rotation.z = Math.PI / 2; govde.renderOrder = 4;
    if (cek > 0.01) g.sil(XM, CY, 0, 29, XR - XL - 4, R3.celik, cek, 0.6).rotation.z = Math.PI / 2;
    // (sarım 3B'de biraz erken tamamlanır: saydam bakır soluk görünmesin; ⊙/⊗ işaretleri eski zamanlamayla gelir)
    TELX.forEach((x, k) => bobin(g, x, CY, { eksen: "x", konumlar: [x], r: H, tel: 5,
      a: yumusat(pencere(kare.ilerleme("coil"), k / 7, k / 7 + 0.28)) }));
  });

  // başlık / sağ üst ölçer
  const baslik = cek > 0.05 ? "Demir çekirdek" : "Makara kesiti";
  if (el < 0.01 || cek > 0.5) yazi(ctx, baslik, 16, 26, { kalin: true, taban: "middle" });
  if (ic > 0.01) {
    ctx.save(); ctx.globalAlpha = ic;
    yazi(ctx, "B", 392, 26, { kalin: true, taban: "middle", renk: MOR });
    const L = 40 * d.alan;
    okCiz(ctx, 412, 26, 412 + L, 26, { renk: MOR, kalinlik: 9, hale: false });
    ctx.restore();
  }

  // makara gövdesi (2B yedek)
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, XL - 8, CY - H - 14, XR - XL + 16, 2 * (H + 14), 12);
    ctx.fillStyle = "rgba(231,233,236,0.55)"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = alfaRenk(INK, 0.35); ctx.stroke();
  }
  // demir çekirdek (2B yedek)
  if (!boyutlu && cek > 0.01) {
    ctx.save(); ctx.globalAlpha = cek;
    yuvarlakDikdortgen(ctx, XL + 2, CY - 29, XR - XL - 4, 58, 6);
    ctx.fillStyle = dikeyGrad(ctx, CY - 29, CY + 29, "#E3E6E9", "#9AA2AB"); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.stroke();
    ctx.restore();
  }

  // alan çizgileri
  if (ic > 0.01) {
    for (const a of TEMEL) {
      if (a === 0) continue;
      alanCizgisi(ctx, a, 1 + 0.12 * cek, s, ic * kalan, dis * kalan);
    }
    // eksen (iç kısım her zaman; dış parçalar "outside" ile)
    ctx.save(); ctx.globalAlpha = ic * kalan;
    ctx.strokeStyle = MOR; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(XL, CY); ctx.lineTo(XR, CY); ctx.stroke();
    uc(ctx, XM + 30, CY, s > 0 ? 0 : Math.PI, 16);
    ctx.restore();
    if (dis > 0.01) {
      ctx.save(); ctx.globalAlpha = dis * kalan; ctx.strokeStyle = MOR; ctx.lineWidth = 3.4;
      for (const [a, b] of [[XL - 118, XL - 24], [XR + 24, XR + 118]]) { ctx.beginPath(); ctx.moveTo(a, CY); ctx.lineTo(b, CY); ctx.stroke(); uc(ctx, (a + b) / 2, CY, s > 0 ? 0 : Math.PI, 16); }
      ctx.restore();
    }
    // ek çizgiler (çekirdek)
    for (const a of CEKIRDEKLI) alanCizgisi(ctx, a, 1.12, s, cek * ic * kalan, cek * dis * kalan);
  }

  // teller
  const t = telIsaretleri(s);
  for (let k = 0; k < TELX.length; k++) {
    ctx.save(); ctx.globalAlpha = telGorunum(k);
    noktaIsareti(ctx, TELX[k], CY - H, 10, t.ust);
    noktaIsareti(ctx, TELX[k], CY + H, 10, t.alt);
    ctx.restore();
  }

  // kutuplar
  if (dis > 0.01) {
    const sagN = s > 0;
    kutupRozeti(ctx, XR + 30, CY, sagN ? "N" : "S", sagN ? KIRMIZI : MAVI, dis * kalan);
    kutupRozeti(ctx, XL - 30, CY, sagN ? "S" : "N", sagN ? MAVI : KIRMIZI, dis * kalan);
  }

  // sağ el kuralı: kıvrılan parmaklar (elips) + başparmak
  const elGor = el * (1 - yumusat(kare.ilerleme("core")));
  if (elGor > 0.01) {
    ctx.save(); ctx.globalAlpha = elGor;
    const rx = 17, ry = H + 24, ac = s > 0 ? 1 : -1; // ön yay: sağda; s>0 → aşağı
    ctx.lineCap = "round"; ctx.lineWidth = 6; ctx.strokeStyle = TURUNCU;
    ctx.beginPath(); ctx.ellipse(XM, CY, rx, ry, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.setLineDash([7, 6]); ctx.globalAlpha = elGor * 0.45;
    ctx.beginPath(); ctx.ellipse(XM, CY, rx, ry, 0, Math.PI / 2, 1.5 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = elGor;
    const tt = -0.8 * ac, vx = ac * -rx * Math.sin(tt), vy = ac * ry * Math.cos(tt);
    uc(ctx, XM + rx * Math.cos(tt), CY + ry * Math.sin(tt), Math.atan2(-vy, vx), 20, TURUNCU);
    okCiz(ctx, XM - 62 * ac, CY, XM + 62 * ac, CY, { renk: TURUNCU, kalinlik: 8 });
    ctx.globalAlpha = elGor;
    yazi(ctx, "Dört parmak: akım", 16, 26, { kalin: true, taban: "middle", renk: TURUNCU_YAZI });
    yazi(ctx, "Başparmak: N kutbu", 16, 52, { kalin: true, taban: "middle", renk: TURUNCU_YAZI });
    ctx.restore();
  }

  // gösterge
  ctx.save();
  const lx = 292, ly = 374;
  noktaIsareti(ctx, lx - 150, ly, 9, 1); yazi(ctx, "akım dışarı", lx - 134, ly, { taban: "middle" });
  noktaIsareti(ctx, lx + 28, ly, 9, -1); yazi(ctx, "akım içeri", lx + 44, ly, { taban: "middle" });
  ctx.restore();
  ctx.restore();
}

export const model = { durum, telIsaretleri, icAlanYonu, nKutbu, basparmakYonu, cizgiYolu };
