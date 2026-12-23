// `chargingMethods` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): üç yükleme yolu tek sahnede, bölüm bölüm.
//   1) Sürtünme: cam çubuk ipeğe sürtülür, elektronlar camdan ipeğe geçer; ayrılınca cam (+), ipek (−) ve çekim.
//   2) Dokunma: (−) yüklü A küresi nötr B küresine dokunur; elektronlar A'dan B'ye akar, yük eşit paylaşılır.
//   3) Etki: (−) çubuk nötr iletken küreye dokunmadan yaklaşır, yükler ayrışır; küre topraklanır, uzak yüzdeki
//      elektronlar toprağa gider; bağlantı kesilip çubuk uzaklaşınca küre (+) yüklü kalır ve yük yüzeye yayılır.
// Yalnızca web: Swift karşılığı yok. Şekil dili: FizikDers/Content/assets/g11-elektrik-surtunme-dokunma.png ve
// ...-etki-ile-yukleme.png (artı kırmızı, eksi mavi, sade daire dolgu). Her bölümde toplam yük sayacı vardır.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, yaz, olc, saydam, alfaRenk, tebesirCiz, yukIsareti, kart, kutu, yerCizgisi } from "../anim/teknikCizim.js";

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
const TAM = Math.PI * 2;
const isaretli = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

const yuk = (ctx, x, y, isaret, alfa = 1, r = 9) => yukIsareti(ctx, x, y, isaret, r, alfa);
const baslik = (ctx, m) => yaz(ctx, m, 18, 28, { ag: 800 });
const sayacYaz = (ctx, w, m) => kart(ctx, m, w / 2, 368, { w });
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
/** İletken küre (isteğe bağlı yalıtkan saplı). */
function kure(ctx, x, y, r, sap = 0) {
  if (sap) {
    kutu(ctx, x - 7, y + r - 2, 14, sap - r, { r: 3, renk: TC.soluk, dolgu: alfaRenk(TC.soluk, 0.25) });
    kutu(ctx, x - 24, y + sap - 2, 48, 9, { r: 3, renk: TC.soluk, dolgu: alfaRenk(TC.soluk, 0.25) });
  }
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = TC.kart; ctx.fill(); ctx.fillStyle = alfaRenk(TC.cizgi, 0.08); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.4);
  ctx.beginPath(); ctx.arc(x, y, r - 7, Math.PI * 1.08, Math.PI * 1.42); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 2);
}

// ----- Bölüm 1: sürtünme -----
function bolum1(ctx, w, rub, res) {
  baslik(ctx, "Sürtünme");
  const x0 = 162, W = 340, ySilk = 250, YUK = 100, YAS = 194, slot = (i) => x0 + W * (i + 0.5) / 4;
  const rodY = res > 0 ? karistir(YAS, YUK, yumusat(pencere(res, 0, 0.55))) : karistir(YUK, YAS, yumusat(pencere(rub, 0, 0.15)));
  const t = pencere(rub, 0.15, 1), dx = rub >= 1 ? 0 : 26 * Math.sin(TAM * 3 * t);
  // ipek (sabit) ve cam çubuk (sürtünürken yatay gidip gelir)
  kutu(ctx, x0, ySilk - 28, W, 56, { r: 14, renk: TC.ivme, dolgu: alfaRenk(TC.ivme, 0.12) });
  for (let x = x0 + 14; x < x0 + W - 10; x += 17) kalem(ctx, [[x, ySilk + 28], [x, ySilk + 36]], alfaRenk(TC.ivme, 0.7), 1.3);
  kutu(ctx, x0 + dx, rodY - 28, W, 56, { r: 28, dolgu: alfaRenk(TC.cizgi, 0.1) });
  kalem(ctx, [[x0 + dx + 34, rodY - 19], [x0 + dx + W - 34, rodY - 19]], alfaRenk(TC.cizgi, 0.4), 2);
  yaz(ctx, "cam çubuk", 14, rodY, { renk: TC.soluk });
  yaz(ctx, "ipek kumaş", 14, ySilk, { renk: TC.soluk });
  const gelen = [];
  for (let k = 0; k < N_SURTUNME; k++) {
    const u = yumusat(ucus(rub, surtunmeBas(k), SURTUNME_SURE));
    yuk(ctx, slot(k) - 22 + dx, rodY, +1); // camda geride kalan (+)
    yuk(ctx, slot(k) - 22, ySilk, +1); yuk(ctx, slot(k), ySilk, -1); // ipeğin nötr çifti
    if (u > 0 && u < 1) kalem(ctx, [[slot(k) + dx, rodY], [slot(k) + 22, ySilk]], alfaRenk(TC.hiz, 0.4), 1.2, { kesik: [4, 5] });
    gelen.push(lerp2([slot(k) + dx, rodY], [slot(k) + 22, ySilk], u)); // gezgin elektron
  }
  for (const g of gelen) yuk(ctx, g[0], g[1], -1);
  // ayrılınca çekim okları
  const g = yumusat(pencere(res, 0.5, 1));
  if (g > 0) {
    const alt = rodY + 28, ox = 470;
    ok(ctx, ox, alt + 6, ox, alt + 6 + 34 * g, TC.kuvvet, 3.6);
    ok(ctx, ox, ySilk - 34, ox, ySilk - 34 - 34 * g, TC.kuvvet, 3.6);
    saydam(ctx, g, () => yaz(ctx, "*F*", ox + 12, alt + 24, { ag: 700, renk: TC.kuvvet }));
    saydam(ctx, g, () => yaz(ctx, "*F*", ox + 12, ySilk - 52, { ag: 700, renk: TC.kuvvet }));
    kart(ctx, "çekim", 540, (alt + ySilk - 28) / 2, { a: g, w });
  }
  const s = surtunmeSayac(rub);
  sayacYaz(ctx, w, `cam ${isaretli(s.cam)} · ipek ${isaretli(s.ipek)} · toplam ${isaretli(s.toplam)}`);
}

