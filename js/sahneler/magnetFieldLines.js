// `magnetFieldLines` sahnesi (11. sınıf Elektrik ve Manyetizma, Manyetik Alan; program içi). Yalnızca web (Swift karşılığı yok).
// "Deney: demir tozlarıyla alan çizgileri" ve "Mıknatısların alan çizgileri" slaytlarının yerine geçer.
//
// Model: çubuk mıknatıs = düzgün mıknatıslanmış silindir = (eşdeğer) kısa bir akım makarası. Makara, eş eksenli ince halkalar
//   yığını olarak hesaplanır (halkanın alanı kapalı biçimli: tam eliptik integraller K ve E). Böylece alan her yerde fizik
//   açısından doğrudur: dışarıda N'den S'ye, içeride S'den N'ye (kapalı eğriler), çizgiler kesişmez.
//   Çizgi sıklığı = alan şiddeti: çizgiler EŞİT AKI aralığıyla çizilir (orta düzlemde ∫B·2πρ dρ eşit aralıkla bölünür);
//   iki çizgi arasındaki akı sabit olduğundan çizgiler nerede sıksa orada |B| büyüktür.
// Ölçüm düzlemi: eksen yatay (z → ekran x), ρ ≥ 0 → ekranda yukarı; alt yarı yansıtılır (eksen simetrisi).
// Evreler: compass, filings, lines, attract, repel, split.
// Görünüş (Enerji ünitesi stili): mıknatıslar ve pusulalar 3B laboratuvarda (elektrik3d.js); demir tozu, alan çizgileri,
//   kutup harfleri ve etiketler 2B üst katmanda. WebGL yoksa aynı sahne 2B çizilir.
import { yazi, yumusat, sinirla, karistir, etiket as etiketHam, splitMix64 } from "../anim/cizim.js";
import { etema, miknatis, pusula as pusula3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "compass", duration: 4.5 },
  { name: "filings", duration: 4.5 },
  { name: "lines", duration: 5 },
  { name: "attract", duration: 4.5 },
  { name: "repel", duration: 4.5 },
  { name: "split", duration: 6 },
];

// ---------- Model (saf işlevler; çizimden bağımsız) ----------
const PI = Math.PI;

/** Tam eliptik integraller K(k), E(k); k2 = k² ∈ [0, 1). AGM yöntemi. */
export function eliptik(k2) {
  let a = 1, b = Math.sqrt(1 - k2), c2 = k2, toplam = c2 / 2, p = 0.5;
  for (let i = 0; i < 30; i++) {
    const an = (a + b) / 2, c = (a - b) / 2;
    b = Math.sqrt(a * b); a = an;
    p *= 2; toplam += p * c * c; // 2^(n−1)·c_n²
    if (Math.abs(c) < 1e-12) break;
  }
  const K = PI / (2 * a);
  return { K, E: K * (1 - toplam) };
}

const YUMUSAK2 = 9; // halka çekirdeği yumuşatması (px²): ayrık halkaların tekilliğini giderir

/** Yarıçapı a olan, z0'daki halkanın (z, ρ) noktasındaki alanı [Bz, Bρ]; akım +z yönünde alan üretecek yönde (birim sabit). */
export function halkaAlani(a, dz, rho) {
  const r = Math.max(rho, 1e-3);
  const s2 = (a + r) * (a + r) + dz * dz, d2 = (a - r) * (a - r) + dz * dz + YUMUSAK2 * (r / a) * (r / a); // eksende tam, halkaya yaklaşınca yumuşak
  const { K, E } = eliptik(Math.min(Math.max(1 - d2 / s2, 0), 1 - 1e-9));
  const s = Math.sqrt(s2);
  return [(K + ((a * a - r * r - dz * dz) / d2) * E) / s, (dz / (r * s)) * (-K + ((a * a + r * r + dz * dz) / d2) * E)];
}

/** Mıknatıs betimi: { zc: merkez z, boy: uzunluk (px), yar: yarıçap (px), isaret: +1 → N sağda (+z), −1 → N solda }. */
export const YARICAP = 26;
export function halkalar(miknatislar) {
  const r = [];
  for (const m of miknatislar) {
    const n = Math.max(8, Math.round(m.boy / 5));
    for (let i = 0; i < n; i++) r.push({ z: m.zc + ((i + 0.5) / n - 0.5) * m.boy, a: m.yar ?? YARICAP, w: m.isaret * (m.boy / n) / 100 });
  }
  return r;
}
/** Toplam alan [Bz, Bρ] (ρ ≥ 0). */
export function alan(hl, z, rho) {
  let bz = 0, br = 0;
  for (const h of hl) { const [x, y] = halkaAlani(h.a, z - h.z, rho); bz += h.w * x; br += h.w * y; }
  return [bz, br];
}

