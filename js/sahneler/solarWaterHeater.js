import { tema, gunesHalesi } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { gunes } from "../anim/isi.js";
// `solarWaterHeater` sahnesi (9. sınıf Enerji, "Isı Aktarım Yolları", "Örnek: güneş enerjili su ısıtıcısı"):
// çatıda 65° eğik üç vakum tüpü, yatay yalıtımlı su deposu, solda Güneş; ışıma, iletim, konveksiyon, vakum evreleri.
// Swift: FizikKit/.../Animations/SolarWaterHeater.swift (model) + FizikDers/.../Views/Animations/SolarWaterHeaterView.swift (çizim).
// Tasarım uzayı 585×395 (y aşağı), sahne alanıyla aynı: ölçek 1.
import { yumusat as easeInOut, sinirla } from "../anim/cizim.js";

// ---------- Model (SolarWaterHeater.swift) ----------
const ACI = 65 * Math.PI / 180;
const G = {
  genislik: 585, yukseklik: 395,
  eksen: [Math.cos(ACI), -Math.sin(ACI)], normal: [-Math.sin(ACI), -Math.cos(ACI)],
  capRise: 22, tubeXs: [60, 176, 292],
  disCam: 31, aralikDis: 29, aralikIc: 18, koyuIc: 16, suYari: 14,
  tankSol: 112, tankUst: 24, tankSag: 572, tankAlt: 86, tankKilif: 9, suDuzeyi: 43, boyunY: 77,
  gunes: [44, 52], gunesYaricap: 24,
  isinYon: [Math.sin(12 * Math.PI / 180), Math.cos(12 * Math.PI / 180)], isinUzunluk: 70, isinUcY: 192,
  sicakSerit: -7, soguksSerit: 7, seritBasi: 24, donguUst: 52, donguAlt: 70, donguTasma: 22,
  boncukYaricap: 3.6, tupBasinaBoncuk: 8, boncukHizi: 45,
  isinKalinlik: 4.5, iletimKalinlik: 3, akisKalinlik: 2, kayipKalinlik: 2,
};
const catiY = (x) => 370 - 0.15 * x;
const TUP_SAYISI = G.tubeXs.length;

/** Tüp `tup` üzerinde eksen konumu `s`, şerit `serit` için tasarım noktası. */
function nokta(tup, s, serit = 0) {
  const x = G.tubeXs[tup], bx = x, by = catiY(x) - G.capRise;
  return [bx + s * G.eksen[0] - serit * G.normal[0], by + s * G.eksen[1] - serit * G.normal[1]];
}
/** Tüp ekseni boyunca, şerit için tasarım y'sinin `y` olduğu yerin eksen konumu. */
function boyunca(tup, y, serit = 0) {
  const by = catiY(G.tubeXs[tup]) - G.capRise;
  return (y - by + serit * G.normal[1]) / G.eksen[1];
}
const uzunluk = (tup) => boyunca(tup, G.tankAlt);

const ISINLAR = [0, 1, 2].map((i) => {
  const son = nokta(i, boyunca(i, G.isinUcY, -G.aralikIc), -G.aralikIc);
  return { bas: [son[0] - G.isinUzunluk * G.isinYon[0], son[1] - G.isinUzunluk * G.isinYon[1]], son };
});
const ILETIM_OKLARI = [0, 1, 2].map((i) => {
  const s = boyunca(i, G.isinUcY, -G.aralikIc);
  return { bas: nokta(i, s, -17), son: nokta(i, s, -5) };
});
const KAYIP_BOYLARI = [90, 125], KAYIP_BAS = 19, KAYIP_SON = 34, KAYIP_TUPU = 2;
const KAYIP_OKLARI = KAYIP_BOYLARI.map((s) => ({ bas: nokta(KAYIP_TUPU, s, KAYIP_BAS), son: nokta(KAYIP_TUPU, s, KAYIP_SON) }));

