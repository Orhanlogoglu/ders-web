// `chargingMethods` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): üç yükleme yolu tek sahnede, bölüm bölüm.
//   1) Sürtünme: cam çubuk ipeğe sürtülür, elektronlar camdan ipeğe geçer; ayrılınca cam (+), ipek (−) ve çekim.
//   2) Dokunma: (−) yüklü A küresi nötr B küresine dokunur; elektronlar A'dan B'ye akar, yük eşit paylaşılır.
//   3) Etki: (−) çubuk nötr iletken küreye dokunmadan yaklaşır, yükler ayrışır; küre topraklanır, uzak yüzdeki
//      elektronlar toprağa gider; bağlantı kesilip çubuk uzaklaşınca küre (+) yüklü kalır ve yük yüzeye yayılır.
// Yalnızca web: Swift karşılığı yok. Şekil dili: FizikDers/Content/assets/g11-elektrik-surtunme-dokunma.png ve
// ...-etki-ile-yukleme.png (artı kırmızı, eksi mavi, sade daire dolgu). Her bölümde toplam yük sayacı vardır.
// Görünüş (Enerji ünitesi stili): cam çubuk, ipek kumaş, yalıtkan saplı metal küreler, ebonit çubuk, iletken küre ve toprak
//   bağlantısı 3B laboratuvarda (elektrik3d.js); yükler, oklar, sayaçlar ve yazılar 2B üstte. WebGL yoksa aynı çizim 2B.
import { yumusat, pencere, karistir, alfaRenk, yazi as yaziHam, yaziGenisligi, etiket as etiketHam, ok, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, R3E, katmanli, cubuk, kumas, metalKure, yalitkanSap, kablo, toprak } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "rub", duration: 4.5 },
  { name: "rubResult", duration: 2.5 },
  { name: "contact", duration: 5 },
  { name: "induction", duration: 4 },
  { name: "ground", duration: 4 },
  { name: "cutAway", duration: 4 },
];

// ---------- Model (çizimden bağımsız, sayılar elle doğrulanabilir) ----------
export const N_SURTUNME = 4; // ipeğe geçen elektron sayısı
export const N_DOKUNMA = 6; // A'daki başlangıç elektronu; 3'ü B'ye geçer
export const N_ETKI = 3; // kürede ayrışan / toprağa giden elektron sayısı

/** Elektron k'nın yolculuk ilerlemesi (0…1, doğrusal): bas'ta başlar, sure kadar sürer. */
export const ucus = (p, bas, sure) => pencere(p, bas, bas + sure);
/** Elektron aktarıldı sayılır (sayaç): yolculuğun yarısı geçince. */
export const gectiMi = (u) => (u >= 0.5 ? 1 : 0);

const surtunmeBas = (k) => 0.2 + 0.17 * k, SURTUNME_SURE = 0.2;
const dokunmaBas = (j) => 0.26 + 0.08 * j, DOKUNMA_SURE = 0.22;
const etkiBas = (j) => 0.2 + 0.12 * j, ETKI_SURE = 0.45;
const topraBas = (j) => 0.25 + 0.15 * j, TOPRAK_SURE = 0.35;

export function surtunmeSayac(rub) {
  let n = 0;
  for (let k = 0; k < N_SURTUNME; k++) n += gectiMi(ucus(rub, surtunmeBas(k), SURTUNME_SURE));
  return { cam: n, ipek: -n, toplam: 0 };
}
export function dokunmaSayac(p) {
  let m = 0;
  for (let j = 0; j < 3; j++) m += gectiMi(ucus(p, dokunmaBas(j), DOKUNMA_SURE));
  const A = -(N_DOKUNMA - m), B = -m;
  return { A, B, toplam: A + B };
}
export function etkiSayac(ind, gnd) {
  let mi = 0, mg = 0;
  for (let j = 0; j < N_ETKI; j++) { mi += gectiMi(ucus(ind, etkiBas(j), ETKI_SURE)); mg += gectiMi(ucus(gnd, topraBas(j), TOPRAK_SURE)); }
  const yakin = mi, uzak = -(mi - mg);
  return { yakin, uzak, toplam: yakin + uzak };
}

