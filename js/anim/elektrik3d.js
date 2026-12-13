// 11. sınıf Elektrik ve Manyetizma sahneleri için 3B katman (Enerji ünitesinin "laboratuvar" stili).
// Sahne modülü `export { ekSahneKur } from "../anim/elektrik3d.js"` der; oynatıcı `ciz(…, lab)` çağrısına laboratuvarı verir.
// Aşağıdaki yardımcılar laboratuvar API'si `g` üzerinde çalışır: `lab?.ciz(ctx, g => { miknatis(g, …); … })`.
// Koordinatlar slaytın mantıksal pikseli (x sağa, y aşağı); z ekrandan dışarı. z=0 düzlemindeki noktalar ekranda yerinde
// kalır, bu yüzden 2B oklar ve etiketler 3B cisimlerle hizalı durur. Bu dosya Three.js'i yalnızca WebGL varsa yükler.
import { tema } from "./enerjiTema.js";

// WebGL olmayan cihazlar Three.js paketini indirmeden 2B çizime devam eder.
export async function ekSahneKur(tuval, secenek) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha:true, antialias:true });
  if (!gl) return null;
  const { laboratuvar } = await import("./laboratuvar.js");
  return laboratuvar(tuval, canvas, gl, secenek);
}

// 2B üst katman renkleri (Enerji `tema` paletinin elektrik karşılıkları).
export const etema = {
  ...tema,
  alan: tema.mor,          // manyetik alan / akı çizgileri
  kuzey: tema.sicak,       // N kutbu
  guney: tema.soguk,       // S kutbu
  akim: "#C4660F",         // akım okları
  akimYazi: "#9A4F0C",     // akımla ilgili yazı (açık zeminde okunur koyulukta)
  gerilim: tema.yesil,
  kuvvet: "#C2313F",       // manyetik kuvvet okları (açık zeminde okunur kırmızı)
  hiz: "#2F6DB5",          // hız okları
};

// 3B cisim renkleri (ışıkla birlikte açık zeminde ayırt edilsin diye 2B renklerden biraz canlı).
export const R3 = {
  kuzey: 0xd8604f, guney: 0x4b84c4, bakir: 0xcf8350, celik: 0xb2c7ce, celik2: 0xa3b8c1,
  koyu: 0x47546a, kablo: 0x56657a, beyaz: 0xf6f7f4, cam: 0xeef3f1, sari: 0xffc640,
};

const P2 = Math.PI / 2;
const gorunur = (a) => a > .003;

/** Kalın simit (sarım, pusula kenarı): halka yarıçapı 1, tel yarıçapı `oran`. */
function simit(g, oran) {
  const o = Math.round(oran * 100) / 100;
  return g.tanimla(`simit${o}`, T => new T.TorusGeometry(1, o, 12, 64));
}

/** Çubuk mıknatıs: N (kırmızı) ve S (mavi) yarılar, yuvarlak köşe. (x, y) merkez, boy yatay uzunluk, kal dikey kalınlık.
 *  isaret +1 → N sağda. aci: düşey eksen çevresinde dönüş (π → uçlar yer değiştirir). */
export function miknatis(g, x, y, boy, kal, { isaret = 1, a = 1, aci = 0, z = 0, derinlik = kal } = {}) {
  if (!gorunur(a)) return;
  const yar = boy / 2, c = Math.cos(aci), s = Math.sin(aci);
  for (const [dx, n] of [[-yar / 2, isaret < 0], [yar / 2, isaret > 0]]) {
    const m = g.kutu(x + dx * c, y, z - dx * s, yar - .8, kal, derinlik, n ? R3.kuzey : R3.guney, a, .3);
    m.rotation.y = aci;
  }
}