/** Orta düzlemde (z = zc) ρ'ya kadar akı: ∫₀^ρ |Bz|·ρ' dρ' (yamuk kuralı); [ρ'lar, birikimli akı]. */
export function ortaAki(hl, zc, rhoSon, n = 120) {
  const rho = [0], aki = [0];
  let onceki = 0;
  for (let i = 1; i <= n; i++) {
    const r = (rhoSon * i) / n, b = alan(hl, zc, r)[0] * r;
    aki.push(aki[i - 1] + ((onceki + b) / 2) * (rhoSon / n)); rho.push(r); onceki = b;
  }
  return { rho, aki: aki.map(Math.abs) };
}

const SINIR_Z = 330, SINIR_R = 250, ADIM = 3.5;
/** Bir noktadan alan yönünde (yön=+1) ya da tersine çizgi izler (RK4, yay uzunluğu adımı). Kapanırsa {kapali:true}. */
function izle(hl, z0, r0, yon, azamiAdim = 900) {
  const f = (z, r) => { const [bz, br] = alan(hl, z, Math.max(r, 0)); const n = Math.hypot(bz, br) || 1; return [yon * bz / n, yon * br / n]; };
  const nokta = [[z0, r0]];
  let z = z0, r = r0, kapali = false;
  for (let i = 0; i < azamiAdim; i++) {
    const [a1, b1] = f(z, r), [a2, b2] = f(z + ADIM / 2 * a1, r + ADIM / 2 * b1), [a3, b3] = f(z + ADIM / 2 * a2, r + ADIM / 2 * b2), [a4, b4] = f(z + ADIM * a3, r + ADIM * b3);
    z += (ADIM / 6) * (a1 + 2 * a2 + 2 * a3 + a4); r += (ADIM / 6) * (b1 + 2 * b2 + 2 * b3 + b4);
    if (r < 0) r = 0;
    nokta.push([z, r]);
    if (i > 12 && Math.hypot(z - z0, r - r0) < ADIM * 0.9) { kapali = true; break; }
    if (Math.abs(z) > SINIR_Z || r > SINIR_R) break;
  }
  return { nokta, kapali };
}

/** Çizgi yoğunluğu ölçütü (akı basamağı): referans mıknatıs için orta düzlem akısının bölünmesi. */
export const AKI_BASAMAK = (() => {
  const hl = halkalar([{ zc: 0, boy: 130, isaret: 1 }]);
  return ortaAki(hl, 0, YARICAP * 0.9).aki.at(-1) / 6;
})();

/** Yapılandırma için eşit akılı alan çizgileri: [{ nokta: [[z, ρ]...] (alan yönünde), kapali, uzunluk }]. */
export function cizgileriBul(miknatislar) {
  const hl = halkalar(miknatislar), cizgiler = [];
  const yakin = (mi, z, r) => cizgiler.some((c) => c.mi !== mi && c.nokta.some((p) => Math.hypot(p[0] - z, p[1] - r) < 3));
  miknatislar.forEach((m, mi) => {
    const { rho, aki } = ortaAki(hl, m.zc, (m.yar ?? YARICAP) * 0.9);
    const n = Math.floor(aki.at(-1) / AKI_BASAMAK + 0.5);
    for (let j = 1; j <= n; j++) {
      const hedef = (j - 0.5) * AKI_BASAMAK;
      let i = aki.findIndex((a) => a >= hedef); if (i < 1) continue;
      const t = (hedef - aki[i - 1]) / (aki[i] - aki[i - 1]), r0 = karistir(rho[i - 1], rho[i], t);
      if (yakin(mi, m.zc, r0)) continue;
      const ileri = izle(hl, m.zc, r0, +1);
      let nokta = ileri.nokta, kapali = ileri.kapali;
      if (!kapali) { const geri = izle(hl, m.zc, r0, -1); nokta = [...geri.nokta.slice(1).reverse(), ...ileri.nokta]; }
      let uz = 0; const kum = [0];
      for (let k = 1; k < nokta.length; k++) { uz += Math.hypot(nokta[k][0] - nokta[k - 1][0], nokta[k][1] - nokta[k - 1][1]); kum.push(uz); }
      cizgiler.push({ nokta, kapali, uzunluk: uz, kum, rho0: r0, mi });
    }
  });
  return cizgiler;
}

