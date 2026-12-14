// `dailyPhysics` sahnesi (9. sınıf Fizik Bilimi: "Bir günde kaç fizik olayı?"; program içi, hesap yok).
// Yalnızca web (Swift karşılığı yok). Altı evre: çaydanlık (termodinamik), ani fren (mekanik/eylemsizlik), şarj olan telefon
// (elektrik/ısı), gökkuşağı (optik), Ay'ın evreleri (astronomi/optik), özet kartları. Çaydanlık, otobüs, telefon, Güneş ve Ay
// 3B laboratuvarda (enerji3d.js); buhar, oklar, figürler, ışınlar ve yazılar 2B üst katmanda; WebGL yoksa 2B yedek.
// Her şey evre ilerlemesi p'nin saf işlevidir; `ortam === null` ("hareketi azalt") iken sürekli titreşim yoktur.
import { yazi, yaziGenisligi, yumusat, sinirla, pencere, karistir, yuvarlakDikdortgen, alfaRenk, ok as okCiz } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "kettle", duration: 3.5 },
  { name: "brake", duration: 3.5 },
  { name: "phone", duration: 3.5 },
  { name: "rainbow", duration: 3.5 },
  { name: "moon", duration: 3.5 },
  { name: "summary", duration: 4.0 },
];

const INK = tema.yazi, IKINCIL = tema.ikincil;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");
const KIRMIZI = "#C0504A", MAVI = "#386C98", YESIL = "#287568";

/** Alt dal etiketleri (kesin metinler). */
export const OLAYLAR = [
  { ad: "Çaydanlık", dal: "Termodinamik", renk: "#AC5042", alt: "Isı, sıcaklık ve buharın itmesi", ust: "Sabah: kaynayan çaydanlık" },
  { ad: "Ani fren", dal: "Mekanik (eylemsizlik)", kisa: "Mekanik", renk: "#386C98", alt: "Cisim, hareket durumunu korumak ister", ust: "Yolda: otobüs aniden fren yapar" },
  { ad: "Şarj", dal: "Elektrik · ısı", renk: "#C0802A", alt: "Elektrik enerjisinin bir kısmı ısıya dönüşür", ust: "Evde: şarj olan telefon" },
  { ad: "Gökkuşağı", dal: "Optik", renk: "#66538E", alt: "Güneş ışığı damlalarda kırılır, renklerine ayrılır", ust: "Yağmurdan sonra: gökkuşağı" },
  { ad: "Ay evreleri", dal: "Astronomi · optik", renk: "#2E8FA0", alt: "Ay, Güneş ışığını yansıtır; görünen kısmı değişir", ust: "Akşam: Ay günden güne değişir" },
];

// ---------- Saf model işlevleri ----------
/** Otobüsün aldığı yol (birim: V0·evre): p<0,30 sabit hız V0; 0,30–0,75 düzgün yavaşlayarak durur; sonra durur. Örn. dayanak: yol(1)=0,30+0,45/2=0,525. */
export function yol(p) {
  const b0 = 0.30, b1 = 0.75;
  if (p <= b0) return p;
  const u = sinirla((p - b0) / (b1 - b0));
  return b0 + (b1 - b0) * (u - u * u / 2);
}
/** Otobüsün hızı (V0=1): fren başlayınca doğrusal olarak 0'a iner. */
export function hiz(p) { const u = sinirla((p - 0.30) / 0.45); return 1 - u; }
/** Yolcu gövdesinin öne eğim açısı (rad): fren sırasında artar; otobüs durunca geri döner. */
export function egim(p) { return 0.55 * yumusat(pencere(p, 0.30, 0.50)) * (1 - 0.85 * yumusat(pencere(p, 0.78, 0.98))); }
/** Ay'ın aydınlık oranı (0…1) ve büyüyor mu (sağı aydınlık). Yeni Ay 0, İlk dördün 0,5, Dolunay 1, Son dördün 0,5 (sol aydınlık). */
export const EVRELER = [
  { ad: "Yeni Ay", f: 0, buyuyor: true, gun: "1. gün" },
  { ad: "İlk dördün", f: 0.5, buyuyor: true, gun: "8. gün" },
  { ad: "Dolunay", f: 1, buyuyor: true, gun: "15. gün" },
  { ad: "Son dördün", f: 0.5, buyuyor: false, gun: "22. gün" },
];