/** Pusula: düz duran gövde, kenar halkası, iğne (N ucu kırmızı). aci: iğnenin N ucunun ekran açısı (y aşağı). */
export function pusula(g, x, y, aci, { a = 1, r = 17, z = 0, yukseklik = 7 } = {}) {
  if (!gorunur(a)) return;
  g.sil(x, y, z + yukseklik / 2, r, yukseklik, R3.beyaz, a, .25).rotation.x = P2;
  g.nesne(simit(g, .1), x, y, z + yukseklik, r, r, r, 0x7f95aa, a, .8);
  const igne = g.tanimla("igne", T => new T.ConeGeometry(1, 1, 4));
  const L = r * .82, gen = r * .3, ust = z + yukseklik + 2.2;
  for (const [yon, renk] of [[0, R3.kuzey], [Math.PI, 0x98a5b3]]) {
    const b = aci + yon;
    const m = g.nesne(igne, x + Math.cos(b) * L / 2, y + Math.sin(b) * L / 2, ust, gen, L, 2.4, renk, a, .4);
    m.rotation.z = -b - P2;
  }
  g.top(x, y, ust + 1, 1.9, R3.koyu, a, .6);
}

/** Çift uçlu ibre (atomik mıknatıs, pusula iğnesi gövdesiz): (x, y) merkez, aci N ucunun ekran açısı (y aşağı). */
export function ibre(g, x, y, aci, { boy = 26, gen = boy * .17, a = 1, z = 2, renkN = R3.kuzey, renkS = R3.guney } = {}) {
  if (!gorunur(a)) return;
  const geo = g.tanimla("igne", T => new T.ConeGeometry(1, 1, 4)), L = boy / 2;
  for (const [yon, renk] of [[0, renkN], [Math.PI, renkS]]) {
    const b = aci + yon;
    g.nesne(geo, x + Math.cos(b) * L / 2, y + Math.sin(b) * L / 2, z, gen, L, gen * .55, renk, a, .4).rotation.z = -b - P2;
  }
}

/** Kablo ya da düz tel: noktalar [[x,y],…] arasında boru, köşelerde küre. */
export function kablo(g, noktalar, { r = 2.2, renk = R3.kablo, a = 1, z = 0, parlak = .3 } = {}) {
  if (!gorunur(a)) return;
  for (let i = 1; i < noktalar.length; i++) {
    const [x0, y0] = noktalar[i - 1], [x1, y1] = noktalar[i];
    if (Math.hypot(x1 - x0, y1 - y0) > .5) g.boru(x0, y0, x1, y1, z, r, renk, a, parlak);
  }
  for (const [x, y] of noktalar) g.top(x, y, z, r, renk, a, parlak);
}
/** Bakır düz tel (iki uç). */
export const tel = (g, x0, y0, x1, y1, s = {}) => kablo(g, [[x0, y0], [x1, y1]], { renk: R3.bakir, parlak: .7, ...s });

/** Sayfaya dik tel (kesit görünüşü): z0…z1 arası bakır silindir; üst yüzü z1'de (2B ⊙/⊗ işareti üstüne çizilir). */
export function dikTel(g, x, y, { r = 12, z0 = -60, z1 = 4, a = 1, renk = R3.bakir } = {}) {
  if (!gorunur(a)) return;
  g.sil(x, y, (z0 + z1) / 2, r, z1 - z0, renk, a, .7).rotation.x = P2;
}

/** Ekran düzleminde duran çembersel tel (önden görünüş): yarıçap r, tel yarıçapı `tel`. Ağı döndürür (döndürülebilir). */
export function halkaTel(g, x, y, r, { tel: t = 3.5, a = 1, renk = R3.bakir, z = 0 } = {}) {
  if (!gorunur(a) || r <= t) return null;
  return g.nesne(simit(g, t / r), x, y, z, r, r, r, renk, a, .75);
}

/** Akım makarası (bobin): eksen boyunca eşit aralıklı sarımlar.
 *  eksen "y" → düşey eksen (sarımlar yatay halka), "x" → yatay eksen. n kesirli olabilir: son sarım saydamlaşır.
 *  konumlar verilirse sarım merkezleri (eksen koordinatı) bunlardır; yoksa (x, y) çevresinde `aralik` ile dizilir.
 *  r: halka yarıçapı (ekranda görünen yarı genişlik), rz: derinlik yarıçapı, tel: tel yarıçapı, egim: sarım eğimi (rad).
 *  cekirdek: { r, boy, a } → eksen boyunca demir çekirdek. Sarım merkezlerini [[x,y],…] döndürür. */
