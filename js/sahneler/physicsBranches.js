// `physicsBranches` sahnesi (9. sınıf Fizik Bilimi: "Fizik Biliminin Alt Dalları"; program içi, hesap yok).
// Yalnızca web (Swift karşılığı yok). Merkez "Fizik" düğümü, sonra sekiz alt dal sırayla: her evrede o alt dalın küçük bir
// örnek olayı oynar, çalışma alanı yazıyla etiketlenir; biten evreler alttaki simge şeridinde kalır.
// Görünüş: top/küre/küp gibi cisimler 3B laboratuvarda (enerji3d.js), çizgiler, oklar, ışınlar ve yazılar 2B üst katmanda;
// WebGL yoksa aynı sahne 2B çizilir. Model yok: her şey evre ilerlemesi p'nin (0…1) saf işlevidir; deterministik.
import { RENK, yazi, yumusat, sinirla, pencere, karistir, yuvarlakDikdortgen, alfaRenk, ok as okCiz } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "hub", duration: 3.0 },
  { name: "mechanics", duration: 3.0 },
  { name: "electromagnetism", duration: 3.0 },
  { name: "thermodynamics", duration: 3.0 },
  { name: "optics", duration: 3.0 },
  { name: "solidState", duration: 3.0 },
  { name: "atomic", duration: 3.5 },
  { name: "nuclear", duration: 3.0 },
  { name: "plasma", duration: 3.0 },
];

export const DALLAR = [
  { ad: "Mekanik", alan: "Kuvvet, hareket ve denge", ornek: "Rampadan inen top", renk: "#386C98" },
  { ad: "Elektromanyetizma", alan: "Elektrik yükü, akım, mıknatıs", ornek: "Pilli ampul ve pusula", renk: "#C0802A" },
  { ad: "Termodinamik", alan: "Isı ve sıcaklık", ornek: "Kaynayan su, eriyen buz", renk: "#AC5042" },
  { ad: "Optik", alan: "Işık ve görme", ornek: "Prizma ışığı renklerine ayırır", renk: "#66538E" },
  { ad: "Katı hâl fiziği", alan: "Katıların yapısı, yarı iletkenler", ornek: "Kristal kafes ve çip", renk: "#287568" },
  { ad: "Atom fiziği", alan: "Elektron düzeni ve enerji düzeyleri", ornek: "Elektron geçer, ışık yayar", renk: "#2E8FA0" },
  { ad: "Nükleer fizik", alan: "Çekirdek ve radyoaktiflik", ornek: "Çekirdek bölünmesi", renk: "#7A8A2A" },
  { ad: "Yüksek enerji ve plazma", alan: "Parçacıklar ve iyonlaşmış gaz", ornek: "Yıldırım", renk: "#B0457A" },
];

const W = 585, H = 395, MX = 292, STAGE_CY = 205, STRIP_Y = 360;
const INK = tema.yazi, IKINCIL = tema.ikincil;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

/** Sahne durumu: geçerli evre indeksi (0 = merkez, 1…8 = alt dal) ve evre ilerlemesi (0…1). */
export function durum(kare) {
  const idx = kare.indeks, p = kare.ilerleme(fazlar[idx].name);
  return { idx, p: sinirla(p), dal: idx - 1 };
}
/** Evre içi çıkış: ilk %12'de belirir (saf). */
export const giris = (p) => yumusat(pencere(p, 0, 0.12));

