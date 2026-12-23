// `transformerUses` sahnesi (11. sınıf Elektrik: Transformatörler; program içi): transformatörün kullanım alanları.
// Yalnızca web (Swift karşılığı yok). 2×3 kart ızgarası; her evre bir kartı kurar, önceki kartlar kalır:
//   iletim (özet), şarj aleti/adaptör (alçaltıcı + doğrultucu), kaynak makinesi (alçaltıcı, çok büyük akım, kıvılcım),
//   mikrodalga fırın (yükseltici), indüksiyonlu şarj (değişen akı, transformatör ilkesi), özet.
// Göreli gösterim (sayı hesabı yok): her kartta gerilim dikey çubuk yüksekliği, akım ok kalınlığı. İdeal ilke: V·I sabit ⇒
//   gerilim büyüyünce akım küçülür. Sarım sayısı çekirdekte görünür (ikincil çok ⇒ yükseltici).
//   220 V (ev gerilimi) çubuğu 30 px; şarj aleti ve kaynak makinesinin çıkışı 8 px (≈ on volt), mikrodalga çıkışı 64 px (birkaç bin volt, ölçekli değil).
//   Akım: şarj aleti 3 → 7, kaynak makinesi 5 → 13, mikrodalga 7 → 3 (gerilim ↓ akım ↑, gerilim ↑ akım ↓).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { yumusat, alfaRenk, pencere, yuvarlakDikdortgen, sinirla, karistir } from "../anim/cizim.js";
import { TC, pano, tebesirCiz } from "../anim/teknikCizim.js";
import { arka } from "./_manyetikKuvvet.js";
import { hat, akimOku as kalinOk, yaziS as yazi, GERILIM } from "./_induksiyon.js";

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
const INK = TC.cizgi, MOR = TC.konum, YESIL = GERILIM, KOR = "#FFD84A";
const ALCALTICI = TC.ivme, IKINCIL = TC.soluk;
const KW = 282.5, KH = 122, GAP = 8, MARJ = 6;
const konum = (i) => ({ x: MARJ + (i % 2) * (KW + GAP), y: MARJ + Math.floor(i / 2) * (KH + GAP) });
const CORE = { x0: 80, x1: 152, y0: 42, y1: 110, kol: 18 };

function kapsa(ctx, alfa, f) { if (!(alfa > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }
function tel(ctx, pts, renk, lw) { hat(ctx, pts, renk, lw * 0.8); }
/** Yatay akım oku: kalınlık k; uzunluk kalınlıkla biraz büyür. */
const akimOku = (ctx, cx, cy, k, alfa) => kalinOk(ctx, cx, cy, 1, k, alfa, 24 + k);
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
      pano(ctx, 0, 0, KW, KH, 12);
      yazi(ctx, baslik, 11, 19, { kalin: true, boyut: 18 });
    } else ic();
    ctx.restore();
  });
}
function pill(ctx, metin, renk, alfa) {
  kapsa(ctx, alfa, () => {
    ctx.font = "700 18px system-ui, sans-serif"; const g = ctx.measureText(metin).width + 14;
    yuvarlakDikdortgen(ctx, KW - 10 - g, 6, g, 28, 14); ctx.fillStyle = alfaRenk(renk, 0.14); ctx.fill(); tebesirCiz(ctx, renk, 1.5);
    yazi(ctx, metin, KW - 10 - g / 2, 20, { kalin: true, boyut: 18, hiza: "center", renk });
  });
}
/** Dikey gerilim çubuğu: tabanı y = 110, yüksekliği h. */
function cubuk(ctx, x, h, alfa) {
  kapsa(ctx, alfa, () => {
    ctx.fillStyle = alfaRenk(YESIL, 0.85); ctx.fillRect(x - 6, 110 - h, 12, h);
    hat(ctx, [[x - 6, 110], [x - 6, 110 - h], [x + 6, 110 - h], [x + 6, 110]], INK, 1.5);
    hat(ctx, [[x - 10, 110], [x + 10, 110]], INK, 2.2);
  });
}
/** Küçük transformatör: çekirdek + n1 / n2 sarım. Koordinatlar kartın yerelinde; ox, oy ve ölçek s. */
function miniTrafo(ctx, ox, oy, s, n1, n2, kalin = 3) {
  ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
  const { x0, x1, y0, y1, kol } = CORE;
  ctx.translate(-x0, -y0);
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.rect(x0 + kol, y0 + kol, x1 - x0 - 2 * kol, y1 - y0 - 2 * kol);
  ctx.fillStyle = TC.alt; ctx.fill("evenodd"); ctx.fillStyle = alfaRenk(INK, 0.14); ctx.fill("evenodd");
  for (const [rx, ry, rw, rh] of [[x0, y0, x1 - x0, y1 - y0], [x0 + kol, y0 + kol, x1 - x0 - 2 * kol, y1 - y0 - 2 * kol]]) { ctx.beginPath(); ctx.rect(rx, ry, rw, rh); tebesirCiz(ctx, TC.soluk, 1.4 / s); }
  const bobin = (xa, xb, n, lw) => {
    const top = y0 + 4, alt = y1 - 4, pitch = (alt - top) / Math.max(n, 1);
    for (let i = 0; i < n; i++) {
      const yy = top + (i + 0.5) * pitch;
      ctx.beginPath(); ctx.moveTo(xa - 6, yy + 3); ctx.lineTo(xb + 6, yy - 3); ctx.lineWidth = lw + 2.5; ctx.strokeStyle = TC.alt; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xa - 6, yy + 3); ctx.lineTo(xb + 6, yy - 3); tebesirCiz(ctx, "#FFD2A1", lw);
    }
  };
  bobin(x0, x0 + kol, n1, Math.min(kalin, 52 / Math.max(n1, 1) * 0.55));
  bobin(x1 - kol, x1, n2, Math.min(kalin * (n2 <= 2 ? 2.2 : 1), 52 / Math.max(n2, 1) * 0.55 * (n2 <= 2 ? 2 : 1)));
  ctx.restore();
}

