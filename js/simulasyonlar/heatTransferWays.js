// Isı yolu avı (9. sınıf Enerji, "Isı Aktarım Yolları"): üç sahnede (mutfak, oda, güneşli gün) numaralı sıcak noktalar;
// her nokta bir ısı aktarım olayıdır. Öğrenci bir noktaya dokunur (olay büyüteçte yakından oynar), sonra bir yol kartını
// (iletim, konveksiyon, ışıma) o noktaya sürükler ya da kartı seçip noktaya dokunur.
// Birebir taşıma: FizikKit/Physics/HeatTransferWays.swift (içerik, sınıflama), FizikDers/Views/HeatTransferSimulation.swift
// (denetimler, kartlar, yan panel) ve HeatTransferScenes.swift (sahne çizimleri). Zaman ayarı ve hesap yoktur.
// Sahne seçimi (Mutfak / Odamız / Güneşli bir gün) yan paneldeki seçimdir; yan paneldeki durum metinleri `okumalar` satırlarıdır.
import { gunesHalesi, tema } from "../anim/enerjiTema.js";
import * as model from "../anim/isiSim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, yuvarlakDikdortgen, ok } from "../anim/cizim.js";

// ---- İçerik (HeatTransferWays) ----
const YOLLAR = {
  conduction: { ad: "iletim", kart: "İletim", renk: tema.mor, tanim: "Madde akmaz, taneciklerden taneciğe" },
  convection: { ad: "konveksiyon", kart: "Konveksiyon", renk: tema.yesil, tanim: "Isınan madde akıp ısıyı taşır" },
  radiation: { ad: "ışıma", kart: "Işıma", renk: tema.sicak, tanim: "Maddesel ortam gerekmez" },
};
const YOL_SIRASI = ["conduction", "convection", "radiation"];
const YERLER = ["Mutfak", "Odamız", "Güneşli bir gün"];
const TASARIM_W = 640, TASARIM_H = 400;

const NOKTALAR = [
  // Mutfak
  { id: "kitchen-base", yer: 0, no: 1, baslik: "Tencere tabanından suya", x: 280, y: 284, ortam: true, akar: false,
    neden: "Metal taban suya değiyor ve yerinde duruyor: madde akmadan tanecikten taneciğe aktarım, iletim.",
    ipucu: "Metal taban yerinde duruyor; ısı tabandan suya taneciklerle geçiyor.", birlikte: null },
  { id: "kitchen-soup", yer: 0, no: 2, baslik: "Kaynayan çorba", x: 280, y: 200, ortam: true, akar: true,
    neden: "Isınan çorba yükseliyor, soğuk çorba iniyor: madde akarak ısıyı taşıyor, konveksiyon.",
    ipucu: "Çorbanın kendisi yer değiştiriyor: ısınan kısım yükseliyor, soğuk kısım iniyor.", birlikte: null },
  { id: "kitchen-spoon", yer: 0, no: 3, baslik: "Kaşığın sapı", x: 395, y: 140, ortam: true, akar: false,
    neden: "Kaşık yerinde duruyor; ısı sap boyunca tanecikten taneciğe yürüyor: iletim.",
    ipucu: "Kaşığın maddesi akmıyor; ısı sapta ilerliyor ama kaşık yerinde duruyor.", birlikte: null },
  { id: "kitchen-hand", yer: 0, no: 4, baslik: "Tencereye yaklaşan el", x: 432, y: 235, ortam: false, akar: false,
    neden: "El tencereye değmiyor; ısı değmeden ulaşıyor, maddesel ortam gerekmiyor: ışıma.",
    ipucu: "El tencereye değmiyor; ısı yine de ulaşıyor. Aradaki ortama ihtiyaç var mı?",
    birlikte: "Birlikte: tencerenin yanındaki hava da ısınıp yükselir (konveksiyon); ama elin değmeden ısınması ışımadır." },
  { id: "kitchen-lid", yer: 0, no: 5, baslik: "Kapak açılınca çıkan buhar", x: 265, y: 118, ortam: true, akar: true,
    neden: "Sıcak buhar ve ısınan hava yükselerek ısıyı taşıyor: madde akıyor, konveksiyon.",
    ipucu: "Isıyı sıcak buhar ve hava taşıyor; onlar yukarı doğru akıyor.", birlikte: null },
  // Oda
  { id: "room-air", yer: 1, no: 1, baslik: "Peteğin üstündeki hava", x: 315, y: 140, ortam: true, akar: true,
    neden: "Petekle ısınan hava yükseliyor, soğuk hava yerine geliyor: madde akıyor, konveksiyon.",
    ipucu: "Isınan hava yer değiştiriyor: yukarı doğru akıyor.", birlikte: null },
  { id: "room-metal", yer: 1, no: 2, baslik: "Peteğin metal gövdesi", x: 315, y: 262, ortam: true, akar: false,
    neden: "Sıcak sudan metal yüzeye ısı, metal yerinde dururken taneciklerle ilerliyor: iletim.",
    ipucu: "Metal yerinde duruyor; ısı metalin içinde taneciklerle geçiyor.", birlikte: null },
  { id: "room-carpet", yer: 1, no: 3, baslik: "Güneş ışığıyla ısınan halı", x: 440, y: 300, ortam: false, akar: false,
    neden: "Güneş ışığı halıya ışınlarla ulaşıp enerjisini veriyor; ortam gerekmiyor: ışıma.",
    ipucu: "Halıyı ısıtan şey ışık. Işık, boşlukta da yayılır.", birlikte: null },
  { id: "room-hand", yer: 1, no: 4, baslik: "Peteğin yanındaki el", x: 200, y: 255, ortam: false, akar: false,
    neden: "El peteğe değmiyor; ısı ışınlarla ulaşıyor, maddesel ortam gerekmiyor: ışıma.",
    ipucu: "El peteğe değmiyor; ısı yine de ulaşıyor. Aradaki ortama ihtiyaç var mı?",
    birlikte: "Birlikte: petek odayı hem konveksiyonla hem ışımayla ısıtır." },
  { id: "room-glass", yer: 1, no: 5, baslik: "Soğuk pencere camı", x: 95, y: 125, ortam: true, akar: false,
    neden: "Oda içi sıcak, dışarı soğuk; ısı camın içinden madde akmadan taneciklerle dışarıya gidiyor: iletim.",
    ipucu: "Cam yerinde duruyor; ısı camın içinde taneciklerle ilerliyor.", birlikte: null },
  // Güneşli gün
  { id: "sunny-space", yer: 2, no: 1, baslik: "Güneş'ten yeryüzüne", x: 195, y: 200, ortam: false, akar: false,
    neden: "Güneş'le Dünya arasında büyük bir boşluk var, madde yok: ısı ışımayla gelir.",
    ipucu: "Güneş'le Dünya arasında hemen hemen hiç madde yok; ısı yine de geliyor.", birlikte: null },
  { id: "sunny-slide", yer: 2, no: 2, baslik: "Güneşte duran metal kaydırak", x: 125, y: 160, ortam: false, akar: false,
    neden: "Kaydırak Güneş ışınlarını soğurup ısınıyor; araya madde gerekmiyor: ışıma.",
    ipucu: "Kaydırağı ısıtan, Güneş'ten gelen ışınlar.",
    birlikte: "Birlikte: ele ya da bacağa değen sıcak kaydırak ısıyı iletimle de verir." },
  { id: "sunny-breeze", yer: 2, no: 3, baslik: "Deniz meltemi", x: 430, y: 215, ortam: true, akar: true,
    neden: "Karanın üstünde ısınan hava yükseliyor, denizden gelen hava yerini alıyor: madde akıyor, konveksiyon.",
    ipucu: "Hava yer değiştiriyor: yükselen ve gelen hava var.", birlikte: null },
  { id: "sunny-sand", yer: 2, no: 4, baslik: "Sıcak kumdan ayağa", x: 330, y: 330, ortam: true, akar: false,
    neden: "Ayak kuma değiyor; kum yerinde dururken ısı taneciklerle ayağa geçiyor: iletim.",
    ipucu: "Kum ve ayak birbirine değiyor; madde akmıyor.",
    birlikte: "Birlikte: kum, önce Güneş ışımasıyla ısınmıştı." },
];
for (const n of NOKTALAR) n.yol = n.ortam ? (n.akar ? "convection" : "conduction") : "radiation";
const yerinNoktalari = (yer) => NOKTALAR.filter((n) => n.yer === yer);