// ---------- Simge şeridi için küçük simgeler (2B) ----------
function simge(ctx, i, x, y, r, renk) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = Math.max(2, r * 0.12); ctx.lineCap = "round"; ctx.lineJoin = "round";
  const s = r / 20;
  const yay = (cx, cy, rr, a0 = 0, a1 = 2 * Math.PI) => { ctx.beginPath(); ctx.arc(cx * s, cy * s, rr * s, a0, a1); };
  switch (i) {
    case 0: ctx.beginPath(); ctx.moveTo(-14 * s, -6 * s); ctx.lineTo(10 * s, 10 * s); ctx.lineTo(-14 * s, 10 * s); ctx.closePath(); ctx.stroke(); yay(-4, -12, 5); ctx.fill(); break;
    case 1: yay(0, 0, 11); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(0, -5 * s); ctx.lineTo(5 * s, 0); ctx.lineTo(0, 5 * s); ctx.closePath(); ctx.fill(); break;
    case 2: ctx.beginPath(); ctx.moveTo(0, -13 * s); ctx.bezierCurveTo(12 * s, -2 * s, 12 * s, 12 * s, 0, 13 * s); ctx.bezierCurveTo(-12 * s, 12 * s, -12 * s, -2 * s, 0, -13 * s); ctx.stroke(); break;
    case 3: ctx.beginPath(); ctx.moveTo(-4 * s, -12 * s); ctx.lineTo(-12 * s, 10 * s); ctx.lineTo(10 * s, 10 * s); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-14 * s, -2 * s); ctx.lineTo(-8 * s, -2 * s); ctx.moveTo(6 * s, -2 * s); ctx.lineTo(14 * s, -8 * s); ctx.moveTo(7 * s, 3 * s); ctx.lineTo(15 * s, 3 * s); ctx.stroke(); break;
    case 4: for (const a of [-8, 8]) for (const b of [-8, 8]) { yay(a, b, 3.5); ctx.fill(); } ctx.beginPath(); ctx.moveTo(-8 * s, -8 * s); ctx.lineTo(8 * s, -8 * s); ctx.lineTo(8 * s, 8 * s); ctx.lineTo(-8 * s, 8 * s); ctx.closePath(); ctx.stroke(); break;
    case 5: yay(0, 0, 3.5); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 14 * s, 6 * s, 0.5, 0, 2 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 14 * s, 6 * s, -0.5, 0, 2 * Math.PI); ctx.stroke(); break;
    case 6: yay(-4, -3, 6); ctx.fill(); yay(5, 3, 6); ctx.stroke(); yay(0, 7, 4); ctx.fill(); break;
    case 7: ctx.beginPath(); ctx.moveTo(4 * s, -14 * s); ctx.lineTo(-6 * s, 1 * s); ctx.lineTo(1 * s, 1 * s); ctx.lineTo(-4 * s, 14 * s); ctx.lineTo(8 * s, -3 * s); ctx.lineTo(1 * s, -3 * s); ctx.closePath(); ctx.fill(); break;
  }
  ctx.restore();
}

function serit(ctx, d) {
  for (let i = 0; i < 8; i++) {
    const x = 44 + i * 71, bitti = d.idx > i + 1, simdi = d.idx === i + 1, k = DALLAR[i].renk;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, STRIP_Y, 25, 0, 2 * Math.PI);
    ctx.fillStyle = bitti || simdi ? alfaRenk(k, 0.16) : "rgba(120,140,140,0.06)"; ctx.fill();
    ctx.lineWidth = simdi ? 3 : 2; ctx.strokeStyle = bitti || simdi ? k : "rgba(120,140,140,0.35)";
    if (!bitti && !simdi) ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    simge(ctx, i, x, STRIP_Y, 17, bitti || simdi ? k : "rgba(120,140,140,0.45)");
    ctx.restore();
  }
}

// ---------- Evre sahneleri: (ctx, p, o) ; o.top/o.kutu 3B parça, o.on 2B üst katman ----------
function top(o, x, y, r, c, a = 1) { o.ops.push({ t: "top", x, y, r, c, a }); }
function kutu(o, x, y, w, h, c, a = 1) { o.ops.push({ t: "kutu", x, y, w, h, c, a }); }

function merkez(ctx, p, o) {
  const cx = MX, cy = STAGE_CY, R = 108;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 4, u = yumusat(pencere(p, 0.12 + i * 0.09, 0.3 + i * 0.09));
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    ctx.strokeStyle = alfaRenk(DALLAR[i].renk, 0.55 * u); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 46 * Math.cos(a), cy + 46 * Math.sin(a)); ctx.lineTo(karistir(cx + 46 * Math.cos(a), x, u), karistir(cy + 46 * Math.sin(a), y, u)); ctx.stroke();
    ctx.save(); ctx.globalAlpha = u; ctx.beginPath(); ctx.arc(x, y, 27, 0, 2 * Math.PI); ctx.fillStyle = alfaRenk(DALLAR[i].renk, 0.16); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = DALLAR[i].renk; ctx.stroke(); simge(ctx, i, x, y, 19, DALLAR[i].renk); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 46, 0, 2 * Math.PI); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  yazi(ctx, "Fizik", cx, cy + 9, { boyut: 28, kalin: true, renk: INK, hiza: "center" });
}