// ----- Bölüm 2: dokunma -----
function bolum2(ctx, w, p) {
  baslik(ctx, "Dokunma");
  const R = 62, cy = 175, A0 = 165, B0 = 420, AT = 231, BT = 355;
  const yak = yumusat(pencere(p, 0, 0.22)) * (1 - yumusat(pencere(p, 0.72, 1)));
  const ax = karistir(A0, AT, yak), bx = karistir(B0, BT, yak);
  kure(ctx, ax, cy, R, 96); kure(ctx, bx, cy, R, 96);
  yaz(ctx, "A", ax, cy - R - 18, { ag: 800, capa: "center" });
  yaz(ctx, "B", bx, cy - R - 18, { ag: 800, capa: "center" });
  const slotA = (i) => [ax + 34 * Math.cos(i * Math.PI / 3), cy + 34 * Math.sin(i * Math.PI / 3)];
  const slotB = (j) => [bx + 30 * Math.cos(Math.PI / 3 + j * TAM / 3), cy + 30 * Math.sin(Math.PI / 3 + j * TAM / 3)];
  const temas = [(ax + bx) / 2, cy];
  const sayac = dokunmaSayac(p);
  saydam(ctx, 1 - yumusat(pencere(p, 0.3, 0.7)), () => yaz(ctx, "nötr", bx, cy, { capa: "center", renk: TC.soluk }));
  for (let i = 0; i < N_DOKUNMA; i++) {
    if (i % 2 === 0) { const c = slotA(i); yuk(ctx, c[0], c[1], -1); continue; }
    const j = (i - 1) / 2, u = yumusat(ucus(p, dokunmaBas(j), DOKUNMA_SURE));
    const c = bezier(slotA(i), temas, slotB(j), u); yuk(ctx, c[0], c[1], -1);
  }
  saydam(ctx, yumusat(pencere(p, 0.28, 0.4)) * (1 - yumusat(pencere(p, 0.7, 0.8))), () =>
    yaz(ctx, "elektronlar A'dan B'ye geçer", w / 2, 320, { capa: "center", renk: TC.hiz, ag: 700 }));
  sayacYaz(ctx, w, `A ${isaretli(sayac.A)} · B ${isaretli(sayac.B)} · toplam ${isaretli(sayac.toplam)}`);
}

// ----- Bölüm 3: etki ile yükleme -----
const E_CX = 380, E_CY = 180, E_R = 82, ZEMIN_Y = 310, ROD_UZAK = 60, ROD_YAKIN = 255;
const solIyon = (j) => [E_CX - 56, E_CY + (j - 1) * 34];
const sagIyon = (j) => [E_CX + 10, E_CY + (j - 1) * 34];
const sagFazla = (j) => [E_CX + 52, E_CY + (j - 1) * 34];
const sagE0 = (j) => [E_CX + 28, E_CY + (j - 1) * 34];
const solE0 = (j) => [E_CX - 40, E_CY + (j - 1) * 34];
const halka = (j) => [E_CX + 68 * Math.cos(-Math.PI / 2 + j * TAM / 3), E_CY + 68 * Math.sin(-Math.PI / 2 + j * TAM / 3)];