export function bobin(g, x, y, { n = 6, aralik = 12, konumlar = null, r = 30, rz = r, tel: t = 4, egim = 0, eksen = "y",
  a = 1, renk = R3.bakir, cekirdek = null } = {}) {
  const adet = konumlar ? konumlar.length : Math.ceil(n - 1e-6), geo = simit(g, t / r), sonuc = [];
  for (let k = 0; k < adet; k++) {
    const u = konumlar ? konumlar[k] : (eksen === "y" ? y : x) + (k - (n - 1) / 2) * aralik;
    const [cx, cy] = eksen === "y" ? [x, u] : [u, y];
    sonuc.push([cx, cy]);
    const ak = a * (konumlar ? 1 : Math.min(Math.max(n - k, 0), 1));
    if (!gorunur(ak)) continue;
    const m = eksen === "y" ? g.nesne(geo, cx, cy, 0, r, rz, r, renk, ak, .75) : g.nesne(geo, cx, cy, 0, rz, r, r, renk, ak, .75);
    if (eksen === "y") m.rotation.set(P2, 0, egim, "ZYX");
    else m.rotation.set(0, P2, egim, "ZYX");
  }
  if (cekirdek && gorunur(cekirdek.a ?? 1)) {
    const c = g.sil(x, y, 0, cekirdek.r, cekirdek.boy, cekirdek.renk ?? R3.celik, a * (cekirdek.a ?? 1), .6);
    if (eksen === "x") c.rotation.z = P2;
  }
  return sonuc;
}

/** Kapalı (ya da üstü açık U) demir çekirdek; ince yalıtılmış levhalardan (kat) oluşur.
 *  (x0,y0)–(x1,y1) dış sınır, kol: düşey kol genişliği, yok: boyunduruk yüksekliği. acik: "ust" → U çekirdek. */
export function cekirdek(g, x0, y0, x1, y1, kol, yok, { derinlik = kol, a = 1, kat = 6, acik = null } = {}) {
  if (!gorunur(a)) return;
  const renk = (i) => i % 2 ? R3.celik2 : R3.celik;
  for (const sol of [x0, x1 - kol]) {
    const adet = Math.max(1, Math.round(kol / kat)), w = kol / adet;
    for (let i = 0; i < adet; i++) g.kutu(sol + (i + .5) * w, (y0 + y1) / 2, 0, w, y1 - y0, derinlik, renk(i), a, .5);
  }
  for (const ust of acik === "ust" ? [y1 - yok] : [y0, y1 - yok]) {
    const adet = Math.max(1, Math.round(yok / kat)), h = yok / adet;
    for (let i = 0; i < adet; i++) g.kutu((x0 + x1) / 2, ust + (i + .5) * h, 0, x1 - x0 - 2 * kol, h, derinlik * .96, renk(i + 1), a, .5);
  }
}

/** Pil: düşey silindir; artı ucu (`arti`: "ust" | "alt") pirinç bant ve çıkıntılı uç. */
export function pil(g, x, y, { boy = 44, r = 11, arti = "ust", a = 1 } = {}) {
  if (!gorunur(a)) return;
  const yon = arti === "ust" ? -1 : 1;
  g.sil(x, y, 0, r, boy, 0x3c4a5d, a, .45);
  g.sil(x, y + yon * boy * .36, 0, r * 1.01, boy * .28, 0xd9a441, a, .8);
  g.sil(x, y + yon * (boy / 2 + 2), 0, r * .38, 4, 0xc9cfd4, a, .9);
  g.sil(x, y - yon * (boy / 2 + .6), 0, r * .8, 1.2, 0xc9cfd4, a, .9);
}

/** Ampul: cam küre; parlak (0…1) ışık saçar. duy: true → altında vida gövdesi. */
export function ampul(g, x, y, { r = 20, parlak = 0, a = 1, duy = false } = {}) {
  if (!gorunur(a)) return;
  const cam = g.top(x, y, 0, r, R3.cam, a * (.6 + .3 * parlak), .3);
  cam.material.color.lerp({ r: 1, g: .93, b: .66, isColor: true }, parlak);
  cam.material.emissive.set(R3.sari).multiplyScalar(.85 * parlak);
  cam.renderOrder = 4;
  g.top(x, y, 0, r * .18, parlak > .02 ? 0xffb43a : 0x8c949e, a, .5).material.emissive.set(0xff9a1a).multiplyScalar(parlak);
  if (duy) g.sil(x, y + r * 1.05, 0, r * .5, r * .55, 0xb9c0c6, a, .9);
}