/ Öğrencinin seçtiği yolu noktanın baskın yoluyla karşılaştırır (HeatTransferWays.evaluate). */
function degerlendir(nokta, tahmin) {
  if (tahmin === nokta.yol) return { tahmin, dogru: true, metin: nokta.neden };
  const ortamFarki = (tahmin === "radiation") !== (nokta.yol === "radiation");
  const soru = ortamFarki ? "Aradaki ortam madde mi?" : "Madde akıyor mu, yerinde mi duruyor?";
  return { tahmin, dogru: false, metin: `${YOLLAR[tahmin].kart} değil gibi. ${soru} ${nokta.ipucu} Bir daha dene.` };
}

export const ayarlar = [
  { id: "setup", ad: "Sahne", tur: "secim", secenekler: YERLER, varsayilan: 0 },
];
export const zamanli = false;

// ---- Oyun durumu (görünümün @State'leri). Örnek (deger nesnesi) değişince baştan başlar. ----
let oyun = null;
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

function oyunuAl(deger) {
  if (!oyun || oyun.deger !== deger) {
    const ham = Math.round(Number.isFinite(deger.setup) ? deger.setup : 0);
    oyun = { deger, yer: sinir(ham, 0, 2), cozulen: {}, secili: null, silahli: null, geriBildirim: null, surukle: null, nokta: [0, 0], ustunde: null, basili: null, sahne: null, kartlar: null };
  }
  const ham = sinir(Math.round(Number.isFinite(deger.setup) ? deger.setup : 0), 0, 2);
  if (ham !== oyun.yer) { oyun.yer = ham; oyun.secili = null; oyun.silahli = null; oyun.geriBildirim = null; }   // choosePlace
  return oyun;
}

const seciliNokta = (o) => yerinNoktalari(o.yer).find((n) => n.id === o.secili) ?? null;
const bulunan = (o) => yerinNoktalari(o.yer).filter((n) => o.cozulen[n.id]).length;
const tamam = (o) => bulunan(o) === yerinNoktalari(o.yer).length;

function gonder(o, yol, nokta) {
  const s = degerlendir(nokta, yol);
  if (s.dogru) { o.cozulen[nokta.id] = yol; o.geriBildirim = null; } else o.geriBildirim = s;
}
function noktayaDokun(o, nokta) {
  if (o.silahli && !o.cozulen[nokta.id]) { const yol = o.silahli; o.secili = nokta.id; o.silahli = null; gonder(o, yol, nokta); return; }
  o.silahli = null; o.geriBildirim = null;
  o.secili = o.secili === nokta.id ? null : nokta.id;
}
function karta(o, yol) {
  const n = seciliNokta(o);
  if (n && !o.cozulen[n.id]) gonder(o, yol, n);
  else { o.silahli = o.silahli === yol ? null : yol; o.geriBildirim = null; }
}
function kartiBirak(o, yol, nokta) {
  o.silahli = null; o.secili = nokta.id;
  if (!o.cozulen[nokta.id]) gonder(o, yol, nokta); else o.geriBildirim = null;
}

