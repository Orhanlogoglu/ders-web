// `magneticMaterials` sahnesi (11. sınıf Elektrik, Manyetik Alan; program dışı zenginleştirme): maddelerin manyetik özellikleri.
// Yalnızca web (Swift karşılığı yok). Üç panel: ferro-, para-, diyamanyetik. Küçük pusula iğneleri = atomik mıknatıslar
// (kırmızı uç N, mavi uç S). Dış alan sağa doğru (mor oklar); solda duran mıknatıs alanı üretir.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, sahneler/_manyetik.js; 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, saydam, alfaRenk, tebesir, tebesirCiz, evre, kutu, pano } from "../anim/teknikCizim.js";
import { N_RENK, S_RENK, B_RENK, ibre, harf, kutup, cubukMiknatis, baslik, satir } from "./_manyetik.js";

export const fazlar = [
  { name: "noField", duration: 3.5 },
  { name: "fieldOn", duration: 5 },
  { name: "fieldOff", duration: 4 },
  { name: "examples", duration: 5.5 },
  { name: "summary", duration: 3.5 },
];

// ---------- Model (saf işlevler) ----------
export const SUTUN = 4, SATIR = 6;
/** Ferromanyetik bölgelerin (alanların) iğne yönleri, derece; toplamları sıfır (dış alan yokken net moment yok). */
export const BOLGE_ACI = [60, 150, -30, -120];
/** Paramanyetikte dış alanın hizalama oranı (ferromanyetikte 1'e kadar çıkar). */
export const PARA_HIZALAMA = 0.22;
/** Ferromanyetikte alan kalkınca kalan hizalanma (kalıcı mıknatıslanma). */
export const KALICI = 0.8;

export function rnd(i, j, tuz) { const x = Math.sin(i * 127.1 + j * 311.7 + tuz * 74.7) * 43758.5453; return x - Math.floor(x); }
/** Bölge numarası: 2×2 bölge (sol/sağ sütun çifti, üst/alt üçer satır). */
export function bolge(k, j) { return (j >= 3 ? 2 : 0) + (k >= 2 ? 1 : 0); }
/** Dış alanın şiddeti 0…1: açılırken artar, kaldırılırken azalır. */
export function alanSiddeti(kare) { return yumusat(kare.ilerleme("fieldOn")) * (1 - yumusat(kare.ilerleme("fieldOff"))); }
/** Ferromanyetik hizalanma w (0 = bölgeler rastgele, 1 = tam hizalı): alan kalkınca KALICI kalır. */
export function ferroHizalama(kare) { return yumusat(kare.ilerleme("fieldOn")) * (1 - (1 - KALICI) * yumusat(kare.ilerleme("fieldOff"))); }
export function paraHizalama(kare) { return PARA_HIZALAMA * alanSiddeti(kare); }
/** İğne yönü (radyan, matematik açısı; 0 = sağ = alan yönü): başlangıç yönü (1−w) ile ölçeklenir → w=1'de alana paralel. */
export function ferroAci(k, j, w) { return (1 - w) * (BOLGE_ACI[bolge(k, j)] * Math.PI / 180 + (rnd(k, j, 1) - 0.5) * 0.45); }
export function paraAci(k, j, w) { return (1 - w) * (rnd(k, j, 2) * 2 - 1) * Math.PI; }
/** Net kuvvet işareti ve göreli büyüklük (alan şiddeti 1'de): ferro güçlü çekim, para çok zayıf çekim, dia zayıf itme. */
export const KUVVET = { ferro: 1, para: 0.12, dia: -0.2 };

// ---------- Geometri ----------
const KOL = [{ ad: "Ferromanyetik", x: 6 }, { ad: "Paramanyetik", x: 200 }, { ad: "Diyamanyetik", x: 394 }];
const PW = 185, PY = 38, PH = 202;
const hx = (k) => 24 + 46 * k, hy = (j) => 62 + 31 * j;
const ORNEK = [["demir", "nikel", "kobalt"], ["alüminyum", "platin"], ["bizmut", "bakır", "su"]];
const DURUM_YAZI = [
  ["bölgelerde hizalı", "rastgele", "iğne yok"],
  ["çok hizalanır", "az hizalanır", "zıt küçük moment"],
  ["hizalı kalır", "eski hâline", "eski hâline"],
];
const KUVVET_YAZI = [["güçlü çekim", "çok zayıf çekim", "zayıf itme"], ["kalıcı mıknatıs", "etki yok", "etki yok"]];
const SONUC_YAZI = ["güçlü çekilir", "zayıf çekilir", "zayıf itilir"];