/** Alternatif akım kaynağı: düz duran yuvarlak gövde (üstüne 2B "~" yazılır). */
export function kaynak(g, x, y, { r = 20, a = 1 } = {}) {
  if (!gorunur(a)) return;
  g.sil(x, y, 0, r, 12, R3.beyaz, a, .3).rotation.x = P2;
  g.nesne(simit(g, .1), x, y, 6, r, r, r, R3.koyu, a, .6);
}

/** Anahtar: iki kontak ve dönen kol. (x, y) menteşe, uz kol boyu, aci açıklık (rad; 0 kapalı), kx kontak x'i. */
export function anahtar(g, x, y, uz, aci, { kx = x + uz, a = 1 } = {}) {
  if (!gorunur(a)) return;
  for (const px of [x, kx]) g.sil(px, y, 2, 4.5, 5, 0xe8ecef, a, .8).rotation.x = P2;
  g.boru(x, y, x + uz * Math.cos(aci), y - uz * Math.sin(aci), 6, 2.1, R3.koyu, a, .5);
}

/** Çivi: (hx, hy) başın merkezi; gövde ekranda (sin a, cos a) yönünde (a = 0 → aşağı), boy: baştan uca. */
export function civi(g, hx, hy, a, { boy = 52, a: alfa = 1, renk = 0x8a929c } = {}) {
  if (!gorunur(alfa)) return;
  const dx = Math.sin(a), dy = Math.cos(a), don = Math.PI + a;
  g.sil(hx, hy, 0, 9, 6, renk, alfa, .8).rotation.z = don;
  const uc = g.tanimla("civiUcu", T => new T.ConeGeometry(1, 1, 14));
  const L = boy - 3, m = (3 + boy) / 2;
  g.nesne(uc, hx + dx * m, hy + dy * m, 0, 2.6, L, 2.6, renk, alfa, .8).rotation.z = don;
}

/** Ekran düzleminde `aci` (ekran açısı, saat yönü +) kadar döndürülmüş kutu (ör. hurda parçası, armatür). */
export function donukKutu(g, x, y, w, h, d, aci, renk, { a = 1, z = 0, parlak = .4 } = {}) {
  if (!gorunur(a)) return null;
  const m = g.kutu(x, y, z, w, h, d, renk, a, parlak);
  m.rotation.z = -aci;
  return m;
}

/** Köşeleri yuvarlatılmış gövde: ekranda w×h, köşe yarıçapı r, z yönünde kalınlık d (tren gövdesi, kart simgeleri). */
export function yuvarlakKutu(g, x, y, w, h, r, d, renk, { a = 1, z = 0, parlak = .35 } = {}) {
  if (!gorunur(a)) return;
  r = Math.min(r, w / 2, h / 2);
  const duz = g.tanimla("kutuDuz", T => new T.BoxGeometry(1, 1, 1));   // keskin kutu: yuvarlak köşeler silindirlerden
  if (w > 2 * r + .5) g.nesne(duz, x, y, z, w - 2 * r, h, d, renk, a, parlak);
  if (h > 2 * r + .5) g.nesne(duz, x, y, z, w, h - 2 * r, d, renk, a, parlak);
  for (const sx of [-1, 1]) for (const sy of [-1, 1])
    g.sil(x + sx * (w / 2 - r), y + sy * (h / 2 - r), z, r, d, renk, a, parlak).rotation.x = P2;
}