// ---- Yan panel (okumalar): ilerleme, durum, sınıflama kuralı ----
export function okumalar(deger) {
  const o = oyunuAl(deger), n = seciliNokta(o), yer = yerinNoktalari(o.yer);
  const satirlar = [{ ad: `${bulunan(o)}/${yer.length} nokta bulundu`, deger: "", birim: "" }];
  const ekle = (m) => satirlar.push({ ad: m, deger: "", birim: "" });
  if (n) {
    ekle(`${n.no}. ${n.baslik}`);
    const sonuc = o.cozulen[n.id];
    if (sonuc) {
      ekle(`✓ ${YOLLAR[sonuc].kart}`); ekle(n.neden);
      if (n.birlikte) ekle(n.birlikte);
    } else if (o.geriBildirim && !o.geriBildirim.dogru) ekle(o.geriBildirim.metin);
    else ekle("Aradaki ortam madde mi? Madde akıyor mu? Bir yol kartını bu noktaya sürükle ya da kartı seçip noktaya dokun.");
  } else if (tamam(o)) {
    ekle("Bu sahnedeki bütün noktaları buldun.");
    for (const m of yer.map((x) => x.birlikte).filter(Boolean)) ekle(m);
  } else ekle("Numaralı bir noktaya dokun: olay yakından oynar. Sonra o noktaya bir yol kartı sürükle.");
  ekle("Sınıflama kuralı 1) Madde gerekmiyor → ışıma; 2) Madde akıyor → konveksiyon, akmıyor → iletim");
  return satirlar;
}

export function aciklama(deger) {
  return `${YERLER[sinir(Math.round(deger.setup ?? 0), 0, 2)]}: numaralı sıcak noktalar; her biri bir ısı aktarım olayını gösteriyor.`;
}

// ---- Yerleşim (tuval 640×420): üstte sahne, altta üç yol kartı ----
const KART_ARALIK = 8;
const kartMetniSar = (ctx, metin, genislik) => {
  const kelimeler = metin.split(" "), satirlar = [];
  let satir = "";
  for (const k of kelimeler) {
    const dene = satir ? `${satir} ${k}` : k;
    if (satir && yaziGenisligi(ctx, dene, 20) > genislik) { satirlar.push(satir); satir = k; } else satir = dene;
  }
  if (satir) satirlar.push(satir);
  return satirlar;
};

function yerlesim(ctx, w, h) {
  const kw = (w - 2 * KART_ARALIK) / 3, metinW = kw - 16 - 38 - 8 - 8 + 8;   // iç boşluk 8+8, simge 38, boşluk 8
  const tanimlar = YOL_SIRASI.map((y) => kartMetniSar(ctx, YOLLAR[y].tanim, kw - 16 - 38 - 8));
  const kh = Math.max(74, ...tanimlar.map((s) => 6 + 6 + Math.max(30, Math.round(21 * 1.2) + s.length * Math.round(20 * 1.2))));
  const bos = h - kh - KART_ARALIK;
  const sw = Math.min(w, bos * TASARIM_W / TASARIM_H), sh = sw * TASARIM_H / TASARIM_W;
  const sahne = { x: (w - sw) / 2, y: (bos - sh) / 2, w: sw, h: sh, olcek: sw / TASARIM_W };
  const kartlar = YOL_SIRASI.map((yol, i) => ({ yol, x: i * (kw + KART_ARALIK), y: h - kh, w: kw, h: kh, satirlar: tanimlar[i] }));
  return { sahne, kartlar, metinW };
}

const noktaEkrani = (s, n) => [s.x + n.x * s.olcek, s.y + n.y * s.olcek];

/ Ekran noktasına (parmağa) en yakın sıcak nokta; yarıçap 56 (ekran). */
function noktaBul(o, x, y, yaricap) {
  if (!o.sahne) return null;
  const s = o.sahne;
  let en = null, mesafe = Infinity;
  for (const n of yerinNoktalari(o.yer)) {
    const [ex, ey] = noktaEkrani(s, n), d = Math.hypot(ex - x, ey - y);
    if (d < mesafe) { mesafe = d; en = n; }
  }
  return en && mesafe <= yaricap ? en : null;
}

// ---- İşaretçi: dokunma (nokta, kart) ve kart sürükleme ----
export function isaretci(tur, x, y, durum) {
  const o = oyunuAl(durum.deger);
  if (tur === "bas") {
    const kart = o.kartlar?.find((k) => x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + k.h);
    if (kart) { o.basili = { tur: "kart", yol: kart.yol, x0: x, y0: y, suruklendi: false }; return; }
    const n = o.sahne && yerinNoktalari(o.yer).find((nn) => { const [ex, ey] = noktaEkrani(o.sahne, nn); return Math.hypot(ex - x, ey - y) <= 30; });
    o.basili = n ? { tur: "nokta", nokta: n } : null;
  } else if (tur === "hareket") {
    const b = o.basili;
    if (b && b.tur === "kart" && (b.suruklendi || Math.hypot(x - b.x0, y - b.y0) >= 8)) {
      b.suruklendi = true; o.surukle = b.yol; o.nokta = [x, y];
      o.ustunde = noktaBul(o, x, y, 56)?.id ?? null;
    }
  } else if (tur === "birak") {
    const b = o.basili; o.basili = null;
    if (!b) return;
    if (b.tur === "kart") {
      if (b.suruklendi) {
        const hedef = noktaBul(o, x, y, 56);
        o.surukle = null; o.ustunde = null;
        if (hedef) kartiBirak(o, b.yol, hedef);
      } else karta(o, b.yol);
    } else {
      const [ex, ey] = noktaEkrani(o.sahne, b.nokta);
      if (Math.hypot(ex - x, ey - y) <= 30) noktayaDokun(o, b.nokta);
    }
    // Motor "birak" sonrasında yan paneli yenilemiyor: aynı değeri atayarak yenilemeyi tetikle.
    durum.ata?.("setup", durum.deger.setup);
  }
}

// ---- Çizim ----
const hex = (n) => "#" + n.toString(16).padStart(6, "0");
const MUREKKEP = "#2A313B", HALE = "#FFFFFF", SILUET = "#3B4450", LAB_UST = tema.ust, LAB_ALT = tema.alt;
const SECILMEMIS = "#6B7480";

