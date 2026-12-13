// `transformerWorking` sahnesi (11. sınıf Elektrik: Transformatörler; program içi): transformatör nasıl çalışır?
// Yalnızca web (Swift karşılığı yok). Dikdörtgen demir çekirdek (katmanlı), solda birincil, sağda ikincil bobin, kaynak ve lamba.
// Yön kuralları (elle doğrulandı). Ekran: x sağa, y aşağı; ekrana bakan (ön) tel parçaları çizilir, arka parçalar gizli.
//  * Φ > 0 ⇔ akı çekirdekte SAAT YÖNÜNDE döner: sol kolda yukarı, üst boyunduruk sağa, sağ kolda aşağı, alt boyunduruk sola.
//  * Birincil bobin (sol kol): akı yukarı ⇒ sağ el kuralı ile ön teller SAĞA (+x) akım taşır (yukarı doğru yükselen sarım:
//    alt uçtan girer, üst uçtan çıkar). Yani Φ > 0 iken alt kablo kaynaktan bobine (→), üst kablo bobinden kaynağa (←).
//    Birincil akım (mıknatıslama akımı) Φ ile orantılı: I₁ ∝ Φ.
//  * İkincil bobin (sağ kol, aynı sarım yönü): Lenz: akı (sağ kolda aşağı) ARTARKEN (dΦ/dt > 0) indüksiyon akımı alanı
//    YUKARI kurmalı (akıya ters) ⇒ ön teller SAĞA ⇒ akım alt uçtan girer, üst uçtan lambaya çıkar: üst kablo →, alt kablo ←.
//    dΦ/dt < 0 (akı azalırken) her şey ters. Akı sabitken (pil) dΦ/dt = 0 ⇒ ikincilde gerilim ve akım yok.
//    Φ = sin ωt ⇒ dΦ/dt ∝ cos ωt ⇒ V₂ (ve I₂) birincil akımdan çeyrek devir ileri; ideal, yük yansıması çizilmez.
//  * İdeal transformatör: V₂/V₁ = N₂/N₁ ve I₂/I₁ = N₁/N₂ (enerji korunur). N₂ = 2N₁ ⇒ V₂ = 2V₁, I₂ = I₁/2.
//  * Bobin uçları çizimde dış tarafa bağlanır (şematik sadeleştirme).
// Görünüş (Enerji ünitesi stili): katmanlı demir çekirdek, iki bobin, kablolar, kaynak/pil, lamba ve anahtar 3B laboratuvarda
//   (elektrik3d.js); akı çizgileri, akım okları, gerilim çubukları, Φ–t göstergesi ve yazılar 2B üst katmanda.
//   WebGL yoksa aynı sahne 2B çizilir.
import { RENK, yazi as yaziHam, yumusat, alfaRenk, pencere, etiket as etiketHam, yuvarlakDikdortgen, sinirla, karistir } from "../anim/cizim.js";
import { etema, cekirdek as cekirdek3, bobin as bobin3, kablo, kaynak as kaynak3, pil as pil3, ampul, anahtar as anahtar3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "structure", duration: 4.0 },
  { name: "ac", duration: 6.0 },
  { name: "induced", duration: 5.5 },
  { name: "dc", duration: 4.5 },
  { name: "stepUp", duration: 5.0 },
  { name: "stepDown", duration: 5.0 },
];
const BAS = fazlar.reduce((d, f, i) => (d.push(i ? d[i - 1] + fazlar[i - 1].duration : 0), d), []);

// ---------- Model (saf işlevler) ----------
export const PERIYOT = 2.4;                 // alternatif akımın görsel periyodu (sn)
export const OMEGA = 2 * Math.PI / PERIYOT;
export const DC_AKI = 0.8;                  // pil bağlıyken sabit akı (göreli)
export const N1 = 6;                        // çizilen birincil sarım sayısı
export const GECIS = 0.8;                   // pil/alternatif geçişi (sn)
const TB = BAS[1], TD = BAS[3], TE = BAS[4];
/** Donuk (hareketi azalt) gösterimde her evrenin mutlak zamanı: akı ve türevi sıfırdan farklı kalsın. */
const T_DONUK = [0, TB + 3.15 * PERIYOT, TB + 3.15 * PERIYOT, TD + 2.5, TE + 4.0, TE + 4.0];