function donguKoseleri(tup) {
  const w = nokta(tup, boyunca(tup, G.boyunY, G.sicakSerit), G.sicakSerit);
  const c = nokta(tup, boyunca(tup, G.boyunY, G.soguksSerit), G.soguksSerit);
  return [
    { p: nokta(tup, G.seritBasi, G.sicakSerit), s: 0.35 },
    { p: w, s: 1.0 },
    { p: [w[0], G.donguUst], s: 1.0 },
    { p: [c[0] + G.donguTasma, G.donguUst], s: 0.9 },
    { p: [c[0] + G.donguTasma, G.donguAlt], s: 0.55 },
    { p: [c[0], G.donguAlt], s: 0.2 },
    { p: c, s: 0.15 },
    { p: nokta(tup, G.seritBasi, G.soguksSerit), s: 0.1 },
  ];
}
function donguKenarlari(tup) {
  const v = donguKoseleri(tup);
  return v.map((a, i) => { const b = v[(i + 1) % v.length]; return Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1]); });
}
const donguUzunlugu = (tup) => donguKenarlari(tup).reduce((a, b) => a + b, 0);
const DONGU = [0, 1, 2].map((t) => ({ koseler: donguKoseleri(t), kenarlar: donguKenarlari(t) }));

/** Döngüde kesir konumundaki nokta, yön ve sıcaklık göstergesi. */
function donguOrnek(tup, kesir) {
  const f = kesir - Math.floor(kesir);
  const { koseler: v, kenarlar: e } = DONGU[tup];
  let kalan = f * e.reduce((a, b) => a + b, 0);
  for (let i = 0; i < v.length; i++) {
    const k = e[i];
    if (kalan <= k || i === v.length - 1) {
      const a = v[i], b = v[(i + 1) % v.length], t = k > 0 ? Math.min(kalan / k, 1) : 0;
      return { x: a.p[0] + t * (b.p[0] - a.p[0]), y: a.p[1] + t * (b.p[1] - a.p[1]),
        dx: k > 0 ? (b.p[0] - a.p[0]) / k : 0, dy: k > 0 ? (b.p[1] - a.p[1]) / k : 0, s: a.s + t * (b.s - a.s) };
    }
    kalan -= k;
  }
  return { x: v[0].p[0], y: v[0].p[1], dx: 0, dy: 0, s: v[0].s };
}
function akisOkKesirleri(tup) {
  const e = DONGU[tup].kenarlar, toplam = e.reduce((a, b) => a + b, 0);
  let bas = 0; const sonuc = [];
  e.forEach((k, i) => { if (i === 0 || i === 2 || i === 6) sonuc.push((bas + k / 2) / toplam); bas += k; });
  return sonuc;
}
const AKIS_OK_UZUNLUGU = 26, DALGA_BOYU = 22, DALGA_PERIYODU = 0.9;
const dalgaEvresi = (saat) => { const f = saat / DALGA_PERIYODU; return 2 * Math.PI * (f - Math.floor(f)); };
function boncukKesri(tup, i, saat) {
  const f = i / G.tupBasinaBoncuk + saat * G.boncukHizi / donguUzunlugu(tup);
  return f - Math.floor(f);
}

const SU_BASLANGIC = 0.05, TUP_SU_ILETIM = 0.6, TUP_SU_KONVEKSIYON = 0.8, DEPO_SU_KONVEKSIYON = 0.55;
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);

