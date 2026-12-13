// `transformerUses` sahnesi (11. sınıf Elektrik: Transformatörler; program içi): transformatörün kullanım alanları.
// Yalnızca web (Swift karşılığı yok). 2×3 kart ızgarası; her evre bir kartı kurar, önceki kartlar kalır:
//   iletim (özet), şarj aleti/adaptör (alçaltıcı + doğrultucu), kaynak makinesi (alçaltıcı, çok büyük akım, kıvılcım),
//   mikrodalga fırın (yükseltici), indüksiyonlu şarj (değişen akı, transformatör ilkesi), özet.
// Göreli gösterim (sayı hesabı yok): her kartta gerilim dikey çubuk yüksekliği, akım ok kalınlığı. İdeal ilke: V·I sabit ⇒
//   gerilim büyüyünce akım küçülür. Sarım sayısı çekirdekte görünür (ikincil çok ⇒ yükseltici).
//   220 V (ev gerilimi) çubuğu 30 px; şarj aleti ve kaynak makinesinin çıkışı 8 px (≈ on volt), mikrodalga çıkışı 64 px (birkaç bin volt, ölçekli değil).
//   Akım: şarj aleti 3 → 7, kaynak makinesi 5 → 13, mikrodalga 7 → 3 (gerilim ↓ akım ↑, gerilim ↑ akım ↓).
// Görünüş (Enerji ünitesi stili): kartlardaki transformatörler (katmanlı çekirdek, sarımlar), bağlantı telleri, doğrultucu kutusu,
//   kaynak parçası, şarj tabanı, telefon ve iki bobin 3B laboratuvarda (elektrik3d.js; kartın kendi koordinatından ekrana
//   çevrilir, kart belirdikçe saydamlığı izler); kart zeminleri, gerilim çubukları, akım okları, kıvılcım, akı okları ve yazılar 2B.
//   WebGL yoksa aynı çizim 2B.
import { yazi as yaziHam, yumusat, alfaRenk, pencere, yuvarlakDikdortgen, sinirla, karistir } from "../anim/cizim.js";
import { etema, R3, kablo as kablo3, cekirdek as cekirdek3, bobin as bobin3, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "transmission", duration: 4.5 },
  { name: "charger", duration: 4.5 },
  { name: "welder", duration: 5.0 },
  { name: "microwave", duration: 4.5 },
  { name: "inductionCharge", duration: 5.0 },
  { name: "summary", duration: 4.0 },
];

// ---------- Model (saf işlevler) ----------
/** Kartlardaki göreli değerler: gerilim çubuğu (px), akım kalınlığı, çekirdekteki sarım sayıları. */
export const KARTLAR = {
  charger: { v1: 30, v2: 8, k1: 3, k2: 7, n1: 9, n2: 3, tur: "alçaltıcı" },
  welder: { v1: 30, v2: 8, k1: 5, k2: 13, n1: 8, n2: 2, tur: "alçaltıcı" },
  microwave: { v1: 30, v2: 64, k1: 7, k2: 3, n1: 3, n2: 9, tur: "yükseltici" },
};
/** Enerji korunumu (ideal): gerilim çubuğu ile akım kalınlığı ters yönde değişir. */
export const tersYonlu = (k) => (k.v2 - k.v1) * (k.k2 - k.k1) < 0;
/** İlerleme penceresi 0…1. */
export const asama = (p, a, b) => yumusat(pencere(p, a, b));

// ---------- Geometri ve renk ----------
const INK = etema.yazi, TURUNCU = etema.akim, MOR = etema.mor, BAKIR = "#B8703A", YESIL = etema.yesil, KOR = "#E8431A";
const ALCALTICI = etema.akimYazi, IKINCIL = etema.ikincil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
let BOY = false;                       // bu karede cisimler 3B çizildi mi (2B gövdeler atlanır)
const KW = 282.5, KH = 122, GAP = 8, MARJ = 6;
const konum = (i) => ({ x: MARJ + (i % 2) * (KW + GAP), y: MARJ + Math.floor(i / 2) * (KH + GAP) });
const CORE = { x0: 80, x1: 152, y0: 42, y1: 110, kol: 18 };