function mekanik(ctx, p, o) {
  const x0 = 90, y0 = 140, x1 = 310, y1 = 285, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = uy, ny = -ux, r = 19;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath();
  ctx.fillStyle = "#D9CDB4"; ctx.fill(); ctx.strokeStyle = "#8E7F63"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#CBBF9F"; ctx.fillRect(x1, y1, 235, 12); ctx.strokeRect(x1, y1, 235, 12);
  const q = pencere(p, 0.1, 1), ramp = 0.55;
  let bx, by, v;
  if (q < ramp) { const s = L * (q / ramp) ** 2; bx = x0 + ux * s + nx * r; by = y0 + uy * s + ny * r; v = q / ramp; }
  else { const m = (q - ramp) / (1 - ramp); bx = x1 + nx * r + 20 + m * 170; by = y1 - r; v = 1; }
  top(o, bx, by, r, 0xC0504A);
  o.on.push(() => {
    if (q < ramp) { okCiz(ctx, bx, by, bx, by + 24 + 22 * q, { renk: RENK.kuvvet, kalinlik: 4 }); }
    okCiz(ctx, bx, by - r - 4, bx + 14 + 36 * v, by - r - 4, { renk: tema.soguk, kalinlik: 4 });
  });
}

function elektromanyetizma(ctx, p, o) {
  const xl = 130, xr = 440, yt = 100, yb = 200, ac = pencere(p, 0.2, 0.4), on = yumusat(ac);
  ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.strokeStyle = "#6E7B86";
  ctx.beginPath(); ctx.moveTo(xl, 165); ctx.lineTo(xl, yt); ctx.lineTo(300, yt); ctx.moveTo(350, yt); ctx.lineTo(xr, yt); ctx.lineTo(xr, yb); ctx.lineTo(xl, yb); ctx.lineTo(xl, 235); ctx.stroke();
  // pil
  yuvarlakDikdortgen(ctx, xl - 24, 165, 48, 70, 7); ctx.fillStyle = "#D9A441"; ctx.fill(); ctx.strokeStyle = "#8A6420"; ctx.lineWidth = 2.5; ctx.stroke();
  yazi(ctx, "+", xl, 190, { boyut: 22, kalin: true, renk: "#5A3A00", hiza: "center" });
  yazi(ctx, "−", xl, 222, { boyut: 22, kalin: true, renk: "#5A3A00", hiza: "center" });
  // ampul
  const gx = 325, gy = yt, g = ctx.createRadialGradient(gx, gy, 4, gx, gy, 70);
  g.addColorStop(0, `rgba(255,224,110,${0.75 * on})`); g.addColorStop(1, "rgba(255,224,110,0)"); ctx.fillStyle = g; ctx.fillRect(gx - 80, gy - 80, 160, 160);
  ctx.beginPath(); ctx.arc(gx, gy, 25, 0, 2 * Math.PI); ctx.fillStyle = on > 0.01 ? `rgba(255,${Math.round(240 - 30 * on)},${Math.round(200 - 100 * on)},1)` : "#EEF2F2"; ctx.fill();
  ctx.strokeStyle = "#6E7B86"; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(gx - 9, gy + 6); ctx.lineTo(gx - 4, gy - 6); ctx.lineTo(gx + 4, gy + 6); ctx.lineTo(gx + 9, gy - 6); ctx.strokeStyle = "#8A6420"; ctx.lineWidth = 2; ctx.stroke();
  // akım noktaları (saat yönü: pilin + ucundan çıkar)
  if (ac > 0) {
    const yol = [[xl, 165], [xl, yt], [xr, yt], [xr, yb], [xl, yb], [xl, 235]], boy = [];
    let top0 = 0; for (let i = 0; i < yol.length - 1; i++) { boy.push(Math.hypot(yol[i + 1][0] - yol[i][0], yol[i + 1][1] - yol[i][1])); top0 += boy[i]; }
    for (let k = 0; k < 14; k++) {
      let s = ((k / 14 + p * 1.6) % 1) * top0, i = 0; while (s > boy[i]) { s -= boy[i]; i++; }
      const f = s / boy[i], x = karistir(yol[i][0], yol[i + 1][0], f), y = karistir(yol[i][1], yol[i + 1][1], f);
      if (Math.abs(x - gx) < 28 && Math.abs(y - gy) < 4) continue;
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 2 * Math.PI); ctx.fillStyle = alfaRenk("#C0802A", ac); ctx.fill();
    }
  }
  // pusula (alt telin hemen altında): akım açılınca iğne sapar
  const px = 285, py = 285, ang = -Math.PI / 2 + on * 0.75;
  ctx.beginPath(); ctx.arc(px, py, 33, 0, 2 * Math.PI); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  const c = Math.cos(ang), s = Math.sin(ang);
  ctx.beginPath(); ctx.moveTo(px + 26 * c, py + 26 * s); ctx.lineTo(px - 5 * s, py + 5 * c); ctx.lineTo(px + 5 * s, py - 5 * c); ctx.closePath(); ctx.fillStyle = "#C0504A"; ctx.fill();
  ctx.beginPath(); ctx.moveTo(px - 26 * c, py - 26 * s); ctx.lineTo(px - 5 * s, py + 5 * c); ctx.lineTo(px + 5 * s, py - 5 * c); ctx.closePath(); ctx.fillStyle = "#386C98"; ctx.fill();
}