// ---------- Çizim ----------
const MAVI = etema.guney, KIRMIZI = etema.kuzey, GRI = "#6B7482", GRI_ACIK = "#F4F6F8", KUVVET = etema.kuvvet;
const TAM = Math.PI * 2;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: etema.yazi, ...s });
let K = null; // katmanli() geçişi: K.govde(3B, 2B) cisimler, K.ust üst katman
const isaretli = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

function yuk(ctx, x, y, isaret, alfa = 1, r = 9) {
  if (!(alfa > 0) || !K.ust) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? KIRMIZI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}
const kat = (ctx, a, f) => { if (!(a > 0)) return; ctx.save(); ctx.globalAlpha *= Math.min(a, 1); f(); ctx.restore(); };
const baslik = (ctx, m) => { if (!K.ust) return; const g = yaziGenisligi(ctx, m, 20, true) + 16; etiket(ctx, m, 8 + g / 2, 24, { boyut: 20 }); };
const sayacYaz = (ctx, w, m) => K.ust && etiket(ctx, m, w / 2, 368, { sinirW: w });
const lerp2 = (a, b, t) => [karistir(a[0], b[0], t), karistir(a[1], b[1], t)];
function bezier(p0, p1, p2, t) { const u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; }
/** Çoklu doğru parçası boyunca t (0…1) konumu (uzunlukla orantılı). */
function yol(noktalar, t) {
  const uz = []; let top = 0;
  for (let i = 1; i < noktalar.length; i++) { const d = Math.hypot(noktalar[i][0] - noktalar[i - 1][0], noktalar[i][1] - noktalar[i - 1][1]); uz.push(d); top += d; }
  let k = t * top;
  for (let i = 0; i < uz.length; i++) { if (k <= uz[i] || i === uz.length - 1) return lerp2(noktalar[i], noktalar[i + 1], uz[i] ? Math.min(k / uz[i], 1) : 1); k -= uz[i]; }
  return noktalar[noktalar.length - 1];
}
function kure(ctx, x, y, r, sap = 0) {
  K.govde((g, a) => { metalKure(g, x, y, r, { a, renk: 0xc8d6dd }); if (sap) yalitkanSap(g, x, y + r - 4, y + r + sap, { a }); },
    () => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = GRI_ACIK; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 3; ctx.stroke(); });
}