function kapsa(ctx, alfa, f) { if (!(alfa > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }
function tel(ctx, pts, renk, lw) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
/** Yatay akım oku: kalınlık k; uzunluk kalınlıkla biraz büyür. */
function akimOku(ctx, cx, cy, k, alfa) {
  kapsa(ctx, alfa, () => {
    const L = 24 + k, h = 8 + k * 0.5, yari = 4 + k * 0.8, x0 = cx - L / 2, x1 = cx + L / 2, bx = x1 - h;
    const yol = () => { ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(bx, cy - yari); ctx.lineTo(bx, cy + yari); ctx.closePath(); };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k + 4; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    yol(); ctx.lineWidth = 4; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k; ctx.strokeStyle = TURUNCU; ctx.stroke();
    yol(); ctx.fillStyle = TURUNCU; ctx.fill();
  });
}
/** Akım oku: [xa, xb] ortasında sabit; hareket varsa hafifçe nabız atar (t null ⇒ sabit). */
function akis(ctx, xa, xb, y, k, alfa, t) {
  akimOku(ctx, (xa + xb) / 2, y, k, alfa * (t === null ? 1 : 0.8 + 0.2 * Math.sin(t * 5)));
}
/** Kart: zemin ve başlık (ic yoksa) ya da yalnızca içerik (ic verilirse); ikisi ayrı geçişte çizilir, araya 3B cisimler girer. */
function kart(ctx, i, baslik, alfa, ic) {
  const { x, y } = konum(i);
  kapsa(ctx, alfa, () => {
    ctx.save(); ctx.translate(x, y);
    if (!ic) {
      yuvarlakDikdortgen(ctx, 0, 0, KW, KH, 12); ctx.fillStyle = "rgba(255,255,255,0.86)"; ctx.fill(); ctx.strokeStyle = etema.kalin; ctx.lineWidth = 1.5; ctx.stroke();
      yazi(ctx, baslik, 12, 19, { boyut: 20, kalin: true, taban: "middle" });
    } else ic();
    ctx.restore();
  });
}
/** Gövde teli: 3B çizildiyse 2B'de atlanır. */
function govdeTel(ctx, pts, renk, lw) { if (!BOY) tel(ctx, pts, renk, lw); }
function pill(ctx, metin, renk, alfa) {
  kapsa(ctx, alfa, () => {
    ctx.font = "bold 20px system-ui, sans-serif"; const g = ctx.measureText(metin).width + 14;
    yuvarlakDikdortgen(ctx, KW - 10 - g, 6, g, 28, 14); ctx.fillStyle = alfaRenk(renk, 0.14); ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 1.5; ctx.stroke();
    yazi(ctx, metin, KW - 10 - g / 2, 20, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk });
  });
}
/** Dikey gerilim çubuğu: tabanı y = 110, yüksekliği h. */
function cubuk(ctx, x, h, alfa) {
  kapsa(ctx, alfa, () => {
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x - 8, 110 - h - 3, 16, h + 6);
    ctx.fillStyle = MOR; ctx.fillRect(x - 5, 110 - h, 10, h);
    ctx.fillStyle = INK; ctx.fillRect(x - 9, 109, 18, 2.5);
  });
}
/** Küçük transformatör: çekirdek + n1 / n2 sarım. Koordinatlar kartın yerelinde; ox, oy ve ölçek s. */
function miniTrafo(ctx, ox, oy, s, n1, n2, kalin = 3) {
  if (BOY) return;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
  const { x0, x1, y0, y1, kol } = CORE;
  ctx.translate(-x0, -y0);
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.rect(x0 + kol, y0 + kol, x1 - x0 - 2 * kol, y1 - y0 - 2 * kol);
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#E3E6E9"); g.addColorStop(1, "#9AA2AB");
  ctx.fillStyle = g; ctx.fill("evenodd"); ctx.lineWidth = 1.5 / s; ctx.strokeStyle = "#6E7681"; ctx.stroke();
  const bobin = (xa, xb, n, lw) => {
    const top = y0 + 4, alt = y1 - 4, pitch = (alt - top) / Math.max(n, 1);
    for (let i = 0; i < n; i++) {
      const yy = top + (i + 0.5) * pitch;
      ctx.beginPath(); ctx.moveTo(xa - 6, yy + 3); ctx.lineTo(xb + 6, yy - 3); ctx.lineWidth = lw + 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xa - 6, yy + 3); ctx.lineTo(xb + 6, yy - 3); ctx.lineWidth = lw; ctx.strokeStyle = BAKIR; ctx.stroke();
    }
  };
  bobin(x0, x0 + kol, n1, Math.min(kalin, 52 / Math.max(n1, 1) * 0.55));
  bobin(x1 - kol, x1, n2, Math.min(kalin * (n2 <= 2 ? 2.2 : 1), 52 / Math.max(n2, 1) * 0.55 * (n2 <= 2 ? 2 : 1)));
  ctx.restore();
}