/** Hoparlör konisi: ekseni yatay kesik koni (açık uçlu); geniş ağız solda (xSol, yarıçap R), dar uç sağda (xSag, yarıçap r). */
export function koni(g, xSol, xSag, y, R, r, { renk = 0xe4e7ea, a = 1 } = {}) {
  if (!gorunur(a)) return;
  const o = Math.round(r / R * 100) / 100;
  const geo = g.tanimla(`koni${o}`, T => new T.CylinderGeometry(o, 1, 1, 48, 1, true));
  g.nesne(geo, (xSol + xSag) / 2, y, 0, R, xSag - xSol, R, renk, a, .3).rotation.z = -P2;
}

/** Prizma: ekran düzlemindeki çokgen (noktalar (x, y)'ye göre, y aşağı) z yönünde `d` kalınlıkta (z merkezli) yükseltilir.
 *  aci: ekran düzleminde dönüş (saat yönü +). ad: geometri önbellek adı (yoksa noktalardan üretilir). Baraj duvarı, çatı, pervane kanadı. */
export function prizma(g, x, y, noktalar, d, renk, { a = 1, z = 0, aci = 0, parlak = .35, ad = null, pah = .08 } = {}) {
  if (!gorunur(a)) return null;
  const anahtar = ad ?? "prizma" + noktalar.map(([u, v]) => `${Math.round(u * 10)},${Math.round(v * 10)}`).join(";");
  const geo = g.tanimla(anahtar, T => {
    const s = new T.Shape();
    noktalar.forEach(([u, v], i) => (i ? s.lineTo(u, -v) : s.moveTo(u, -v)));
    s.closePath();
    const e = new T.ExtrudeGeometry(s, { depth: 1 - 2 * pah, bevelEnabled: pah > 0, bevelSize: pah * 8, bevelThickness: pah, bevelSegments: 2 });
    e.translate(0, 0, -.5);
    return e;
  });
  const m = g.nesne(geo, x, y, z, 1, 1, d, renk, a, parlak);
  m.rotation.z = -aci;
  return m;
}

/** Sarmal tel (yatay eksenli bobin, yandan): x0'dan x1'e `tur` sarım, eksen y'de, yarıçap r (derinlik rz).
 *  Açı θ = 0'da tel altta ve arkadan başlar: arka yarı (z < 0) aşağıdan yukarı "/", ön yarı (z > 0) yukarıdan aşağı "\"
 *  (2B çizimlerdeki "ön teller \" kuralı). kayma: z ile orantılı yatay kayma (ön yarı sağa, arka yarı sola eğilir;
 *  ön tel ortası x'te kayma·rz kadar sağdadır), sarımlar yandan düz çizgi yerine eğik halka gibi görünür.
 *  Geometri parametrelerden önbelleklenir (sabit bobinler için). */
export function sarmal(g, x0, x1, y, r, tur, { rz = r, tel: t = 3, renk = R3.bakir, a = 1, parlak = .75, kayma = 0 } = {}) {
  if (!gorunur(a)) return null;
  const yuv = (v) => Math.round(v * 10) / 10;
  const ad = `sarmal${yuv(x0)},${yuv(x1)},${yuv(y)},${yuv(r)},${yuv(rz)},${yuv(tur)},${yuv(t)},${yuv(kayma)}`;
  const geo = g.tanimla(ad, T => {
    class Yol extends T.Curve {
      getPoint(u, h = new T.Vector3()) {
        const th = u * tur * 2 * Math.PI;
        const z = -rz * Math.sin(th);
        return h.set(x0 + (x1 - x0) * u + kayma * z, -(y + r * Math.cos(th)), z);
      }
    }
    return new T.TubeGeometry(new Yol(), Math.max(64, Math.round(tur * 48)), t, 10, false);
  });
  return g.nesne(geo, 0, 0, 0, 1, 1, 1, renk, a, parlak);
}

/** Metal küre (elektroskop topuzu, iletken küre). */
export const metalKure = (g, x, y, r, { renk = R3.celik, a = 1, z = 0 } = {}) => gorunur(a) && g.top(x, y, z, r, renk, a, .95);

/** Metal levha (kondansatör levhası, elektroskop yaprağı): w×h ekranda, derinlik z yönünde. */
export const levha = (g, x, y, w, h, { derinlik = 40, renk = R3.celik, a = 1, z = 0 } = {}) => gorunur(a) && g.kutu(x, y, z, w, h, derinlik, renk, a, .85);
