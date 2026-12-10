// Dalga leğeni (FİZ.10.4.5): doğrusal su dalgalarının düz engelden yansıması ve derinden sığa geçerken kırılması.
// Birebir taşıma: FizikKit/Physics/Waves.swift (RippleTank, model) ve
// FizikDers/Views/WaveSimulations.swift (RippleTankSimulation, TankGeometry, RippleTankCanvas).
// Leğen üstten görülür; birim cm; üreteç solda (x = −30), dalgalar sağa ilerler; sınır (0,0)'dan geçer.
import { RENK, ok } from "../anim/cizim.js";

const DERIN_SURAT = 20, YARI_GEN = 30, YARI_YUK = 20, URETEC_X = -30;
const ERISIM = Math.hypot(YARI_GEN, YARI_YUK);

export const ayarlar = [
  { id: "mode", ad: "Durum", tur: "secim", secenekler: ["Yansıma", "Kırılma"], varsayilan: 0 },
  { id: "angle", ad: "Gelme açısı", min: 0, max: 60, adim: 5, varsayilan: 30, birim: "°", ondalik: 0 },
  { id: "frequency", ad: "Frekans *f*", min: 2, max: 5, adim: 0.5, varsayilan: 4, birim: "Hz", ondalik: 1 },
  { id: "shallowSpeed", ad: "Sığda sürat *v* (kırılmada)", min: 8, max: 20, adim: 2, varsayilan: 12, birim: "cm/s", ondalik: 0 },
  { id: "rays", ad: "Işınlar", tur: "anahtar", varsayilan: true },
];
export const zamanli = true;

const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);
const DAR = " ";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  let m = Math.abs(v).toFixed(ond);
  if (m.includes(".")) m = m.replace(/0+$/, "").replace(/\.$/, "");
  const [t, o] = m.split(".");
  return ((v < 0 && +m !== 0) ? "−" : "") + t + (o ? "," + o : "");
}
function kesikSayi(v) {
  const yakin = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  return sayi(v, yakin(v) ? 0 : yakin(v * 10) ? 1 : 2);
}

// ---- Model (RippleTank) ----
function leğen(deger, zaman) {
  const al = (id, a, b, yedek) => (Number.isFinite(deger[id]) ? sinirla(deger[id], a, b) : yedek);
  const kirilma = deger.mode === 1;
  const aciDerece = al("angle", 0, 60, 30), f = al("frequency", 2, 5, 4), sigSurat = al("shallowSpeed", 8, 20, 12);
  const T = 1 / f;
  const gelme = aciDerece * Math.PI / 180;
  const n = { x: Math.cos(gelme), y: Math.sin(gelme) };
  const cikisSurat = kirilma ? sigSurat : DERIN_SURAT;
  const cikisDerece = kirilma ? Math.asin(Math.sin(gelme) * sigSurat / DERIN_SURAT) * 180 / Math.PI : aciDerece;
  let d2;
  if (!kirilma) {
    const dot = n.x;
    d2 = { x: 1 - 2 * dot * n.x, y: -2 * dot * n.y };
  } else {
    const aci = cikisDerece * Math.PI / 180;
    const tx = 1 - n.x * n.x, ty = -n.x * n.y, tl = Math.hypot(tx, ty);
    d2 = tl > 1e-12
      ? { x: Math.cos(aci) * n.x + Math.sin(aci) * tx / tl, y: Math.cos(aci) * n.y + Math.sin(aci) * ty / tl }
      : n;
  }
  // Leğen dolduktan sonra süreyi 40 periyot geri al (Swift step); görüntü aynı kalır.
  let time = zaman;
  const doluluk = 4 * YARI_GEN / Math.min(DERIN_SURAT, sigSurat) + 10;
  if (time > doluluk + 40 * T) time -= Math.ceil((time - doluluk) / (40 * T) - 1) * 40 * T;
  const tepeZamanlari = [];
  if (time > 0) {
    const adet = Math.floor(time / T) + 1;
    for (let k = 0; k < Math.min(adet, 400); k++) tepeZamanlari.push(time - k * T);
  }
  const gelenTepeler = tepeZamanlari.map((tau) => URETEC_X + DERIN_SURAT * tau).filter((c) => Math.abs(c) <= ERISIM);
  const cikanTepeler = tepeZamanlari.map((tau) => (kirilma ? sigSurat * (tau - (-URETEC_X / DERIN_SURAT)) : URETEC_X + DERIN_SURAT * tau))
    .filter((c) => Math.abs(c) <= ERISIM);
  return {
    kirilma, aciDerece, f, sigSurat, n, d1: { x: 1, y: 0 }, d2, cikisDerece,
    gelenDalgaBoyu: DERIN_SURAT / f, cikanDalgaBoyu: cikisSurat / f, gelenTepeler, cikanTepeler,
  };
}

