// Tek yarıkta kırınım (12.3.1.4): ışığın tek yarıkta kırınımı. Solda karanlık oda (kaynak, tek yarık, perde, dalga tepeleri,
// perdedeki küçültülmüş desen), sağda perdedeki desenin yakından görüntüsü, milimetrik cetvel ve merkezî saçağın genişliği 2Δx.
// Birebir taşıma (serbest mod: tur döngüyle oynar; desen ve gösterge hep tam, yalnızca dalga tepeleri kayar):
// FizikKit/Simulations/SingleSlit/SingleSlitExperiment.swift (model) ve
// FizikDers/Simulations/SingleSlit/SingleSlitScene.swift (çizim).
import { RENK, alfaRenk } from "../anim/cizim.js";

const NM = 1e-9, MM = 1e-3;
const SURE = 3.0, DALGA_PERIYODU = 0.75, TUR_SONU_BEKLEME = 1.5;
const MERCEK_ARALIKLARI = [2, 5, 10, 20, 50, 100, 200], MERCEK_PAYI = 2.4;
const ODA_DESEN_ARALIGI = 64;   // karanlık odada tezgah yüksekliğinin karşılık geldiği uzunluk (mm)
const ARALIK = { slitWidth: [0.05, 0.5], screenDistance: [0.5, 2] };

export const ayarlar = [
  { id: "wavelength", ad: "Dalga boyu *λ*", min: 400, max: 700, adim: 10, varsayilan: 600, birim: "nm", ondalik: 0 },
  { id: "slitWidth", ad: "Yarık genişliği *w*", min: 0.05, max: 0.5, adim: 0.05, varsayilan: 0.1, birim: "mm", ondalik: 2 },
  { id: "screenDistance", ad: "Perde uzaklığı *L*", min: 0.5, max: 2, adim: 0.1, varsayilan: 1, birim: "m", ondalik: 1 },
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
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;

// ---- Model ----
function kur(deger) {
  const al = (a) => (Number.isFinite(deger[a.id]) ? sinirla(deger[a.id], a.min, a.max) : a.varsayilan);
  const dalga = al(ayarlar[0]) * NM, genislik = al(ayarlar[1]) * MM, uzaklik = al(ayarlar[2]);
  const yan = dalga * uzaklik / genislik;   // Δx (m): merkezden ilk karanlık saçağa uzaklık
  return {
    dalga, genislik, uzaklik, yan, merkez: 2 * yan,
    siddet: (y) => {
      if (!Number.isFinite(y) || !(yan > 0) || !Number.isFinite(yan)) return 0;
      const beta = Math.PI * y / yan;
      if (Math.abs(beta) <= 1e-9) return 1;
      const o = Math.sin(beta) / beta; return o * o;
    },
  };
}
const goruntuSeviyesi = (i) => (Number.isFinite(i) && i > 0 ? Math.sqrt(Math.min(i, 1)) : 0);
function mercekAraligi(merkezMM) {
  if (!Number.isFinite(merkezMM) || !(merkezMM > 0)) return MERCEK_ARALIKLARI[0];
  return MERCEK_ARALIKLARI.find((a) => a >= MERCEK_PAYI * merkezMM) ?? MERCEK_ARALIKLARI[MERCEK_ARALIKLARI.length - 1];
}
function gorunurRenk(nm) {
  const w = Number.isNaN(nm) ? 550 : sinirla(nm, 380, 780);
  let r = 0, g = 0, b = 0;
  if (w < 440) { r = (440 - w) / 60; b = 1; }
  else if (w < 490) { g = (w - 440) / 50; b = 1; }
  else if (w < 510) { g = 1; b = (510 - w) / 20; }
  else if (w < 580) { r = (w - 510) / 70; g = 1; }
  else if (w < 645) { r = 1; g = (645 - w) / 65; }
  else r = 1;
  const f = w < 420 ? 0.8 + 0.2 * (w - 380) / 40 : w <= 700 ? 1 : 0.8 + 0.2 * (780 - w) / 80;
  const ayar = (c) => (c <= 0 ? 0 : Math.pow(Math.min(c * f, 1), 0.8));
  return [ayar(r), ayar(g), ayar(b)];
}
const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
const dalgaEvresi = (t) => { if (!(t > 0)) return 0; const turlar = t / DALGA_PERIYODU; return turlar - Math.floor(turlar); };

function turZamani(durum) {
  if (durum.azHareket) return SURE;
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.basi = durum.t; }
  if (durum.t < y.basi) y.basi = durum.t;
  const dongu = SURE + TUR_SONU_BEKLEME * durum.hiz;
  return Math.min(Math.max(durum.t - y.basi, 0) % dongu, SURE);
}

