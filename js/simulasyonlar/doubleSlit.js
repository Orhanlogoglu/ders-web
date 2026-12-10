// Çift yarıkta girişim (Young deneyi; 12.3.1.3): solda karanlık odada yandan görünüş (ışık kaynağı, çift yarık, perde),
// sağda perdenin büyütülmüş görüntüsü, milimetrik cetvel ve cetvelden okunan saçak genişliği Δx.
// Birebir taşıma (serbest mod: tur döngüyle oynar; desen ve gösterge hep tam, yalnızca dalga tepeleri kayar):
// FizikKit/Simulations/DoubleSlit/DoubleSlitExperiment.swift (model) ve
// FizikDers/Simulations/DoubleSlit/DoubleSlitScene.swift (çizim).
import { RENK, alfaRenk } from "../anim/cizim.js";

const NM = 1e-9, MM = 1e-3, SU_INDISI = 1.33;
const SURE = 3.0, DALGA_PERIYODU = 0.75, TUR_SONU_BEKLEME = 1.5;
const MERCEK_ARALIKLARI = [2, 5, 10, 20, 50];
const ARALIK = {
  wavelength: [400, 700], slitSeparation: [0.1, 0.5], screenDistance: [0.5, 2],
};

export const ayarlar = [
  { id: "wavelength", ad: "Dalga boyu *λ*", min: 400, max: 700, adim: 10, varsayilan: 600, birim: "nm", ondalik: 0 },
  { id: "slitSeparation", ad: "Yarıklar arası uzaklık *d*", min: 0.1, max: 0.5, adim: 0.05, varsayilan: 0.2, birim: "mm", ondalik: 2 },
  { id: "screenDistance", ad: "Perde uzaklığı *L*", min: 0.5, max: 2, adim: 0.1, varsayilan: 1, birim: "m", ondalik: 1 },
  { id: "medium", ad: "Ortam", tur: "secim", secenekler: ["Hava", "Su"], varsayilan: 0 },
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
  const dalga = al(ayarlar[0]) * NM, aralik = al(ayarlar[1]) * MM, uzaklik = al(ayarlar[2]);
  const su = al({ id: "medium", min: 0, max: 1, varsayilan: 0 }) >= 0.5;
  const n = su ? SU_INDISI : 1;
  const sacak = uzaklik * (dalga / n) / aralik;   // Δx = L·λ / (n·d) (m)
  return {
    dalga, aralik, uzaklik, su, n, sacak,
    siddet: (y) => { if (!Number.isFinite(y) || !(sacak > 0)) return 0; const c = Math.cos(Math.PI * y / sacak); return c * c; },
  };
}
function mercekAraligi(sacakMM) {
  if (!Number.isFinite(sacakMM) || !(sacakMM > 0)) return MERCEK_ARALIKLARI[0];
  return MERCEK_ARALIKLARI.find((a) => a >= 3 * sacakMM) ?? MERCEK_ARALIKLARI[MERCEK_ARALIKLARI.length - 1];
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

// Serbest mod turu: bir ayar değişince tur baştan; sonunda 1,5 s (× hız) bekleme. Yalnızca dalga tepeleri kayar.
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
  return [{ ad: "Saçak genişliği Δ*x*", deger: sayi(s.sacak / MM, 2), birim: "mm" }];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Çift yarık düzeneği: ışık kaynağı, çift yarık ve perde; yanında perdenin büyütülmüş görüntüsü ve milimetrik cetvel. Dalga boyu ${sayi(s.dalga / NM, 0)} nanometre, yarıklar arası uzaklık ${sayi(s.aralik / MM, 2)} milimetre, perde uzaklığı ${sayi(s.uzaklik, 1)} metre, ortam ${s.su ? "su" : "hava"}`;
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
/** Swift ArrowPaths: başlık 4,5×, yarı genişlik 2,6×; halesiz. */
function ok(ctx, x0, y0, x1, y1, renk, kalinlik) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari);
  ctx.closePath(); ctx.fillStyle = renk; ctx.fill();
}
const kesr = (v, [a, b]) => sinirla((v - a) / (b - a), 0, 1);

const SATIR = 24;   // 20 pt yazının satır yüksekliği
const OKUMA_YUK = 29;   // 24 pt yazının satır yüksekliği

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const evre = dalgaEvresi(turZamani(durum));
  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, kenar = RENK.cizgi, vurgu = RENK.vurgu;
  const oda = "#0B1424", odaParca = "#AEB8C8", odaYazi = "#EEF2F8", suRenk = "#0AE1D6", isaretci = "#FFFFFF";
  const nm = s.dalga / NM;
  const renk = gorunurRenk(nm);
  const isik = (a) => rgba(renk, a);

  const aralikMM = s.aralik / MM;
  const uzaklikKesri = kesr(s.uzaklik, ARALIK.screenDistance), aralikKesri = kesr(aralikMM, ARALIK.slitSeparation);
  const dalgaOrani = nm / 700;
  const sacakMM = s.sacak / MM, aralikMercek = mercekAraligi(sacakMM);
  const sinirliGoster = nicelik(sacakMM, "mm", 2);

  ctx.save();
  // ---- Yerleşim ----
  const dolgu = 10;
  const okumaRef = "Δ*x* = " + nicelik(88.88, "mm", 2);
  const okumaGen = olc(ctx, okumaRef, 24, true);
  const sutunGen = Math.min(Math.max(okumaGen + 2 * dolgu, w * 0.3), w * 0.45);
  const sutun = { x: w - sutunGen, y: 0, g: sutunGen, y2: h };
  const solGen = Math.max(w - sutunGen - 16, 40);

  const yarikAd = "Çift yarık", dMetin = "*d* = " + nicelik(aralikMM, "mm", 2), perdeAd = "Perde";
  const yarikG = olc(ctx, yarikAd, 20, false), dG = olc(ctx, dMetin, 20, false), perdeG = olc(ctx, perdeAd, 20, false);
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
  // Ölçekli değil: d, λ ve L çizimde ayrı ölçeklerle çizilir.
  const ayrim = tezgahYuk * (0.1 + 0.3 * aralikKesri);
  const yarikAcik = Math.max(5, tezgahYuk * 0.03);
  const yarikMerkez = [tezgahOrta - ayrim / 2, tezgahOrta + ayrim / 2];
  const tepeHava = Math.max(tezgahYuk * 0.11 * dalgaOrani, 4);
  const tepeOrtam = Math.max(tepeHava / s.n, 3);
  const desenOlcek = tezgahYuk * 0.035;   // 1 mm → bu kadar nokta
  const parcaUst = tezgahUst - 6, parcaAlt = tezgahAlt + 6;
  const onX = engelX + (perdeX - engelX);   // ışık cephesi tam yolda (serbest mod: cephe = 1)

  // Sağ sütun: gösterge, (sığarsa) başlık, birim, büyütülmüş perde ve cetvel.
  const okumaKutu = { x: sutun.x, y: sutun.y + 2, g: sutunGen, y2: OKUMA_YUK + 2 * dolgu };
  const baslik = "Büyütülmüş perde", baslikG = olc(ctx, baslik, 20, false), baslikGoster = baslikG <= sutunGen;
  const birimUst = okumaKutu.y + okumaKutu.y2 + 10 + (baslikGoster ? SATIR + 4 : 0);
  const seritUst = birimUst + 1.5 * satirYuk + 4;
  const seritAlt = Math.max(sutun.y + sutun.y2 - satirYuk / 2 - 2, seritUst + 40);
  const seritGen = Math.min(Math.max(sutunGen * 0.45, 56), 120);
  const serit = { x: sutun.x, y: seritUst, g: seritGen, y2: seritAlt - seritUst };
  const seritOrta = serit.y + serit.y2 / 2;
  const nmBasi = serit.y2 / aralikMercek;   // nokta / mm

  // ---- Üst etiketler ----
  const satir2Y = kutu.y - 4, satir1Y = satir2Y - satirYuk;
  const yarikEtiketX = Math.max(engelX, Math.max(dG, yarikG) / 2 + 2);
  yaz(ctx, yarikAd, yarikEtiketX, satir1Y, mürekkep, { taban: "bottom" });
  yaz(ctx, dMetin, yarikEtiketX, satir2Y, mürekkep, { taban: "bottom" });
  const perdeEtiketX = Math.min(perdeX + 3, kutu.x + kutu.g - perdeG / 2 - 2);
  const carpisma = perdeEtiketX - perdeG / 2 < yarikEtiketX + dG / 2 + 8;
  yaz(ctx, perdeAd, perdeEtiketX, carpisma ? satir1Y : satir2Y, mürekkep, { taban: "bottom" });

  // ---- Karanlık oda ----
  kutuYolu(); ctx.fillStyle = oda; ctx.fill();
  if (s.su) {
    ctx.fillStyle = alfaRenk(suRenk, 0.22);
    ctx.fillRect(engelX, parcaUst, perdeX - engelX, parcaAlt - parcaUst);
  }
  // Kaynak: gövde ve ışığın renginde pencere.
  yuvarlak(ctx, kaynak.x, kaynak.y, kaynak.g, kaynak.y2, 6); ctx.fillStyle = odaParca; ctx.fill();
  ctx.fillStyle = isik(1);
  ctx.fillRect(kaynakSag - 6, tezgahOrta - kaynak.y2 * 0.22, 6, kaynak.y2 * 0.44);

  // Gelen ışık: kaynaktan yarıklara düzlem dalga; tepeler havadaki dalga boyu aralıklı.
  const demetYari = ayrim / 2 + yarikAcik + 8;
  if (engelX > kaynakSag) {
    ctx.fillStyle = isik(0.22);
    ctx.fillRect(kaynakSag, tezgahOrta - demetYari, engelX - kaynakSag, 2 * demetYari);
    ctx.beginPath();
    for (let j = 1; ; j++) {
      const x = engelX - tepeHava * (j - evre);
      if (x <= kaynakSag) break;
      if (x <= engelX) { ctx.moveTo(x, tezgahOrta - demetYari); ctx.lineTo(x, tezgahOrta + demetYari); }
    }
    ctx.strokeStyle = isik(0.9); ctx.lineWidth = 2; ctx.stroke();
  }

  // Yarıklardan sonra: perdeye yayılan ışık ve her yarıktan çembersel dalga tepeleri.
  ctx.save();
  ctx.beginPath(); ctx.rect(engelX, parcaUst, Math.min(onX, perdeX) - engelX, parcaAlt - parcaUst); ctx.clip();
  ctx.beginPath();
  ctx.moveTo(engelX, yarikMerkez[0] - yarikAcik / 2); ctx.lineTo(perdeX, tezgahUst); ctx.lineTo(perdeX, tezgahAlt);
  ctx.lineTo(engelX, yarikMerkez[1] + yarikAcik / 2); ctx.closePath();
  ctx.fillStyle = isik(0.1); ctx.fill();
  const solukluk = Math.max((perdeX - engelX) * 0.7, tepeOrtam * 2);
  ctx.lineWidth = 2;
  for (const merkez of yarikMerkez) {
    for (let k = 0; ; k++) {
      const r = tepeOrtam * (k + evre);
      if (r >= solukluk) break;
      if (r > 1) {
        ctx.beginPath(); ctx.arc(engelX, merkez, r, 0, Math.PI * 2);
        ctx.strokeStyle = isik(0.85 * (1 - r / solukluk)); ctx.stroke();
      }
    }
  }
  ctx.restore();

  // Perdedeki desen (küçültülmüş): ışığın renginde aydınlık, aralarında karanlık saçaklar.
  for (let y = tezgahUst; y < tezgahAlt; y += 0.5) {
    const mm = (tezgahOrta - (y + 0.25)) / desenOlcek;
    const siddet = s.siddet(mm * MM);
    if (siddet > 0.02) { ctx.fillStyle = isik(siddet); ctx.fillRect(perdeX - 8, y, 8, 0.5); }
  }

  // Çift yarık: üç parçalı levha; solunda d ölçüsü.
  const engelGen = 6, engelSol = engelX - engelGen / 2;
  ctx.fillStyle = odaParca;
  ctx.fillRect(engelSol, parcaUst, engelGen, Math.max(yarikMerkez[0] - yarikAcik / 2 - parcaUst, 0));
  ctx.fillRect(engelSol, yarikMerkez[0] + yarikAcik / 2, engelGen, Math.max(ayrim - yarikAcik, 0));
  ctx.fillRect(engelSol, yarikMerkez[1] + yarikAcik / 2, engelGen, Math.max(parcaAlt - yarikMerkez[1] - yarikAcik / 2, 0));
  const parantezX = engelSol - 8;
  ctx.beginPath(); ctx.moveTo(parantezX, yarikMerkez[0]); ctx.lineTo(parantezX, yarikMerkez[1]);
  for (const m of yarikMerkez) { ctx.moveTo(parantezX - 4, m); ctx.lineTo(engelSol - 1, m); }
  ctx.strokeStyle = odaYazi; ctx.lineWidth = 1.5; ctx.stroke();
  yaz(ctx, "*d*", parantezX - 6, tezgahOrta, odaYazi, { boyut: 24, hiza: "right" });

  // Perde.
  yuvarlak(ctx, perdeX, parcaUst, 6, parcaAlt - parcaUst, 2); ctx.fillStyle = odaParca; ctx.fill();
  if (s.su) yaz(ctx, "Su", perdeX - 14, tezgahUst, odaYazi, { hiza: "right", taban: "top" });

  // L ölçüsü: yarıklardan perdeye ok; ortada kırık işareti (uzaklık ölçekli çizilmedi).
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

  // ---- Büyütülmüş perde ----
  // Perdenin ortası (merkezdeki aydınlık saçak) büyütülür: perdede çerçeve, sütuna kesik çizgiler.
  const mercek = { x: perdeX - 10, y: tezgahOrta - 10, g: 18, y2: 20 };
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
    const siddet = s.siddet(mm * MM);
    if (siddet > 0.02) { ctx.fillStyle = isik(siddet); ctx.fillRect(serit.x, y, serit.g, 1); }
  }
  ctx.restore();
  yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.strokeStyle = kenar; ctx.lineWidth = 2; ctx.stroke();

  // Milimetrik cetvel: sıfırı merkezdeki aydınlık saçakta; etiketler en az 40, çentikler en az 6 nokta aralıklı.
  const cetvelX = serit.x + serit.g;
  const etiketAdimlari = [0.2, 0.5, 1, 2, 5, 10, 20, 50];
  const etiketAdimi = etiketAdimlari.find((a) => a * nmBasi >= 40) ?? 50;
  const centikAdimlari = [0.1, 0.2, 0.5, 1, 2, 5, 10];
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

  // Ölçüm: merkezdeki aydınlık saçaktan bir sonrakine ok; saçak merkezlerinden cetvele çizgi.
  {
    const y0 = seritOrta, y1 = seritOrta - sacakMM * nmBasi;
    ctx.beginPath();
    for (const lv of [y0, y1]) { ctx.moveTo(serit.x + 4, lv); ctx.lineTo(serit.x + serit.g, lv); }
    ctx.strokeStyle = alfaRenk(isaretci, 0.8); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath();
    for (const lv of [y0, y1]) { ctx.moveTo(serit.x + serit.g, lv); ctx.lineTo(cetvelX + 14, lv); }
    ctx.strokeStyle = vurgu; ctx.lineWidth = 2.5; ctx.stroke();
    const okX = serit.x + serit.g / 2 + serit.g * 0.18, orta = (y0 + y1) / 2;
    ok(ctx, okX, orta, okX, y0, isaretci, 3);
    ok(ctx, okX, orta, okX, y1, isaretci, 3);
    yaz(ctx, "Δ*x*", okX - 8, orta, isaretci, { boyut: 24, hiza: "right" });
  }

  // Gösterge: cetvelden okunan saçak genişliği.
  yuvarlak(ctx, okumaKutu.x, okumaKutu.y, okumaKutu.g, okumaKutu.y2, 10); ctx.fillStyle = yuzey; ctx.fill();
  ctx.strokeStyle = vurgu; ctx.lineWidth = 3; ctx.stroke();
  yaz(ctx, "Δ*x* = " + sinirliGoster, okumaKutu.x + okumaKutu.g / 2, okumaKutu.y + okumaKutu.y2 / 2, vurgu, { boyut: 24, kalin: true });
  if (baslikGoster) yaz(ctx, baslik, sutun.x, okumaKutu.y + okumaKutu.y2 + 10, ikincil, { hiza: "left", taban: "top" });
  ctx.restore();
}