/** Standart "trafo kartı": girişte 220 V çubuğu ve akım oku, çekirdek, çıkışta çubuk ve ok; kendi ilerlemesi p. */
function trafoKarti(ctx, k, p, t, ekstra) {
  const aCub = asama(p, 0.15, 0.45), aOk = asama(p, 0.4, 0.7), aEtiket = asama(p, 0.65, 0.9);
  govdeTel(ctx, [[34, 76], [74, 76]], INK, 3); govdeTel(ctx, [[158, 76], [262, 76]], INK, 3);
  miniTrafo(ctx, CORE.x0, CORE.y0, 1, k.n1, k.n2);
  cubuk(ctx, 24, karistir(0, k.v1, aCub), 1);
  cubuk(ctx, 268, karistir(0, k.v2, aCub), 1);
  akis(ctx, 40, 72, 62, k.k1, aOk, t);
  akis(ctx, 162, 200, 62, k.k2, aOk, t);
  pill(ctx, k.tur, k.tur === "yükseltici" ? YESIL : ALCALTICI, aEtiket);
  ekstra?.(aOk, aEtiket);
}

// ---------- 3B cisimler (ekran koordinatı = kart konumu + kart içi koordinat) ----------
function miniTrafo3(g, kx, ky, ox, oy, s, n1, n2, a, kalin = 3) {
  const { x0, x1, y0, y1, kol } = CORE, X = (lx) => kx + ox + (lx - x0) * s, Y = (ly) => ky + oy + (ly - y0) * s;
  cekirdek3(g, X(x0), Y(y0), X(x1), Y(y1), kol * s, kol * s, { derinlik: 22 * s, a, kat: 4 * s });
  for (const [lx, n] of [[x0 + kol / 2, n1], [x1 - kol / 2, n2]]) {
    const top = y0 + 4, alt = y1 - 4, ara = (alt - top) / Math.max(n, 1), kal = n <= 2 ? kalin * 1.6 : Math.min(kalin, ara * 0.5) * 0.75;
    bobin3(g, X(lx), Y((top + alt) / 2), { eksen: "y", n, aralik: ara * s, r: (kol / 2 + 4) * s, rz: 14 * s, tel: Math.max(1, kal * s), a });
  }
}
function cisimler3(g, gir, p) {
  const k = (i) => konum(i), kab = (i, pts, a) => kablo3(g, pts.map(([x, y]) => [k(i).x + x, k(i).y + y]), { r: 1.6, a });
  // 0: iletim
  let a = gir("transmission"), { x, y } = k(0);
  if (a > 0.005) {
    miniTrafo3(g, x, y, 18, 54, 0.6, 2, 7, a, 2.5); miniTrafo3(g, x, y, 226, 54, 0.6, 7, 2, a, 2.5);
    kab(0, [[61, 74], [226, 74]], a);
  }
  // 1–3: trafo kartları
  for (const [i, ad] of [[1, "charger"], [2, "welder"], [3, "microwave"]]) {
    a = gir(ad); if (!(a > 0.005)) continue;
    ({ x, y } = k(i));
    const kk = KARTLAR[ad], aEt = asama(p(ad), 0.65, 0.9);
    kab(i, [[34, 76], [74, 76]], a); kab(i, [[158, 76], [262, 76]], a);
    miniTrafo3(g, x, y, CORE.x0, CORE.y0, 1, kk.n1, kk.n2, a);
    if (ad === "charger" && aEt > 0.005) yuvarlakKutu(g, x + 234, y + 77, 40, 26, 6, 16, 0xe9edf0, { a: a * aEt, z: 2, parlak: .3 });
    if (ad === "welder" && aEt > 0.005) {
      g.kutu(x + 236, y + 95, 0, 44, 10, 26, 0x9aa2ab, a * aEt, .7);
      kab(2, [[236, 76], [236, 82]], a * aEt);
    }
  }
  // 4: indüksiyonlu şarj: taban, telefon, iki bobin
  a = gir("inductionCharge");
  if (a > 0.005) {
    ({ x, y } = k(4));
    yuvarlakKutu(g, x + 82, y + 102, 120, 20, 6, 30, 0xd9dde2, { a, parlak: .3 });
    yuvarlakKutu(g, x + 82, y + 52, 88, 28, 7, 30, 0xf2f4f6, { a, parlak: .4 });
    for (const yy of [74, 100]) bobin3(g, x + 82, y + yy, { eksen: "y", n: 1, r: 34, rz: 20, tel: 1.8, a });
  }
}