// ----- Bölüm 1: sürtünme -----
function bolum1(ctx, w, rub, res) {
  baslik(ctx, "Sürtünme");
  const x0 = 150, W = 340, ySilk = 250, YUK = 100, YAS = 194, slot = (i) => x0 + W * (i + 0.5) / 4;
  const rodY = res > 0 ? karistir(YAS, YUK, yumusat(pencere(res, 0, 0.55))) : karistir(YUK, YAS, yumusat(pencere(rub, 0, 0.15)));
  const t = pencere(rub, 0.15, 1), dx = rub >= 1 ? 0 : 26 * Math.sin(TAM * 3 * t);
  // ipek (sabit) ve cam çubuk (sürtünürken yatay gidip gelir)
  K.govde((g, a) => {
    kumas(g, x0 + W / 2, ySilk, W, 56, { a });
    cubuk(g, x0 + dx + 28, rodY, x0 + dx + W - 28, rodY, { r: 26, cam: true, a });
  }, () => {
    yuvarlakDikdortgen(ctx, x0, ySilk - 28, W, 56, 14); ctx.fillStyle = "#E8EEF6"; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 3; ctx.stroke();
    yuvarlakDikdortgen(ctx, x0 + dx, rodY - 28, W, 56, 14); ctx.fillStyle = GRI_ACIK; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 3; ctx.stroke();
  });
  if (K.ust) {
    yazi(ctx, "cam çubuk", 12, rodY, { renk: etema.ikincil, taban: "middle" });
    yazi(ctx, "ipek kumaş", 12, ySilk, { renk: etema.ikincil, taban: "middle" });
  }
  const gelen = [];
  for (let k = 0; k < N_SURTUNME; k++) {
    const u = yumusat(ucus(rub, surtunmeBas(k), SURTUNME_SURE));
    yuk(ctx, slot(k) - 22 + dx, rodY, +1); // camda geride kalan (+)
    yuk(ctx, slot(k) - 22, ySilk, +1); yuk(ctx, slot(k), ySilk, -1); // ipeğin nötr çifti
    gelen.push(lerp2([slot(k) + dx, rodY], [slot(k) + 22, ySilk], u)); // gezgin elektron
  }
  for (const g of gelen) yuk(ctx, g[0], g[1], -1);
  // ayrılınca çekim okları
  const g = yumusat(pencere(res, 0.5, 1));
  if (g > 0 && K.ust) {
    const alt = rodY + 28;
    ok(ctx, 450, alt + 6, 450, alt + 6 + 34 * g, { renk: KUVVET });
    ok(ctx, 450, ySilk - 28 - 6, 450, ySilk - 28 - 6 - 34 * g, { renk: KUVVET });
    etiket(ctx, "çekim", 535, (alt + ySilk - 28) / 2, { opaklik: g, sinirW: w });
  }
  const s = surtunmeSayac(rub);
  sayacYaz(ctx, w, `cam ${isaretli(s.cam)} · ipek ${isaretli(s.ipek)} · toplam ${isaretli(s.toplam)}`);
}

// ----- Bölüm 2: dokunma -----
function bolum2(ctx, w, p) {
  baslik(ctx, "Dokunma");
  const R = 62, cy = 185, A0 = 165, B0 = 420, AT = 231, BT = 355;
  const yak = yumusat(pencere(p, 0, 0.22)) * (1 - yumusat(pencere(p, 0.72, 1)));
  const ax = karistir(A0, AT, yak), bx = karistir(B0, BT, yak);
  kure(ctx, ax, cy, R, 86); kure(ctx, bx, cy, R, 86);
  if (K.ust) {
    yazi(ctx, "A", ax, cy - R - 14, { kalin: true, hiza: "center" });
    yazi(ctx, "B", bx, cy - R - 14, { kalin: true, hiza: "center" });
  }
  const slotA = (i) => [ax + 34 * Math.cos(i * Math.PI / 3), cy + 34 * Math.sin(i * Math.PI / 3)];
  const slotB = (j) => [bx + 30 * Math.cos(Math.PI / 3 + j * TAM / 3), cy + 30 * Math.sin(Math.PI / 3 + j * TAM / 3)];
  const temas = [(ax + bx) / 2, cy];
  const sayac = dokunmaSayac(p);
  if (K.ust) kat(ctx, 1 - yumusat(pencere(p, 0.3, 0.7)), () => yazi(ctx, "nötr", bx, cy, { hiza: "center", taban: "middle", renk: etema.ikincil }));
  for (let i = 0; i < N_DOKUNMA; i++) {
    if (i % 2 === 0) { const c = slotA(i); yuk(ctx, c[0], c[1], -1); continue; }
    const j = (i - 1) / 2, u = yumusat(ucus(p, dokunmaBas(j), DOKUNMA_SURE));
    const c = bezier(slotA(i), temas, slotB(j), u); yuk(ctx, c[0], c[1], -1);
  }
  if (K.ust) kat(ctx, yumusat(pencere(p, 0.28, 0.4)) * (1 - yumusat(pencere(p, 0.7, 0.8))), () =>
    yazi(ctx, "elektronlar A'dan B'ye geçer", w / 2, 300, { hiza: "center", renk: MAVI, kalin: true }));
  sayacYaz(ctx, w, `A ${isaretli(sayac.A)} · B ${isaretli(sayac.B)} · toplam ${isaretli(sayac.toplam)}`);
}