function bolum3(ctx, w, ind, gnd, cut) {
  baslik(ctx, "Etki ile yükleme");
  // çubuk: yaklaşır (induction), cutAway'de uzaklaşır
  const rodX = karistir(ROD_UZAK, ROD_YAKIN, yumusat(pencere(ind, 0, 0.55))) - (cut > 0 ? (ROD_YAKIN + 100) * yumusat(pencere(cut, 0.15, 0.6)) : 0);
  kutu(ctx, rodX - 20, E_CY - 85, 40, 170, { r: 14, renk: TC.hiz, dolgu: alfaRenk(TC.hiz, 0.14) });
  for (let j = 0; j < 3; j++) yuk(ctx, rodX, E_CY - 52 + j * 52, -1, 1, 10);
  yaz(ctx, "(−) çubuk", rodX, E_CY + 108, { capa: "center", renk: TC.soluk });
  kure(ctx, E_CX, E_CY, E_R);
  // toprak bağlantısı
  const telUc = ZEMIN_Y, telBas = E_CY + E_R;
  const parcalar = [];
  const gTel = yumusat(pencere(gnd, 0, 0.2));
  if (cut > 0) { const aralik = 20 * yumusat(pencere(cut, 0, 0.2)); parcalar.push([telBas, telBas + 16], [telBas + 16 + aralik, telUc]); }
  else if (gTel > 0) parcalar.push([telBas, karistir(telBas, telUc, gTel)]);
  for (const [u, v] of parcalar) if (v - u > 1) kalem(ctx, [[E_CX, u], [E_CX, v]], TC.cizgi, 3);
  if (gnd > 0 || cut > 0) {
    saydam(ctx, cut > 0 ? 1 : gTel, () => {
      yerCizgisi(ctx, E_CX - 26, E_CX + 26, telUc, 10);
      yaz(ctx, "toprak", E_CX + 34, telUc + 6, { renk: TC.soluk });
    });
  }
  // sabit iyonlar (soluk): nötr atom çiftleri; kalın olanlar net yüktür
  for (let j = 0; j < 3; j++) {
    for (const c of [solIyon(j), sagIyon(j)]) yuk(ctx, c[0], c[1], +1, 0.28);
    yuk(ctx, solE0(j)[0], solE0(j)[1], -1, 0.28 * (1 - yumusat(pencere(ind, etkiBas(j), etkiBas(j) + 0.1))));
    yuk(ctx, sagE0(j)[0], sagE0(j)[1], -1, 0.28);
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

export function ciz(ctx, w, h, kare) {
  zemin(ctx, w, h, acilisOrani(kare));
  const il = (ad) => kare.ilerleme(ad);
  // Bölümün ilk evresi oynarken önceki bölümün son hâli solar; yeni bölüm ilk %20'den sonra başlar.
  const ilk = (ad) => (kare.faz === ad ? pencere(il(ad), 0.2, 1) : il(ad));
  const cur = kare.faz;
  const bolum = cur === "contact" ? 2 : ["induction", "ground", "cutAway"].includes(cur) ? 3 : 1;
  if (bolum === 1) bolum1(ctx, w, il("rub"), il("rubResult"));
  if (bolum === 2) {
    saydam(ctx, 1 - pencere(il("contact"), 0, 0.1), () => bolum1(ctx, w, 1, 1));
    saydam(ctx, pencere(il("contact"), 0.1, 0.3), () => bolum2(ctx, w, ilk("contact")));
  }
  if (bolum === 3) {
    if (cur === "induction") {
      saydam(ctx, 1 - pencere(il("induction"), 0, 0.1), () => bolum2(ctx, w, 1));
      saydam(ctx, pencere(il("induction"), 0.1, 0.3), () => bolum3(ctx, w, ilk("induction"), 0, 0));
    } else bolum3(ctx, w, 1, il("ground"), il("cutAway"));
  }
}

export const model = { surtunmeSayac, dokunmaSayac, etkiSayac };