// ---------- Ortak çizim ----------
function kutu(o, x, y, w, h, c, a = 1, d = 24) { o.ops.push({ t: "kutu", x, y, w, h, c, a, d }); }
function top(o, x, y, r, c, a = 1) { o.ops.push({ t: "top", x, y, r, c, a }); }
function sil(o, x, y, r, h, c, a = 1) { o.ops.push({ t: "sil", x, y, r, h, c, a }); }
function boru(o, x, y, u, v, r, c, a = 1) { o.ops.push({ t: "boru", x, y, u, v, r, c, a }); }

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => {
    if(o.cay) {
      for(const y of [177,254]) g.halka(270,y,50,g.celik);
      g.sil(270,284,0,74,16,g.koyu,1,.7);
      g.top(213,287,36,6,0xf29d73);
    }
    for (const q of o.ops) {
      if (q.t === "top") g.top(q.x, q.y, 0, q.r, q.c, q.a);
      else if (q.t === "sil") g.sil(q.x, q.y, 0, q.r, q.h, q.c, q.a);
      else if (q.t === "boru") g.boru(q.x, q.y, q.u, q.v, 0, q.r, q.c, q.a);
      else g.kutu(q.x, q.y, 0, q.w, q.h, q.d, q.c, q.a, .3);
    }
  });
  if (boyutlu) return;
  for (const q of o.ops) {
    ctx.save(); ctx.globalAlpha = q.a; ctx.fillStyle = hex(q.c); ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 1.5; ctx.lineCap = "round";
    if (q.t === "top") { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
    else if (q.t === "sil") { yuvarlakDikdortgen(ctx, q.x - q.r, q.y - q.h / 2, 2 * q.r, q.h, 4); ctx.fill(); ctx.stroke(); }
    else if (q.t === "boru") { ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.u, q.v); ctx.strokeStyle = hex(q.c); ctx.lineWidth = 2 * q.r; ctx.stroke(); }
    else { yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 4); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}
const cizgi = (ctx, x0, y0, x1, y1, renk, kal = 3) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.stroke(); };
const daire = (ctx, x, y, r, dolgu) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = dolgu; ctx.fill(); };

function sozluk(ctx, metin, x, y, renk, hiza = "center") { yazi(ctx, metin, x, y, { boyut: 20, kalin: true, renk, hiza }); }

function etiketKapsul(ctx, dal, renk, y) {
  const metin = "Hangi fizik?  " + dal, gen = yaziGenisligi(ctx, metin, 20, true) + 28;
  yuvarlakDikdortgen(ctx, 292 - gen / 2, y - 24, gen, 34, 17); ctx.fillStyle = alfaRenk(renk, 0.14); ctx.fill();
  ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
  yazi(ctx, metin, 292, y - 1, { boyut: 20, kalin: true, renk, hiza: "center" });
}