// ----- Bölüm 3: etki ile yükleme -----
const E_CX = 380, E_CY = 190, E_R = 82, ZEMIN_Y = 322, ROD_UZAK = 60, ROD_YAKIN = 255;
const solIyon = (j) => [E_CX - 56, E_CY + (j - 1) * 34];
const sagIyon = (j) => [E_CX + 10, E_CY + (j - 1) * 34];
const sagFazla = (j) => [E_CX + 52, E_CY + (j - 1) * 34];
const sagE0 = (j) => [E_CX + 28, E_CY + (j - 1) * 34];
const solE0 = (j) => [E_CX - 40, E_CY + (j - 1) * 34];
const halka = (j) => [E_CX + 62 * Math.cos(-Math.PI / 2 + j * TAM / 3), E_CY + 62 * Math.sin(-Math.PI / 2 + j * TAM / 3)];

function bolum3(ctx, w, ind, gnd, cut) {
  baslik(ctx, "Etki ile yükleme");
  // çubuk: yaklaşır (induction), cutAway'de uzaklaşır
  const rodX = karistir(ROD_UZAK, ROD_YAKIN, yumusat(pencere(ind, 0, 0.55))) - (cut > 0 ? (ROD_YAKIN + 100) * yumusat(pencere(cut, 0.15, 0.6)) : 0);
  const rx = rodX - 20;
  K.govde((g, a) => cubuk(g, rodX, E_CY - 65, rodX, E_CY + 65, { r: 20, renk: R3E.ebonit, a }), () => {
    yuvarlakDikdortgen(ctx, rx, E_CY - 85, 40, 170, 10); ctx.fillStyle = alfaRenk(MAVI, 0.13); ctx.fill(); ctx.strokeStyle = MAVI; ctx.lineWidth = 3; ctx.stroke();
  });
  for (let j = 0; j < 3; j++) yuk(ctx, rodX, E_CY - 52 + j * 52, -1);
  if (K.ust) yazi(ctx, "çubuk", rodX, E_CY + 108, { hiza: "center", renk: etema.ikincil });
  kure(ctx, E_CX, E_CY, E_R);
  // toprak bağlantısı
  const telUc = ZEMIN_Y, telBas = E_CY + E_R;
  const parcalar = [];
  const gTel = yumusat(pencere(gnd, 0, 0.2));
  if (cut > 0) { const aralik = 20 * yumusat(pencere(cut, 0, 0.2)); parcalar.push([telBas - 6, telBas + 16], [telBas + 16 + aralik, telUc]); }
  else if (gTel > 0) parcalar.push([telBas - 6, karistir(telBas, telUc, gTel)]);
  const topr = gnd > 0 || cut > 0;
  K.govde((g, a) => {
    for (const [u, v] of parcalar) if (v - u > 1) kablo(g, [[E_CX, u], [E_CX, v]], { r: 2.6, renk: R3.bakir, parlak: .7, a });
    if (topr) toprak(g, E_CX, telUc, { a });
  }, () => {
    ctx.strokeStyle = etema.yazi; ctx.lineWidth = 3.5; ctx.lineCap = "round";
    for (const [u, v] of parcalar) { ctx.beginPath(); ctx.moveTo(E_CX, Math.max(u, telBas)); ctx.lineTo(E_CX, v); ctx.stroke(); }
    if (topr) for (const [dy, h] of [[0, 22], [9, 14], [18, 6]]) { ctx.beginPath(); ctx.moveTo(E_CX - h, telUc + dy); ctx.lineTo(E_CX + h, telUc + dy); ctx.stroke(); }
  });
  if (topr && K.ust) yazi(ctx, "toprak", E_CX + 34, telUc + 9, { renk: etema.ikincil, taban: "middle" });
  // sabit iyonlar (soluk): nötr atom çiftleri; kalın olanlar net yüktür
  for (let j = 0; j < 3; j++) {
    for (const c of [solIyon(j), sagIyon(j)]) yuk(ctx, c[0], c[1], +1, 0.2);
    yuk(ctx, solE0(j)[0], solE0(j)[1], -1, 0.2 * (1 - yumusat(pencere(ind, etkiBas(j), etkiBas(j) + 0.1))));
    yuk(ctx, sagE0(j)[0], sagE0(j)[1], -1, 0.2);
  }
  for (let j = 0; j < 3; j++) {
    const uI = yumusat(ucus(ind, etkiBas(j), ETKI_SURE));
    const uG = yumusat(ucus(gnd, topraBas(j), TOPRAK_SURE));
    const uC = yumusat(ucus(cut, 0.45 + 0.05 * j, 0.35));
    // soldaki (+): elektron gidince açığa çıkar; kesilince yüzeye yayılır
    const sol = lerp2(solIyon(j), halka(j), uC);
    yuk(ctx, sol[0], sol[1], +1, yumusat(pencere(uI, 0, 0.4)));
    // gezgin elektron: sol → sağ yüz (induction) → toprak (ground)
    if (gnd > 0 && uG < 1) {
      const c = yol([sagFazla(j), [E_CX + 30, E_CY + 62], [E_CX, E_CY + E_R], [E_CX, telUc]], uG);
      yuk(ctx, c[0], c[1], -1, 1 - yumusat(pencere(uG, 0.88, 1)));
    } else if (!(gnd > 0)) {
      const c = lerp2(solE0(j), sagFazla(j), uI); yuk(ctx, c[0], c[1], -1, uI > 0 ? 1 : 0);
    }
  }
  const s = etkiSayac(ind, gnd);
  let m;
  if (cut > 0.9) m = `yüzeyde dağıldı · küre toplamı ${isaretli(s.toplam)}`;
  else if (gnd > 0) m = `yakın ${isaretli(s.yakin)} · uzak ${isaretli(s.uzak)} · küre toplamı ${isaretli(s.toplam)}`;
  else m = `yakın ${isaretli(s.yakin)} · uzak ${isaretli(s.uzak)} · toplam ${isaretli(s.toplam)}`;
  sayacYaz(ctx, w, m);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  katmanli(ctx, lab, (k) => { K = k; cizBolumler(ctx, w, kare); });
}