/** Standart "trafo kartı": girişte 220 V çubuğu ve akım oku, çekirdek, çıkışta çubuk ve ok; kendi ilerlemesi p. */
function trafoKarti(ctx, k, p, t, ekstra) {
  const aCub = asama(p, 0.15, 0.45), aOk = asama(p, 0.4, 0.7), aEtiket = asama(p, 0.65, 0.9);
  tel(ctx, [[34, 76], [74, 76]], INK, 3); tel(ctx, [[158, 76], [262, 76]], INK, 3);
  miniTrafo(ctx, CORE.x0, CORE.y0, 1, k.n1, k.n2);
  cubuk(ctx, 24, karistir(0, k.v1, aCub), 1);
  cubuk(ctx, 268, karistir(0, k.v2, aCub), 1);
  akis(ctx, 40, 72, 62, k.k1, aOk, t);
  akis(ctx, 162, 200, 62, k.k2, aOk, t);
  pill(ctx, k.tur, k.tur === "yükseltici" ? YESIL : ALCALTICI, aEtiket);
  ekstra?.(aOk, aEtiket);
}

// ---------- Sahne ----------
export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const t = ortam ?? null;
  const p = (ad) => kare.ilerleme(ad);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  arka(ctx, w, h, kare, ortam);
  const gir = (ad) => (kare.basladi(ad) ? asama(Math.min(p(ad), 1), 0, 0.15) : 0);
  const BASLIK = [["Elektrik iletimi", "transmission"], ["Şarj aleti", "charger"], ["Kaynak makinesi", "welder"], ["Mikrodalga fırın", "microwave"], ["İndüksiyonlu şarj", "inductionCharge"], ["Özet", "summary"]];
  BASLIK.forEach(([b, ad], i) => kart(ctx, i, b, gir(ad)));

  // 0: elektrik iletimi (özet kartı)
  kart(ctx, 0, "Elektrik iletimi", gir("transmission"), () => {
    const q = p("transmission"), aCub = asama(q, 0.15, 0.45), aOk = asama(q, 0.4, 0.7), aEt = asama(q, 0.65, 0.95);
    miniTrafo(ctx, 18, 57, 0.56, 2, 7, 2.5); miniTrafo(ctx, 226, 57, 0.56, 7, 2, 2.5);
    tel(ctx, [[61, 74], [226, 74]], INK, 2.5);
    akis(ctx, 70, 216, 62, 2, aOk, t);
    kapsa(ctx, aEt, () => {
      yazi(ctx, "yükseltici", 12, 43, { kalin: true, boyut: 18, renk: YESIL });
      yazi(ctx, "alçaltıcı", 270, 43, { kalin: true, boyut: 18, hiza: "right", renk: ALCALTICI });
    });
    kapsa(ctx, aCub, () => yazi(ctx, "yüksek gerilim, küçük akım", 141, 109, { boyut: 18, hiza: "center", renk: IKINCIL }));
  });

  // 1: şarj aleti / adaptör
  kart(ctx, 1, "Şarj aleti", gir("charger"), () => {
    const q = p("charger");
    trafoKarti(ctx, KARTLAR.charger, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => {
        yuvarlakDikdortgen(ctx, 214, 64, 40, 26, 6); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, INK, 2);
        yazi(ctx, "DC", 234, 77, { kalin: true, hiza: "center", renk: INK });
      });
    });
  });

  // 2: kaynak makinesi
  kart(ctx, 2, "Kaynak makinesi", gir("welder"), () => {
    const q = p("welder");
    trafoKarti(ctx, KARTLAR.welder, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => {
        ctx.beginPath(); ctx.rect(214, 90, 44, 10); ctx.fillStyle = alfaRenk(INK, 0.3); ctx.fill(); tebesirCiz(ctx, INK, 1.5);
        const f = t === null ? 1 : 0.65 + 0.35 * Math.sin(t * 17);
        const g = ctx.createRadialGradient(236, 86, 1, 236, 86, 14 * f); g.addColorStop(0, "rgba(255,230,120,0.95)"); g.addColorStop(1, "rgba(255,150,40,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(236, 86, 14 * f, 0, 7); ctx.fill();
        ctx.strokeStyle = KOR; ctx.lineWidth = 2;
        for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2 + (t === null ? 0.4 : t * 3), r = 10 + 7 * f; ctx.beginPath(); ctx.moveTo(236 + Math.cos(a) * 6, 86 + Math.sin(a) * 6); ctx.lineTo(236 + Math.cos(a) * r, 86 + Math.sin(a) * r); ctx.stroke(); }
        ctx.fillStyle = "#FFE680"; ctx.beginPath(); ctx.arc(236, 86, 4, 0, 7); ctx.fill();
        tel(ctx, [[236, 76], [236, 82]], INK, 3);
      });
    });
  });

  // 3: mikrodalga fırın
  kart(ctx, 3, "Mikrodalga fırın", gir("microwave"), () => {
    const q = p("microwave");
    trafoKarti(ctx, KARTLAR.microwave, q, t, (aOk, aEt) => {
      kapsa(ctx, aEt, () => yazi(ctx, "birkaç kV", 246, 97, { boyut: 18, hiza: "right", renk: MOR }));
    });
  });

  // 4: indüksiyonlu şarj
  kart(ctx, 4, "İndüksiyonlu şarj", gir("inductionCharge"), () => {
    const q = p("inductionCharge"), aEt = asama(q, 0.2, 0.5), aMet = asama(q, 0.55, 0.9);
    for (const [y, bh, yy] of [[92, 20, 100], [38, 28, 74]]) {
      yuvarlakDikdortgen(ctx, y === 92 ? 22 : 38, y, y === 92 ? 120 : 88, bh, 7); ctx.fillStyle = alfaRenk(INK, 0.12); ctx.fill(); tebesirCiz(ctx, INK, 1.8);
      ctx.beginPath(); ctx.ellipse(82, yy, 34, 5, 0, 0, Math.PI * 2); tebesirCiz(ctx, "#FFD2A1", 2.6);
    }
    ctx.fillStyle = YESIL; ctx.fillRect(48, 47, 22, 10);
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
      yazi(ctx, "değişen akı", 138, 58, { kalin: true, renk: MOR });
      yazi(ctx, "gerilim doğurur", 138, 88, { boyut: 18, renk: IKINCIL });
    });
  });

  // 5: özet
  kart(ctx, 5, "Özet", gir("summary"), () => {
    const q = p("summary"), a1 = asama(q, 0.1, 0.4), a2 = asama(q, 0.35, 0.65), a3 = asama(q, 0.6, 0.9);
    kapsa(ctx, a1, () => yazi(ctx, "yükseltici:  V ↑   I ↓", 14, 50, { kalin: true, renk: YESIL }));
    kapsa(ctx, a2, () => yazi(ctx, "alçaltıcı:  V ↓   I ↑", 14, 80, { kalin: true, renk: ALCALTICI }));
    kapsa(ctx, a3, () => yazi(ctx, "doğru akımda çalışmaz", 14, 104, { renk: IKINCIL }));
  });
  ctx.restore();
}