/** Çerçevenin gerçek zamanı (s). */
function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** SolarWaterHeater.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = zaman(kare), saat = ortam ?? time;
  const setup = kare.ilerleme("setup"), radiation = kare.ilerleme("radiation"), conduction = kare.ilerleme("conduction");
  const convection = kare.ilerleme("convection"), vacuum = kare.ilerleme("vacuum");
  const rays = [0, 1, 2].map((k) => pencere(radiation, 0.12 * k, 0.12 * k + 0.6));
  const iletim = [0, 1, 2].map((k) => pencere(conduction, 0.12 * k, 0.12 * k + 0.4));
  const loss = KAYIP_BOYLARI.map((_, k) => pencere(vacuum, 0.3 + 0.15 * k, 0.6 + 0.15 * k));
  const tubeWater = SU_BASLANGIC + (TUP_SU_ILETIM - SU_BASLANGIC) * pencere(conduction, 0.2, 1)
    + (TUP_SU_KONVEKSIYON - TUP_SU_ILETIM) * pencere(convection, 0.3, 1);
  const tankWater = SU_BASLANGIC + (DEPO_SU_KONVEKSIYON - SU_BASLANGIC) * pencere(convection, 0.2, 1);
  const beads = [];
  for (let tup = 0; tup < TUP_SAYISI; tup++) for (let i = 0; i < G.tupBasinaBoncuk; i++) {
    const o = donguOrnek(tup, boncukKesri(tup, i, saat));
    beads.push({ tup, x: o.x, y: o.y, heat: o.s });
  }
  return {
    time, sun: pencere(setup, 0, 0.4), tube: pencere(setup, 0.15, 0.7), tank: pencere(setup, 0.3, 0.8),
    sunLabel: pencere(setup, 0.3, 0.6), tubeLabel: pencere(setup, 0.7, 1), tankLabel: pencere(setup, 0.7, 1), note: pencere(setup, 0.5, 1),
    rays, radiationLabel: pencere(radiation, 0.15, 0.45), darkHeat: pencere(radiation, 0.55, 1),
    conduction: iletim, conductionLabel: pencere(conduction, 0.1, 0.4), tubeWater, tankWater,
    flow: pencere(convection, 0, 0.45), flowArrows: pencere(convection, 0.35, 0.6), beadAlpha: pencere(convection, 0.3, 0.55),
    convectionLabel: pencere(convection, 0.1, 0.4), gapGlow: pencere(vacuum, 0, 0.3), loss,
    gapLabel: pencere(vacuum, 0.1, 0.4), lossLabel: pencere(vacuum, 0.45, 0.75), beads, wavePhase: dalgaEvresi(saat),
  };
}

// ---------- Çizim (SolarWaterHeaterView.swift) ----------
const MUREKKEP = tema.yazi, HALE = "#FFFFFF";
const ILETIM_R = tema.mor, KONVEKSIYON_R = tema.yesil, ISIMA_R = tema.sicak; // ThreeWays.Way.colorHex

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function karisim(a, b, amount) {
  const t = sinirla(amount), ch = (v, s) => (v >> s) & 255;
  const c = (s) => Math.round(ch(parseInt(a.slice(1), 16), s) * (1 - t) + ch(parseInt(b.slice(1), 16), s) * t);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}
/** Sıcaklık göstergesinin rengi: mavi (soğuk) → amber → kırmızımsı (sıcak). */
function isiRengi(t) {
  const x = sinirla(t);
  return x < 0.5 ? karisim("#4A90D0", "#F2B544", x / 0.5) : karisim("#F2B544", "#DC3A1E", (x - 0.5) / 0.5);
}

function katman(ctx, a, cizici) { ctx.save(); ctx.globalAlpha *= a; try { cizici(); } finally { ctx.restore(); } }
const kapsul = (h, uz) => { const p = new Path2D(); p.roundRect(-h, -h, uz + h, 2 * h, h); return p; };