function damla(ctx, cx, cy) {
  ctx.beginPath(); ctx.moveTo(cx, cy - 26);
  ctx.bezierCurveTo(cx + 6, cy - 14, cx + 22, cy - 6, cx + 22, cy + 6);
  ctx.arc(cx, cy + 6, 22, 0, Math.PI, false);
  ctx.bezierCurveTo(cx - 22, cy - 6, cx - 6, cy - 14, cx, cy - 26);
  ctx.fillStyle = alfaRenk(TC.hiz, 0.2); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8);
  satir(ctx, "su", cx, cy + 8, { ag: 700 });
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const f = alanSiddeti(kare), wF = ferroHizalama(kare), wP = paraHizalama(kare);
  const giris = evre(kare.ilerleme("noField"), 0, 0.35);
  const e = evre(kare.ilerleme("examples"), 0, 0.25);       // atomlardan örneklere geçiş
  const pe = kare.ilerleme("examples");
  const s = evre(kare.ilerleme("summary"), 0, 0.4);
  const on = kare.ilerleme("fieldOn"), off = kare.ilerleme("fieldOff");
  const fb = Math.max(f, s);                                              // alt sıradaki mıknatıs/örnek düzeneği
  const ba = (1 - e) + s;
  const titre = ortam == null ? 0 : ortam;
  const aa = giris * (1 - e), oa = e;
  const yaklas = evre(pe, 0.2, 0.5), tepki = evre(pe, 0.5, 0.85);
  const yy = 306;
  /** Atom düzeyi: her ibre { x, y, aci (matematik), boy, a } ya da atom { x, y, a, atom: true }. */
  const atomlar = (c, x0) => {
    const liste = [];
    for (let j = 0; j < SATIR; j++) for (let k = 0; k < SUTUN; k++) {
      const g = pencere(kare.ilerleme("noField"), (k + j * SUTUN) * 0.012, (k + j * SUTUN) * 0.012 + 0.4);
      const x = x0 + hx(k), y = hy(j);
      if (c === 0) liste.push({ x, y, aci: ferroAci(k, j, wF) + Math.sin(titre * 2.3 + k * 1.7 + j) * 0.04 * (1 - wF), boy: 28, a: g });
      else if (c === 1) liste.push({ x, y, aci: paraAci(k, j, wP) + Math.sin(titre * 2.1 + k * 2.3 + j * 1.3) * 0.1 * (1 - wP), boy: 28, a: g });
      else {
        liste.push({ x, y, a: g, atom: true });
        if (f > 0.02) liste.push({ x, y, aci: Math.PI, boy: 17, a: f });   // indüklenen, alana zıt küçük moment
      }
    }
    return liste;
  };
  /** Örnek satırları: { y, mx (mıknatıs x), ga, ad, bx }. */
  const ornekler = (c, x0) => {
    const sat = ORNEK[c], n = sat.length, ys = n === 3 ? [88, 140, 192] : [114, 166];
    const kay = c === 0 ? -12 : c === 1 ? -3 : 7;
    return sat.map((ad, i) => ({ y: ys[i], mx: x0 + 8 - 40 * (1 - yaklas), ga: oa * evre(e < 1 ? e : 1, 0.2 + 0.2 * i, 0.6 + 0.2 * i), ad, bx: x0 + 62 + kay * tepki }));
  };
  const kalici = (c) => c === 0 ? yumusat(off) * (1 - fb) : 0;           // kalıcı mıknatıslanma (ferro)
  ctx.save();
  zemin(ctx, w, h, acilisOrani(kare));

  for (let c = 0; c < 3; c++) {
    const x0 = KOL[c].x, orta = x0 + PW / 2;
    satir(ctx, KOL[c].ad, orta, 24, { ag: 800 });
    saydam(ctx, giris, () => pano(ctx, x0, PY, PW, PH, 10));

    // ---- panel içi: dış alan okları, bölgeler, atomlar, örnekler ----
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 1, PY + 1, PW - 2, PH - 2); ctx.clip();
    if (aa > 0.01) {
      if (c === 0) {
        const bel = 1 - wF;
        saydam(ctx, aa * bel, () => {
          ctx.fillStyle = alfaRenk(TC.cizgi, 0.09);
          ctx.fillRect(x0, PY, PW / 2, 101.5); ctx.fillRect(x0 + PW / 2, 139.5, PW / 2, PY + PH - 139.5);
          kalem(ctx, [[x0 + 93, PY + 6], [x0 + 93, PY + PH - 6]], alfaRenk(TC.cizgi, 0.65), 1.6, { kesik: [7, 5] });
          kalem(ctx, [[x0 + 6, 139.5], [x0 + PW - 6, 139.5]], alfaRenk(TC.cizgi, 0.65), 1.6, { kesik: [7, 5] });
        });
      }
      if (f > 0.02) saydam(ctx, aa * 0.75 * f, () => { for (let j = 0; j < 5; j++) ok(ctx, x0 + 8, hy(j) + 15.5, x0 + 8 + (PW - 16) * f, hy(j) + 15.5, B_RENK, 2); });
      for (const t of atomlar(c, x0)) {
        if (t.atom) saydam(ctx, aa * t.a, () => { ctx.beginPath(); ctx.arc(t.x, t.y, 10, 0, Math.PI * 2); ctx.fillStyle = alfaRenk(TC.cizgi, 0.1); ctx.fill(); tebesirCiz(ctx, TC.soluk, 1.4); });
        else ibre(ctx, t.x, t.y, -t.aci, { boy: t.boy, a: aa * t.a });
      }
    }
    if (oa > 0.01) for (const o of ornekler(c, x0)) {
      cubukMiknatis(ctx, o.mx + 18, o.y, 36, 26, { a: o.ga, boyut: 18 });
      saydam(ctx, o.ga, () => {
        if (o.ad === "su") damla(ctx, o.bx + 56, o.y);
        else { kutu(ctx, o.bx, o.y - 18, 112, 36, { r: 5 }); satir(ctx, o.ad, o.bx + 56, o.y + 1); }
      });
    }
    ctx.restore();

    // ---- alt sıra: mıknatıs + örnek + kuvvet oku ----
    if (ba > 0.01) {
      saydam(ctx, giris * ba, () => {
        ctx.beginPath(); ctx.rect(x0, 280, PW, 52); ctx.clip();
        cubukMiknatis(ctx, x0 + 43 - 70 * (1 - fb), yy, 70, 30, { a: Math.min(1, fb * 4), boyut: 20 });
        kutu(ctx, x0 + 122, yy - 18, 44, 36, { r: 2 });
        const m = kalici(c);
        if (m > 0.01) saydam(ctx, m, () => {
          kutup(ctx, x0 + 122, yy - 18, 22, 36, S_RENK); kutup(ctx, x0 + 144, yy - 18, 22, 36, N_RENK);
          harf(ctx, "S", x0 + 133, yy + 1, 20); harf(ctx, "N", x0 + 155, yy + 1, 20);
        });
        if (c === 0) ok(ctx, x0 + 118, yy, x0 + 118 - 34 * fb, yy, TC.kuvvet, 5);
        else if (c === 1) ok(ctx, x0 + 118, yy, x0 + 118 - 12 * fb, yy, TC.kuvvet, 2);
        else ok(ctx, x0 + 167, yy, x0 + 167 + 14 * fb, yy, TC.kuvvet, 3);
      });
    }

    // ---- metin satırları ----
    const a1 = [giris * (1 - evre(on, 0, 0.2)), evre(on, 0.3, 0.6) * (1 - evre(off, 0, 0.2)), evre(off, 0.3, 0.6)];
    for (let p = 0; p < 3; p++) satir(ctx, DURUM_YAZI[p][c], orta, 262, { a: a1[p] * (1 - e) * (p === 2 ? 1 - e : 1) });
    const k1 = evre(on, 0.6, 0.9) * (1 - evre(off, 0, 0.2)) * (1 - e);
    const k2 = evre(off, 0.55, 0.9) * (1 - e);
    satir(ctx, KUVVET_YAZI[0][c], orta, 358, { a: k1, ag: 700, renk: TC.kuvvet });
    satir(ctx, KUVVET_YAZI[1][c], orta, 358, { a: k2, ag: 700 });
    satir(ctx, SONUC_YAZI[c], orta, 262, { a: e * evre(pe, 0.55, 0.85), ag: 700, renk: TC.kuvvet });
  }

  satir(ctx, "Elektromıknatıs ve transformatör çekirdeği", 292.5, 348, { a: s, ag: 700, renk: TC.ivme });
  satir(ctx, "ferromanyetik maddeden yapılır", 292.5, 373, { a: s, ag: 700, renk: TC.ivme });
  ctx.restore();
}

export const model = { alanSiddeti, ferroHizalama, paraHizalama, ferroAci, paraAci, bolge, KUVVET };