export function okumalar(deger) {
  const s = kur(deger);
  return [{ ad: "Merkezî aydınlık saçağın genişliği 2Δ*x*", deger: sayi(s.merkez / MM, 2), birim: "mm" }];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Tek yarık düzeneği: ışık kaynağı, tek yarık ve perde; yanında perdedeki desenin yakından görüntüsü ve milimetrik cetvel. Dalga boyu ${sayi(s.dalga / NM, 0)} nanometre, yarık genişliği ${sayi(s.genislik / MM, 2)} milimetre, perde uzaklığı ${sayi(s.uzaklik, 1)} metre`;
}

// ---- Çizim ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
const fontu = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
function olc(ctx, metin, boyut, kalin) {
  let toplam = 0;
  for (const p of metin.split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.length > 2;
    ctx.font = fontu(boyut, kalin, i); toplam += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return toplam;
}
/** *eğik* işaretli metin; hiza left|center|right, taban top|middle|bottom. */
function yaz(ctx, metin, x, y, renk, { boyut = 20, kalin = false, hiza = "center", taban = "middle" } = {}) {
  const g = olc(ctx, metin, boyut, kalin);
  let px = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  ctx.textAlign = "left"; ctx.textBaseline = taban; ctx.fillStyle = renk;
  for (const p of metin.split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.length > 2, m = i ? p.slice(1, -1) : p;
    ctx.font = fontu(boyut, kalin, i); ctx.fillText(m, px, y); px += ctx.measureText(m).width;
  }
}
const yuvarlak = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
/** Swift ArrowPaths: başlık 4,5×, yarı genişlik 2,6×; halesiz. `ciz: false` ise yalnızca gövde ve başlığı çizmeden geometriyi döndürür. */
function okGeometri(x0, y0, x1, y1, kalinlik) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  return { x0, y0, bx, by, uc: [[x1, y1], [bx - uy * yari, by + ux * yari], [bx + uy * yari, by - ux * yari]] };
}
function okYolGovde(ctx, g) { ctx.beginPath(); ctx.moveTo(g.x0, g.y0); ctx.lineTo(g.bx, g.by); }
function okYolBas(ctx, g) { ctx.beginPath(); ctx.moveTo(...g.uc[0]); ctx.lineTo(...g.uc[1]); ctx.lineTo(...g.uc[2]); ctx.closePath(); }
function ok(ctx, x0, y0, x1, y1, renk, kalinlik) {
  const g = okGeometri(x0, y0, x1, y1, kalinlik);
  okYolGovde(ctx, g); ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  okYolBas(ctx, g); ctx.fillStyle = renk; ctx.fill();
}
const kesr = (v, [a, b]) => sinirla((v - a) / (b - a), 0, 1);

const SATIR = 24, OKUMA_YUK = 29;

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const evre = dalgaEvresi(turZamani(durum));
  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, kenar = RENK.cizgi, vurgu = RENK.vurgu;
  const oda = "#0B1424", odaParca = "#AEB8C8", odaYazi = "#EEF2F8", isaretci = "#FFFFFF";
  const nm = s.dalga / NM;
  const renk = gorunurRenk(nm);
  const isik = (a) => rgba(renk, a);

  const genislikMM = s.genislik / MM;
  const uzaklikKesri = kesr(s.uzaklik, ARALIK.screenDistance), genislikKesri = kesr(genislikMM, ARALIK.slitWidth);
  const dalgaOrani = nm / 700;
  const merkezMM = s.merkez / MM, aralikMercek = mercekAraligi(merkezMM);
  const okumaMetni = nicelik(merkezMM, "mm", 2);

  ctx.save();
  // ---- Yerleşim ----
  const dolgu = 10;
  const sembol = "2Δ*x*";
  const okumaGen = olc(ctx, sembol + " = " + nicelik(88.88, "mm", 2), 24, true);
  const sutunGen = Math.min(Math.max(okumaGen + 2 * dolgu, w * 0.3), w * 0.45);
  const sutun = { x: w - sutunGen, y: 0, g: sutunGen, y2: h };
  const solGen = Math.max(w - sutunGen - 16, 40);

  const yarikAd = "Tek yarık", wMetin = "*w* = " + nicelik(genislikMM, "mm", 2), perdeAd = "Perde";
  const yarikG = olc(ctx, yarikAd, 20, false), wG = olc(ctx, wMetin, 20, false), perdeG = olc(ctx, perdeAd, 20, false);
  const satirYuk = Math.max(SATIR, 20), ustBant = 2 * satirYuk + 6, altBant = satirYuk + 6;
  const kutu = { x: 0, y: ustBant, g: solGen, y2: Math.max(h - ustBant - altBant, 60) };
  const kutuYolu = () => yuvarlak(ctx, kutu.x, kutu.y, kutu.g, kutu.y2, 12);

  const tezgahUst = kutu.y + 14, tezgahAlt = Math.max(kutu.y + kutu.y2 - satirYuk - 28, tezgahUst + 30);
  const tezgahYuk = tezgahAlt - tezgahUst, tezgahOrta = (tezgahUst + tezgahAlt) / 2;

  const kaynakG = Math.min(Math.max(kutu.g * 0.1, 26), 46), kaynakY = Math.min(Math.max(tezgahYuk * 0.22, 24), 44);
  const kaynak = { x: kutu.x + 10, y: tezgahOrta - kaynakY / 2, g: kaynakG, y2: kaynakY };
  const kaynakSag = kaynak.x + kaynak.g;
  const engelX = Math.max(kutu.x + kutu.g * 0.3, kaynakSag + 24);
  const perdeX = Math.min(engelX + kutu.g * (0.36 + 0.26 * uzaklikKesri), kutu.x + kutu.g - 16);
  const yol = Math.max(perdeX - engelX, 1);
  // Ölçekli değil: w, λ ve L çizimde ayrı ölçeklerle çizilir.
  const yarikAcik = Math.max(4, tezgahYuk * (0.025 + 0.05 * genislikKesri));
  const yarikUst = tezgahOrta - yarikAcik / 2, yarikAlt = tezgahOrta + yarikAcik / 2;
  const tepe = Math.max(tezgahYuk * 0.11 * dalgaOrani, 4);
  const desenOlcek = tezgahYuk / ODA_DESEN_ARALIGI;
  const parcaUst = tezgahUst - 6, parcaAlt = tezgahAlt + 6;
  const enBuyukYari = (parcaAlt - parcaUst) / 2;
  const merkezYari = Math.min(Math.max(merkezMM / 2 * desenOlcek, yarikAcik / 2), enBuyukYari);
  const disYari = Math.min(Math.max(merkezMM * desenOlcek, yarikAcik / 2 + 2), enBuyukYari);
  const yayilma = Math.min(Math.max(Math.atan((disYari - yarikAcik / 2) / yol), 0.06), 1.3);

  // Sağ sütun.
  const okumaKutu = { x: sutun.x, y: sutun.y + 2, g: sutunGen, y2: OKUMA_YUK + 2 * dolgu };
  const baslik = "Perdedeki desen", baslikG = olc(ctx, baslik, 20, false), baslikGoster = baslikG <= sutunGen;
  const birimUst = okumaKutu.y + okumaKutu.y2 + 10 + (baslikGoster ? SATIR + 4 : 0);
  const seritUst = birimUst + 1.5 * satirYuk + 4;
  const seritAlt = Math.max(sutun.y + sutun.y2 - satirYuk / 2 - 2, seritUst + 40);
  const seritGen = Math.min(Math.max(sutunGen * 0.45, 56), 120);
  const serit = { x: sutun.x, y: seritUst, g: seritGen, y2: seritAlt - seritUst };
  const seritOrta = serit.y + serit.y2 / 2;
  const nmBasi = serit.y2 / aralikMercek;

  // ---- Üst etiketler ----
  const satir2Y = kutu.y - 4, satir1Y = satir2Y - satirYuk;
  const yarikEtiketX = Math.max(engelX, Math.max(wG, yarikG) / 2 + 2);
  yaz(ctx, yarikAd, yarikEtiketX, satir1Y, mürekkep, { taban: "bottom" });
  yaz(ctx, wMetin, yarikEtiketX, satir2Y, mürekkep, { taban: "bottom" });
  const perdeEtiketX = Math.min(perdeX + 3, kutu.x + kutu.g - perdeG / 2 - 2);
  const carpisma = perdeEtiketX - perdeG / 2 < yarikEtiketX + wG / 2 + 8;
  yaz(ctx, perdeAd, perdeEtiketX, carpisma ? satir1Y : satir2Y, mürekkep, { taban: "bottom" });

  // ---- Karanlık oda ----
  kutuYolu(); ctx.fillStyle = oda; ctx.fill();
  yuvarlak(ctx, kaynak.x, kaynak.y, kaynak.g, kaynak.y2, 6); ctx.fillStyle = odaParca; ctx.fill();
  ctx.fillStyle = isik(1);
  ctx.fillRect(kaynakSag - 6, tezgahOrta - kaynak.y2 * 0.22, 6, kaynak.y2 * 0.44);

  // Gelen ışık: kaynaktan yarığa düzlem dalga.
  const demetYari = yarikAcik / 2 + Math.max(10, tezgahYuk * 0.06);
  if (engelX > kaynakSag) {
    ctx.fillStyle = isik(0.22);
    ctx.fillRect(kaynakSag, tezgahOrta - demetYari, engelX - kaynakSag, 2 * demetYari);
    ctx.beginPath();
    for (let j = 1; ; j++) {
      const x = engelX - tepe * (j - evre);
      if (x <= kaynakSag) break;
      if (x <= engelX) { ctx.moveTo(x, tezgahOrta - demetYari); ctx.lineTo(x, tezgahOrta + demetYari); }
    }
    ctx.strokeStyle = isik(0.9); ctx.lineWidth = 2; ctx.stroke();
  }

  // Yarıktan sonra: perdeye yayılan ışık (merkezî demet ve soluk yan demet) ve kırınan dalga tepeleri.
  ctx.save();
  ctx.beginPath(); ctx.rect(engelX, parcaUst, perdeX - engelX, parcaAlt - parcaUst); ctx.clip();
  for (const [yari, alfa] of [[disYari, 0.06], [merkezYari, 0.14]]) {
    ctx.beginPath();
    ctx.moveTo(engelX, yarikUst); ctx.lineTo(perdeX, tezgahOrta - yari); ctx.lineTo(perdeX, tezgahOrta + yari); ctx.lineTo(engelX, yarikAlt);
    ctx.closePath(); ctx.fillStyle = isik(alfa); ctx.fill();
  }
  const solukluk = Math.max(yol * 0.9, tepe * 2), yayAdim = 12;
  ctx.lineWidth = 2;
  for (let k = 0; ; k++) {
    const r = tepe * (k + evre);
    if (r >= solukluk) break;
    if (r <= 1) continue;
    ctx.beginPath();
    // Üst kenarın yayı (açı −yayılma → 0), yarık boyunca düz çizgi, alt kenarın yayı.
    for (let i = 0; i <= yayAdim; i++) {
      const aci = -yayilma * (yayAdim - i) / yayAdim;
      const x = engelX + r * Math.cos(aci), y = yarikUst + r * Math.sin(aci);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.lineTo(engelX + r, yarikAlt);
    for (let i = 1; i <= yayAdim; i++) {
      const aci = yayilma * i / yayAdim;
      ctx.lineTo(engelX + r * Math.cos(aci), yarikAlt + r * Math.sin(aci));
    }
    ctx.strokeStyle = isik(0.85 * (1 - r / solukluk)); ctx.stroke();
  }
  ctx.restore();

  // Perdedeki desen (küçültülmüş): ortada geniş ve parlak, yanlarda dar ve sönük saçaklar.
  for (let y = tezgahUst; y < tezgahAlt; y += 0.5) {
    const mm = (tezgahOrta - (y + 0.25)) / desenOlcek;
    const seviye = goruntuSeviyesi(s.siddet(mm * MM));
    if (seviye > 0.02) { ctx.fillStyle = isik(seviye); ctx.fillRect(perdeX - 8, y, 8, 0.5); }
  }

  // Tek yarık: iki parçalı levha; solunda w ölçüsü.
  const engelGen = 6, engelSol = engelX - engelGen / 2;
  ctx.fillStyle = odaParca;
  ctx.fillRect(engelSol, parcaUst, engelGen, Math.max(yarikUst - parcaUst, 0));
  ctx.fillRect(engelSol, yarikAlt, engelGen, Math.max(parcaAlt - yarikAlt, 0));
  const parantezX = engelSol - 8;
  ctx.beginPath(); ctx.moveTo(parantezX, yarikUst); ctx.lineTo(parantezX, yarikAlt);
  for (const e of [yarikUst, yarikAlt]) { ctx.moveTo(parantezX - 4, e); ctx.lineTo(engelSol - 1, e); }
  ctx.strokeStyle = odaYazi; ctx.lineWidth = 1.5; ctx.stroke();
  yaz(ctx, "*w*", parantezX - 6, tezgahOrta, odaYazi, { boyut: 24, hiza: "right" });

  // Perde.
  yuvarlak(ctx, perdeX, parcaUst, 6, parcaAlt - parcaUst, 2); ctx.fillStyle = odaParca; ctx.fill();

  // L ölçüsü.
  const olcuY = kutu.y + kutu.y2 - 12, olcuOrta = (engelX + perdeX) / 2, kirik = 6;
  ok(ctx, olcuOrta - kirik, olcuY, engelX, olcuY, odaYazi, 2);
  ok(ctx, olcuOrta + kirik, olcuY, perdeX, olcuY, odaYazi, 2);
  ctx.beginPath();
  for (const o of [-kirik, kirik]) { ctx.moveTo(olcuOrta + o - 4, olcuY + 7); ctx.lineTo(olcuOrta + o + 4, olcuY - 7); }
  ctx.strokeStyle = odaYazi; ctx.lineWidth = 2; ctx.stroke();
  yaz(ctx, "*L* = " + nicelik(s.uzaklik, "m", 1), olcuOrta, olcuY - 10, odaYazi, { taban: "bottom" });
  kutuYolu(); ctx.strokeStyle = kenar; ctx.lineWidth = 2; ctx.stroke();

  // ---- Alt etiketler ----
  const not = "Ölçekli değil", notG = olc(ctx, not, 20, false);
  yaz(ctx, not, kutu.x + kutu.g, kutu.y + kutu.y2 + 4, ikincil, { hiza: "right", taban: "top" });
  const kaynakAd = "Işık kaynağı", kaynakAdG = olc(ctx, kaynakAd, 20, false);
  if (kaynakAdG + notG + 12 <= kutu.g) yaz(ctx, kaynakAd, kutu.x + 2, kutu.y + kutu.y2 + 4, mürekkep, { hiza: "left", taban: "top" });

  // ---- Perdedeki desenin yakından görüntüsü ----
  const mercekYari = Math.min(Math.max(aralikMercek * desenOlcek / 2, 9), enBuyukYari);
  const mercek = { x: perdeX - 10, y: tezgahOrta - mercekYari, g: 18, y2: 2 * mercekYari };
  yuvarlak(ctx, mercek.x, mercek.y, mercek.g, mercek.y2, 3); ctx.strokeStyle = alfaRenk(isaretci, 0.9); ctx.lineWidth = 1.5; ctx.stroke();
  const baglar = () => {
    ctx.beginPath();
    ctx.moveTo(mercek.x + mercek.g, mercek.y); ctx.lineTo(serit.x, serit.y);
    ctx.moveTo(mercek.x + mercek.g, mercek.y + mercek.y2); ctx.lineTo(serit.x, serit.y + serit.y2);
  };
  ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.save(); kutuYolu(); ctx.clip(); baglar(); ctx.strokeStyle = alfaRenk(odaParca, 0.8); ctx.stroke(); ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.rect(-10, -10, w + 20, h + 20); ctx.roundRect(kutu.x, kutu.y, kutu.g, kutu.y2, 12); ctx.clip("evenodd");
  baglar(); ctx.strokeStyle = alfaRenk(ikincil, 0.8); ctx.stroke(); ctx.restore();
  ctx.setLineDash([]);

  yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.fillStyle = oda; ctx.fill();
  ctx.save(); yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.clip();
  for (let y = serit.y; y < serit.y + serit.y2; y += 1) {
    const mm = (seritOrta - (y + 0.5)) / nmBasi;
    const seviye = goruntuSeviyesi(s.siddet(mm * MM));
    if (seviye > 0.02) { ctx.fillStyle = isik(seviye); ctx.fillRect(serit.x, y, serit.g, 1); }
  }
  ctx.restore();
  yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.strokeStyle = kenar; ctx.lineWidth = 2; ctx.stroke();

  // Milimetrik cetvel: sıfırı merkezî aydınlık saçağın ortasında.
  const cetvelX = serit.x + serit.g;
  const etiketAdimlari = [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
  const etiketAdimi = etiketAdimlari.find((a) => a * nmBasi >= 40) ?? 100;
  const centikAdimlari = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50];
  const centikAdimi = centikAdimlari.find((a) => { const o = etiketAdimi / a; return a * nmBasi >= 6 && Math.abs(o - Math.round(o)) < 1e-6; }) ?? etiketAdimi;
  const centikSayisi = Math.floor(aralikMercek / 2 / centikAdimi + 1e-9);
  ctx.beginPath(); ctx.moveTo(cetvelX, serit.y); ctx.lineTo(cetvelX, serit.y + serit.y2);
  const etiketler = [];
  for (let k = -centikSayisi; k <= centikSayisi; k++) {
    const deger = k * centikAdimi, y = seritOrta - deger * nmBasi, o = deger / etiketAdimi;
    const buyuk = Math.abs(o - Math.round(o)) < 1e-6;
    ctx.moveTo(cetvelX, y); ctx.lineTo(cetvelX + (buyuk ? 14 : 7), y);
    if (buyuk) etiketler.push([sayi(Math.abs(deger), 1), y]);
  }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.stroke();
  for (const [m, y] of etiketler) yaz(ctx, m, cetvelX + 18, y, ikincil, { hiza: "left" });
  yaz(ctx, "mm", cetvelX + 18, birimUst, ikincil, { hiza: "left", taban: "top" });

  // Ölçüm: alttaki ilk karanlık saçaktan üsttekine ok; karanlık saçaklardan cetvele çizgi.
  {
    const yari = merkezMM / 2 * nmBasi, y0 = seritOrta + yari, y1 = seritOrta - yari;
    ctx.beginPath();
    for (const lv of [y0, y1]) { ctx.moveTo(serit.x + 4, lv); ctx.lineTo(serit.x + serit.g, lv); }
    ctx.strokeStyle = alfaRenk(isaretci, 0.8); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath();
    for (const lv of [y0, y1]) { ctx.moveTo(serit.x + serit.g, lv); ctx.lineTo(cetvelX + 14, lv); }
    ctx.strokeStyle = vurgu; ctx.lineWidth = 2.5; ctx.stroke();
    // Ok parlak merkezî saçağın üstünden geçer: altında koyu bir kenar var, seçilsin.
    const okX = serit.x + serit.g / 2 + serit.g * 0.18, orta = seritOrta, kalin = 3;
    const yukari = okGeometri(okX, orta, okX, y1, kalin), asagi = okGeometri(okX, orta, okX, y0, kalin);
    for (const g of [yukari, asagi]) {
      okYolGovde(ctx, g); ctx.strokeStyle = alfaRenk(oda, 0.7); ctx.lineWidth = kalin + 3; ctx.lineCap = "round"; ctx.stroke();
      okYolBas(ctx, g); ctx.lineWidth = 3; ctx.lineJoin = "miter"; ctx.stroke();
    }
    ctx.lineCap = "butt";
    ok(ctx, okX, orta, okX, y1, isaretci, kalin);
    ok(ctx, okX, orta, okX, y0, isaretci, kalin);
    // Okun simgesi koyu bir zemin üstünde (merkezî saçak parlak).
    const eg = olc(ctx, sembol, 24, false);
    yuvarlak(ctx, okX - 8 - eg - 4, orta - SATIR_24 / 2 - 2, eg + 8, SATIR_24 + 4, 6);
    ctx.fillStyle = alfaRenk(oda, 0.75); ctx.fill();
    yaz(ctx, sembol, okX - 8 - eg - 4 + (eg + 8) / 2, orta, isaretci, { boyut: 24, hiza: "center" });
  }

  // Gösterge: cetvelden okunan merkezî aydınlık saçağın genişliği.
  yuvarlak(ctx, okumaKutu.x, okumaKutu.y, okumaKutu.g, okumaKutu.y2, 10); ctx.fillStyle = yuzey; ctx.fill();
  ctx.strokeStyle = vurgu; ctx.lineWidth = 3; ctx.stroke();
  yaz(ctx, sembol + " = " + okumaMetni, okumaKutu.x + okumaKutu.g / 2, okumaKutu.y + okumaKutu.y2 / 2, vurgu, { boyut: 24, kalin: true });
  if (baslikGoster) yaz(ctx, baslik, sutun.x, okumaKutu.y + okumaKutu.y2 + 10, ikincil, { hiza: "left", taban: "top" });
  ctx.restore();
}
const SATIR_24 = 29;