function yumusakGolge(ctx, cx, cy, w, h, opaklik) {
  ctx.save();
  ctx.filter = `blur(${Math.max(h * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function catiCiz(ctx, d) {
  const a = easeInOut(Math.max(d.tube, d.tank));
  if (!(a > 0.003)) return;
  katman(ctx, a, () => {
    ctx.beginPath(); ctx.moveTo(0, catiY(0)); ctx.lineTo(G.genislik, catiY(G.genislik)); ctx.lineTo(G.genislik, G.yukseklik); ctx.lineTo(0, G.yukseklik); ctx.closePath();
    const g = ctx.createLinearGradient(0, catiY(0), 0, G.yukseklik);
    g.addColorStop(0, "#C98258"); g.addColorStop(1, "#A25636");
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.2;
    for (let sira = 1; sira <= 5; sira++) {
      const dd = sira * 17;
      ctx.strokeStyle = rgba("#7A3F26", 0.35);
      ctx.beginPath(); ctx.moveTo(0, catiY(0) + dd); ctx.lineTo(G.genislik, catiY(G.genislik) + dd); ctx.stroke();
      ctx.strokeStyle = rgba("#7A3F26", 0.3);
      for (let x = 8 + (sira % 2) * 20; x < G.genislik; x += 40) {
        const y0 = catiY(x) + dd - 17;
        ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 17); ctx.stroke();
      }
    }
    ctx.strokeStyle = "#5E2E1A"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, catiY(0)); ctx.lineTo(G.genislik, catiY(G.genislik)); ctx.stroke();
  });
}

function gunesCiz(ctx, d) {
  const a = easeInOut(d.sun);
  if (!(a > 0.003)) return;
  katman(ctx, a, () => {
    const [cx, cy] = G.gunes;
    // Parıltı (drawGlow)
    let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 58);
    g.addColorStop(0, "rgba(255,204,51,0.55)"); g.addColorStop(1, "rgba(255,204,51,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 58, 0, Math.PI * 2); ctx.fill();
    gunes(ctx, cx, cy, G.gunesYaricap);
  });
}

function tuplariCiz(ctx, d) {
  const a = easeInOut(d.tube);
  if (!(a > 0.003)) return;
  const kenar = rgba(MUREKKEP, 0.55), parilti = easeInOut(d.gapGlow);
  for (let tup = 0; tup < TUP_SAYISI; tup++) {
    ctx.save(); ctx.globalAlpha *= a;
    const alt = nokta(tup, 0), eksenUz = uzunluk(tup), uz = eksenUz + 60;
    yumusakGolge(ctx, alt[0] + 34, catiY(alt[0] + 34) + 2, 92, 12, 0.2);
    ctx.translate(alt[0], alt[1]); ctx.rotate(-ACI);
    ctx.fillStyle = "#E3EEF5"; ctx.fill(kapsul(G.disCam, uz));
    ctx.strokeStyle = kenar; ctx.lineWidth = 1.3; ctx.stroke(kapsul(G.disCam, uz));
    ctx.fillStyle = "#FAFCFD"; ctx.fill(kapsul(G.aralikDis, uz));
    ctx.strokeStyle = rgba(MUREKKEP, 0.275); ctx.lineWidth = 0.8; ctx.stroke(kapsul(G.aralikDis, uz));
    // Havası boşaltılmış aralık: çapraz tarama; vurgulanınca sarı parıltı.
    const halka = new Path2D(); halka.addPath(kapsul(G.aralikDis, uz)); halka.addPath(kapsul(G.aralikIc, uz));
    ctx.save(); ctx.clip(halka, "evenodd");
    ctx.beginPath();
    for (let x = -G.aralikDis; x < uz; x += 6) { ctx.moveTo(x, -G.aralikDis - 1); ctx.lineTo(x + 14, G.aralikDis + 1); }
    ctx.strokeStyle = rgba("#8A97A6", 0.5); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
    if (parilti > 0.003) { ctx.fillStyle = `rgba(255,214,51,${0.5 * parilti})`; ctx.fill(halka, "evenodd"); }
    // Koyu yüzey: ısındıkça kızarır.
    ctx.fillStyle = karisim("#1F2937", "#8B2E0F", d.darkHeat); ctx.fill(kapsul(G.aralikIc, uz));
    ctx.fillStyle = "#DCE9F2"; ctx.fill(kapsul(G.koyuIc, uz));
    ctx.strokeStyle = rgba(MUREKKEP, 0.22); ctx.lineWidth = 0.6; ctx.stroke(kapsul(G.koyuIc, uz));
    // Su: alt uçta daha serin, tepede daha sıcak.
    const g = ctx.createLinearGradient(0, 0, eksenUz, 0);
    g.addColorStop(0, isiRengi(d.tubeWater * 0.8)); g.addColorStop(1, isiRengi(d.tubeWater));
    ctx.fillStyle = g; ctx.fill(kapsul(G.suYari, uz));
    ctx.restore();
  }
}

// Yalıtımlı gövde, bombeli uç kapakları ve kolektör bağlantıları.
function depo3B(g, alfa) {
  if (alfa < .003) return;
  const y = (G.tankUst+G.tankAlt)/2, r = (G.tankAlt-G.tankUst)/2;
  const sol = G.tankSol+18, sag = G.tankSag-18;
  const porselen = 0xfff9ec, bant = 0x78a9ac;
  g.boru(sol,y,sag,y,5,r,porselen,alfa,.18);
  for (const [x,yon] of [[sol,1],[sag,-1]]) {
    const kapak = g.top(x,y,5,r,0xbcdad9,alfa,.35);
    kapak.scale.x = 18;
    g.boru(x-3,y,x+3,y,5,r+1,bant,alfa,.56);
    g.boru(x+yon*7-1,y,x+yon*7+1,y,5,r+.5,g.celik,alfa,.85);
  }
  g.sil(516,G.tankUst,4,10,18,g.celik,alfa,.8);
  g.sil(516,G.tankUst-10,4,14,5,bant,alfa,.55);
  for (let i=0;i<TUP_SAYISI;i++) {
    const [x,y] = nokta(i,uzunluk(i));
    g.sil(x,y,0,26,14,bant,alfa,.5);
    g.sil(x,y+6,0,28,5,g.celik,alfa,.7);
  }
}

function depoCiz(ctx, d) {
  const a = easeInOut(d.tank);
  if (a < .003) return;
  katman(ctx,a,() => {
    const x = G.tankSol, y = G.tankUst, w = G.tankSag-x, h = G.tankAlt-y;
    yumusakGolge(ctx,x+w/2,y+h+6,w*.9,10,.16);
    const boya = (x,y,w,h,r,renk) => {
      const yol = new Path2D(); yol.roundRect(x,y,w,h,r);
      ctx.fillStyle = renk; ctx.fill(yol);
      ctx.strokeStyle = "#527780"; ctx.lineWidth = 1.2; ctx.stroke(yol);
    };
    for (let i=0;i<TUP_SAYISI;i++) {
      const [bx,by] = nokta(i,uzunluk(i));
      boya(bx-26,by-7,52,14,3,"#8fb9b9");
      boya(bx-28,by+4,56,5,2,"#cddbdd");
    }
    boya(506,y-9,20,12,3,"#bfced5");
    boya(502,y-13,28,6,3,"#82acb0");
    const g = ctx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,"#cfdfdc"); g.addColorStop(.29,"#fffdf7");
    g.addColorStop(.65,"#eeeae1"); g.addColorStop(1,"#a1babd");
    boya(x,y,w,h,20,g);
    for (const bx of [x+18,x+w-18]) boya(bx-3,y-1,6,h+2,3,"#91b9bb");
  });
}

// Kesit ve ibre akış oklarıyla aynı düzlemde kalır. İbre göreli ısınmayı gösterir.
function depoKesiti(ctx,d) {
  const a = easeInOut(d.tank);
  if (a < .003) return;
  katman(ctx,a,() => {
    const sol = G.tankSol+38, sag = G.tankSag-100;
    const ust = G.tankUst+G.tankKilif, alt = G.boyunY;
    const sicak = sinirla((d.tankWater-SU_BASLANGIC)/(DEPO_SU_KONVEKSIYON-SU_BASLANGIC));
    const pencere = new Path2D();
    pencere.roundRect(sol,ust,sag-sol,alt-ust,15);
    ctx.fillStyle = "#eff8f8"; ctx.fill(pencere);
    ctx.save(); ctx.clip(pencere);
    const su = ctx.createLinearGradient(0,G.suDuzeyi,0,alt);
    su.addColorStop(0,karisim("#aee9e8","#ffbf8d",sicak));
    su.addColorStop(1,karisim("#62aace","#e49a70",sicak));
    ctx.beginPath(); ctx.moveTo(sol,alt);
    for (let x=sol;x<=sag;x+=2) {
      const dalga = Math.sin((x-sol)*.09+d.wavePhase);
      ctx.lineTo(x,G.suDuzeyi+dalga*(.4+1.1*d.flow));
    }
    ctx.lineTo(sag,alt); ctx.fillStyle=su; ctx.fill();
    ctx.strokeStyle = "#ffffffc9"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#ffffff42";
    for (const x of [sol+62,sol+75,sag-125]) {
      ctx.beginPath(); ctx.moveTo(x,ust); ctx.lineTo(x+7,ust);
      ctx.lineTo(x-12,alt); ctx.lineTo(x-19,alt); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle="#547784"; ctx.lineWidth=2; ctx.stroke(pencere);
    ctx.translate(516,55);
    const daire = (r,renk) => {
      ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fillStyle=renk; ctx.fill();
    };
    daire(21,"#688392"); daire(18.5,"#fffdf7");
    ctx.lineCap="round";
    for (let i=0;i<=10;i++) {
      const t = Math.PI*(.8+1.4*i/10);
      ctx.beginPath(); ctx.moveTo(11*Math.cos(t),11*Math.sin(t));
      ctx.lineTo(15*Math.cos(t),15*Math.sin(t));
      ctx.strokeStyle=i<5 ? "#4e9ab0" : "#e28561"; ctx.lineWidth=2.5; ctx.stroke();
    }
    ctx.rotate(Math.PI*(.95+1.1*sicak));
    ctx.beginPath(); ctx.moveTo(-3,0); ctx.lineTo(12,0);
    ctx.strokeStyle=tema.yazi; ctx.lineWidth=2.4; ctx.stroke();
    daire(3,tema.yazi);
  });
}

/** Düz ok: sabit boyda ok başı; altında beyaz hale. */
function ok(ctx, [ax, ay], [bx, by], kalinlik, renk, basUzunluk, basYari) {
  const uz = Math.hypot(bx - ax, by - ay);
  if (!(uz > basUzunluk + 1)) return;
  const ux = (bx - ax) / uz, uy = (by - ay) / uz;
  const boyunX = bx - ux * (basUzunluk - 1.5), boyunY = by - uy * (basUzunluk - 1.5);
  const tx = bx - ux * basUzunluk, ty = by - uy * basUzunluk;
  const bas = () => { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx - uy * basYari, ty + ux * basYari); ctx.lineTo(tx + uy * basYari, ty - ux * basYari); ctx.closePath(); };
  const govde = (r, lw) => { ctx.strokeStyle = r; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(boyunX, boyunY); ctx.stroke(); };
  govde(HALE, kalinlik + 4);
  bas(); ctx.strokeStyle = HALE; ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.stroke();
  govde(renk, kalinlik);
  bas(); ctx.fillStyle = renk; ctx.fill();
}

function akisCiz(ctx, d) {
  const akis = easeInOut(d.flow);
  if (!(akis > 0.003)) return;
  for (let tup = 0; tup < TUP_SAYISI; tup++) {
    // Kapalı döngü, uzunluğa göre kırpılmış (trimmedPath(0, akis))
    const nok = DONGU[tup].koseler.map((v) => v.p); nok.push(nok[0]);
    const kenar = DONGU[tup].kenarlar, toplam = kenar.reduce((a, b) => a + b, 0);
    let kalan = akis * toplam;
    ctx.beginPath(); ctx.moveTo(...nok[0]);
    for (let i = 0; i < kenar.length && kalan > 0; i++) {
      const t = Math.min(kalan / kenar[i], 1);
      ctx.lineTo(nok[i][0] + t * (nok[i + 1][0] - nok[i][0]), nok[i][1] + t * (nok[i + 1][1] - nok[i][1]));
      kalan -= kenar[i];
    }
    ctx.lineJoin = "round"; ctx.lineCap = "butt";
    ctx.strokeStyle = rgba(HALE, 0.85); ctx.lineWidth = G.akisKalinlik + 3; ctx.stroke();
    ctx.strokeStyle = KONVEKSIYON_R; ctx.lineWidth = G.akisKalinlik; ctx.stroke();
  }
  const boncukA = easeInOut(d.beadAlpha);
  if (boncukA > 0.003) katman(ctx, boncukA, () => {
    for (const b of d.beads) {
      ctx.beginPath(); ctx.arc(b.x, b.y, G.boncukYaricap, 0, Math.PI * 2);
      ctx.fillStyle = isiRengi(b.heat); ctx.fill();
      ctx.strokeStyle = rgba(MUREKKEP, 0.8); ctx.lineWidth = 1; ctx.stroke();
    }
  });
  const oklar = easeInOut(d.flowArrows);
  if (oklar > 0.003) katman(ctx, oklar, () => {
    const yarim = AKIS_OK_UZUNLUGU / 2;
    for (let tup = 0; tup < TUP_SAYISI; tup++) for (const f of akisOkKesirleri(tup)) {
      const s = donguOrnek(tup, f);
      ok(ctx, [s.x - s.dx * yarim, s.y - s.dy * yarim], [s.x + s.dx * yarim, s.y + s.dy * yarim], 3, KONVEKSIYON_R, 10, 4.5);
    }
  });
}

/** Dalga çizgisi (a → b), ucunda ok; `kesir`: parçanın çizilen oranı. */
function dalgaCiz(ctx, [ax, ay], [bx, by], kesir, genlik, kalinlik, renk, evre) {
  const uz = Math.hypot(bx - ax, by - ay), cizilen = uz * sinirla(kesir);
  if (!(cizilen > 3) || !(uz > 0)) return;
  const ux = (bx - ax) / uz, uy = (by - ay) / uz, nx = -uy, ny = ux;
  const basUz = 13, basYari = 4.5 + kalinlik * 0.8, govdeSon = Math.max(cizilen - basUz + 2, 0);
  ctx.beginPath();
  let ilk = true;
  for (let s = 0; s <= govdeSon; s += 1.5) {
    const zarf = Math.min(s / 12, (cizilen - s) / 14, 1);
    const dy = genlik * Math.max(zarf, 0) * Math.sin(2 * Math.PI * s / DALGA_BOYU - evre);
    const x = ax + ux * s + nx * dy, y = ay + uy * s + ny * dy;
    if (ilk) { ctx.moveTo(x, y); ilk = false; } else ctx.lineTo(x, y);
  }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = HALE; ctx.lineWidth = kalinlik + 4; ctx.stroke();
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.stroke();
  if (cizilen > basUz) {
    const tx = ax + ux * cizilen, ty = ay + uy * cizilen, qx = tx - ux * basUz, qy = ty - uy * basUz;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(qx + nx * basYari, qy + ny * basYari); ctx.lineTo(qx - nx * basYari, qy - ny * basYari); ctx.closePath();
    ctx.strokeStyle = HALE; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
    ctx.fillStyle = renk; ctx.fill();
  }
}

function isinlariCiz(ctx, d) {
  ISINLAR.forEach((r, i) => dalgaCiz(ctx, r.bas, r.son, d.rays[i], 3.5, G.isinKalinlik, ISIMA_R, d.wavePhase));
}
function iletimCiz(ctx, d) {
  ILETIM_OKLARI.forEach((s, i) => {
    const a = easeInOut(d.conduction[i]);
    if (a > 0.003) katman(ctx, a, () => ok(ctx, s.bas, s.son, G.iletimKalinlik, ILETIM_R, 9, 4.5));
  });
}
function kayipCiz(ctx, d) {
  const renkler = [ILETIM_R, KONVEKSIYON_R];
  KAYIP_OKLARI.forEach((s, i) => {
    const a = easeInOut(d.loss[i]);
    if (a > 0.003) katman(ctx, a, () => ok(ctx, s.bas, s.son, G.kayipKalinlik, renkler[i], 7, 3.4));
  });
}

function yazilariCiz(ctx, d) {
  const boyut = 20;
  const yaz = (metin, x, y, hiza, renk, alfa, kalin = true) => {
    const a = easeInOut(alfa);
    if (!(a > 0.003)) return;
    katman(ctx, a, () => {
      ctx.font = `${kalin ? "bold" : "500"} ${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
    });
  };
  const kilavuz = (bas, [tx, ty], alfa) => {
    const a = easeInOut(alfa);
    if (!(a > 0.003)) return;
    katman(ctx, a, () => {
      ctx.beginPath(); ctx.moveTo(bas[0], bas[1]); ctx.lineTo(tx, ty);
      ctx.strokeStyle = rgba(MUREKKEP, 0.75); ctx.lineWidth = 1.5; ctx.lineCap = "butt"; ctx.stroke();
      ctx.fillStyle = rgba(MUREKKEP, 0.85); ctx.beginPath(); ctx.ellipse(tx, ty, 3, 3, 0, 0, Math.PI * 2); ctx.fill();
    });
  };
  /** Tüpün dış camının, tasarım y'si `y` olan yerdeki Güneş yanı (yan = −1) ya da gölge yanı (+1) kenarı. */
  const camKenari = (tup, y, yan) => { const serit = yan * G.disCam; return nokta(tup, boyunca(tup, y, serit), serit); };

  yaz("Güneş", 44, 96, "center", MUREKKEP, d.sunLabel);
  yaz("su deposu", 505, 114, "center", MUREKKEP, d.tankLabel);
  yaz("vakum tüpü", 372, 272, "left", MUREKKEP, d.tubeLabel);
  kilavuz([368, 272], camKenari(2, 262, 1), d.tubeLabel);
  yaz("ışıma", 14, 150, "left", ISIMA_R, d.radiationLabel);
  yaz("iletim", 8, 232, "left", ILETIM_R, d.conductionLabel);
  kilavuz([66, 232], camKenari(0, 230, -1), d.conductionLabel);
  yaz("konveksiyon", 505, 148, "center", KONVEKSIYON_R, d.convectionLabel);
  const bosluk = nokta(2, boyunca(2, 184), G.aralikDis - 5);
  yaz("hava yok", 392, 180, "left", MUREKKEP, d.gapLabel);
  kilavuz([388, 180], bosluk, d.gapLabel);
  yaz("ısı kaybı çok az", 392, 228, "left", MUREKKEP, d.lossLabel);
  kilavuz([388, 228], KAYIP_OKLARI[1].son, d.lossLabel);
  yaz("çatı", 520, 350, "center", "#FFFFFF", d.tubeLabel);
  yaz("Şematik gösterim (ölçek ve oranlar gerçek değildir)", 579, 382, "right", "rgba(255,255,255,0.92)", d.note, false);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam);
  ctx.save();
  // Laboratuvar duvarı
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, tema.ust); g.addColorStop(1, tema.alt);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Tasarım uzayı (585×395) alana ölçeklenip ortalanır.
  const olcek = Math.max(Math.min(w / G.genislik, h / G.yukseklik), 0.1);
  ctx.translate((w - G.genislik * olcek) / 2, (h - G.yukseklik * olcek) / 2); ctx.scale(olcek, olcek);
  catiCiz(ctx, d);
  gunesHalesi(ctx,...G.gunes,G.gunesYaricap,ortam ?? d.time,easeInOut(d.sun));
  if (!lab?.ciz(ctx, g => {
    const a = easeInOut(d.tube), b = easeInOut(d.tank);
    g.gunes(...G.gunes,G.gunesYaricap,easeInOut(d.sun));
    for (let i=0; i<TUP_SAYISI; i++) {
      const bas = nokta(i,0), son = nokta(i,uzunluk(i)+9);
      for (const [r,renk,alfa] of [[G.disCam,d.gapGlow>.5 ? 0xfacc53 : 0x7db2d4,.35],
          [G.aralikIc,g.koyu,.44],[G.suYari,isiRengi(d.tubeWater),1]]) {
        g.boru(...bas,...son,-4,r,renk,a*alfa,.62);
        g.top(...bas,-4,r,renk,a*alfa,.72);
      }
    }
    depo3B(g,b);
  })) {
    gunesCiz(ctx,d); tuplariCiz(ctx,d); depoCiz(ctx,d);
  }
  depoKesiti(ctx,d);
  akisCiz(ctx, d);
  isinlariCiz(ctx, d); iletimCiz(ctx, d); kayipCiz(ctx, d); yazilariCiz(ctx, d);
  ctx.restore();
}

// Sınama için (konsol): SolarWaterHeaterTests değerleri.
export const model = { nokta, uzunluk, boyunca, ISINLAR, ILETIM_OKLARI, KAYIP_OKLARI, donguUzunlugu, durum };