/** Sahne yapılandırmaları. */
export const YAPILAR = {
  tek: [{ zc: 0, boy: 190, isaret: 1 }],
  cekim: [{ zc: -95, boy: 130, isaret: 1 }, { zc: 95, boy: 130, isaret: 1 }],   // A'nın N'si B'nin S'sine bakar
  itme: [{ zc: -95, boy: 130, isaret: 1 }, { zc: 95, boy: 130, isaret: -1 }],   // N–N karşı karşıya
  bolunmus: [{ zc: -59.5, boy: 95, isaret: 1 }, { zc: 59.5, boy: 95, isaret: 1 }],
};
const onbellek = {};
export function cizgiler(ad) { return (onbellek[ad] ??= cizgileriBul(YAPILAR[ad])); }

// Demir tozu hedefleri (tek mıknatıs): çizgiler boyunca ~11 px aralıkla, mıknatısın dışında.
let tozOnbellek = null;
function tozlar() {
  if (tozOnbellek) return tozOnbellek;
  const rnd = splitMix64(20261211), dizi = [];
  for (const c of cizgiler("tek")) {
    let s = 4 + rnd.birim() * 10;
    while (s < c.uzunluk) {
      let k = c.kum.findIndex((u) => u >= s); if (k < 1) k = 1;
      const [z, r] = c.nokta[k], [z0, r0] = c.nokta[k - 1];
      const aci = Math.atan2(r - r0, z - z0);
      const ic = Math.abs(z) < 190 / 2 + 6 && r < YARICAP + 6;
      if (!ic) for (const y of [1, -1]) {
        // eksene dik küçük sapma
        const dz = -Math.sin(aci) * (rnd.birim() - 0.5) * 3, dr = Math.cos(aci) * (rnd.birim() - 0.5) * 3;
        dizi.push({ z: z + dz, y: y * (r + dr), aci: y * aci, bz: rnd.birim() * 570 - 285, by: rnd.birim() * 340 - 170, ba: rnd.birim() * PI, gec: rnd.birim() });
      }
      s += 9 + rnd.birim() * 4;
    }
  }
  return (tozOnbellek = dizi);
}

// ---------- Çizim ----------
const MOR = etema.alan, INK = etema.yazi, KIRMIZI = etema.kuzey, MAVI = etema.guney, TOZ = etema.ikincil, CX = 292, CY = 207;
const ekran = (z, r, ust = true) => [CX + z, CY + (ust ? -r : r)];
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });

function govde(ctx, zc, boy, isaret, alfa = 1, olcek = 1) {
  const R = YARICAP;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(CX + zc, CY); ctx.scale(olcek, 1);
  const solRenk = isaret > 0 ? "#BCD3F2" : "#F3BDBD", sagRenk = isaret > 0 ? "#F3BDBD" : "#BCD3F2";
  ctx.fillStyle = solRenk; ctx.fillRect(-boy / 2, -R, boy / 2, 2 * R);
  ctx.fillStyle = sagRenk; ctx.fillRect(0, -R, boy / 2, 2 * R);
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(-boy / 2, -R, boy, 2 * R);
  ctx.beginPath(); ctx.moveTo(0, -R); ctx.lineTo(0, R); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}