// ---------- Evre 1: çaydanlık ----------
function cay(ctx, p, o, ortam) {
  o.cay=true;
  const cx = 270, ort = ortam ?? 1.3;
  const isi = yumusat(pencere(p, 0, 0.3)), buhar = yumusat(pencere(p, 0.25, 0.6)), kapak = yumusat(pencere(p, 0.4, 0.65));
  const sallan = ortam === null ? 4 : Math.abs(Math.sin(ortam * 16)) * 6;
  const lift = kapak * sallan;
  kutu(o, cx, 287, 200, 30, 0x5A6672, 1, 70);          // ocak
  sil(o, cx, 215, 50, 80, 0xDDEBF2, 0.38);              // cam gövde
  sil(o, cx, 231, 45, 46, 0x6FA8D0, 0.72);              // su
  sil(o, cx, 172 - lift, 31, 9, 0xB5BDC6, 1);           // kapak
  top(o, cx, 162 - lift, 7, 0x6B7580, 1);               // kapak tutamağı
  boru(o, cx + 40, 206, cx + 88, 168, 7, 0xB5BDC6, 1);  // gaga
  // 2B: sap
  o.on.push(() => {
    ctx.beginPath(); ctx.arc(cx - 52, 212, 26, -1.2, 1.2, true); ctx.strokeStyle = "#5A6672"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke();
    // alev
    for (let i = 0; i < 5; i++) {
      const fx = cx - 48 + i * 24, h = 14 + (ortam === null ? 3 : 3 * Math.sin(ortam * 9 + i * 2));
      ctx.beginPath(); ctx.moveTo(fx - 8, 270); ctx.quadraticCurveTo(fx - 3, 270 - h * 0.6, fx, 270 - h); ctx.quadraticCurveTo(fx + 3, 270 - h * 0.6, fx + 8, 270); ctx.closePath();
      ctx.fillStyle = alfaRenk("#F29A2E", 0.95 * isi); ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx - 4, 270); ctx.quadraticCurveTo(fx - 1, 270 - h * 0.4, fx, 270 - h * 0.6); ctx.quadraticCurveTo(fx + 1, 270 - h * 0.4, fx + 4, 270); ctx.closePath();
      ctx.fillStyle = alfaRenk("#FFE08A", 0.95 * isi); ctx.fill();
    }
    // kabarcıklar
    for (let i = 0; i < 9; i++) {
      const ph = ((ort * 0.7 + i * 0.137) % 1), bx = cx - 34 + ((i * 29) % 68), by = 250 - ph * 44, r = 3 + (i % 3);
      ctx.beginPath(); ctx.arc(bx, by, r, 0, 2 * Math.PI); ctx.fillStyle = `rgba(255,255,255,${0.8 * buhar})`; ctx.fill(); ctx.strokeStyle = `rgba(80,120,150,${0.7 * buhar})`; ctx.lineWidth = 1.5; ctx.stroke();
    }
    // buhar (gaga ucu ve kapak)
    const iz = (x0, y0, k) => {
      for (let i = 0; i < 4; i++) {
        const ph = (ort * 0.5 + i * 0.25 + k * 0.1) % 1, y = y0 - ph * 70, x = x0 + Math.sin(ph * 5 + i + k) * 8 + ph * 12 * (k ? 1 : 0.4), r = 8 + ph * 12;
        daire(ctx, x, y, r, `rgba(255,255,255,${0.75 * buhar * (1 - ph)})`);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.strokeStyle = `rgba(120,140,160,${0.45 * buhar * (1 - ph)})`; ctx.lineWidth = 1.5; ctx.stroke();
      }
    };
    iz(cx + 88, 160, 1); iz(cx + 6, 150, 0);
    // etiketler
    sozluk(ctx, "Kaynayan su", cx - 82, 258, INK, "right");
    if (kapak > 0.05) { ctx.save(); ctx.globalAlpha = kapak; sozluk(ctx, "Buhar kapağı iter", cx + 50, 118 - 0, INK, "left"); okCiz(ctx, cx + 70, 126, cx + 12, 156 - lift, { renk: KIRMIZI, kalinlik: 3 }); ctx.restore(); }
  });
}

