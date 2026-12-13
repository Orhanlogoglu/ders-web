// `powerGridLoss` sahnesi (11. sınıf Elektrik: Transformatörler; program içi): santralden eve iletim, aynı enerjiyi iki yoldan gönderme.
// Yalnızca web (Swift karşılığı yok). Üst yarı A yolu (düşük gerilim, büyük akım, tel ısınır); alt yarı B yolu (yükseltici trafo,
// yüksek gerilim, küçük akım, tel soğuk; şehirde alçaltıcı trafolar).
// Model (göreli, sayı yazılmaz): aynı güç P = V·I ⇒ V ne kadar büyükse I o kadar küçüktür. Teldeki ısı kaybı akım büyüdükçe çok hızlı
// artar (P_kayıp = I²R). Çizimde akım kalınlığı (görsel) A: 8, B: 2 (4 kat küçük) ⇒ kayıp çubuğu A: 16, B: 1 (16 kat az); metinde sayı yok.
// Kademeli alçaltma: yüksek gerilim → trafo merkezi (yüksek) → mahalle trafosu → ev (220 V). Akım kalınlığı 2 → 4 → 8 (gerilim düştükçe akım büyür).
// Görünüş (Enerji ünitesi stili): santraller, evler (duvar, çatı, ışıklı pencereler), teller (A teli ısındıkça kızarır) ve trafolar
//   (katmanlı çekirdek, sarımlar) 3B laboratuvarda (elektrik3d.js); enerji paketleri, akım okları, ısı dalgaları, tel parıltıları,
//   şimşek simgesi, kayıp çubukları ve etiketler 2B. WebGL yoksa aynı çizim 2B.
import { yumusat, alfaRenk, pencere, etiket as etiketHam, sinirla, karistir } from "../anim/cizim.js";
import { etema, kablo as kablo3, cekirdek as cekirdek3, bobin as bobin3, prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const INK = etema.yazi, TURUNCU = etema.akim, ISI = etema.sicak, KOR = "#E8431A", TEL = "#8C949E";
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const YA = 88, YB = 288;                // şerit eksenleri
const PX = 32, X_TEL0 = 54;             // santral merkezi, telin başı
const X_ST = 135;                       // yükseltici trafo
const X_MERKEZ = 300, X_MAHALLE = 400, X_EV = 540;
const BAS_X = 110, BAR_A = 336, BAR_B = 21;

function kapsa(ctx, alfa, f) { if (!(alfa > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }
function tel(ctx, pts, renk, lw) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
/** Yatay akım oku (sağa); kalınlık k = akım büyüklüğü. */
function akimOku(ctx, cx, cy, k, alfa) {
  kapsa(ctx, alfa, () => {
    const L = 34, h = 11 + k * 0.5, yari = 5 + k * 0.9, x0 = cx - L / 2, x1 = cx + L / 2, bx = x1 - h;
    const yol = () => { ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(bx, cy - yari); ctx.lineTo(bx, cy + yari); ctx.closePath(); };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k + 5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    yol(); ctx.lineWidth = 5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k; ctx.strokeStyle = TURUNCU; ctx.stroke();
    yol(); ctx.fillStyle = TURUNCU; ctx.fill();
  });
}
/** Bir tel parçasında akan oklar: [xa, xb], aralık S, hız sp (px/sn), zaman t. */
function akis(ctx, xa, xb, y, k, S, alfa, t) {
  const uz = xb - xa, n = Math.max(1, Math.floor(uz / S)), aralik = uz / n;
  for (let j = 0; j < n; j++) {
    const p = (((j * aralik + t * 45) % uz) + uz) % uz;
    akimOku(ctx, xa + p, y, k, alfa * sinirla(Math.min(p, uz - p) / 8));
  }
}
function santral(ctx, cy, boyutlu) {
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
  if (!boyutlu) {
    for (const [x, y, w, h] of [[14, cy - 32, 10, 20], [34, cy - 26, 10, 14]]) { ctx.fillStyle = "#7D858F"; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); }
    ctx.fillStyle = "#B7BEC6"; ctx.fillRect(8, cy - 14, 44, 28); ctx.strokeRect(8, cy - 14, 44, 28);
  }
  ctx.beginPath(); ctx.moveTo(33, cy - 10); ctx.lineTo(25, cy + 2); ctx.lineTo(31, cy + 2); ctx.lineTo(27, cy + 11); ctx.lineTo(39, cy - 2); ctx.lineTo(33, cy - 2); ctx.closePath();
  ctx.fillStyle = "#F5B800"; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
}
function ev(ctx, cx, cy, yanik, boyutlu) {
  if (boyutlu) return;
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
  ctx.fillStyle = "#EDE3D0"; ctx.fillRect(cx - 18, cy - 8, 36, 24); ctx.strokeRect(cx - 18, cy - 8, 36, 24);
  ctx.beginPath(); ctx.moveTo(cx - 25, cy - 8); ctx.lineTo(cx, cy - 28); ctx.lineTo(cx + 25, cy - 8); ctx.closePath(); ctx.fillStyle = "#B5503A"; ctx.fill(); ctx.stroke();
  ctx.fillStyle = yanik > 0.5 ? "#FFD84A" : "#C9CED4"; ctx.fillRect(cx - 12, cy - 1, 10, 9); ctx.fillRect(cx + 3, cy - 1, 10, 9);
}
/** Trafo simgesi: sol/sağ bobin sarım sayıları (az–çok ⇒ yükseltici ya da alçaltıcı). */
function trafo(ctx, cx, cy, nSol, nSag, alfa) {
  kapsa(ctx, alfa, () => {
    const x0 = cx - 22, y0 = cy - 26;
    ctx.beginPath(); ctx.rect(x0, y0, 44, 52); ctx.rect(x0 + 12, y0 + 12, 20, 28);
    ctx.fillStyle = "#C9CED4"; ctx.fill("evenodd"); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    for (const [xl, n] of [[x0, nSol], [x0 + 32, nSag]]) for (let i = 0; i < n; i++) {
      const y = cy + (i - (n - 1) / 2) * 5.2;
      ctx.beginPath(); ctx.moveTo(xl - 3, y); ctx.lineTo(xl + 15, y); ctx.lineWidth = 3.5; ctx.strokeStyle = "#B8703A"; ctx.lineCap = "round"; ctx.stroke();
    }
  });
}
function oluk(ctx, x, y, dx, dy) {  // basit ok ucu
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx * 12 - dy * 6, y - dy * 12 + dx * 6); ctx.lineTo(x - dx * 12 + dy * 6, y - dy * 12 - dx * 6); ctx.closePath(); ctx.fillStyle = INK; ctx.fill();
}
function isiDalgalari(ctx, h, t) {
  kapsa(ctx, h, () => {
    ctx.lineWidth = 3; ctx.strokeStyle = alfaRenk(ISI, 0.85); ctx.lineCap = "round";
    for (let x = 100; x <= 460; x += 40) {
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const yy = 74 - i * 1.6, xx = x + 3.5 * Math.sin(i * 0.9 + t * 3 + x * 0.1); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
    }
  });
}

// ---------- 3B cisimler ----------
const tamRenk = (a, b, t) => {
  const k = (c, s) => (c >> s) & 255;
  return [16, 8, 0].reduce((r, s) => r | (Math.round(karistir(k(a, s), k(b, s), t)) << s), 0);
};
function santral3(g, cy) {
  g.kutu(19, cy - 22, -4, 10, 20, 10, 0x7d858f, 1, .3);
  g.kutu(39, cy - 19, -4, 10, 14, 10, 0x7d858f, 1, .3);
  g.kutu(30, cy, 0, 44, 28, 26, 0xb7bec6, 1, .3);
}
function ev3(g, cx, cy, yanik) {
  g.kutu(cx, cy + 4, 0, 36, 24, 26, 0xede3d0, 1, .2);
  prizma(g, cx, cy, [[-25, -8], [0, -28], [25, -8]], 32, 0xb5503a, { z: 0, parlak: .3, ad: "catiPgl" });
  for (const dx of [-7, 8]) {
    const p = g.kutu(cx + dx, cy + 3.5, 13.5, 10, 9, 1.5, yanik > 0.5 ? 0xffd84a : 0xc9ced4, 1, .5);
    if (yanik > 0.5) p.material.emissive.set(0xffb300).multiplyScalar(.5);
  }
}
function trafo3(g, cx, cy, nSol, nSag, a) {
  if (!(a > 0.005)) return;
  a = sinirla(a);
  cekirdek3(g, cx - 22, cy - 26, cx + 22, cy + 26, 12, 12, { derinlik: 16, a, kat: 4 });
  for (const [x, n] of [[cx - 16, nSol], [cx + 16, nSag]]) bobin3(g, x, cy, { eksen: "y", n, aralik: 5.2, r: 10, rz: 11, tel: 1.6, a });
}

// ---------- Ana çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const il = (ad) => kare.ilerleme(ad);
  const t = ortam ?? 0;
  const ilk = il("distance"), b = il("lowVoltage"), c = il("highVoltage"), d = il("stepDown"), e = il("compare");
  const isi = yumusat(pencere(b, 0.1, 0.8));
  const ayn = 1 - pencere(b, 0, 0.2);                  // (a) enerji paketleri ve "aynı enerji" etiketi
  const m1 = yumusat(pencere(d, 0.0, 0.25)), m2 = yumusat(pencere(d, 0.35, 0.6));
  const kb = kalinliklarB(m1, m2);

  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  // ayırıcı
  ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(8, 190); ctx.lineTo(577, 190); ctx.lineWidth = 2; ctx.strokeStyle = etema.kalin; ctx.stroke(); ctx.setLineDash([]);

  // teller (parıltılar 2B, tel gövdesi 3B ya da 2B)
  const yanikB = kare.basladi("highVoltage") ? 1 : 0;
  kapsa(ctx, pencere(c, 0, 0.4), () => tel(ctx, [[X_ST + 22, YB], [515, YB]], "rgba(127,184,230,0.45)", 13));
  kapsa(ctx, isi, () => {
    for (const [lw, a] of [[30, 0.1], [20, 0.18], [12, 0.3]]) tel(ctx, [[X_TEL0, YA], [515, YA]], alfaRenk(KOR, a), lw);
  });
  const boyutlu = lab?.ciz(ctx, g => {
    kablo3(g, [[X_TEL0, YB], [515, YB]], { r: 3, renk: 0x8c949e, z: -4, parlak: .5 });
    kablo3(g, [[X_TEL0, YA], [515, YA]], { r: 3, renk: tamRenk(0x8c949e, 0xe8431a, isi), z: -4, parlak: .5 });
    santral3(g, YA); santral3(g, YB);
    ev3(g, X_EV, YA, b); ev3(g, X_EV, YB, yanikB);
    trafo3(g, X_ST, YB, 3, 6, pencere(c, 0, 0.25));
    trafo3(g, X_MERKEZ, YB, 6, 4, m1);
    trafo3(g, X_MAHALLE, YB, 4, 2, pencere(d, 0.35, 0.6));
  });
  if (!boyutlu) {
    tel(ctx, [[X_TEL0, YB], [515, YB]], TEL, 6);
    tel(ctx, [[X_TEL0, YA], [515, YA]], isi > 0 ? `rgb(${Math.round(140 + 92 * isi)},${Math.round(148 - 81 * isi)},${Math.round(158 - 132 * isi)})` : TEL, 6);
  }

  // santraller ve evler
  santral(ctx, YA, boyutlu); santral(ctx, YB, boyutlu);
  ev(ctx, X_EV, YA, b, boyutlu); ev(ctx, X_EV, YB, yanikB, boyutlu);

  // (a) enerji paketleri
  kapsa(ctx, ayn, () => {
    for (const y of [YA, YB]) for (let j = 0; j < 4; j++) {
      const x = X_TEL0 + 12 + ((j * 113 + t * 60) % 452);
      ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fillStyle = "#F5B800"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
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
  if (!boyutlu) {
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
    tel(ctx, [[292 - 248 * p, y], [292 + 248 * p, y]], INK, 3);
    oluk(ctx, 292 + 248 * p, y, 1, 0); oluk(ctx, 292 - 248 * p, y, -1, 0);
  });
  etiket(ctx, "yüzlerce km", 292, 190, { opaklik: pencere(ilk, 0.3, 0.6) });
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
      ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(BAS_X, y - 9, Math.max(2, uz * p), 18);
    }
  });
  etiket(ctx, "kayıp", 50, 155, { opaklik: pencere(e, 0, 0.2), renk: ISI });
  etiket(ctx, "kayıp", 50, 364, { opaklik: pencere(e, 0, 0.2), renk: ISI });
}