// ---------- Sahne ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const t = ortam ?? null;
  const p = (ad) => kare.ilerleme(ad);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  const gir = (ad) => (kare.basladi(ad) ? asama(Math.min(p(ad), 1), 0, 0.15) : 0);
  const BASLIK = [["Elektrik iletimi", "transmission"], ["Şarj aleti", "charger"], ["Kaynak makinesi", "welder"], ["Mikrodalga fırın", "microwave"], ["İndüksiyonlu şarj", "inductionCharge"], ["Özet", "summary"]];
  BASLIK.forEach(([b, ad], i) => kart(ctx, i, b, gir(ad)));
  BOY = !!lab?.ciz(ctx, g => cisimler3(g, gir, p));

  // 0: elektrik iletimi (özet kartı)
  kart(ctx, 0, "Elektrik iletimi", gir("transmission"), () => {
    const q = p("transmission"), aCub = asama(q, 0.15, 0.45), aOk = asama(q, 0.4, 0.7), aEt = asama(q, 0.65, 0.95);
    miniTrafo(ctx, 18, 54, 0.6, 2, 7, 2.5); miniTrafo(ctx, 226, 54, 0.6, 7, 2, 2.5);
    govdeTel(ctx, [[61, 74], [226, 74]], INK, 2.5);
    akis(ctx, 70, 216, 62, 2, aOk, t);
    kapsa(ctx, aEt, () => {
      yazi(ctx, "yükseltici", 12, 44, { boyut: 20, kalin: true, taban: "middle", renk: YESIL });
      yazi(ctx, "alçaltıcı", 270, 44, { boyut: 20, kalin: true, hiza: "right", taban: "middle", renk: ALCALTICI });
    });
    kapsa(ctx, aCub, () => yazi(ctx, "yüksek gerilim, küçük akım", 141, 108, { boyut: 20, hiza: "center", taban: "middle", renk: IKINCIL }));
  });

  // 1: şarj aleti / adaptör
  kart(ctx, 1, "Şarj aleti", gir("charger"), () => {
    const q = p("charger");
    trafoKarti(ctx, KARTLAR.charger, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => {
        if (!BOY) { yuvarlakDikdortgen(ctx, 214, 64, 40, 26, 6); ctx.fillStyle = "#F5F6F7"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); }
        yazi(ctx, "DC", 234, 78, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: INK });
      });
    });
  });

  // 2: kaynak makinesi
  kart(ctx, 2, "Kaynak makinesi", gir("welder"), () => {
    const q = p("welder");
    trafoKarti(ctx, KARTLAR.welder, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => {
        if (!BOY) { ctx.fillStyle = "#9AA2AB"; ctx.fillRect(214, 90, 44, 10); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(214, 90, 44, 10); }
        const f = t === null ? 1 : 0.65 + 0.35 * Math.sin(t * 17);
        const g = ctx.createRadialGradient(236, 86, 1, 236, 86, 14 * f); g.addColorStop(0, "rgba(255,230,120,0.95)"); g.addColorStop(1, "rgba(255,150,40,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(236, 86, 14 * f, 0, 7); ctx.fill();
        ctx.strokeStyle = KOR; ctx.lineWidth = 2;
        for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2 + (t === null ? 0.4 : t * 3), r = 10 + 7 * f; ctx.beginPath(); ctx.moveTo(236 + Math.cos(a) * 6, 86 + Math.sin(a) * 6); ctx.lineTo(236 + Math.cos(a) * r, 86 + Math.sin(a) * r); ctx.stroke(); }
        ctx.fillStyle = "#FFE680"; ctx.beginPath(); ctx.arc(236, 86, 4, 0, 7); ctx.fill();
        govdeTel(ctx, [[236, 76], [236, 82]], INK, 3);
      });
    });
  });

  // 3: mikrodalga fırın
  kart(ctx, 3, "Mikrodalga fırın", gir("microwave"), () => {
    const q = p("microwave");
    trafoKarti(ctx, KARTLAR.microwave, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => yazi(ctx, "birkaç bin V", 257, 100, { boyut: 20, hiza: "right", taban: "middle", renk: MOR }));
    });
  });

  // 4: indüksiyonlu şarj
  kart(ctx, 4, "İndüksiyonlu şarj", gir("inductionCharge"), () => {
    const q = p("inductionCharge"), aEt = asama(q, 0.2, 0.5), aMet = asama(q, 0.55, 0.9);
    if (!BOY) {
      ctx.fillStyle = "#D9DDE2"; yuvarlakDikdortgen(ctx, 22, 92, 120, 20, 6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = BAKIR; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(82, 100, 34, 5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#F5F6F7"; yuvarlakDikdortgen(ctx, 38, 38, 88, 28, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = BAKIR; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(82, 74, 34, 5, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = YESIL; ctx.fillRect(48, 47, 22, 10); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(48, 47, 22, 10);
    kapsa(ctx, aEt, () => {
      const s = t === null ? 1 : Math.sin(t * 2.6), yon = s >= 0 ? -1 : 1, al = t === null ? 1 : 0.3 + 0.7 * Math.abs(s);
      ctx.globalAlpha *= al;
      for (const x of [58, 82, 106]) {
        const yukari = yon < 0, ucY = yukari ? 78 : 96, tabanY = yukari ? 86 : 88, kuyrukY = yukari ? 96 : 78;
        tel(ctx, [[x, kuyrukY], [x, tabanY]], MOR, 3);
        ctx.beginPath(); ctx.moveTo(x, ucY); ctx.lineTo(x - 6, tabanY); ctx.lineTo(x + 6, tabanY); ctx.closePath(); ctx.fillStyle = MOR; ctx.fill();
      }
    });
    kapsa(ctx, aMet, () => {
      yazi(ctx, "değişen akı", 148, 58, { boyut: 20, kalin: true, taban: "middle", renk: MOR });
      yazi(ctx, "gerilim doğurur", 148, 88, { boyut: 20, taban: "middle", renk: IKINCIL });
    });
  });

  // 5: özet
  kart(ctx, 5, "Özet", gir("summary"), () => {
    const q = p("summary"), a1 = asama(q, 0.1, 0.4), a2 = asama(q, 0.35, 0.65), a3 = asama(q, 0.6, 0.9);
    kapsa(ctx, a1, () => yazi(ctx, "yükseltici:  V ↑   I ↓", 14, 50, { boyut: 20, kalin: true, taban: "middle", renk: YESIL }));
    kapsa(ctx, a2, () => yazi(ctx, "alçaltıcı:  V ↓   I ↑", 14, 80, { boyut: 20, kalin: true, taban: "middle", renk: ALCALTICI }));
    kapsa(ctx, a3, () => yazi(ctx, "doğru akımda çalışmaz", 14, 108, { boyut: 20, taban: "middle", renk: IKINCIL }));
  });
  ctx.restore();
  void alan; void w; void h; void baslangic;
}