// ---------- Evre 2: ani fren ----------
function fren(ctx, p, o, ortam) {
  const BX = 295, YOL = 285, th = egim(p), kat = yol(p) * 520;
  kutu(o, BX, 212, 270, 85, 0xF2C14E, 1, 50);
  for (const wx of [BX - 80, BX + 80]) { top(o, wx, 262, 16, 0x39434F, 1); }
  o.on.push(() => {
    // yol
    ctx.fillStyle = "#8B96A0"; ctx.fillRect(0, YOL + 2, 585, 14);
    ctx.save(); ctx.beginPath(); ctx.rect(0, YOL + 4, 585, 10); ctx.clip();
    for (let i = -1; i < 12; i++) { const x = ((i * 60 - kat) % 720 + 720) % 720 - 60; ctx.fillStyle = "#F4F1E4"; ctx.fillRect(x, YOL + 7, 30, 4); }
    ctx.restore();
    // pencereler ve korkuluk
    for (let i = 0; i < 6; i++) { yuvarlakDikdortgen(ctx, BX - 128 + i * 43, 178, 34, 24, 4); ctx.fillStyle = "rgba(160,205,232,0.9)"; ctx.fill(); }
    cizgi(ctx, BX - 125, 203, BX + 125, 203, "#7C8791", 3);
    // yolcular (ayakta, ayakları tabanda)
    const renk = [KIRMIZI, MAVI, YESIL];
    for (let i = 0; i < 3; i++) {
      const fx = BX - 55 + i * 55, fy = 250, L = 52, hx = fx + L * Math.sin(th), hy = fy - L * Math.cos(th);
      cizgi(ctx, fx, fy, hx, hy + 6, renk[i], 9);
      cizgi(ctx, fx, fy, fx - 5, fy + 0.5, "#39434F", 6);
      daire(ctx, hx, hy - 4, 9, "#F0C9A0"); ctx.strokeStyle = "rgba(40,50,60,0.5)"; ctx.lineWidth = 1.5; ctx.stroke();
      cizgi(ctx, hx - 2, hy + 6, hx + 14 - 8 * th, 203 + 2, renk[i], 4); // kol korkuluğa
    }
    // yazılar ve oklar
    const fr = yumusat(pencere(p, 0.28, 0.42));
    sozluk(ctx, fr < 0.5 ? "Otobüs sabit hızla gider" : "Fren: otobüs yavaşlar", 292, 107, INK);
    if (fr > 0.01) { ctx.save(); ctx.globalAlpha = fr; okCiz(ctx, 380, 120, 260, 120, { renk: KIRMIZI, kalinlik: 4 }); ctx.restore(); }
    const ya = yumusat(pencere(p, 0.4, 0.58));
    if (ya > 0.01) { ctx.save(); ctx.globalAlpha = ya; sozluk(ctx, "Yolcu hareketini sürdürmek ister", 292, 152, YESIL); okCiz(ctx, 250, 163, 350, 163, { renk: YESIL, kalinlik: 4 }); ctx.restore(); }
  });
}