/** Mutlak zamanda göreli akı Φ (−1…1). Kaynak ac evresinde açılır; dc'de pil; stepUp'ta alternatif geri gelir. */
export function aki(T) {
  if (T < TB) return 0;
  const ac = Math.sin(OMEGA * (T - TB));
  if (T < TD) return ac;
  if (T < TE) return karistir(Math.sin(OMEGA * (TD - TB)), DC_AKI, yumusat((T - TD) / GECIS));
  return karistir(DC_AKI, ac, yumusat((T - TE) / GECIS));
}
/** Normalleştirilmiş dΦ/dt / ω (alternatifte cos ωt); ikincil EMK'nın (N₂/N₁ = 1 için) göreli değeri. */
export function emk(T) { const h = 1e-3; return (aki(T + h) - aki(T - h)) / (2 * h) / OMEGA; }
/** Alternatif kaynak etkisi 0…1 (lamba ve V₂ çubuğu için; pilde 0). */
export function acKapi(T) {
  if (T < TB) return 0;
  if (T < TD) return 1;
  if (T < TE) return 1 - yumusat((T - TD) / 0.7);
  return yumusat((T - TE) / GECIS);
}
/** Kaynak türü: 0 alternatif, 1 pil. */
export function pilKarisim(T) {
  if (T < TD) return 0;
  if (T < TE) return yumusat((T - TD) / 0.5);
  return 1 - yumusat((T - TE) / 0.5);
}
/** İkincil sarım sayısı (çizilen): 6 → 12 (yükseltici) → 3 (alçaltıcı). */
export function ikincilSarim(kare) {
  const e = yumusat(pencere(kare.ilerleme("stepUp"), 0, 0.3)), f = yumusat(pencere(kare.ilerleme("stepDown"), 0, 0.3));
  return kare.basladi("stepDown") ? karistir(12, 3, f) : kare.basladi("stepUp") ? karistir(6, 12, e) : 6;
}
/** İdeal oranlar: gerilim ve akım (V₂/V₁, I₂/I₁). */
export function oranlar(n2) { const r = n2 / N1; return { gerilim: r, akim: 1 / r }; }
/** Sahne durumu. */
export function durum(kare, ortam) {
  const donuk = ortam === null, idx = kare.indeks;
  const T = donuk ? T_DONUK[idx] : BAS[idx] + kare.gecen;
  const n2 = ikincilSarim(kare);
  const o = oranlar(n2);
  const sw = yumusat(pencere(kare.ilerleme("induced"), 0, 0.1));
  return { idx, T, phi: aki(T), v2n: emk(T), kapi: acKapi(T), pil: pilKarisim(T), n1: N1, n2, ...o, sw, donuk };
}

// ---------- Geometri ve renk ----------
const MOR = etema.alan, TURUNCU = etema.akim, INK = etema.yazi, BAKIR = "#B8703A", YESIL = etema.gerilim, EKSEN = etema.ikincil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const EGIM = Math.asin(4 / 29);           // sarım eğimi: ön tel solda 4 px aşağıda, sağda 4 px yukarıda (2B ile aynı)
const CX0 = 146, CX1 = 439, CY0 = 38, CY1 = 282, KOL = 44, YOK = 40, YC = 160, CXM = (CX0 + CX1) / 2;
const PITCH = 12.5;
const SOL = { xl: 140, xr: 196 }, SAG = { xl: 389, xr: 445 };
const WY0 = CY0 + YOK, WY1 = CY1 - YOK, WX0 = CX0 + KOL, WX1 = CX1 - KOL; // pencere
const UST = 100, ALT = 220;      // dış devre kablo yükseklikleri
const KAYNAK = [70, 160], LAMBA = [519, 160];

