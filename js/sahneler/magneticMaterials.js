// `magneticMaterials` sahnesi (11. sınıf Elektrik, Manyetik Alan; program dışı zenginleştirme): maddelerin manyetik özellikleri.
// Yalnızca web (Swift karşılığı yok). Üç panel: ferro-, para-, diyamanyetik. Küçük pusula iğneleri = atomik mıknatıslar
// (kırmızı uç N, mavi uç S). Dış alan sağa doğru (mor oklar); solda duran mıknatıs alanı üretir.
import { RENK, yazi, yumusat, alfaRenk, ok as okCiz, pencere, yuvarlakDikdortgen, dikeyGrad } from "../anim/cizim.js";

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
const KIRMIZI = "#D32F2F", MAVI = "#0066E6", MOR = RENK.elektrik, INK = RENK.ink;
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

function igne(ctx, x, y, aci, boy = 26, alfa = 1) {
  const c = Math.cos(aci), s = -Math.sin(aci), h = boy / 2, g = boy * 0.17;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.lineJoin = "round"; ctx.lineWidth = 1; ctx.strokeStyle = alfaRenk(INK, 0.7);
  for (const [r, t] of [[KIRMIZI, 1], [MAVI, -1]]) {
    ctx.fillStyle = r; ctx.beginPath();
    ctx.moveTo(x + t * c * h, y + t * s * h); ctx.lineTo(x - s * g, y + c * g); ctx.lineTo(x + s * g, y - c * g); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill();
  ctx.restore();
}

function mikn(ctx, x, y, w, h, alfa) {
  if (alfa <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const yarim = w / 2;
  for (const [cx, r, ad] of [[x, MAVI, "S"], [x + yarim, KIRMIZI, "N"]]) {
    ctx.fillStyle = r; ctx.fillRect(cx, y - h / 2, yarim, h);
    if (h >= 24) yazi(ctx, ad, cx + yarim / 2, y + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  }
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x, y - h / 2, w, h);
  ctx.restore();
}

function blok(ctx, x, y, w, h, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, x, y - h / 2, w, h, 5);
  ctx.fillStyle = dikeyGrad(ctx, y - h / 2, y + h / 2, "#E3E6E9", "#9AA2AB"); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.stroke();
  ctx.restore();
}

function damla(ctx, cx, cy, kayma, alfa) {
  ctx.save(); ctx.globalAlpha *= alfa; cx += kayma;
  ctx.beginPath(); ctx.moveTo(cx, cy - 26);
  ctx.bezierCurveTo(cx + 6, cy - 14, cx + 22, cy - 6, cx + 22, cy + 6);
  ctx.arc(cx, cy + 6, 22, 0, Math.PI, false);
  ctx.bezierCurveTo(cx - 22, cy - 6, cx - 6, cy - 14, cx, cy - 26);
  ctx.fillStyle = "#A9D3F5"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#3C7DB8"; ctx.stroke();
  yazi(ctx, "su", cx, cy + 8, { kalin: true, hiza: "center", taban: "middle", renk: "#1F4F7A" });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const f = alanSiddeti(kare), wF = ferroHizalama(kare), wP = paraHizalama(kare);
  const giris = yumusat(pencere(kare.ilerleme("noField"), 0, 0.35));
  const e = yumusat(pencere(kare.ilerleme("examples"), 0, 0.25));       // atomlardan örneklere geçiş
  const pe = kare.ilerleme("examples");
  const s = yumusat(pencere(kare.ilerleme("summary"), 0, 0.4));
  const on = kare.ilerleme("fieldOn"), off = kare.ilerleme("fieldOff");
  const fb = Math.max(f, s);                                              // alt sıradaki mıknatıs/örnek düzeneği
  const ba = (1 - e) + s;
  const titre = ortam == null ? 0 : ortam;
  ctx.save();

  for (let c = 0; c < 3; c++) {
    const x0 = KOL[c].x;
    // başlık + panel
    yazi(ctx, KOL[c].ad, x0 + PW / 2, 24, { kalin: true, hiza: "center", taban: "middle" });
    ctx.save(); ctx.globalAlpha = giris;
    yuvarlakDikdortgen(ctx, x0, PY, PW, PH, 10);
    ctx.fillStyle = "rgba(231,233,236,0.5)"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = alfaRenk(INK, 0.4); ctx.stroke();
    ctx.restore();

    // ---- atom düzeyi ----
    const aa = giris * (1 - e);
    if (aa > 0.01) {
      ctx.save(); ctx.globalAlpha = aa;
      yuvarlakDikdortgen(ctx, x0, PY, PW, PH, 10); ctx.clip();
      // dış alan okları (mor)
      if (f > 0.02) for (let j = 0; j < 5; j++) {
        ctx.save(); ctx.globalAlpha = aa * 0.45 * f;
        const y = hy(j) + 15.5; okCiz(ctx, x0 + 8, y, x0 + PW - 8, y, { renk: MOR, kalinlik: 4, hale: false });
        ctx.restore();
      }
      if (c === 0) {
        // bölge zemini ve sınırları (hizalanınca silinir)
        const bel = 1 - wF;
        const bol = [[0, 0], [1, 0], [0, 1], [1, 1]];
        ctx.save(); ctx.globalAlpha = aa * 0.16 * bel;
        for (let d = 0; d < 4; d++) {
          if ((d + (d >> 1)) % 2) continue;
          const [bx, by] = bol[d];
          ctx.fillStyle = "#A65A00"; ctx.fillRect(x0 + bx * PW / 2, by ? 139.5 : PY, PW / 2, by ? PY + PH - 139.5 : 139.5 - PY);
        }
        ctx.restore();
        ctx.save(); ctx.globalAlpha = aa * 0.8 * bel; ctx.setLineDash([7, 5]); ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F";
        ctx.beginPath(); ctx.moveTo(x0 + 93, PY + 6); ctx.lineTo(x0 + 93, PY + PH - 6); ctx.moveTo(x0 + 6, 139.5); ctx.lineTo(x0 + PW - 6, 139.5); ctx.stroke();
        ctx.restore();
      }
      for (let j = 0; j < SATIR; j++) for (let k = 0; k < SUTUN; k++) {
        const g = pencere(kare.ilerleme("noField"), (k + j * SUTUN) * 0.012, (k + j * SUTUN) * 0.012 + 0.4);
        const x = x0 + hx(k), y = hy(j);
        if (c === 0) igne(ctx, x, y, ferroAci(k, j, wF) + Math.sin(titre * 2.3 + k * 1.7 + j) * 0.04 * (1 - wF), 26, g);
        else if (c === 1) igne(ctx, x, y, paraAci(k, j, wP) + Math.sin(titre * 2.1 + k * 2.3 + j * 1.3) * 0.1 * (1 - wP), 26, g);
        else {
          ctx.save(); ctx.globalAlpha *= g;
          ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fillStyle = "#C9CDD3"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#7D858F"; ctx.stroke();
          ctx.restore();
          if (f > 0.02) igne(ctx, x, y, Math.PI, 14, f);                     // indüklenen, alana zıt küçük moment
        }
      }
      ctx.restore();
    }

    // ---- örnekler (çubuk üzerinde mıknatıs yaklaşır) ----
    const oa = e;
    if (oa > 0.01) {
      const sat = ORNEK[c], n = sat.length, ys = n === 3 ? [88, 140, 192] : [114, 166];
      const yaklas = yumusat(pencere(pe, 0.2, 0.5)), tepki = yumusat(pencere(pe, 0.5, 0.85));
      const kay = c === 0 ? -12 : c === 1 ? -3 : 7;
      ctx.save(); yuvarlakDikdortgen(ctx, x0, PY, PW, PH, 10); ctx.clip();
      for (let i = 0; i < n; i++) {
        const ga = oa * yumusat(pencere(e < 1 ? e : 1, 0.2 + 0.2 * i, 0.6 + 0.2 * i));
        const y = ys[i];
        mikn(ctx, x0 + 8 - 40 * (1 - yaklas), y, 36, 26, ga);
        const bx = x0 + 62 + kay * tepki;
        if (sat[i] === "su") damla(ctx, bx + 56, y, 0, ga);
        else {
          blok(ctx, bx, y, 112, 36, ga);
          ctx.save(); ctx.globalAlpha *= ga; yazi(ctx, sat[i], bx + 56, y + 1, { hiza: "center", taban: "middle" }); ctx.restore();
        }
      }
      ctx.restore();
    }

    // ---- alt sıra: mıknatıs + örnek + kuvvet oku ----
    if (ba > 0.01) {
      ctx.save(); ctx.globalAlpha = giris * ba; ctx.beginPath(); ctx.rect(x0, 280, PW, 50); ctx.clip();
      const yy = 306;
      mikn(ctx, x0 + 8 - 70 * (1 - fb), yy, 70, 28, Math.min(1, fb * 4));
      blok(ctx, x0 + 122, yy, 44, 36);
      if (c === 0) {
        const m = yumusat(off) * (1 - fb);                                     // kalıcı mıknatıslanma
        if (m > 0.01) { ctx.save(); ctx.globalAlpha *= m * 0.9; ctx.fillStyle = MAVI; ctx.fillRect(x0 + 122, yy - 18, 22, 36); ctx.fillStyle = KIRMIZI; ctx.fillRect(x0 + 144, yy - 18, 22, 36); ctx.restore(); }
      }
      if (c === 0) okCiz(ctx, x0 + 118, yy, x0 + 118 - 34 * fb, yy, { renk: RENK.kuvvet, kalinlik: 7 });
      else if (c === 1) okCiz(ctx, x0 + 118, yy, x0 + 118 - 12 * fb, yy, { renk: RENK.kuvvet, kalinlik: 2.5 });
      else okCiz(ctx, x0 + 167, yy, x0 + 167 + 14 * fb, yy, { renk: RENK.kuvvet, kalinlik: 3.5 });
      ctx.restore();
    }

    // ---- metin satırları ----
    const orta = x0 + PW / 2;
    const a1 = [giris * (1 - yumusat(pencere(on, 0, 0.2))),
      yumusat(pencere(on, 0.3, 0.6)) * (1 - yumusat(pencere(off, 0, 0.2))),
      yumusat(pencere(off, 0.3, 0.6))];
    for (let p = 0; p < 3; p++) {
      const a = a1[p] * (1 - e) * (p === 2 ? 1 - e : 1);
      if (a > 0.01) { ctx.save(); ctx.globalAlpha = a; yazi(ctx, DURUM_YAZI[p][c], orta, 262, { hiza: "center", taban: "middle" }); ctx.restore(); }
    }
    const k1 = yumusat(pencere(on, 0.6, 0.9)) * (1 - yumusat(pencere(off, 0, 0.2))) * (1 - e);
    const k2 = yumusat(pencere(off, 0.55, 0.9)) * (1 - e);
    for (const [a, ad, ix] of [[k1, KUVVET_YAZI[0][c], 0], [k2, KUVVET_YAZI[1][c], 1]]) {
      if (a > 0.01) { ctx.save(); ctx.globalAlpha = a; yazi(ctx, ad, orta, 358, { kalin: true, hiza: "center", taban: "middle", renk: ix === 0 ? RENK.kuvvet : INK }); ctx.restore(); }
    }
    const ea = e * yumusat(pencere(pe, 0.55, 0.85));
    if (ea > 0.01) { ctx.save(); ctx.globalAlpha = ea; yazi(ctx, SONUC_YAZI[c], orta, 262, { kalin: true, hiza: "center", taban: "middle", renk: c === 2 ? RENK.hiz : RENK.kuvvet }); ctx.restore(); }
  }

  if (s > 0.01) {
    ctx.save(); ctx.globalAlpha = s;
    yazi(ctx, "Elektromıknatıs ve transformatör çekirdeği", 292.5, 352, { kalin: true, hiza: "center", taban: "middle", renk: RENK.uyari });
    yazi(ctx, "ferromanyetik maddeden yapılır", 292.5, 376, { kalin: true, hiza: "center", taban: "middle", renk: RENK.uyari });
    ctx.restore();
  }
  ctx.restore();
}

export const model = { alanSiddeti, ferroHizalama, paraHizalama, ferroAci, paraAci, bolge, KUVVET };