// ---------- Evre 3: şarj olan telefon ----------
function telefon(ctx, p, o, ortam) {
  const px = 235, py = 204, isi = yumusat(pencere(p, 0.1, 0.9)), ort = ortam ?? 0.8;
  const mix = (a, b, t) => { const f = (s) => (a >> s & 255) + ((b >> s & 255) - (a >> s & 255)) * t; return (Math.round(f(16)) << 16) | (Math.round(f(8)) << 8) | Math.round(f(0)); };
  kutu(o, px, py, 96, 164, mix(0x6E7B8A, 0xD2845A, isi), 1, 14);
  kutu(o, 490, 262, 56, 76, 0xE8E2D0, 1, 20);          // priz
  kutu(o, 436, 262, 26, 22, 0x39434F, 1, 16);          // fiş
  o.on.push(() => {
    // ısı hâlesi
    const g = ctx.createRadialGradient(px, py, 40, px, py, 70 + 50 * isi);
    g.addColorStop(0, `rgba(235,120,60,${0.38 * isi})`); g.addColorStop(1, "rgba(235,120,60,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 70 + 50 * isi, 0, 2 * Math.PI); ctx.fill();
    // ekran
    yuvarlakDikdortgen(ctx, px - 40, py - 70, 80, 140, 8); ctx.fillStyle = "#1E2A3A"; ctx.fill();
    // pil simgesi ve şimşek
    yuvarlakDikdortgen(ctx, px - 22, py - 20, 44, 26, 4); ctx.strokeStyle = "#DDE8EE"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#DDE8EE"; ctx.fillRect(px + 22, py - 12, 4, 10);
    ctx.fillStyle = "#78C27A"; ctx.fillRect(px - 19, py - 17, 38 * (0.3 + 0.7 * p), 20);
    ctx.beginPath(); ctx.moveTo(px + 4, py + 16); ctx.lineTo(px - 8, py + 38); ctx.lineTo(px, py + 38); ctx.lineTo(px - 4, py + 58); ctx.lineTo(px + 10, py + 32); ctx.lineTo(px + 2, py + 32); ctx.closePath(); ctx.fillStyle = "#F2C94C"; ctx.fill();
    // kablo
    const kablo = (t) => { const x0 = px, y0 = py + 82, x1 = 436, y1 = 262, cx = 340, cy = 318; const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
    ctx.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = kablo(i / 24); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = "#39434F"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.stroke();
    cizgi(ctx, 452, 252, 470, 252, "#39434F", 4); cizgi(ctx, 452, 272, 470, 272, "#39434F", 4);
    // enerji akışı (prizden telefona)
    for (let i = 0; i < 6; i++) { const t = 1 - ((ort * 0.4 + i / 6) % 1), [x, y] = kablo(t); daire(ctx, x, y, 4.5, "#F2C94C"); }
    // ısı dalgaları
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); for (let k = 0; k <= 10; k++) { const y = py - 88 - k * 3.5, x = px - 24 + i * 24 + Math.sin(k * 0.8 + ort * 4 * (ortam === null ? 0 : 1) + i) * 4; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = `rgba(200,80,50,${0.75 * isi})`; ctx.lineWidth = 3; ctx.stroke();
    }
    // sıcaklık çubuğu
    const bx = 520, by0 = 110, by1 = 214, gr = ctx.createLinearGradient(0, by1, 0, by0); gr.addColorStop(0, "#5B9BD0"); gr.addColorStop(1, "#D2573A");
    yuvarlakDikdortgen(ctx, bx - 11, by0, 22, by1 - by0, 11); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 2; ctx.stroke();
    const my = by1 - 6 - (by1 - by0 - 12) * (0.25 + 0.5 * isi);
    ctx.beginPath(); ctx.moveTo(bx - 16, my); ctx.lineTo(bx - 32, my - 8); ctx.lineTo(bx - 32, my + 8); ctx.closePath(); ctx.fillStyle = INK; ctx.fill();
    sozluk(ctx, "Sıcaklık", bx, 100, INK);
    sozluk(ctx, "Elektrik enerjisi", 372, 232, INK);
  });
}

// ---------- Evre 4: gökkuşağı ----------
const BANT = ["#D9483B", "#E8863A", "#E8C23A", "#5FAE5A", "#4A9AD4", "#3F55B8", "#7A4AA8"];
function gokkusagi(ctx, p, o, ortam) {
  const ort = ortam ?? 0.5, RX = 440, RY = 302, RR = 130;
  top(o, 52, 122, 24, 0xF2B93B, 1);
  o.on.push(() => {
    // zemin
    ctx.beginPath(); ctx.ellipse(292, 330, 330, 40, 0, 0, 2 * Math.PI); ctx.fillStyle = "#A9CF9B"; ctx.fill();
    // bulut ve yağmur
    for (const [x, y, r] of [[360, 108, 26], [395, 96, 32], [435, 104, 28], [470, 112, 24], [420, 118, 30]]) daire(ctx, x, y, r, "#B8C2CC");
    const damla = yumusat(pencere(p, 0, 0.2));
    for (let i = 0; i < 18; i++) {
      const x = 345 + ((i * 53) % 210), ph = (ort * 0.9 + i * 0.173) % 1, y = 140 + ph * 160;
      cizgi(ctx, x, y, x - 3, y + 10, `rgba(70,120,170,${0.8 * damla})`, 2.5);
    }
    // Güneş ışınları (gökyüzünde sağa, yağmura doğru)
    const g = yumusat(pencere(p, 0.05, 0.4));
    for (const dy of [0, 22, 44]) { ctx.save(); ctx.globalAlpha = g; okCiz(ctx, 86, 118 + dy * 0.6, 300, 160 + dy * 0.7, { renk: "#E0A020", kalinlik: 3 }); ctx.restore(); }
    // Güneş ışık halkası
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a); cizgi(ctx, 52 + 30 * ca, 122 + 30 * sa, 52 + 39 * ca, 122 + 39 * sa, "#E0A020", 3); }
    // gözlemci (Güneş arkasında, yağmura bakıyor)
    const gx = 150, gy = 296;
    cizgi(ctx, gx, gy, gx, gy - 42, MAVI, 9); cizgi(ctx, gx, gy, gx - 6, gy + 14, "#39434F", 6); cizgi(ctx, gx, gy, gx + 8, gy + 14, "#39434F", 6);
    daire(ctx, gx, gy - 52, 10, "#F0C9A0"); cizgi(ctx, gx + 4, gy - 52, gx + 11, gy - 52, "#39434F", 2);
    // gökkuşağı (soldan sağa süpürülür)
    const u = yumusat(pencere(p, 0.25, 0.85));
    if (u > 0) for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.arc(RX, RY, RR - i * 8, Math.PI, Math.PI + Math.PI * u); ctx.strokeStyle = BANT[i]; ctx.lineWidth = 8.5; ctx.lineCap = "butt"; ctx.stroke();
    }
    sozluk(ctx, "Güneş arkamızda", 12, 178, INK, "left");
    sozluk(ctx, "Yağmur", RX, 252, INK);
    sozluk(ctx, "Gökkuşağı", RX, 142 - 6, INK);
  });
}