function cizBolumler(ctx, w, kare) {
  const il = (ad) => kare.ilerleme(ad);
  // Bölümün ilk evresi oynarken önceki bölümün son hâli solar; yeni bölüm ilk %20'den sonra başlar.
  const ilk = (ad) => (kare.faz === ad ? pencere(il(ad), 0.2, 1) : il(ad));
  const cur = kare.faz;
  const bolum = cur === "contact" ? 2 : ["induction", "ground", "cutAway"].includes(cur) ? 3 : 1;
  ctx.save();
  if (bolum === 1) bolum1(ctx, w, il("rub"), il("rubResult"));
  if (bolum === 2) {
    kat(ctx, 1 - pencere(il("contact"), 0, 0.18), () => bolum1(ctx, w, 1, 1));
    kat(ctx, pencere(il("contact"), 0.1, 0.3), () => bolum2(ctx, w, ilk("contact")));
  }
  if (bolum === 3) {
    if (cur === "induction") {
      kat(ctx, 1 - pencere(il("induction"), 0, 0.18), () => bolum2(ctx, w, 1));
      kat(ctx, pencere(il("induction"), 0.1, 0.3), () => bolum3(ctx, w, ilk("induction"), 0, 0));
    } else bolum3(ctx, w, 1, il("ground"), il("cutAway"));
  }
  ctx.restore();
}

export const model = { surtunmeSayac, dokunmaSayac, etkiSayac };