function kapsa(ctx, alfa, f) { if (!(alfa > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }
function uc(ctx, x, y, dx, dy, boy = 13, renk = MOR, hale = true) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  const yol = (b) => { ctx.beginPath(); ctx.moveTo(x + dx * b * 0.6, y + dy * b * 0.6); ctx.lineTo(x - dx * b * 0.5 - dy * b * 0.45, y - dy * b * 0.5 + dx * b * 0.45); ctx.lineTo(x - dx * b * 0.5 + dy * b * 0.45, y - dy * b * 0.5 - dx * b * 0.45); ctx.closePath(); };
  if (hale) { yol(boy + 4); ctx.fillStyle = "#FFFFFF"; ctx.fill(); }
  yol(boy); ctx.fillStyle = renk; ctx.fill();
}
function tel(ctx, pts, renk = INK, lw = 4) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
/** Yatay akım oku: kalınlık k (akım büyüklüğü), yön dx = ±1, alfa = anlık değer. */
function akimOku(ctx, cx, cy, dx, k, alfa) {
  kapsa(ctx, alfa, () => {
    const L = 34, h = 11 + k * 0.5, yari = 5 + k * 0.9, x0 = cx - dx * L / 2, x1 = cx + dx * L / 2, bx = x1 - dx * h;
    const yol = () => { ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(bx, cy - yari); ctx.lineTo(bx, cy + yari); ctx.closePath(); };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k + 5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    yol(); ctx.lineWidth = 5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(bx, cy); ctx.lineWidth = k; ctx.strokeStyle = TURUNCU; ctx.stroke();
    yol(); ctx.fillStyle = TURUNCU; ctx.fill();
  });
}

// ----- çekirdek -----
function cekirdek(ctx) {
  const yol = () => {
    ctx.beginPath();
    ctx.rect(CX0, CY0, CX1 - CX0, CY1 - CY0); ctx.rect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  };
  const g = ctx.createLinearGradient(0, CY0, 0, CY1); g.addColorStop(0, RENK.celikUst); g.addColorStop(1, RENK.celikAlt);
  yol(); ctx.fillStyle = g; ctx.fill("evenodd");
  ctx.save(); yol(); ctx.clip("evenodd");
  ctx.strokeStyle = "rgba(90,100,112,0.4)"; ctx.lineWidth = 1;
  for (let x = CX0 + 6; x < WX0; x += 6) { ctx.beginPath(); ctx.moveTo(x, WY0); ctx.lineTo(x, WY1); ctx.stroke(); }
  for (let x = WX1 + 6; x < CX1; x += 6) { ctx.beginPath(); ctx.moveTo(x, WY0); ctx.lineTo(x, WY1); ctx.stroke(); }
  for (let y = CY0 + 6; y < WY0; y += 6) { ctx.beginPath(); ctx.moveTo(WX0, y); ctx.lineTo(WX1, y); ctx.stroke(); }
  for (let y = WY1 + 6; y < CY1; y += 6) { ctx.beginPath(); ctx.moveTo(WX0, y); ctx.lineTo(WX1, y); ctx.stroke(); }
  ctx.restore();
  yol(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
}

// ----- bobin -----
/** n sarım (kesirli olabilir); yon: ön tellerde akım yönü ve görünürlüğü (işaret = +x/−x, |.| = alfa). sol: uçlar sol/sağ. Uç noktalarını döndürür. */
function bobin(ctx, kutu, n, yon, uclarSolda, boyutlu = false) {
  const adet = Math.ceil(n - 1e-6), yer = [];
  for (let k = 0; k < adet; k++) {
    const y = YC + (k - (n - 1) / 2) * PITCH, a = sinirla(n - k);
    yer.push(y);
    if (!boyutlu) kapsa(ctx, a, () => {
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(kutu.xl, y + 4); ctx.lineTo(kutu.xr, y - 4); ctx.lineWidth = 8.5; ctx.strokeStyle = "#5E3716"; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(kutu.xl, y + 4); ctx.lineTo(kutu.xr, y - 4); ctx.lineWidth = 5.5; ctx.strokeStyle = BAKIR; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(kutu.xl + 2, y + 2.6); ctx.lineTo(kutu.xr - 2, y - 5.4); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,225,190,0.7)"; ctx.stroke();
    });
  }
  const a = sinirla(Math.abs(yon) * 2.5);
  if (a > 0.04) kapsa(ctx, a, () => {
    for (let k = 0; k < adet; k++) uc(ctx, (kutu.xl + kutu.xr) / 2, yer[k], Math.sign(yon), 0, 11, TURUNCU, true);
  });
  const nx = uclarSolda ? kutu.xl : kutu.xr, dy = uclarSolda ? 4 : -4;
  return { ust: [nx, yer[0] + dy], alt: [nx, yer[adet - 1] + dy] };
}

// ----- akı çizgileri -----
const YAKIN = [8, 22, 36];
function akiCizgileri(ctx, phi, alfa) {
  const a = sinirla(Math.abs(phi));
  kapsa(ctx, alfa, () => {
    YAKIN.forEach((d, ki) => {
      const x0 = CX0 + d, y0 = CY0 + d, x1 = CX1 - d, y1 = CY1 - d;
      yuvarlakDikdortgen(ctx, x0, y0, x1 - x0, y1 - y0, 12);
      ctx.lineWidth = 5.5; ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.stroke();
      yuvarlakDikdortgen(ctx, x0, y0, x1 - x0, y1 - y0, 12);
      ctx.lineWidth = 2 + 1.5 * a; ctx.strokeStyle = alfaRenk(MOR, 0.2 + 0.8 * a); ctx.stroke();
      if (a > 0.06) {
        const s = Math.sign(phi);
        kapsa(ctx, sinirla(a * 1.6), () => {
          const dx = (ki - 1) * 30;
          uc(ctx, CXM + dx, y0, s, 0, 13, MOR); uc(ctx, x1, 98, 0, s, 13, MOR);
          uc(ctx, CXM - dx, y1, -s, 0, 13, MOR); uc(ctx, x0, 98, 0, -s, 13, MOR);
        });
      }
    });
  });
}

// ----- kaynak, lamba, anahtar -----
function kaynakCiz(ctx, pil, boyutlu) {
  const [x, y] = KAYNAK;
  kapsa(ctx, 1 - pil, () => {
    if (!boyutlu) { ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
    yazi(ctx, "~", x, y + 1, { boyut: 26, kalin: true, hiza: "center", taban: "middle" });
  });
  kapsa(ctx, pil, () => {
    if (!boyutlu) {
      tel(ctx, [[x, y - 20], [x, y - 6]], INK, 4); tel(ctx, [[x, y + 8], [x, y + 20]], INK, 4);
      tel(ctx, [[x - 8, y - 6], [x + 8, y - 6]], INK, 5); tel(ctx, [[x - 15, y + 8], [x + 15, y + 8]], INK, 5);
    }
    yazi(ctx, "+", x + 32, y + 14, { kalin: true, hiza: "center", taban: "middle" });
    yazi(ctx, "−", x + 32, y - 12, { kalin: true, hiza: "center", taban: "middle" });
  });
}
function lambaHale(ctx, parlak) {
  const [x, y] = LAMBA;
  if (parlak > 0.02) {
    const g = ctx.createRadialGradient(x, y, 10, x, y, 62); g.addColorStop(0, `rgba(255,214,64,${0.55 * parlak})`); g.addColorStop(1, "rgba(255,214,64,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.fill();
  }
}
function lambaCiz(ctx, parlak, boyutlu) {
  const [x, y] = LAMBA;
  if (!boyutlu) {
    ctx.beginPath(); ctx.arc(x, y, 20, 0, 7);
    ctx.fillStyle = parlak > 0.02 ? `rgb(${Math.round(236 + 19 * parlak)},${Math.round(238 - 20 * parlak)},${Math.round(240 - 150 * parlak)})` : "#ECEEF0"; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  }
  tel(ctx, [[x - 9, y + 9], [x - 4, y - 5], [x + 4, y + 5], [x + 9, y - 9]], parlak > 0.02 ? "#B25E00" : "#8C949E", 2.5);
}
function anahtar(ctx, sw) {
  const hx = 478, kx = 506, aci = 35 * (1 - sw) * Math.PI / 180;
  tel(ctx, [[hx, UST], [hx + 28 * Math.cos(aci), UST - 28 * Math.sin(aci)]], INK, 4);
  for (const x of [hx, kx]) { ctx.beginPath(); ctx.arc(x, UST, 4.5, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
}
function cubuk(ctx, x, yaz, yukseklik, renk, alfa) {
  kapsa(ctx, alfa, () => {
    ctx.beginPath(); ctx.moveTo(x - 10, 190); ctx.lineTo(x + 10, 190); ctx.lineWidth = 2; ctx.strokeStyle = EKSEN; ctx.stroke();
    if (yukseklik > 1) { ctx.fillStyle = alfaRenk(renk, 0.85); ctx.fillRect(x - 7, 190 - yukseklik, 14, yukseklik); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x - 7, 190 - yukseklik, 14, yukseklik); }
  });
}

// ---------- Ana çizim ----------
export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam);
  const il = (ad) => kare.ilerleme(ad);
  const f = (i) => {                       // evre i'nin etiket görünürlüğü: evrede açılır, sonraki evrede kapanır
    const ad = fazlar[i].name, son = fazlar[i + 1]?.name;
    return pencere(il(ad), 0.2, 0.45) * (1 - (son ? pencere(il(son), 0, 0.25) : 0));
  };
  const I1 = d.phi, I2 = d.v2n;             // anlık akım ölçüleri (I₁ ∝ Φ, I₂ ∝ dΦ/dt)
  const k1 = 4, k2 = sinirla(4 * d.akim, 1.8, 8);

  const parlak = d.sw * d.kapi * (0.6 + 0.4 * Math.abs(d.v2n));
  // bobin uçları (2B çizimle aynı geometri: sarım k'nin ön teli solda y+4, sağda y−4)
  const uclar = (kutu, n, solda) => {
    const adet = Math.ceil(n - 1e-6), dy = solda ? 4 : -4, nx = solda ? kutu.xl : kutu.xr;
    return { ust: [nx, YC - (n - 1) / 2 * PITCH + dy], alt: [nx, YC + (adet - 1 - (n - 1) / 2) * PITCH + dy] };
  };
  const u1 = uclar(SOL, d.n1, true), u2 = uclar(SAG, d.n2, false);
  const devre = [
    [[KAYNAK[0], KAYNAK[1] - 20], [KAYNAK[0], UST], [126, UST], [126, u1.ust[1]], u1.ust],
    [[KAYNAK[0], KAYNAK[1] + 20], [KAYNAK[0], ALT], [126, ALT], [126, u1.alt[1]], u1.alt],
    [[LAMBA[0], LAMBA[1] - 20], [LAMBA[0], UST], [506, UST]],
    [[478, UST], [458, UST], [458, u2.ust[1]], u2.ust],
    [[LAMBA[0], LAMBA[1] + 20], [LAMBA[0], ALT], [458, ALT], [458, u2.alt[1]], u2.alt],
  ];

  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.restore();
  lambaHale(ctx, parlak);
  const boyutlu = lab?.ciz(ctx, g => {
    cekirdek3(g, CX0, CY0, CX1, CY1, KOL, YOK, { derinlik: 22 });
    const sarim = { eksen: "y", aralik: PITCH, r: 29, rz: 28, tel: 4, egim: EGIM };
    bobin3(g, (SOL.xl + SOL.xr) / 2, YC, { ...sarim, n: d.n1 });
    bobin3(g, (SAG.xl + SAG.xr) / 2, YC, { ...sarim, n: d.n2 });
    for (const yol of devre) kablo(g, yol);
    kaynak3(g, KAYNAK[0], KAYNAK[1], { a: 1 - d.pil });
    pil3(g, KAYNAK[0], KAYNAK[1], { boy: 40, r: 11, arti: "alt", a: d.pil });
    ampul(g, LAMBA[0], LAMBA[1], { r: 20, parlak });
    anahtar3(g, 478, UST, 28, 35 * (1 - d.sw) * Math.PI / 180, { kx: 506 });
  });

  if (!boyutlu) cekirdek(ctx);
  // bobinler (3B'de yalnızca ön tellerdeki akım okları)
  const sol = bobin(ctx, SOL, d.n1, I1 * (d.idx >= 1 ? 1 : 0), true, boyutlu);
  const sag = bobin(ctx, SAG, d.n2, I2 * d.sw, false, boyutlu);

  // akı çizgileri (çekirdek içinde, bobinlerin üstünde)
  akiCizgileri(ctx, d.phi, pencere(il("ac"), 0, 0.15));

  // dış devreler
  if (!boyutlu) {
    tel(ctx, [[KAYNAK[0], KAYNAK[1] - 20], [KAYNAK[0], UST], [126, UST], [126, sol.ust[1]], sol.ust]);
    tel(ctx, [[KAYNAK[0], KAYNAK[1] + 20], [KAYNAK[0], ALT], [126, ALT], [126, sol.alt[1]], sol.alt]);
    tel(ctx, [[LAMBA[0], LAMBA[1] - 20], [LAMBA[0], UST], [506, UST]]);
    tel(ctx, [[458, UST], [478, UST]]); tel(ctx, [[458, UST], [458, sag.ust[1]], sag.ust]);
    tel(ctx, [[LAMBA[0], LAMBA[1] + 20], [LAMBA[0], ALT], [458, ALT], [458, sag.alt[1]], sag.alt]);
  }
  kaynakCiz(ctx, d.pil, boyutlu);
  lambaCiz(ctx, parlak, boyutlu);
  if (!boyutlu) anahtar(ctx, d.sw);

  // akım okları (alt kablolar): I₁ > 0 → sağa; I₂ > 0 → sola
  akimOku(ctx, 98, ALT, d.phi >= 0 ? 1 : -1, k1, d.idx >= 1 ? sinirla(Math.abs(d.phi) * 2.5) : 0);
  akimOku(ctx, 488, ALT, d.v2n >= 0 ? -1 : 1, k2, sinirla(Math.abs(d.v2n) * 2.5) * d.sw);

  // gerilim çubukları
  cubuk(ctx, 36, "V₁", 36, YESIL, pencere(il("ac"), 0, 0.2));
  cubuk(ctx, 559, "V₂", 36 * d.gerilim * d.kapi, YESIL, pencere(il("induced"), 0.1, 0.3));

  // etiketler
  etiket(ctx, "N₁", 168, 18); etiket(ctx, "N₂", 417, 18);
  etiket(ctx, "V₁", 36, 215); etiket(ctx, "V₂", 559, 215);
  etiket(ctx, "I₁", 98, 252); etiket(ctx, "I₂", 488, 252);

  // pencere içi
  const yaz = (satirlar, op) => {
    if (!(op > 0.01)) return;
    const y0 = YC - (satirlar.length - 1) * 18;
    satirlar.forEach((s, i) => etiket(ctx, s, CXM, y0 + i * 36, { opaklik: op }));
  };
  yaz(["elektriksel", "bağlantı yok"], 1 - pencere(il("ac"), 0, 0.25));
  yaz(["Akı ve akım", "yön değiştirir"], f(1));
  yaz(["Aynı değişen", "akı geçer"], f(2));
  yaz(["Pil: doğru akım", "Akı sabit", "V₂ = 0"], f(3));
  yaz(["Yükseltici", "N₂ > N₁"], f(4));
  yaz(["Alçaltıcı", "N₂ < N₁"], f(5));

  // (a) yapı adları
  const ad = 1 - pencere(il("ac"), 0, 0.25);
  if (ad > 0.01) {
    kapsa(ctx, ad, () => {
      for (const [x0, y0, x1, y1] of [[130, 306, 152, 250], [455, 306, 433, 250], [CXM, 306, CXM, 284]]) {
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = 2; ctx.strokeStyle = "#7F95AA"; ctx.stroke();
      }
    });
    etiket(ctx, "Birincil bobin", 96, 322, { opaklik: ad }); etiket(ctx, "İkincil bobin", 490, 322, { opaklik: ad });
    etiket(ctx, "Demir çekirdek", CXM, 322, { opaklik: ad }); etiket(ctx, "ince yalıtılmış levhalar", CXM, 362, { opaklik: ad });
  }

  // (b–d) Φ–t göstergesi
  const gA = pencere(il("ac"), 0, 0.2) * (1 - pencere(il("stepUp"), 0, 0.25));
  kapsa(ctx, gA, () => {
    const PX = 196, PY = 296, PW = 192, PH = 94, X0 = 226, X1 = 380, Y0 = 343, A = 34, GENIS = 7.2;
    yuvarlakDikdortgen(ctx, PX, PY, PW, PH, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1 + 4, Y0); ctx.moveTo(X0, Y0 - A - 8); ctx.lineTo(X0, Y0 + A + 8); ctx.lineWidth = 2; ctx.strokeStyle = EKSEN; ctx.stroke();
    uc(ctx, X1 + 4, Y0, 1, 0, 11, EKSEN, false);
    yazi(ctx, "Φ", X0 - 14, Y0 - A + 2, { kalin: true, hiza: "center", taban: "middle" });
    yazi(ctx, "t", X1 - 8, Y0 + 22, { kalin: true, hiza: "center", taban: "middle" });
    ctx.beginPath();
    const N = 100;
    for (let i = 0; i <= N; i++) { const u = i / N, y = Y0 - A * aki(d.T - GENIS * (1 - u)); i ? ctx.lineTo(X0 + (X1 - X0) * u, y) : ctx.moveTo(X0 + (X1 - X0) * u, y); }
    ctx.lineWidth = 3.5; ctx.strokeStyle = MOR; ctx.lineJoin = "round"; ctx.stroke();
    ctx.beginPath(); ctx.arc(X1, Y0 - A * d.phi, 6, 0, 7); ctx.fillStyle = MOR; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
  });

  // (e–f) özet kutusu
  const kA = pencere(il("stepUp"), 0.2, 0.5);
  kapsa(ctx, kA, () => {
    yuvarlakDikdortgen(ctx, 86, 296, 414, 94, 12); ctx.fillStyle = alfaRenk(YESIL, 0.08); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = YESIL; ctx.stroke();
    const gec = pencere(il("stepDown"), 0, 0.3), iki = kare.basladi("stepDown");
    const y1 = iki ? karistir(342, 326, yumusat(gec)) : 342;
    kapsa(ctx, 1 - gec, () => yazi(ctx, "N₂ > N₁  →  V₂ > V₁,  I₂ < I₁", CXM, y1, { kalin: true, hiza: "center", taban: "middle", renk: YESIL }));
    kapsa(ctx, gec, () => yazi(ctx, "N₂ < N₁  →  V₂ < V₁,  I₂ > I₁", CXM, y1, { kalin: true, hiza: "center", taban: "middle", renk: YESIL }));
    kapsa(ctx, pencere(il("stepDown"), 0.3, 0.6), () => yazi(ctx, "Enerji korunur: gerilim ↑ akım ↓", CXM, 362, { kalin: true, hiza: "center", taban: "middle", renk: INK }));
  });
}