/** Kutup harfleri. boyutlu: 3B gövdenin boyalı yüzünde beyaz harf; 2B'de açık gövde üstünde renkli harf. */
function harfler(ctx, zc, boy, isaret, alfa = 1, olcek = 1, boyutlu = false) {
  const sol = isaret > 0 ? ["S", MAVI] : ["N", KIRMIZI], sag = isaret > 0 ? ["N", KIRMIZI] : ["S", MAVI];
  ctx.save(); ctx.globalAlpha *= alfa; ctx.lineJoin = "round";
  for (const [[h, renk], dx] of [[sol, -boy / 4], [sag, boy / 4]]) {
    const x = CX + zc + dx * olcek, y = CY + 1;
    ctx.font = `bold 24px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = boyutlu ? 4 : 5; ctx.strokeStyle = boyutlu ? "rgba(36,46,60,0.45)" : "rgba(255,255,255,0.9)"; ctx.strokeText(h, x, y);
    ctx.fillStyle = boyutlu ? "#FFFFFF" : renk; ctx.fillText(h, x, y);
  }
  ctx.restore();
}

function ucgen(ctx, x, y, aci, boy, renk) {
  const dx = Math.cos(aci), dy = Math.sin(aci);
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}

/** Çizgileri çizer; ilerleme 0…1: çizgiler sırayla (seçilen noktadan alan yönünde) uzar. alfa: genel saydamlık. */
function cizgiCiz(ctx, ad, ilerleme, alfa = 1) {
  if (ilerleme <= 0 || alfa <= 0) return;
  const liste = cizgiler(ad), n = liste.length;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.lineCap = "round"; ctx.lineJoin = "round";
  liste.forEach((c, idx) => {
    const p = yumusat(sinirla((ilerleme * (1 + 0.5) - (idx / n) * 0.5) / 1));
    if (p <= 0) return;
    const sonuz = c.uzunluk * p;
    for (const ust of [true, false]) {
      ctx.beginPath(); ctx.strokeStyle = MOR; ctx.lineWidth = 2.6;
      let basladi = false;
      for (let k = 0; k < c.nokta.length; k++) {
        if (c.kum[k] > sonuz) { // son parçayı kes
          if (k > 0) { const t = (sonuz - c.kum[k - 1]) / (c.kum[k] - c.kum[k - 1]), [x0, y0] = ekran(...c.nokta[k - 1], ust); const [x1, y1] = ekran(...c.nokta[k], ust); ctx.lineTo(karistir(x0, x1, t), karistir(y0, y1, t)); }
          break;
        }
        const [x, y] = ekran(c.nokta[k][0], c.nokta[k][1], ust);
        if (!basladi) { ctx.moveTo(x, y); basladi = true; } else ctx.lineTo(x, y);
      }
      if (c.kapali && p >= 1) ctx.closePath();
      ctx.stroke();
      // oklar: uzunluk boyunca eşit aralıkla (çizgi başına en çok 4), yalnızca çizilmiş kısımda
      const adet = Math.max(2, Math.min(4, Math.round(c.uzunluk / 200)));
      for (let q = 0; q < adet; q++) {
        const s = c.uzunluk * (q + 0.5) / adet;
        if (s > sonuz) continue;
        let k = c.kum.findIndex((u) => u >= s); if (k < 1) k = 1;
        const t = (s - c.kum[k - 1]) / Math.max(1e-6, c.kum[k] - c.kum[k - 1]);
        const z = karistir(c.nokta[k - 1][0], c.nokta[k][0], t), r = karistir(c.nokta[k - 1][1], c.nokta[k][1], t);
        const [x, y] = ekran(z, r, ust);
        const dz = c.nokta[k][0] - c.nokta[k - 1][0], dr = c.nokta[k][1] - c.nokta[k - 1][1];
        if (x < 6 || x > 579 || y < 6 || y > 389) continue;
        ucgen(ctx, x, y, Math.atan2(ust ? -dr : dr, dz), 13, MOR);
      }
    }
  });
  ctx.restore();
}

function pusula(ctx, x, y, aci, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#7F95AA"; ctx.stroke();
  ctx.rotate(aci); ctx.lineJoin = "round"; ctx.lineWidth = 1.6; ctx.strokeStyle = INK;
  const L = 14, g = 5;
  ctx.beginPath(); ctx.moveTo(L, 0); ctx.lineTo(0, -g); ctx.lineTo(0, g); ctx.closePath(); ctx.fillStyle = KIRMIZI; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(0, -g); ctx.lineTo(0, g); ctx.closePath(); ctx.fillStyle = "#F4F5F7"; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}

// Pusula konumları (merkeze göre ekran kaydırması)
const PUSULALAR = [[-130, -58], [-65, -68], [0, -70], [65, -68], [130, -58], [-152, 0], [152, 0], [-130, 58], [-65, 68], [0, 70], [65, 68], [130, 58]];
/** Ekran noktasında alan yönü (ekran açısı) — tek mıknatıs. */
export function alanEkranAcisi(dx, dy) {
  const hl = (alanEkranAcisi.hl ??= halkalar(YAPILAR.tek));
  const ust = dy <= 0, [bz, br] = alan(hl, dx, Math.abs(dy));
  return Math.atan2(ust ? -br : br, bz);
}

/** Evre ilerlemesi → çizilecek olanlar. Önce sahnenin durumu (mıknatıslar, pusulalar) hesaplanır; sonra 3B (ya da 2B yedek)
 *  gövdeler, en üstte 2B tozlar, çizgiler, harfler ve etiketler çizilir. */
export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const pC = kare.ilerleme("compass"), pF = kare.ilerleme("filings"), pL = kare.ilerleme("lines");
  const pA = kare.ilerleme("attract"), pR = kare.ilerleme("repel"), pS = kare.ilerleme("split");
  const ad = kare.faz;
  const baslik = { compass: "Pusulalar", filings: "Demir tozları", lines: "Alan çizgileri", attract: "Zıt kutuplar karşı karşıya", repel: "Aynı kutuplar karşı karşıya", split: "Mıknatıs ikiye bölünür" }[ad];

  // ---- durum: mıknatıslar { zc, boy, isaret, alfa, olcek (2B çevirme), aci (3B dönüş), dy (kalkış), harf } ve pusulalar
  const miknatislar = [], pusulalar = [];
  let rp = 0;
  if (ad === "compass" || ad === "filings" || ad === "lines") {
    miknatislar.push({ zc: 0, boy: 190, isaret: 1 });
    if (pC > 0 && pL <= 0) {
      const ap = pF <= 0 ? 1 : 1 - yumusat(sinirla(pF / 0.3));
      if (ap > 0) {
        const giris = yumusat(sinirla(pC / 0.2)), u = sinirla((pC - 0.15) / 0.85);
        for (const [dx, dy] of PUSULALAR) {
          const hedef = alanEkranAcisi(dx, dy), bas = -PI / 2;
          const fark = ((bas - hedef + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
          const sal = u >= 1 ? 0 : Math.exp(-4 * u) * Math.cos(10 * u);
          pusulalar.push({ x: CX + dx, y: CY + dy, aci: hedef + fark * sal, a: ap * giris });
        }
      }
    }
  } else if (ad === "attract" || ad === "repel") {
    const cek = ad === "attract";
    const kaymaA = cek ? (1 - yumusat(sinirla(pA / 0.45))) * 170 : 0;
    let isaretB = 1, olcek = 1, dikey = 0;
    if (!cek) {
      rp = yumusat(sinirla(pR / 0.55));
      dikey = Math.sin(PI * rp) * 38;                      // B kalkar, döner, iner
      olcek = Math.cos(PI * rp);                            // yatay çevirme: önce daralır, sonra ters yüzü görünür
      isaretB = rp < 0.5 ? 1 : -1;
      if (Math.abs(olcek) < 0.02) olcek = 0.02 * Math.sign(olcek || 1);
    }
    miknatislar.push({ zc: -95, boy: 130, isaret: 1 });
    miknatislar.push({ zc: 95 + kaymaA, boy: 130, isaret: isaretB, olcek: Math.abs(olcek), aci: PI * rp, dy: dikey,
      harf: sinirla((Math.abs(olcek) - 0.4) / 0.3) });
  } else if (ad === "split") {
    const ayir = yumusat(sinirla((pS - 0.32) / 0.28)), gir = yumusat(sinirla(pS / 0.1));
    const merkez = 47.5 + 24 * ayir / 2;
    miknatislar.push({ zc: -merkez, boy: 95, isaret: 1, alfa: gir }, { zc: merkez, boy: 95, isaret: 1, alfa: gir });
  }

  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // ---- gövdeler: 3B (ön yüz z = 0 düzleminde, harfler yüzde kalır), yoksa 2B
  const boyutlu = lab?.ciz(ctx, g => {
    for (const m of miknatislar) {
      // 3B'de B mıknatısı gerçekten döner (π): uçları yer değiştirir; 2B'deki "isaret" çevirmesiyle aynı son durum.
      const aci = m.aci ?? 0, isaret = m.aci != null ? 1 : m.isaret;
      miknatis(g, CX + m.zc, CY - (m.dy ?? 0), m.boy, 2 * YARICAP, { isaret, aci, a: m.alfa ?? 1, z: -YARICAP });
    }
    for (const p of pusulalar) pusula3(g, p.x, p.y, p.aci, { a: p.a });
  });
  const govdeler = () => {
    for (const m of miknatislar) {
      ctx.save(); ctx.globalAlpha *= m.alfa ?? 1; ctx.translate(0, -(m.dy ?? 0));
      govde(ctx, m.zc, m.boy, m.isaret, 1, m.olcek ?? 1);
      ctx.restore();
    }
  };
  const tumHarfler = () => {
    for (const m of miknatislar) {
      ctx.save(); ctx.translate(0, -(m.dy ?? 0));
      harfler(ctx, m.zc, m.boy, m.isaret, (m.alfa ?? 1) * (m.harf ?? 1), m.olcek ?? 1, boyutlu);
      ctx.restore();
    }
  };

  if (ad === "compass" || ad === "filings" || ad === "lines") {
    if (!boyutlu) govdeler();
    if (pF > 0) {
      const toz = tozlar(), aToz = pL > 0 ? karistir(1, 0.3, yumusat(pL)) : 1, e0 = pF;
      ctx.save(); ctx.globalAlpha = aToz; ctx.strokeStyle = TOZ; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      for (const t of toz) {
        const e = yumusat(sinirla((e0 - t.gec * 0.45) / 0.55));
        const x = karistir(CX + t.bz, CX + t.z, e), y = karistir(CY + t.by, CY - t.y, e);
        const fark = (((t.aci - t.ba + PI / 2) % PI) + PI) % PI - PI / 2;
        const a = t.ba + fark * e;
        ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 4.5, y + Math.sin(a) * 4.5); ctx.lineTo(x + Math.cos(a) * 4.5, y - Math.sin(a) * 4.5); ctx.stroke();
      }
      ctx.restore();
    }
    cizgiCiz(ctx, "tek", pL, 1);
    tumHarfler();
    if (!boyutlu) for (const p of pusulalar) pusula(ctx, p.x, p.y, p.aci, p.a);
    if (ad === "lines" && pL > 0.6) {
      etiket(ctx, "içeride S → N, dışarıda N → S", CX, 372, { opaklik: (pL - 0.6) / 0.3, sinirW: 585 });
    }
    if (ad === "filings" && pF > 0.7) etiket(ctx, "kutuplarda sık: alan büyük", CX, 372, { opaklik: (pF - 0.7) / 0.25, sinirW: 585 });
  } else if (ad === "attract" || ad === "repel") {
    if (!boyutlu) govdeler();
    tumHarfler();
    if (ad === "attract") {
      cizgiCiz(ctx, "cekim", yumusat(sinirla((pA - 0.5) / 0.5)), 1);
      if (pA > 0.8) etiket(ctx, "çizgiler birleşir: çeker", CX, 372, { opaklik: (pA - 0.8) / 0.15, sinirW: 585 });
    } else {
      const solma = 1 - yumusat(sinirla(pR / 0.12));
      cizgiCiz(ctx, "cekim", 1, solma);
      cizgiCiz(ctx, "itme", yumusat(sinirla((pR - 0.55) / 0.45)), 1);
      if (pR > 0.85) etiket(ctx, "çizgiler uzaklaşır: iter", CX, 372, { opaklik: (pR - 0.85) / 0.12, sinirW: 585 });
    }
  } else if (ad === "split") {
    const kes = yumusat(sinirla((pS - 0.12) / 0.15)), ayir = yumusat(sinirla((pS - 0.32) / 0.28));
    if (!boyutlu) govdeler();
    if (kes > 0 && ayir < 1) { // kesik çizgisi
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 2.5; ctx.globalAlpha = kes * (1 - ayir);
      ctx.beginPath(); ctx.moveTo(CX, CY - 52 * kes); ctx.lineTo(CX, CY + 52 * kes); ctx.stroke(); ctx.restore();
    }
    tumHarfler();
    cizgiCiz(ctx, "bolunmus", yumusat(sinirla((pS - 0.62) / 0.3)), 1);
    if (pS > 0.65) {
      const a = yumusat(sinirla((pS - 0.65) / 0.15));
      etiket(ctx, "yeni N", CX - 46, 140, { opaklik: a, renk: KIRMIZI, sinirW: 585 });
      etiket(ctx, "yeni S", CX + 46, 140, { opaklik: a, renk: MAVI, sinirW: 585 });
    }
    if (pS > 0.88) etiket(ctx, "iki küçük mıknatıs: tek kutup yok", CX, 372, { opaklik: (pS - 0.88) / 0.1, sinirW: 585 });
  }
  ctx.restore();
  yazi(ctx, baslik, 14, 26, { kalin: true, taban: "middle", renk: INK });
}

export const model = { eliptik, halkaAlani, alan, ortaAki, cizgileriBul, cizgiler, YAPILAR, AKI_BASAMAK };