// ---------- Evre 5: Ay'ın evreleri ----------
/** Ay'ın karanlık kısmını (gölge) üst katmana çizer; f aydınlık oranı, buyuyor=false ise sol taraf aydınlık. */
function aySekli(ctx, x, y, r, f, buyuyor, a) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); if (!buyuyor) ctx.scale(-1, 1);
  const ak = r * (1 - 2 * f);
  ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, true);
  if (ak >= 0) ctx.ellipse(0, 0, ak || 0.001, r, 0, Math.PI / 2, -Math.PI / 2, true); else ctx.ellipse(0, 0, -ak, r, 0, Math.PI / 2, 3 * Math.PI / 2, false);
  ctx.closePath(); ctx.fillStyle = "rgba(38,48,66,0.93)"; ctx.fill(); ctx.restore();
}
const AY_X = [165, 277, 389, 501], AY_Y = 205, AY_R = 38;
function ay(ctx, p, o) {
  top(o, 46, 108, 24, 0xF2B93B, 1);
  EVRELER.forEach((e, i) => { const a = yumusat(pencere(p, i * 0.2, i * 0.2 + 0.2)); top(o, AY_X[i], AY_Y, AY_R, 0xE6E2D6, a); });
  o.on.push(() => {
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; cizgi(ctx, 46 + 30 * Math.cos(a), 108 + 30 * Math.sin(a), 46 + 39 * Math.cos(a), 108 + 39 * Math.sin(a), "#E0A020", 3); }
    okCiz(ctx, 100, 108, 560, 108, { renk: "#E0A020", kalinlik: 3 });
    sozluk(ctx, "Güneş ışığı", 220, 100, "#B07A10");
    EVRELER.forEach((e, i) => {
      const a = yumusat(pencere(p, i * 0.2, i * 0.2 + 0.2));
      if (a <= 0) return;
      aySekli(ctx, AY_X[i], AY_Y, AY_R, e.f, e.buyuyor, a);
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(AY_X[i], AY_Y, AY_R, 0, 2 * Math.PI); ctx.strokeStyle = "rgba(60,75,95,0.6)"; ctx.lineWidth = 2; ctx.stroke();
      sozluk(ctx, e.ad, AY_X[i], AY_Y + AY_R + 30, INK); yazi(ctx, e.gun, AY_X[i], AY_Y + AY_R + 56, { boyut: 20, renk: IKINCIL, hiza: "center" }); ctx.restore();
    });
  });
}

// ---------- Evre 6: özet kartları (küçük simgeler) ----------
function simge(ctx, i, x, y) {
  ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 3;
  if (i === 0) { // çaydanlık
    yuvarlakDikdortgen(ctx, -17, -6, 34, 24, 6); ctx.fillStyle = "#C9D3DB"; ctx.fill(); ctx.strokeStyle = "#5A6672"; ctx.stroke();
    cizgi(ctx, 17, 0, 28, -10, "#5A6672", 4); cizgi(ctx, -3, -6, 3, -6, "#5A6672", 4);
    for (const dx of [-4, 4, 12]) { ctx.beginPath(); ctx.moveTo(dx + 14, -16); ctx.quadraticCurveTo(dx + 20, -22, dx + 14, -28); ctx.strokeStyle = "#8EA0AE"; ctx.lineWidth = 2.5; ctx.stroke(); }
  } else if (i === 1) { // otobüs
    yuvarlakDikdortgen(ctx, -26, -14, 52, 26, 5); ctx.fillStyle = "#F2C14E"; ctx.fill(); ctx.strokeStyle = "#8A6A1E"; ctx.stroke();
    for (const wx of [-18, -6, 6, 18]) { ctx.fillStyle = "#A0CDE8"; ctx.fillRect(wx - 4, -10, 8, 8); }
    daire(ctx, -14, 14, 5, "#39434F"); daire(ctx, 14, 14, 5, "#39434F");
  } else if (i === 2) { // telefon
    yuvarlakDikdortgen(ctx, -11, -22, 22, 40, 4); ctx.fillStyle = "#6E7B8A"; ctx.fill(); ctx.strokeStyle = "#39434F"; ctx.stroke();
    ctx.fillStyle = "#1E2A3A"; ctx.fillRect(-8, -17, 16, 28);
    ctx.beginPath(); ctx.moveTo(2, -10); ctx.lineTo(-5, 2); ctx.lineTo(0, 2); ctx.lineTo(-3, 12); ctx.lineTo(5, -2); ctx.lineTo(0, -2); ctx.closePath(); ctx.fillStyle = "#F2C94C"; ctx.fill();
    for (const dx of [18, 25]) { ctx.beginPath(); ctx.moveTo(dx, -8); ctx.quadraticCurveTo(dx + 5, -14, dx, -20); ctx.strokeStyle = "#C85A38"; ctx.lineWidth = 2.5; ctx.stroke(); }
  } else if (i === 3) { // gökkuşağı
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(0, 14, 28 - k * 4, Math.PI, 2 * Math.PI); ctx.strokeStyle = [BANT[0], BANT[2], BANT[3], BANT[4], BANT[6]][k]; ctx.lineWidth = 4; ctx.stroke(); }
  } else { // Ay
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, 2 * Math.PI); ctx.fillStyle = "#38465A"; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 22, -Math.PI / 2, Math.PI / 2, false); ctx.ellipse(0, 0, 10, 22, 0, Math.PI / 2, 3 * Math.PI / 2, false); ctx.closePath(); ctx.fillStyle = "#E6E2D6"; ctx.fill();
  }
  ctx.restore();
}