function termodinamik(ctx, p, o) {
  const bx = 180, by = 150, bw = 225, bh = 130, kaynama = yumusat(pencere(p, 0.68, 0.88)), erime = pencere(p, 0.05, 0.54);
  // alev
  const al = yumusat(pencere(p, 0.05, 0.2));
  for (const dx of [-60, -20, 20, 60]) {
    const hh = 30 + 6 * Math.sin(dx + p * 12 * (1 - 0)) * al;
    ctx.beginPath(); ctx.moveTo(MX + dx - 12, by + bh + 52); ctx.quadraticCurveTo(MX + dx - 14, by + bh + 52 - hh * al * 0.5, MX + dx, by + bh + 52 - hh * al);
    ctx.quadraticCurveTo(MX + dx + 14, by + bh + 52 - hh * al * 0.5, MX + dx + 12, by + bh + 52); ctx.closePath(); ctx.fillStyle = alfaRenk("#E8833A", 0.9 * al); ctx.fill();
  }
  ctx.fillStyle = "#8C98A0"; ctx.fillRect(bx - 20, by + bh + 52, bw + 40, 10);
  // kap ve su
  ctx.fillStyle = alfaRenk("#75C7D0", 0.55); ctx.fillRect(bx + 3, by + 22, bw - 6, bh - 25);
  ctx.strokeStyle = "#6F8FA0"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
  // buz
  o.kap=true;
  const k = 52 * (1 - erime);
  if(k>0) kutu(o, bx + 55, by + 22 - k * 0.3 + k / 2 - 2, k, k, 0xDDF3FF, 0.92);
  // kabarcıklar
  if (kaynama > 0) for (let i = 0; i < 7; i++) {
    const f = (p * 2.2 + i * 0.37) % 1, x = bx + 80 + (i * 29) % 130, y = by + bh - 12 - f * (bh - 36);
    ctx.beginPath(); ctx.arc(x, y, 5 + (i % 3), 0, 2 * Math.PI); ctx.strokeStyle = alfaRenk("#FFFFFF", 0.9 * kaynama); ctx.lineWidth = 2; ctx.stroke();
  }
  // buhar
  if (kaynama > 0) for (const dx of [-50, 10, 70]) {
    ctx.beginPath(); for (let t = 0; t <= 1; t += 0.1) { const x = bx + 110 + dx + 8 * Math.sin(t * 8 + dx + p * 5), y = by - 4 - t * 38 * kaynama; t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = alfaRenk("#8C98A0", 0.7 * kaynama); ctx.lineWidth = 3; ctx.stroke();
  }
  o.on.push(() => { if (al > 0.2) okCiz(ctx, 70, by + bh + 40, 140, by + bh + 40, { renk: RENK.kuvvet, kalinlik: 4 }); });
}

function optik(ctx, p, o) {
  const px = 255, py = 215, gelen = yumusat(pencere(p, 0.05, 0.35)), cik = yumusat(pencere(p, 0.3, 0.75));
  // prizma
  ctx.beginPath(); ctx.moveTo(px, py - 70); ctx.lineTo(px - 64, py + 44); ctx.lineTo(px + 64, py + 44); ctx.closePath();
  ctx.fillStyle = "rgba(190,225,240,0.55)"; ctx.fill(); ctx.strokeStyle = "#5C8AA0"; ctx.lineWidth = 3; ctx.stroke();
  const ex = px - 32, ey = py - 8;
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 6; ctx.shadowColor = "rgba(80,100,110,0.8)"; ctx.shadowBlur = 4;
  ctx.beginPath(); ctx.moveTo(40, ey + 38); ctx.lineTo(karistir(40, ex, gelen), karistir(ey + 38, ey, gelen)); ctx.stroke(); ctx.shadowBlur = 0;
  const renkler = ["#E03030", "#F08A20", "#F0D020", "#40B050", "#3090E0", "#4A40C8", "#8A40B8"];
  const cx0 = px + 38, cy0 = py + 4;
  renkler.forEach((c, i) => {
    const a = (-0.12 + i * 0.085), len = 260 * cik;
    ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + len * Math.cos(a), cy0 + len * Math.sin(a) * 1.0); ctx.stroke();
  });
}