// Her ayar değişimi ve Sıfırla dalgayı baştan başlatır (Swift: setMode/Incidence/Frequency/ShallowSpeed → reset);
// Işınlar anahtarı başlatmaz.
function leğenZamani(durum) {
  const y = durum.yerel, d = durum.deger;
  const imza = `${d.mode}|${d.angle}|${d.frequency}|${d.shallowSpeed}`;
  if (y.imza !== imza) { y.imza = imza; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  if (durum.azHareket) return 8;   // Hareketi Azalt: leğen dalgalarla dolu
  return Math.max(durum.t - y.basi, 0);
}

export function okumalar(deger) {
  const l = leğen(deger, 0);
  const sat = [
    { ad: "Gelme açısı", deger: sayi(l.aciDerece, 0) + "°", birim: "" },
    { ad: l.kirilma ? "Kırılma açısı" : "Yansıma açısı", deger: sayi(l.cikisDerece, 0) + "°", birim: "" },
    { ad: l.kirilma ? "Derinde *λ*" : "Gelen *λ*", deger: sayi(l.gelenDalgaBoyu, 1), birim: "cm" },
    { ad: l.kirilma ? "Sığda *λ*" : "Yansıyan *λ*", deger: sayi(l.cikanDalgaBoyu, 1), birim: "cm" },
    { ad: l.kirilma ? "Derinde *v*" : "*v*", deger: kesikSayi(DERIN_SURAT), birim: "cm/s" },
  ];
  if (l.kirilma) sat.push({ ad: "Sığda *v*", deger: kesikSayi(l.sigSurat), birim: "cm/s" });
  return sat;
}

export function aciklama(deger) {
  const l = leğen(deger, 0);
  return `${l.kirilma ? "Dalga leğeninde kırılma" : "Dalga leğeninde yansıma"}: gelme açısı ${sayi(l.aciDerece, 0)} derece, ${l.kirilma ? "kırılma" : "yansıma"} açısı ${sayi(l.cikisDerece, 0)} derece`;
}

// ---- Leğen geometrisi (TankGeometry) ----
function kirp(cokgen, n, pozitif) {   // Sutherland–Hodgman: pozitif ise r·n ≥ 0 tarafı kalır
  if (!cokgen.length) return [];
  const isaret = pozitif ? 1 : -1, cikis = [];
  for (let i = 0; i < cokgen.length; i++) {
    const a = cokgen[i], b = cokgen[(i + 1) % cokgen.length];
    const va = isaret * (a[0] * n.x + a[1] * n.y), vb = isaret * (b[0] * n.x + b[1] * n.y);
    if (va >= 0) cikis.push(a);
    if ((va >= 0) !== (vb >= 0)) {
      const t = va / (va - vb);
      cikis.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return cikis;
}
function yay(a, b, yaricap, adim = 24) {
  const alfa = Math.atan2(a[1], a[0]);
  let delta = Math.atan2(b[1], b[0]) - alfa;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  while (delta < -Math.PI) delta += 2 * Math.PI;
  const nk = [];
  for (let k = 0; k <= adim; k++) { const aci = alfa + delta * k / adim; nk.push([yaricap * Math.cos(aci), yaricap * Math.sin(aci)]); }
  return nk;
}
function agirlik(cokgen) {
  if (!cokgen.length) return [0, 0];
  const n = cokgen.length;
  return [cokgen.reduce((s, p) => s + p[0], 0) / n, cokgen.reduce((s, p) => s + p[1], 0) / n];
}

const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
function yaz(ctx, metin, x, y, renk, { boyut = 20, kalin = false, hiza = "center", taban = "middle" } = {}) {
  ctx.font = `${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
  ctx.textAlign = hiza; ctx.textBaseline = taban; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}

export function ciz(ctx, w, h, durum) {
  const l = leğen(durum.deger, leğenZamani(durum));
  const gosterIsin = durum.deger.rays !== false;
  const mürekkep = RENK.yazi, yumusak = RENK.ikincil, su = RENK.dalgalar, gelen = RENK.vurgu, giden = RENK.uyari;
  const olcek = Math.max(Math.min((w - 8) / (2 * YARI_GEN), (h - 8) / (2 * YARI_YUK)), 1);
  const cx = w / 2, cy = h / 2;
  const { n, d1, d2 } = l;
  const p = (q) => [cx + q[0] * olcek, cy - q[1] * olcek];
  const cokgenYolu = (pts) => {
    ctx.beginPath();
    pts.forEach((q, i) => { const [x, y] = p(q); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.closePath();
  };
  const tepeCizgileri = (sabitler, d) => {
    const t = [-d.y, d.x], erisim = ERISIM + 4;
    ctx.beginPath();
    for (const c of sabitler) {
      const b = [c * d.x, c * d.y];
      const [x1, y1] = p([b[0] - erisim * t[0], b[1] - erisim * t[1]]);
      const [x2, y2] = p([b[0] + erisim * t[0], b[1] + erisim * t[1]]);
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    }
  };
  // Açı yazısının yeri: geniş açıda yayın ortasında; dar açıda okun normalden uzak yanında.
  const aciYeri = (a, b, derece, yayNk) => {
    if (derece >= 28) { const o = yayNk[Math.floor(yayNk.length / 2)]; return [o[0] * 1.6, o[1] * 1.6]; }
    const isaret = (a[0] * b[1] - a[1] * b[0]) >= 0 ? 1 : -1;
    const donus = isaret * 20 * Math.PI / 180, r = 9;
    return [r * (b[0] * Math.cos(donus) - b[1] * Math.sin(donus)), r * (b[0] * Math.sin(donus) + b[1] * Math.cos(donus))];
  };

  const dik = [[-YARI_GEN, YARI_YUK], [YARI_GEN, YARI_YUK], [YARI_GEN, -YARI_YUK], [-YARI_GEN, -YARI_YUK]];
  const birinci = kirp(dik, n, false), ikinci = kirp(dik, n, true);

  ctx.save();
  ctx.lineJoin = "miter"; ctx.lineCap = "butt";
  // Su ve ikinci bölge (engel ya da sığ su).
  cokgenYolu(dik); ctx.fillStyle = su + "1A"; ctx.fill();
  if (ikinci.length) { cokgenYolu(ikinci); ctx.fillStyle = l.kirilma ? su + "47" : "rgba(74,84,100,0.45)"; ctx.fill(); }

  // Tepe çizgileri.
  ctx.save(); cokgenYolu(birinci); ctx.clip();
  tepeCizgileri(l.gelenTepeler, d1); ctx.strokeStyle = gelen; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  ctx.save(); cokgenYolu(l.kirilma ? ikinci : birinci); ctx.clip();
  tepeCizgileri(l.cikanTepeler, d2); ctx.strokeStyle = l.kirilma ? gelen : giden; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();

  // Sınır: engelde kalın çizgi, derinlik sınırında kesik çizgi.
  const boyunca = [-n.y, n.x];
  ctx.save(); cokgenYolu(dik); ctx.clip();
  ctx.beginPath();
  ctx.moveTo(...p([-ERISIM * boyunca[0], -ERISIM * boyunca[1]])); ctx.lineTo(...p([ERISIM * boyunca[0], ERISIM * boyunca[1]]));
  if (!l.kirilma) { ctx.strokeStyle = mürekkep; ctx.lineWidth = 6; }
  else { ctx.strokeStyle = "rgba(21,27,38,0.7)"; ctx.lineWidth = 2.5; ctx.setLineDash([10, 6]); }
  ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();

  // Dalga üreteci (sol kenar) ve leğen çerçevesi.
  ctx.beginPath(); ctx.moveTo(...p([-YARI_GEN, YARI_YUK - 1])); ctx.lineTo(...p([-YARI_GEN, -YARI_YUK + 1]));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 8; ctx.stroke();
  cokgenYolu(dik); ctx.strokeStyle = "rgba(21,27,38,0.8)"; ctx.lineWidth = 2.5; ctx.stroke();

  // Bölge adları: alt yarıdaki bölümün ortasında.
  const altIkinci = kirp(ikinci, { x: 0, y: 1 }, false);
  const merkez = agirlik(altIkinci.length ? altIkinci : ikinci);
  if (!l.kirilma) yaz(ctx, "Engel", ...p(merkez), mürekkep, { boyut: 24, kalin: true });
  else {
    yaz(ctx, "Sığ", ...p(merkez), mürekkep, { boyut: 24, kalin: true });
    yaz(ctx, "Derin", ...p([-YARI_GEN + 6, YARI_YUK - 4]), mürekkep, { boyut: 24, kalin: true, hiza: "left", taban: "top" });
  }

  if (gosterIsin) {
    // Normal.
    const nu = p([-14 * n.x, -14 * n.y]);
    ctx.beginPath(); ctx.moveTo(...nu); ctx.lineTo(...p([14 * n.x, 14 * n.y]));
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    yaz(ctx, "normal", nu[0] - 4, nu[1] + 4, mürekkep, { hiza: "right", taban: "top" });

    const orijin = p([0, 0]);
    const a1 = p([-20 * d1.x, -20 * d1.y]), a2 = p([18 * d2.x, 18 * d2.y]);
    ok(ctx, a1[0], a1[1], orijin[0], orijin[1], { renk: gelen, kalinlik: 4, hale: false });
    ok(ctx, orijin[0], orijin[1], a2[0], a2[1], { renk: giden, kalinlik: 4, hale: false });

    const geri = [-d1.x, -d1.y], normalIc = [-n.x, -n.y];
    const normalDis = l.kirilma ? [n.x, n.y] : [-n.x, -n.y];
    const yayCiz = (nk, renk) => {
      ctx.beginPath(); nk.forEach((q, i) => { const [x, y] = p(q); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
    };
    if (l.aciDerece >= 3) {
      const yayIc = yay(normalIc, geri, 7); yayCiz(yayIc, gelen);
      yaz(ctx, sayi(l.aciDerece, 0) + "°", ...p(aciYeri(normalIc, geri, l.aciDerece, yayIc)), gelen);
    }
    if (l.cikisDerece >= 3) {
      const yayDis = yay(normalDis, [d2.x, d2.y], 7); yayCiz(yayDis, giden);
      yaz(ctx, sayi(l.cikisDerece, 0) + "°", ...p(aciYeri(normalDis, [d2.x, d2.y], l.cikisDerece, yayDis)), giden);
    }
  }
  ctx.restore();
}