const KART_W = 180, KART_H = 112;
const KART_YER = [[10, 64], [202, 64], [394, 64], [106, 184], [298, 184]];
function ozet(ctx, p) {
  OLAYLAR.forEach((e, i) => {
    const a = yumusat(pencere(p, i * 0.1, i * 0.1 + 0.2)), [x, y] = KART_YER[i];
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 10);
    yuvarlakDikdortgen(ctx, x, y, KART_W, KART_H, 10); ctx.fillStyle = alfaRenk(e.renk, 0.1); ctx.fill(); ctx.strokeStyle = e.renk; ctx.lineWidth = 2.5; ctx.stroke();
    yazi(ctx, e.ad, x + KART_W / 2, y + 26, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    simge(ctx, i, x + KART_W / 2, y + 63);
    yazi(ctx, e.kisa ?? e.dal, x + KART_W / 2, y + 102, { boyut: 20, kalin: true, renk: e.renk, hiza: "center" });
    ctx.restore();
  });
  const q = yumusat(pencere(p, 0.55, 0.85));
  if (q > 0) {
    ctx.save(); ctx.globalAlpha = q;
    yuvarlakDikdortgen(ctx, 20, 312, 545, 66, 12); ctx.fillStyle = "rgba(255,252,246,0.95)"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    yazi(ctx, "Ortak nokta ne olabilir?", 292, 340, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Madde, enerji, etkileşim", 292, 367, { boyut: 22, kalin: true, renk: "#AC5042", hiza: "center" });
    ctx.restore();
  }
}

const SAHNELER = [cay, fren, telefon, gokkusagi, ay];

export function durum(kare) {
  const idx = kare.indeks, p = sinirla(kare.ilerleme(fazlar[idx].name));
  return { idx, p };
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  yazi(ctx, "Bir günde kaç fizik olayı?", w / 2, 32, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  if (d.idx < 5) {
    const e = OLAYLAR[d.idx], a = yumusat(pencere(d.p, 0, 0.12)), o = { ops: [], on: [] };
    yazi(ctx, e.ust, w / 2, 60, { boyut: 20, renk: IKINCIL, hiza: "center" });
    ctx.save(); ctx.globalAlpha = a; SAHNELER[d.idx](ctx, d.p, o, ortam);
    cisimler(ctx, o, lab); o.on.forEach(f => f()); ctx.restore();
    const ea = yumusat(pencere(d.p, 0.55, 0.8));
    ctx.save(); ctx.globalAlpha = ea; etiketKapsul(ctx, e.dal, e.renk, 336); yazi(ctx, e.alt, w / 2, 380, { boyut: 20, renk: IKINCIL, hiza: "center" }); ctx.restore();
  } else ozet(ctx, d.p);
  ctx.restore();
}