function katiHal(ctx, p, o) {
  const n = 3, gx = 36, yer = [];
  for (let k = 0; k < 2; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) yer.push({ x: 105 + i * gx + k * 22, y: 150 + j * gx - k * 22 + 40, k, s: k * 9 + j * 3 + i });
  yer.forEach((q, m) => {
    const a = yumusat(pencere(p, 0.05 + m * 0.02, 0.2 + m * 0.02));
    top(o, q.x, q.y, 10, q.k ? 0x4FA89B : 0x287568, a);
  });
  o.on.push(() => {
    ctx.strokeStyle = alfaRenk("#287568", 0.6 * yumusat(pencere(p, 0.4, 0.6))); ctx.lineWidth = 2.5;
    for (const q of yer) { const r = yer.find(z => z.k === q.k && z.j === undefined); }
    for (let k = 0; k < 2; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = 105 + i * gx + k * 22, y = 190 + j * gx - k * 22;
      if (i < n - 1) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + gx, y); ctx.stroke(); }
      if (j < n - 1) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + gx); ctx.stroke(); }
      if (k === 0) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y - 22); ctx.stroke(); }
    }
    // çip
    const c = yumusat(pencere(p, 0.5, 0.8)), cx = 400, cy = 205;
    ctx.save(); ctx.globalAlpha = c;
    ctx.strokeStyle = "#7C8A92"; ctx.lineWidth = 4;
    for (let i = 0; i < 5; i++) { const t = cx - 40 + i * 20; ctx.beginPath(); ctx.moveTo(t, cy - 62); ctx.lineTo(t, cy - 46); ctx.moveTo(t, cy + 46); ctx.lineTo(t, cy + 62); ctx.moveTo(cx - 62, t - cx + cy); ctx.lineTo(cx - 46, t - cx + cy); ctx.moveTo(cx + 46, t - cx + cy); ctx.lineTo(cx + 62, t - cx + cy); ctx.stroke(); }
    yuvarlakDikdortgen(ctx, cx - 46, cy - 46, 92, 92, 8); ctx.fillStyle = "#3C4A55"; ctx.fill();
    ctx.fillStyle = "#6FB8A8"; ctx.fillRect(cx - 24, cy - 24, 48, 48); ctx.strokeStyle = "#3C4A55"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 24, cy); ctx.lineTo(cx + 24, cy); ctx.moveTo(cx, cy - 24); ctx.lineTo(cx, cy + 24); ctx.stroke();
    ctx.restore();
  });
}