function karisim(a, b, t) {
  t = sinir(t, 0, 1);
  const k = (v, kay) => ((v >> kay) & 255);
  const ch = (kay) => Math.round(k(a, kay) * (1 - t) + k(b, kay) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

export function ciz(ctx, w, h, durum) {
  const lab = durum.lab;
  model.zemin(ctx,w,h);
  const o = oyunuAl(durum.deger);
  const yer = yerinNoktalari(o.yer);
  const yl = yerlesim(ctx, w, h);
  o.sahne = yl.sahne; o.kartlar = yl.kartlar;
  const evre = durum.azHareket ? 0.3 : (performance.now() / 1000 / 4) % 1;
  const girdi = { lab, yer: o.yer, cozulen: o.cozulen, secili: o.secili, evre };
  const s = yl.sahne;

  // Sahne: yuvarlak kırpma, çizim, ince kenar.
  ctx.save();
  yuvarlakDikdortgen(ctx, s.x, s.y, s.w, s.h, 16); ctx.clip();
  ctx.translate(s.x, s.y); ctx.scale(s.olcek, s.olcek);
  sahneCiz(ctx, girdi);
  ctx.restore();
  ctx.save();
  yuvarlakDikdortgen(ctx, s.x + 0.75, s.y + 0.75, s.w - 1.5, s.h - 1.5, 16);
  ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // İşaretçiler (numaralı halkalar).
  for (const n of yer) {
    const [px, py] = noktaEkrani(s, n);
    const sonuc = o.cozulen[n.id], secili = o.secili === n.id, ustunde = o.ustunde === n.id;
    const tint = sonuc ? YOLLAR[sonuc].renk : RENK.vurgu;
    const cap = (secili || ustunde) ? 50 : 40;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.25)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1;
    ctx.beginPath(); ctx.arc(px, py, cap / 2, 0, Math.PI * 2); ctx.fillStyle = sonuc ? tint : "#FFFFFF"; ctx.fill();
    ctx.restore();
    const kalin = secili ? 5 : 3.5;
    ctx.beginPath(); ctx.arc(px, py, cap / 2 - kalin / 2, 0, Math.PI * 2);
    ctx.strokeStyle = (secili || ustunde) ? RENK.vurgu : tint; ctx.lineWidth = kalin; ctx.stroke();
    yazi(ctx, String(n.no), px, py, { boyut: 24, kalin: true, renk: sonuc ? "#FFFFFF" : MUREKKEP, hiza: "center", taban: "middle" });
  }
  if (tamam(o)) {
    const m = "Hepsi bulundu ✓", gw = yaziGenisligi(ctx, m, 24, true) + 32, gh = Math.round(24 * 1.2) + 12;
    ctx.save(); ctx.beginPath(); ctx.roundRect(s.x + s.w / 2 - gw / 2, s.y + 28 - gh / 2, gw, gh, gh / 2); ctx.fillStyle = RENK.vurgu; ctx.fill(); ctx.restore();
    yazi(ctx, m, s.x + s.w / 2, s.y + 28, { boyut: 24, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
  }

  // Yol kartları.
  for (const k of yl.kartlar) kartCiz(ctx, k, o);

  // Sürüklenen kartın parmağı izleyen kopyası.
  if (o.surukle) {
    const m = YOLLAR[o.surukle].kart, gw = yaziGenisligi(ctx, m, 24, true) + 32, gh = 60;
    const cx = o.nokta[0], cy = o.nokta[1] - 40;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
    ctx.beginPath(); ctx.roundRect(cx - gw / 2, cy - gh / 2, gw, gh, gh / 2); ctx.fillStyle = YOLLAR[o.surukle].renk; ctx.fill();
    ctx.restore();
    yazi(ctx, m, cx, cy, { boyut: 24, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
  }
}

function kartCiz(ctx, k, o) {
  const yol = YOLLAR[k.yol], silahli = o.silahli === k.yol;
  const yanlis = !!o.geriBildirim && !o.geriBildirim.dogru && o.geriBildirim.tahmin === k.yol;
  const suruklenen = o.surukle === k.yol;
  ctx.save();
  ctx.globalAlpha = suruklenen ? 0.45 : 1;
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, 14);
  ctx.fillStyle = silahli ? alfaRenk(yol.renk, 0.14) : RENK.yuzey; ctx.fill();
  const kalin = silahli || yanlis ? 4 : 2;
  yuvarlakDikdortgen(ctx, k.x + kalin / 2, k.y + kalin / 2, k.w - kalin, k.h - kalin, 14 - kalin / 2);
  ctx.strokeStyle = yanlis ? RENK.uyari : yol.renk; ctx.lineWidth = kalin; ctx.stroke();
  // Simge (38×30) ve metinler.
  ctx.save(); ctx.translate(k.x + 8, k.y + (k.h - 30) / 2);
  yolSimgesi(ctx, k.yol, yol.renk);
  ctx.restore();
  const tx = k.x + 8 + 38 + 8, th = Math.round(21 * 1.2), lh = Math.round(20 * 1.2);
  const blok = th + k.satirlar.length * lh, ty = k.y + (k.h - blok) / 2;
  yazi(ctx, yol.kart, tx, ty, { boyut: 21, kalin: true, renk: yol.renk, taban: "top" });
  k.satirlar.forEach((m, i) => yazi(ctx, m, tx, ty + th + i * lh, { boyut: 20, renk: RENK.yazi, taban: "top" }));
  ctx.restore();
}

/ Yol kartındaki küçük simge (PathGlyph): iletim (bağlı tanecikler), konveksiyon (dönen ok), ışıma (dalgalı ok). */
function yolSimgesi(ctx, tur, renk) {
  const w = 38, h = 30;
  ctx.save(); ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = renk; ctx.fillStyle = renk;
  if (tur === "conduction") {
    ctx.beginPath(); ctx.moveTo(w * 0.15, h / 2); ctx.lineTo(w * 0.85, h / 2); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(w * (0.15 + 0.35 * i), h / 2, 5.5, 0, Math.PI * 2); ctx.fill(); }
  } else if (tur === "convection") {
    ctx.beginPath(); ctx.arc(w / 2, h / 2, h * 0.36, -Math.PI / 3, (230 * Math.PI) / 180, false); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w / 2 - 1, h * 0.06); ctx.lineTo(w / 2 + 8, h * 0.17); ctx.lineTo(w / 2 - 1, h * 0.28); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(1, h / 2);
    for (let i = 0; i <= 30; i++) ctx.lineTo(1 + (w - 12) * i / 30, h / 2 + 6 * Math.sin(i / 30 * 2 * 2 * Math.PI));
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w - 1, h / 2); ctx.lineTo(w - 11, h / 2 - 7); ctx.lineTo(w - 11, h / 2 + 7); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ---- Sahne çizimleri (HeatScenes): tasarım uzayı 640 × 400 ----
function sahneCiz(ctx, g) {
  dunya(ctx, g, null);
  if (!g.secili) return;
  const nokta = NOKTALAR.find((n) => n.id === g.secili);
  if (!nokta || nokta.yer !== g.yer) return;
  ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(0, 0, TASARIM_W, TASARIM_H);
  const k = 1.6, r = 118;
  const cx = sinir(nokta.x, r + 8, TASARIM_W - r - 8), cy = sinir(nokta.y, r + 8, TASARIM_H - r - 8);
  yumusakGolge(ctx, cx, cy + r * 0.92, 1.7 * r, 22);
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-nokta.x, -nokta.y);
  dunya(ctx, g, nokta.id);
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = HALE; ctx.lineWidth = 9; ctx.stroke();
  ctx.strokeStyle = RENK.vurgu; ctx.lineWidth = 4; ctx.stroke();
}

function dunya(ctx, g, sadece) {
  ctx.save();
  if (g.yer === 0) mutfak(ctx, g); else if (g.yer === 1) oda(ctx, g); else gunesli(ctx, g);
  ctx.restore();
  for (const n of yerinNoktalari(g.yer)) if (sadece == null || sadece === n.id) { ctx.save(); olay(ctx, n.id, g); ctx.restore(); }
}

const renkNokta = (g, id) => (g.cozulen[id] ? YOLLAR[g.cozulen[id]].renk : SECILMEMIS);

function yumusakGolge(ctx, cx, cy, w, h, opaklik = 0.22) {
  ctx.save();
  const olcek = Math.abs(ctx.getTransform().a) || 1;
  ctx.filter = `blur(${Math.max(h * 0.7, 1.5) * olcek}px)`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`; ctx.fill();
  ctx.restore();
}

function parilti(ctx, cx, cy, r, renk, opaklik = 0.5) {
  const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, alfaRenk(renk, opaklik)); gr.addColorStop(1, alfaRenk(renk, 0));
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}

function blok(ctx, x, y, w, h, dolgu, { r = 0, kenar = null, kalin = 1.6 } = {}) {
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = dolgu; ctx.fill();
  if (kenar) { ctx.strokeStyle = kenar; ctx.lineWidth = kalin; ctx.stroke(); }
}

function gradBlok(ctx, x, y, w, h, ust, alt, { r = 0, kenar = null, yatay = false } = {}) {
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  const gr = yatay ? ctx.createLinearGradient(x, y, x + w, y) : ctx.createLinearGradient(x, y, x, y + h);
  gr.addColorStop(0, ust); gr.addColorStop(1, alt);
  ctx.fillStyle = gr; ctx.fill();
  if (kenar) { ctx.strokeStyle = kenar; ctx.lineWidth = 1.6; ctx.stroke(); }
}

/ Yüzsüz, tek renk el silüeti. */
function el(ctx, x, y) {
  blok(ctx, x - 17, y + 58, 34, 80, SILUET, { r: 12 });
  blok(ctx, x - 20, y + 20, 40, 52, SILUET, { r: 14 });
  for (let i = 0; i < 4; i++) blok(ctx, x - 20 + i * 10.5, y - 18 + (i === 1 || i === 2 ? 0 : 8), 8.5, 48, SILUET, { r: 4.2 });
}

// ---- Olay ilkelleri ----
function okBasi(ctx, px, py, dx, dy, renk, boyut = 11) {
  const nx = -dy, ny = dx;
  ctx.beginPath();
  ctx.moveTo(px + dx * boyut * 0.6, py + dy * boyut * 0.6);
  ctx.lineTo(px - dx * boyut * 0.6 + nx * boyut * 0.65, py - dy * boyut * 0.6 + ny * boyut * 0.65);
  ctx.lineTo(px - dx * boyut * 0.6 - nx * boyut * 0.65, py - dy * boyut * 0.6 - ny * boyut * 0.65);
  ctx.closePath();
  ctx.strokeStyle = HALE; ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.stroke();
  ctx.fillStyle = renk; ctx.fill();
}

function tanecik(ctx, px, py, yaricap, renk, opaklik) {
  ctx.save(); ctx.globalAlpha = opaklik;
  ctx.beginPath(); ctx.arc(px, py, yaricap, 0, Math.PI * 2);
  ctx.fillStyle = renk; ctx.fill();
  ctx.strokeStyle = alfaRenk(MUREKKEP, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

/ Kırık çizgi üzerinde 0…1 parametresiyle konum ve teğet (Polyline). */
function kirik(noktalar) {
  const toplamlar = [0];
  for (let i = 1; i < noktalar.length; i++) toplamlar.push(toplamlar[i - 1] + Math.hypot(noktalar[i][0] - noktalar[i - 1][0], noktalar[i][1] - noktalar[i - 1][1]));
  const toplam = Math.max(toplamlar[toplamlar.length - 1], 0.001);
  return {
    ornekle(u) {
      const hedef = sinir(u, 0, 1) * toplam;
      let i = 1;
      while (i < noktalar.length - 1 && toplamlar[i] < hedef) i++;
      const a = noktalar[i - 1], b = noktalar[i];
      const uz = Math.max(toplamlar[i] - toplamlar[i - 1], 0.001), t = sinir((hedef - toplamlar[i - 1]) / uz, 0, 1);
      const dx = b[0] - a[0], dy = b[1] - a[1], nr = Math.max(Math.hypot(dx, dy), 0.001);
      return { x: a[0] + dx * t, y: a[1] + dy * t, tx: dx / nr, ty: dy / nr };
    },
  };
}
function elips(cx, cy, rx, ry, artan) {
  const nk = [];
  for (let i = 0; i <= 48; i++) { const th = 2 * Math.PI * i / 48; nk.push([cx + rx * Math.cos(th), cy + ry * Math.sin(th)]); }
  return kirik(artan ? nk : nk.reverse());
}

/ İletim: yerinde titreyen tanecik dizisi; parıltı dizi boyunca ilerler. */
function zincir(ctx, a, b, adet, evre, renk, ok_ = false) {
  const dx = b[0] - a[0], dy = b[1] - a[1], uz = Math.max(Math.hypot(dx, dy), 1);
  const ux = dx / uz, uy = dy / uz, nx = -uy, ny = ux;
  const nabiz = Math.sin(Math.PI * evre);
  for (let i = 0; i < adet; i++) {
    const t = (i + 0.5) / adet, artis = Math.max(0, 1 - Math.abs(t - evre) * 3.2) * nabiz;
    const jx = 2.6 * Math.sin(2 * Math.PI * (3 * evre + 0.37 * i)), jy = 2.6 * Math.cos(2 * Math.PI * (3 * evre + 0.21 * i));
    tanecik(ctx, a[0] + dx * t + jx * nx + jy * ux, a[1] + dy * t + jx * ny + jy * uy, 5 + 2.2 * artis, renk, 0.45 + 0.55 * artis);
  }
  if (ok_) {
    const off = 13;
    ok(ctx, a[0] + nx * off, a[1] + ny * off, b[0] + nx * off, b[1] + ny * off, { renk, kalinlik: 3.5 });
  }
}

/ Konveksiyon ve akış: tanecikler çizgi boyunca akar. */
function akis(ctx, cizgi, adet, evre, renk, { sal = 0, kapali = false, yaricap = 5.5, okNok = null } = {}) {
  for (let i = 0; i < adet; i++) {
    const taban = i / adet, u = (evre + taban + 2) % 1, s = cizgi.ornekle(u);
    const off = sal * Math.sin(2 * Math.PI * (u * 2 + taban * 3));
    const alfa = kapali ? 1 : Math.sin(Math.PI * u);
    tanecik(ctx, s.x - s.ty * off, s.y + s.tx * off, yaricap, renk, 0.25 + 0.75 * alfa);
  }
  if (okNok != null) { const s = cizgi.ornekle(okNok); okBasi(ctx, s.x, s.y, s.tx, s.ty, renk, 15); }
}

/ Işıma: dalgalı, haleli ok. */
function dalga(ctx, a, b, evre, renk, kalin = 4) {
  const uz = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (!(uz > 30)) return;
  const ux = (b[0] - a[0]) / uz, uy = (b[1] - a[1]) / uz, nx = -uy, ny = ux, basUz = 15;
  ctx.beginPath();
  let d = 0, ilk = true;
  while (d <= uz - basUz + 2) {
    const zarf = Math.min(d / 12, 1), off = 5 * zarf * Math.sin(2 * Math.PI * (d / 24 - 3 * evre));
    const px = a[0] + ux * d + nx * off, py = a[1] + uy * d + ny * off;
    if (ilk) { ctx.moveTo(px, py); ilk = false; } else ctx.lineTo(px, py);
    d += 1.5;
  }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = HALE; ctx.lineWidth = kalin + 4; ctx.stroke();
  ctx.strokeStyle = renk; ctx.lineWidth = kalin; ctx.stroke();
  okBasi(ctx, b[0] - ux * basUz * 0.6, b[1] - uy * basUz * 0.6, ux, uy, renk, 19);
}

function dalgalar(ctx, a, b, kaymalar, evre, renk) {
  const uz = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1), nx = -(b[1] - a[1]) / uz, ny = (b[0] - a[0]) / uz;
  for (const o of kaymalar) dalga(ctx, [a[0] + nx * o, a[1] + ny * o], [b[0] + nx * o, b[1] + ny * o], evre, renk);
}

// ---- Olaylar ----
function olay(ctx, id, g) {
  const t = renkNokta(g, id), evre = g.evre;
  switch (id) {
    case "kitchen-base":
      for (const x of [235, 280, 325]) zincir(ctx, [x, 290], [x, 246], 4, evre, t, x === 325);
      break;
    case "kitchen-soup": {
      const sol = elips(238, 224, 26, 21, false), sag = elips(322, 224, 26, 21, true);
      akis(ctx, sol, 6, evre, t, { kapali: true, yaricap: 5 });
      akis(ctx, sag, 6, evre, t, { kapali: true, yaricap: 5 });
      okBasi(ctx, 264, 224, 0, -1, t, 14); okBasi(ctx, 296, 224, 0, -1, t, 14);
      break;
    }
    case "kitchen-spoon":
      zincir(ctx, [336, 214], [428, 96], 7, evre, t, true);
      break;
    case "kitchen-hand":
      dalgalar(ctx, [378, 235], [450, 235], [-24, 0, 24], evre, t);
      break;
    case "kitchen-lid":
      for (const dx of [-24, 0, 24]) {
        const cz = kirik([[270 + dx, 164], [276 + dx, 130], [264 + dx, 100], [270 + dx, 70]]);
        akis(ctx, cz, 4, evre + dx / 150, t, { sal: 7, okNok: dx === 0 ? 0.96 : null });
      }
      break;
    case "room-air":
      for (const dx of [-32, 0, 32]) {
        const cz = kirik([[315 + dx, 198], [318 + dx, 160], [312 + dx, 125], [316 + dx, 85]]);
        akis(ctx, cz, 4, evre + dx / 120, t, { sal: 8, okNok: dx === 0 ? 0.97 : null });
      }
      break;
    case "room-metal":
      zincir(ctx, [262, 262], [368, 262], 7, evre, t, true);
      break;
    case "room-carpet":
      dalgalar(ctx, [508, 205], [452, 328], [-18, 0, 18], evre, t);
      break;
    case "room-hand":
      for (const y of [232, 255, 278]) dalga(ctx, [246, y], [160, y], evre, t);
      break;
    case "room-glass":
      for (const y of [85, 125]) zincir(ctx, [152, y], [38, y], 6, evre, t);
      ok(ctx, 152, 160, 40, 160, { renk: t, kalinlik: 3.5 });
      break;
    case "sunny-space":
      dalgalar(ctx, [112, 92], [275, 296], [0, 17], evre, t);
      break;
    case "sunny-slide":
      dalga(ctx, [94, 98], [138, 184], evre, t);
      break;
    case "sunny-breeze": {
      const dongu = elips(455, 205, 95, 55, true);
      akis(ctx, dongu, 10, evre, t, { kapali: true, yaricap: 5 });
      okBasi(ctx, 455, 260, -1, 0, t, 16); okBasi(ctx, 455, 150, 1, 0, t, 16); okBasi(ctx, 360, 205, 0, -1, t, 16);
      break;
    }
    case "sunny-sand":
      zincir(ctx, [330, 366], [330, 308], 5, evre, t);
      ok(ctx, 358, 364, 358, 310, { renk: t, kalinlik: 3.5 });
      break;
  }
}

// ---- Sahneler ----
function mutfak(ctx, g) {
  const evre = g.evre;
  gradBlok(ctx, 0, 0, 640, 400, LAB_UST, LAB_ALT);
  // Fayans izi.
  ctx.fillStyle = alfaRenk(MUREKKEP, 0.05);
  for (let x = 0; x <= 640; x += 52) ctx.fillRect(x, 0, 1.2, 334);
  for (let y = 26; y <= 334; y += 52) ctx.fillRect(0, y, 640, 1.2);
  // Tezgâh ve ocak.
  blok(ctx, 0, 334, 640, 66, karisim(0xD9D2C5, 0xC9C1B2, 0.5));
  blok(ctx, 0, 334, 640, 5, hex(0xB8AE9B));
  gradBlok(ctx, 150, 326, 260, 74, hex(0x474E56), hex(0x2A2F35), { r: 6 });
  for (const x of [200, 250, 300, 350]) {
    ctx.beginPath(); ctx.arc(x, 375, 9, 0, Math.PI * 2); ctx.fillStyle = hex(0x8D959E); ctx.fill();
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.2; ctx.stroke();
  }
  blok(ctx, 196, 318, 168, 9, hex(0x20252B), { r: 3 });
  // Alev.
  for (let i = 0; i < 7; i++) {
    const x = 208 + i * 24, h = 17 + 6 * Math.sin(2 * Math.PI * (2 * evre + 0.31 * i));
    ctx.beginPath(); ctx.moveTo(x - 8, 318);
    ctx.quadraticCurveTo(x - 9, 318 - h * 0.45, x, 318 - h);
    ctx.quadraticCurveTo(x + 9, 318 - h * 0.45, x + 8, 318);
    ctx.closePath();
    const gr = ctx.createLinearGradient(x, 318 - h, x, 318);
    gr.addColorStop(0, hex(0xFDE047)); gr.addColorStop(1, hex(0xEA580C));
    ctx.fillStyle = gr; ctx.fill();
  }
  yumusakGolge(ctx, 280, 336, 220, 12);
  if (g.lab?.ciz(ctx, model.mutfak)) return;
  // Tencere: kesit penceresinde çorba.
  gradBlok(ctx, 190, 172, 180, 122, hex(0xE3E6E9), hex(0x9AA2AB), { r: 10, kenar: MUREKKEP, yatay: true });
  yuvarlakDikdortgen(ctx, 202, 196, 156, 92, 6);
  const gc = ctx.createLinearGradient(280, 196, 280, 288);
  gc.addColorStop(0, hex(0xC7DDF0)); gc.addColorStop(1, karisim(0xA7C9E8, 0xF08A5D, 0.35));
  ctx.fillStyle = gc; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.5; ctx.stroke();
  blok(ctx, 168, 190, 24, 14, hex(0x3A4047), { r: 5, kenar: MUREKKEP, kalin: 1.2 });
  blok(ctx, 368, 190, 24, 14, hex(0x3A4047), { r: 5, kenar: MUREKKEP, kalin: 1.2 });
  // Kaşık: sap yukarıda, kepçe çorbada.
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(334, 228); ctx.lineTo(430, 94);
  ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 9; ctx.stroke();
  ctx.strokeStyle = hex(0xC9CFD6); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(331, 236, 15, 10, 0, 0, Math.PI * 2); ctx.fillStyle = hex(0xC9CFD6); ctx.fill();
  ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.4; ctx.stroke();
  // Kapak: kaldırılmış, eğik.
  ctx.save(); ctx.translate(160, 118); ctx.rotate(-16 * Math.PI / 180);
  blok(ctx, -56, -7, 112, 14, hex(0xB7BEC6), { r: 7, kenar: MUREKKEP, kalin: 1.4 });
  blok(ctx, -8, -17, 16, 10, hex(0x3A4047), { r: 4 });
  ctx.restore();
  // El: tencerenin sağında, değmeden.
  el(ctx, 482, 214);
}

function oda(ctx, g) {
  gradBlok(ctx, 0, 0, 640, 400, LAB_UST, LAB_ALT);
  // Zemin ve süpürgelik.
  blok(ctx, 0, 332, 640, 68, karisim(0xD8C3A0, 0xC4AD86, 0.5));
  blok(ctx, 0, 324, 640, 9, hex(0xF2F0EA));
  ctx.fillStyle = alfaRenk(MUREKKEP, 0.18); ctx.fillRect(0, 332, 640, 2);
  // Sol pencere: soğuk dışarı.
  blok(ctx, 24, 36, 142, 150, hex(0xE2E8EE), { r: 4, kenar: MUREKKEP, kalin: 2 });
  gradBlok(ctx, 34, 46, 122, 130, hex(0xC5D4E2), hex(0xDDE7EF), { kenar: MUREKKEP });
  ctx.fillStyle = alfaRenk(MUREKKEP, 0.8); ctx.fillRect(93, 46, 4, 130); ctx.fillRect(34, 109, 122, 4);
  blok(ctx, 16, 186, 158, 9, hex(0xE2E8EE), { r: 3, kenar: MUREKKEP, kalin: 1.4 });
  // Sağ pencere: Güneş.
  blok(ctx, 446, 30, 150, 176, hex(0xF0EEE6), { r: 4, kenar: MUREKKEP, kalin: 2 });
  gradBlok(ctx, 456, 40, 130, 156, hex(0xA9D6F2), hex(0xE0F1FB), { kenar: MUREKKEP });
  if (g.lab) gunesHalesi(ctx,552,78,19,g.evre*3,1);
  else {
    parilti(ctx, 552, 78, 60, hex(0xFBBF24), 0.55);
    ctx.beginPath(); ctx.arc(552, 78, 17, 0, Math.PI * 2); ctx.fillStyle = hex(0xFBBF24); ctx.fill();
    ctx.strokeStyle = hex(0xD97706); ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.fillStyle = alfaRenk(MUREKKEP, 0.8); ctx.fillRect(519, 40, 4, 156);
  blok(ctx, 438, 206, 166, 9, hex(0xF0EEE6), { r: 3, kenar: MUREKKEP, kalin: 1.4 });
  // Halı.
  yumusakGolge(ctx, 430, 372, 230, 10, 0.12);
  gradBlok(ctx, 330, 338, 220, 48, hex(0xA9644F), hex(0x8A4C3A), { r: 5, kenar: MUREKKEP });
  ctx.fillStyle = alfaRenk(hex(0xE6C9A1), 0.7);
  for (let x = 346; x <= 534; x += 24) ctx.fillRect(x, 344, 6, 36);
  if (g.lab?.ciz(ctx, model.oda)) return;
  // Petek: kenar çubuklu metal gövde, borular.
  yumusakGolge(ctx, 315, 306, 150, 9);
  blok(ctx, 258, 300, 114, 12, hex(0x7D858F), { r: 3 });
  blok(ctx, 244, 288, 16, 18, hex(0xB7BEC6), { r: 3, kenar: MUREKKEP, kalin: 1.2 });
  for (let i = 0; i < 7; i++) gradBlok(ctx, 252 + i * 20, 204, 15, 98, hex(0xF1E4DC), hex(0xDDB9A8), { r: 6, kenar: MUREKKEP });
  blok(ctx, 246, 198, 142, 8, hex(0xD7B7A8), { r: 3, kenar: MUREKKEP, kalin: 1.4 });
  // El: peteğin solunda, değmeden.
  el(ctx, 120, 218);
}

function gunesli(ctx, g) {
  gradBlok(ctx, 0, 0, 640, 300, hex(0xA9D6F2), hex(0xE8F5FC));
  // Güneş.
  if (g.lab) gunesHalesi(ctx,62,56,36,g.evre*3,1);
  else {
    parilti(ctx, 62, 56, 90, hex(0xFBBF24), 0.5);
    ctx.lineCap = "round"; ctx.strokeStyle = hex(0xF59E0B); ctx.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.beginPath(); ctx.moveTo(62 + Math.cos(a) * 41, 56 + Math.sin(a) * 41); ctx.lineTo(62 + Math.cos(a) * 53, 56 + Math.sin(a) * 53); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(62, 56, 34, 0, Math.PI * 2); ctx.fillStyle = hex(0xFBBF24); ctx.fill();
    ctx.strokeStyle = hex(0xD97706); ctx.lineWidth = 2; ctx.stroke();
  }
  // Kara ve deniz.
  gradBlok(ctx, 0, 300, 410, 100, hex(0xE8D7A8), hex(0xD7BF86));
  gradBlok(ctx, 410, 290, 230, 110, hex(0x6DB3DE), hex(0x2F7FB4));
  ctx.fillStyle = alfaRenk(hex(0xB9A26B), 0.7); ctx.fillRect(0, 298, 410, 3);
  [318, 346, 374].forEach((y, index) => {
    const kayma = index * 17;
    ctx.beginPath(); ctx.moveTo(430 + kayma, y);
    for (let k = 0; k < 4; k++) { const x = 430 + kayma + k * 44; ctx.quadraticCurveTo(x + 22, y - 7, x + 44, y); }
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke();
  });
  if (g.lab?.ciz(ctx, model.sahil)) return;
  // Metal kaydırak: merdiven, platform, eğik yüzey.
  yumusakGolge(ctx, 175, 303, 170, 10);
  ctx.beginPath();
  ctx.moveTo(120, 300); ctx.lineTo(138, 192); ctx.moveTo(156, 300); ctx.lineTo(160, 196);
  ctx.moveTo(124, 270); ctx.lineTo(152, 270); ctx.moveTo(129, 240); ctx.lineTo(153, 240); ctx.moveTo(134, 212); ctx.lineTo(157, 212);
  ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = hex(0xB7BEC6); ctx.lineWidth = 4; ctx.stroke();
  blok(ctx, 128, 186, 44, 8, hex(0xB7BEC6), { r: 3, kenar: MUREKKEP });
  ctx.beginPath(); ctx.moveTo(170, 192); ctx.quadraticCurveTo(205, 270, 246, 292);
  ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 15; ctx.stroke();
  ctx.strokeStyle = hex(0xDDE2E7); ctx.lineWidth = 11; ctx.stroke();
  // Ayak: kumun üstünde, tek renk silüet.
  blok(ctx, 303, 281, 52, 19, SILUET, { r: 9 });
  blok(ctx, 308, 232, 22, 56, SILUET, { r: 9 });
}