const SEV = [38, 76, 114];
function atomik(ctx, p, o) {
  const cx = MX - 20, cy = STAGE_CY;
  SEV.forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.strokeStyle = "rgba(80,101,121,0.45)"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]); });
  top(o, cx, cy, 13, 0xC0504A);
  const up = yumusat(pencere(p, 0.3, 0.4)), down = yumusat(pencere(p, 0.65, 0.73)), r = karistir(SEV[0], SEV[1], up - down);
  const ang = -0.8 + 2 * Math.PI * 1.25 * p, ex = cx + r * Math.cos(ang), ey = cy + r * Math.sin(ang);
  top(o, ex, ey, 9, 0x386C98);
  o.on.push(() => {
    const dalga = (x0, y0, x1, y1, a, renk) => {
      const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
      ctx.beginPath(); for (let t = 0; t <= L; t += 3) { const w = 7 * Math.sin(t * 0.45); t ? ctx.lineTo(x0 + ux * t - uy * w, y0 + uy * t + ux * w) : ctx.moveTo(x0, y0); }
      ctx.strokeStyle = alfaRenk(renk, a); ctx.lineWidth = 4; ctx.stroke();
    };
    // gelen foton (soğurulur)
    const g = pencere(p, 0.1, 0.3);
    if (g > 0 && g < 1) dalga(40, ey - 40 + 40 * 0, karistir(40, ex - 10, g) + 0, ey, 1 - g * 0.3, "#C0802A");
    // yayılan foton
    const y = pencere(p, 0.68, 1);
    if (y > 0) { const a = Math.atan2(ey - cy, ex - cx), s = 12 + 140 * y; dalga(ex + 20 * Math.cos(a), ey + 20 * Math.sin(a), ex + s * Math.cos(a), ey + s * Math.sin(a), 1 - 0.5 * y, "#2E8FA0"); }
  });
}

function nukleer(ctx, p, o) {
  const cx = MX, cy = STAGE_CY, bol = yumusat(pencere(p, 0.42, 0.8)), geldi = pencere(p, 0.05, 0.4);
  const yerler = [[-16, -8], [0, -18], [16, -6], [-10, 10], [8, 12], [20, 14], [-24, 6]];
  yerler.forEach(([dx, dy], i) => {
    const grup = i < 4 ? -1 : 1, sal = bol > 0 ? 3 * Math.sin(i * 7) : 0;
    top(o, cx + dx * 1.3 + grup * bol * 130, cy + dy * 1.3 + sal * bol + grup * bol * 12, 14, i % 2 ? 0xC0504A : 0x8C98A0);
  });
  // gelen nötron, çıkan nötronlar
  if (p < 0.45) top(o, karistir(60, cx - 40, geldi), cy - 6 + 0 * geldi, 7, 0x8C98A0);
  const n = [[-0.6, -1], [0.1, -1.2], [0.8, 1]];
  n.forEach(([a, b], i) => { if (bol > 0) top(o, cx + a * 40 + (b > 0 ? 1 : -1) * bol * (40 + i * 30) * 0.9, cy - 60 * bol * (i === 1 ? 1.6 : (i ? -1 : 1)) * 0.6, 7, 0x8C98A0, bol); });
  o.on.push(() => {
    const f = pencere(p, 0.4, 0.55) * (1 - pencere(p, 0.55, 0.85));
    if (f > 0) { const g = ctx.createRadialGradient(cx, cy, 5, cx, cy, 90); g.addColorStop(0, `rgba(255,230,120,${0.8 * f})`); g.addColorStop(1, "rgba(255,230,120,0)"); ctx.fillStyle = g; ctx.fillRect(cx - 100, cy - 100, 200, 200); }
    if (bol > 0.3) { okCiz(ctx, cx - 40, cy + 95, cx - 110, cy + 95, { renk: tema.ikincil, kalinlik: 3 }); okCiz(ctx, cx + 40, cy + 95, cx + 110, cy + 95, { renk: tema.ikincil, kalinlik: 3 }); }
  });
}

// Yıldırım: sabit (deterministik) zikzak noktaları
const SIMSEK = [[0, 0], [-10, 30], [12, 55], [-14, 85], [10, 110], [-8, 138], [6, 165], [-4, 190]];
function plazma(ctx, p, o) {
  const cx = 250, bulut = 120, yer = 296;
  const parlama = pencere(p, 0.45, 0.55) * (1 - pencere(p, 0.55, 0.85));
  if (parlama > 0) { ctx.fillStyle = `rgba(255,255,230,${0.35 * parlama})`; ctx.fillRect(0, 70, W, 260); }
  ctx.fillStyle = "#8C98A0";
  for (const [dx, dy, r] of [[-70, 8, 34], [-20, -6, 44], [38, 4, 40], [80, 14, 30], [0, 16, 48]]) { ctx.beginPath(); ctx.arc(cx + dx, bulut + dy, r, 0, 2 * Math.PI); ctx.fill(); }
  ctx.fillStyle = "#7C6B50"; ctx.fillRect(40, yer, 400, 10);
  // yüklenme: bulutun altında + / − işaretleri
  const yuk = yumusat(pencere(p, 0.05, 0.4));
  for (let i = 0; i < 6; i++) yazi(ctx, i % 2 ? "−" : "+", cx - 80 + i * 32, bulut + 68 + (i % 3) * 4, { boyut: 22, kalin: true, renk: alfaRenk(i % 2 ? "#386C98" : "#C0504A", yuk), hiza: "center" });
  const ç = pencere(p, 0.45, 0.58), n = Math.floor(ç * (SIMSEK.length - 1)), f = ç * (SIMSEK.length - 1) - n;
  if (ç > 0) {
    const y0 = bulut + 62, nok = [];
    for (let i = 0; i <= n && i < SIMSEK.length; i++) nok.push([cx + SIMSEK[i][0], y0 + SIMSEK[i][1] * 0.58]);
    if (n < SIMSEK.length - 1) nok.push([cx + karistir(SIMSEK[n][0], SIMSEK[n + 1][0], f), y0 + 0.58 * karistir(SIMSEK[n][1], SIMSEK[n + 1][1], f)]);
    const par = 1 - 0.6 * pencere(p, 0.8, 1);
    for (const [lw, c] of [[12, `rgba(255,240,140,${0.35 * par})`], [4.5, `rgba(255,255,255,${par})`]]) {
      ctx.beginPath(); nok.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.stroke();
    }
  }
  // sağda plazma küresi (iyonlaşmış gaz)
  const pl = yumusat(pencere(p, 0.55, 0.8)), px = 480, py = 215;
  if (pl > 0) {
    const g = ctx.createRadialGradient(px, py, 4, px, py, 52); g.addColorStop(0, `rgba(255,210,255,${0.9 * pl})`); g.addColorStop(1, `rgba(176,69,122,${0.15 * pl})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 52, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = alfaRenk("#FFF2FF", 0.8 * pl); ctx.lineWidth = 2.5;
    for (const a of [0.3, 1.5, 2.6, 3.9, 5.1]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 25 * Math.cos(a + 0.8), py + 25 * Math.sin(a + 0.8), px + 50 * Math.cos(a), py + 50 * Math.sin(a)); ctx.stroke(); }
  }
}

const SAHNELER = [mekanik, elektromanyetizma, termodinamik, optik, katiHal, atomik, nukleer, plazma];

// ---------- Çizim ----------
function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => {
    if(o.kap) {
      g.beher(MX,113,150,280,172,.65);
      g.sil(MX,335,0,133,10,g.koyu);
    }
    for (const q of o.ops) {
      if (q.t === "top") g.top(q.x, q.y, 0, q.r, q.c, q.a);
      else g.kutu(q.x, q.y, 0, q.w, q.h, Math.min(q.w, q.h), q.c, q.a);
    }
  });
  if (boyutlu) return;
  for (const q of o.ops) {
    ctx.save(); ctx.globalAlpha = q.a;
    if (q.t === "top") { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fillStyle = hex(q.c); ctx.fill(); ctx.strokeStyle = "rgba(40,50,60,0.5)"; ctx.lineWidth = 2; ctx.stroke(); }
    else { yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 5); ctx.fillStyle = hex(q.c); ctx.fill(); ctx.strokeStyle = "rgba(40,50,60,0.5)"; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.restore();
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const o = { ops: [], on: [] };
  if (d.dal < 0) {
    merkez(ctx, d.p, o);
    yazi(ctx, "Fizik biliminin sekiz alt dalı", MX, 36, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Her alt dal bir olay grubunu inceler", MX, 62, { boyut: 20, renk: IKINCIL, hiza: "center" });
  } else {
    const k = DALLAR[d.dal], a = giris(d.p);
    ctx.save(); ctx.globalAlpha = a; SAHNELER[d.dal](ctx, d.p, o); ctx.restore();
    cisimler(ctx, o, lab);
    ctx.save(); ctx.globalAlpha = a; o.on.forEach(f => f()); ctx.restore();
    yazi(ctx, k.ad, MX, 34, { boyut: 26, kalin: true, renk: k.renk, hiza: "center" });
    yazi(ctx, k.alan, MX, 62, { boyut: 20, renk: IKINCIL, hiza: "center" });
    yazi(ctx, k.ornek, MX, 327, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
  }
  serit(ctx, d);
  ctx.restore();
}
