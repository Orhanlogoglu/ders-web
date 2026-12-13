import { tema, gunesHalesi } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { gunes } from "../anim/isi.js";
// `greenhouse` sahnesi (9. sınıf Enerji, "Isı Aktarım Yolları", "Sera etkisi"): kürenin kenarından kesit, Güneş ışınları (yansıma yasası), kızılötesi ve sera gazı.
// Swift: FizikKit/.../Animations/Greenhouse.swift (model) + FizikDers/.../Views/Animations/GreenhouseView.swift (çizim).
import { sinirla, yumusat, dikeyGrad, alfaRenk, pencere, ok } from "../anim/cizim.js";

// ---------- Model (Greenhouse.swift) ----------
const SOLAR_HEX = 0xC2410C, INFRARED_HEX = 0x6B1D0A;
const G = {
  genislik: 585, yukseklik: 395,
  earthCenter: { x: 330, y: 1000 }, earthRadius: 700, gasRadius: 772, cloudRadius: 822, atmosphereRadius: 834,
  sunCenter: { x: 32, y: 110 }, sunRadius: 22,
  rayAngle: 45 * Math.PI / 180, rayStarts: [{ x: 56, y: 34 }, { x: 56, y: 110 }, { x: 56, y: 186 }],
  cloudReflectLength: 40, groundReflectLength: 40,
  incomingWidth: 6, reflectedWidth: 2.5, transmittedWidth: 3.5, groundReflectedWidth: 2,
  normalInside: 26, normalOutside: 62, markedRay: 1,
  channelXs: [386, 442, 498, 554], infraredLean: 14 * Math.PI / 180, channelTop: 120,
  infraredWidth: 3, returnWidthTrap: 3, returnWidthMore: 4.5, moleculeGap: 13,
};
G.rayDirection = { x: Math.cos(G.rayAngle), y: Math.sin(G.rayAngle) };
const groundY = (x) => G.earthCenter.y - Math.sqrt(G.earthRadius ** 2 - (x - G.earthCenter.x) ** 2);
const ringY = (x, radius) => G.earthCenter.y - Math.sqrt(radius ** 2 - (x - G.earthCenter.x) ** 2);

function daireParametreleri(from, dir, radius) {
  const fx = from.x - G.earthCenter.x, fy = from.y - G.earthCenter.y, b = fx * dir.x + fy * dir.y, c = fx * fx + fy * fy - radius * radius, disc = b * b - c;
  if (disc < 0) return null;
  const kok = Math.sqrt(disc);
  return { giris: -b - kok, cikis: -b + kok };
}
function circleHit(from, dir, radius) {
  const t = daireParametreleri(from, dir, radius)?.giris;
  return t == null || t < 0 ? null : { x: from.x + t * dir.x, y: from.y + t * dir.y };
}
function circleExit(from, dir, radius) {
  const t = daireParametreleri(from, dir, radius)?.cikis;
  return t == null || t < 0 ? null : { x: from.x + t * dir.x, y: from.y + t * dir.y };
}
function reflect(d, n) { const dot = d.x * n.x + d.y * n.y; return { x: d.x - 2 * dot * n.x, y: d.y - 2 * dot * n.y }; }
function outward(p) { const uz = Math.hypot(p.x - G.earthCenter.x, p.y - G.earthCenter.y); return { x: (p.x - G.earthCenter.x) / uz, y: (p.y - G.earthCenter.y) / uz }; }
const advance = (p, d, uz) => ({ x: p.x + uz * d.x, y: p.y + uz * d.y });

const SOLAR_RAYS = G.rayStarts.map((start) => {
  const d = G.rayDirection, hit = circleHit(start, d, G.cloudRadius), ground = circleHit(hit, d, G.earthRadius);
  const r1 = reflect(d, outward(hit)), r2 = reflect(d, outward(ground));
  return { start, hit, ground, cloudReflected: r1, cloudReflectEnd: advance(hit, r1, G.cloudReflectLength), groundReflected: r2, groundReflectEnd: advance(ground, r2, G.groundReflectLength) };
});

const CHANNEL_GROUPS = ["trap", "more", "trap", null];
const CHANNELS = G.channelXs.map((x, index) => {
  const ground = { x, y: groundY(x) }, normal = outward(ground);
  const angle = Math.atan2(normal.x, -normal.y) - G.infraredLean, direction = { x: Math.sin(angle), y: -Math.cos(angle) };
  const gas = circleExit(ground, direction, G.gasRadius), escape = (ground.y - G.channelTop) / -direction.y;
  const toGas = Math.hypot(gas.x - ground.x, gas.y - ground.y), returned = reflect(direction, outward(gas)), returnEnd = circleHit(gas, returned, G.earthRadius);
  return { index, ground, direction, gas, top: advance(ground, direction, escape), escapeLength: escape, stopLength: toGas - G.moleculeGap,
    returned, returnStart: advance(gas, returned, G.moleculeGap), returnEnd, group: CHANNEL_GROUPS[index] };
});

const DECORATIONS = [{ x: 335, group: "trap" }, { x: 290, group: "more" }], TILTS = [0.05, -0.05, 0.28, -0.22, 0.2];
const MOLECULES = (() => {
  const liste = [];
  for (const group of ["trap", "more"]) {
    for (const k of CHANNELS) if (k.group === group) liste.push({ center: k.gas, group, channel: k.index });
    for (const s of DECORATIONS) if (s.group === group) liste.push({ center: { x: s.x, y: ringY(s.x, G.gasRadius) }, group, channel: null });
  }
  return liste.map((m, i) => ({ ...m, tilt: TILTS[i % TILTS.length] }));
})();

const WAVE_LENGTH = 24, WAVE_PERIOD = 0.9, DASH_LENGTH = 10, DASH_GAP = 8, DASH_SPEED = 36;
const wavePhase = (saat) => { const f = saat / WAVE_PERIOD; return 2 * Math.PI * (f - Math.floor(f)); };
function dashShift(saat) { const desen = DASH_LENGTH + DASH_GAP, s = saat * DASH_SPEED; return s - Math.floor(s / desen) * desen; }
function jitter(i, saat) {
  const ikiPi = 2 * Math.PI;
  return { dx: 2.2 * Math.sin(ikiPi * ((1.1 + 0.17 * i) * saat + 0.13 * i)), dy: 1.8 * Math.sin(ikiPi * ((1.4 + 0.11 * i) * saat + 0.29 * i)),
    aci: 0.35 * Math.sin(ikiPi * ((0.9 + 0.13 * i) * saat + 0.41 * i)) };
}

const T_START = 0.15, T_SURFACE = 0.38, T_WARM = 0.45, T_TRAP = 0.55, T_MORE = 0.85;

/** Greenhouse.state(frame, ambient:) */
function durum(kare, ortam) {
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const saat = ortam ?? zaman;
  const kurulum = kare.ilerleme("setup"), gelen = kare.ilerleme("incoming"), yuzey = kare.ilerleme("surface"), isin = kare.ilerleme("warm"),
    tuzak = kare.ilerleme("trap"), fazla = kare.ilerleme("more");

  const isinlar = SOLAR_RAYS.map((_, k) => {
    const gecikme = 0.06 * k;
    return { gelen: pencere(gelen, gecikme, gecikme + 0.4), ayrilma: pencere(gelen, gecikme + 0.4, gecikme + 0.82),
      zemin: pencere(yuzey, 0.1 * k, 0.1 * k + 0.45), parlama: pencere(yuzey, 0.1 * k + 0.1, 0.1 * k + 0.6) };
  });
  const yayim = pencere(isin, 0.25, 1);
  const kanallar = CHANNELS.map((k) => {
    const taban = yayim * k.escapeLength;
    let uc = taban, buyume = 0, genislik = G.returnWidthTrap;
    if (k.group === "trap") {
      uc = taban + pencere(tuzak, 0.15, 0.5) * (k.stopLength - taban); buyume = pencere(tuzak, 0.45, 0.9);
      genislik = G.returnWidthTrap + (G.returnWidthMore - G.returnWidthTrap) * pencere(fazla, 0.2, 0.6);
    } else if (k.group === "more") {
      uc = taban + pencere(fazla, 0.2, 0.55) * (k.stopLength - taban); buyume = pencere(fazla, 0.5, 0.95); genislik = G.returnWidthMore;
    }
    return { uzunluk: uc, donusBuyumesi: buyume, donusGenisligi: genislik };
  });
  const moleculler = MOLECULES.map((m, i) => {
    const alfa = m.group === "trap" ? pencere(tuzak, 0, 0.3) : pencere(fazla, 0, 0.3), j = jitter(i, saat);
    return { alfa, x: m.center.x + j.dx, y: m.center.y + j.dy, aci: m.tilt + j.aci };
  });
  const sicaklik = T_START + (T_SURFACE - T_START) * pencere(yuzey, 0.3, 1) + (T_WARM - T_SURFACE) * isin + (T_TRAP - T_WARM) * tuzak + (T_MORE - T_TRAP) * fazla;
  return {
    zaman, gunes: pencere(kurulum, 0, 0.4), dunya: pencere(kurulum, 0.1, 0.6), atmosfer: pencere(kurulum, 0.3, 0.8), termometre: pencere(kurulum, 0.55, 0.95),
    gunesEtiketi: pencere(kurulum, 0.3, 0.6), bulutEtiketi: pencere(kurulum, 0.65, 1), solarEtiketi: pencere(gelen, 0.05, 0.3),
    kizilotesiEtiketi: pencere(isin, 0.35, 0.65), gazEtiketi: pencere(tuzak, 0.1, 0.4), not: pencere(kurulum, 0.5, 1),
    gazKusagi: pencere(tuzak, 0, 0.3), aciIsaretleri: pencere(gelen, 0.86, 1), sicaklik, oncekiIsaret: pencere(fazla, 0, 0.2),
    isinlar, kanallar, moleculler, dalgaFazi: wavePhase(saat), cizgiKaymasi: dashShift(saat),
  };
}

// ---------- Çizim (GreenhouseView.swift) ----------
const R = { ink: tema.yazi, labUst: tema.ust, labAlt: tema.alt, solar: tema.sicak, kizilotesi: "#6B1D0A", okyanus: 0x4F93B3, derin: 0x1F4A66 };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const TUP_SOL = 236, TUP_SAG = 400, TUP_ORTA = 352;
const CLOUD_XS = [62, 112, 163, 214];

function karisim(a, b, t) {
  t = sinirla(t);
  const k = (v, s) => (v >> s) & 255, c = (s) => Math.round(k(a, s) * (1 - t) + k(b, s) * t);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
function yz(ctx, metin, x, y, renk, agirlik, hiza) {
  ctx.font = `${agirlik} ${yaziBoyu}px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
let yaziBoyu = 20;
function hale(ctx, cx, cy, r, rgb, opaklik) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb},${opaklik})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; daire(ctx, cx, cy, r); ctx.fill();
}
function golgeliTop(ctx, cx, cy, r, renk) {
  daire(ctx, cx, cy, r); ctx.fillStyle = renk; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.fill();
}
function halka(ctx, cx, cy, dis, ic) { ctx.beginPath(); ctx.arc(cx, cy, dis, 0, Math.PI * 2); ctx.moveTo(cx + ic, cy); ctx.arc(cx, cy, ic, 0, Math.PI * 2); }

function atmosferCiz(ctx, d) {
  const a = yumusat(d.atmosfer); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const c = G.earthCenter;
  halka(ctx, c.x, c.y, G.atmosphereRadius, G.earthRadius);
  const g = ctx.createRadialGradient(c.x, c.y, G.earthRadius, c.x, c.y, G.atmosphereRadius);
  g.addColorStop(0, "rgba(92,163,224,0.62)"); g.addColorStop(0.55, "rgba(102,173,230,0.4)"); g.addColorStop(1, "rgba(128,194,240,0.22)");
  ctx.fillStyle = g; ctx.fill("evenodd");
  daire(ctx, c.x, c.y, G.atmosphereRadius); ctx.strokeStyle = "rgba(102,158,209,0.7)"; ctx.lineWidth = 1.2; ctx.stroke();

  const kusak = yumusat(d.gazKusagi);
  if (kusak > 0.003) {
    ctx.save(); ctx.globalAlpha = a * kusak;
    const ic = G.gasRadius - 13, dis = G.gasRadius + 13;
    halka(ctx, c.x, c.y, dis, ic); ctx.fillStyle = "rgba(26,148,158,0.2)"; ctx.fill("evenodd");
    for (const r of [ic, dis]) { daire(ctx, c.x, c.y, r); ctx.strokeStyle = "rgba(13,115,128,0.55)"; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
  }
  ctx.restore();
}

function bulutCiz(ctx,d) {
  ctx.save();
  ctx.globalAlpha = yumusat(d.atmosfer);
  for (const x of CLOUD_XS) {
    const y = ringY(x, G.cloudRadius - 7), egim = (ringY(x + 5, G.cloudRadius - 7) - ringY(x - 5, G.cloudRadius - 7)) / 10;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan(egim));
    const kabarciklar = [[-27, -4, 54, 13], [-18, -12, 28, 20], [2, -10, 26, 18]];
    const elips = ([px, py, w, h]) => { ctx.beginPath(); ctx.ellipse(px + w / 2, py + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); };
    for (const p of kabarciklar) { elips(p); ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); }
    elips(kabarciklar[0]); ctx.strokeStyle = "rgba(140,166,191,0.5)"; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function kenarRengi(sicaklik) {
  const t = sinirla((sicaklik - T_START) / (T_MORE - T_START));
  return t < 0.5 ? karisim(0x5AA9E6, 0xF2A33A, t / 0.5) : karisim(0xF2A33A, 0xDC3A1E, (t - 0.5) / 0.5);
}

function dunyaCiz(ctx, d, boyutlu) {
  const a = yumusat(d.dunya); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const c = G.earthCenter;
  if (!boyutlu) {
    daire(ctx, c.x, c.y, G.earthRadius);
    ctx.fillStyle = dikeyGrad(ctx, c.y - G.earthRadius, 395, karisim(R.okyanus, R.derin, 0.15), karisim(R.okyanus, R.derin, 0.9)); ctx.fill();
  }
  const isi = kenarRengi(d.sicaklik), sicaklikOrani = Math.max((d.sicaklik - T_START) / (T_MORE - T_START), 0);
  ctx.save();
  if ("filter" in ctx) ctx.filter = "blur(6px)";
  daire(ctx, c.x, c.y, G.earthRadius); ctx.strokeStyle = isi; ctx.globalAlpha = a * (0.25 + 0.4 * sicaklikOrani); ctx.lineWidth = 12; ctx.stroke();
  ctx.restore();
  daire(ctx, c.x, c.y, G.earthRadius); ctx.strokeStyle = isi; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

function sogurmaCiz(ctx, d) {
  SOLAR_RAYS.forEach((r, i) => {
    const p = yumusat(d.isinlar[i].parlama); if (!(p > 0.003)) return;
    hale(ctx, r.ground.x, r.ground.y, 26, "194,65,12", 0.6 * p);
  });
}

function termometreCiz(ctx, d) {
  const a = yumusat(d.termometre) * yumusat(d.dunya); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const tx = TUP_SOL, ty = TUP_ORTA - 7, tw = TUP_SAG - TUP_SOL, th = 14, hx = TUP_SOL - 14, hy = TUP_ORTA;
  const cam = "rgb(241,245,249)", sivi = "rgb(219,38,38)";
  const tup = () => { const x = tx - 2, y = ty - 2, w = tw + 4, h = th + 4, r = 9; ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  tup(); ctx.fillStyle = cam; ctx.fill(); daire(ctx, hx, hy, 13); ctx.fillStyle = cam; ctx.fill();
  tup(); ctx.strokeStyle = "rgba(0,0,0,0.45)"; ctx.lineWidth = 1; ctx.stroke();
  daire(ctx, hx, hy, 13); ctx.fillStyle = cam; ctx.fill(); ctx.stroke();
  const seviye = TUP_SOL + sinirla(d.sicaklik) * (TUP_SAG - TUP_SOL);
  daire(ctx, hx, hy, 10); ctx.fillStyle = sivi; ctx.fill();
  ctx.fillRect(hx, TUP_ORTA - 4, seviye - hx, 8);
  const isaret = yumusat(d.oncekiIsaret);
  if (isaret > 0.003) {
    ctx.save(); ctx.globalAlpha = a * isaret;
    const x = TUP_SOL + T_TRAP * (TUP_SAG - TUP_SOL);
    ctx.beginPath(); ctx.moveTo(x, TUP_ORTA - 15); ctx.lineTo(x, TUP_ORTA + 15); ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  ctx.restore();
}

function gunesCiz(ctx, d) {
  const a = yumusat(d.gunes); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  hale(ctx, G.sunCenter.x, G.sunCenter.y, 62, "255,204,51", 0.55);
  gunes(ctx, G.sunCenter.x, G.sunCenter.y, G.sunRadius);
  ctx.restore();
}

/** Dalga çizgisi (bir doğru parçası boyunca), ucunda ok. */
function dalgaCiz(ctx, a, b, oran, kayma, genlik, genislik, renk, faz, bas) {
  const uz = Math.hypot(b.x - a.x, b.y - a.y), cizilen = uz * sinirla(oran);
  if (!(cizilen > 3 && uz > 0)) return;
  const ux = (b.x - a.x) / uz, uy = (b.y - a.y) / uz, nx = -uy, ny = ux, basUz = 13, basYari = 4.5 + genislik * 0.85;
  const govdeSon = bas ? Math.max(cizilen - basUz + 2, 0) : cizilen;
  ctx.beginPath();
  let ilk = true;
  for (let s = 0; s <= govdeSon; s += 1.5) {
    const zarf = Math.min(Math.min(s / 12, (cizilen - s) / 14), 1), dy = genlik * Math.max(zarf, 0) * Math.sin(2 * Math.PI * (kayma + s) / WAVE_LENGTH - faz);
    const x = a.x + ux * s + nx * dy, y = a.y + uy * s + ny * dy;
    if (ilk) { ctx.moveTo(x, y); ilk = false; } else ctx.lineTo(x, y);
  }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = genislik + 4; ctx.stroke();
  ctx.strokeStyle = renk; ctx.lineWidth = genislik; ctx.stroke();
  if (bas && cizilen > basUz) {
    const ux2 = a.x + ux * cizilen, uy2 = a.y + uy * cizilen, bx = ux2 - ux * basUz, by = uy2 - uy * basUz;
    ctx.beginPath(); ctx.moveTo(ux2, uy2); ctx.lineTo(bx + nx * basYari, by + ny * basYari); ctx.lineTo(bx - nx * basYari, by - ny * basYari); ctx.closePath();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = renk; ctx.fill();
  }
}

function solarCiz(ctx, d) {
  SOLAR_RAYS.forEach((r, i) => {
    const s = d.isinlar[i], gelenUz = Math.hypot(r.hit.x - r.start.x, r.hit.y - r.start.y), asagiUz = Math.hypot(r.ground.x - r.hit.x, r.ground.y - r.hit.y);
    const ayriliyor = s.ayrilma > 0.003;
    dalgaCiz(ctx, r.start, r.hit, s.gelen, 0, 4, G.incomingWidth, R.solar, d.dalgaFazi, !ayriliyor && s.gelen < 0.999);
    if (!ayriliyor) return;
    dalgaCiz(ctx, r.hit, r.cloudReflectEnd, s.ayrilma, gelenUz, 2.6, G.reflectedWidth, R.solar, d.dalgaFazi, true);
    dalgaCiz(ctx, r.hit, r.ground, s.ayrilma, gelenUz, 3, G.transmittedWidth, R.solar, d.dalgaFazi, true);
    if (s.zemin > 0.003) dalgaCiz(ctx, r.ground, r.groundReflectEnd, s.zemin, gelenUz + asagiUz, 2.2, G.groundReflectedWidth, R.solar, d.dalgaFazi, true);
  });
}

function aciIsaretleriCiz(ctx, d) {
  const a = yumusat(d.aciIsaretleri); if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha = a;
  const r = SOLAR_RAYS[G.markedRay], n = outward(r.hit), hit = r.hit;
  ctx.beginPath(); ctx.moveTo(hit.x - n.x * G.normalInside, hit.y - n.y * G.normalInside); ctx.lineTo(hit.x + n.x * G.normalOutside, hit.y + n.y * G.normalOutside);
  ctx.lineCap = "round"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4.5; ctx.stroke();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  const yaricap = 22, normalAci = Math.atan2(n.y, n.x), gelenAci = Math.atan2(-G.rayDirection.y, -G.rayDirection.x), yansimaAci = Math.atan2(r.cloudReflected.y, r.cloudReflected.x);
  for (const hedef of [gelenAci, yansimaAci]) {
    let delta = hedef - normalAci;
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    ctx.beginPath();
    for (let k = 0; k <= 16; k++) { const aci = normalAci + delta * k / 16, x = hit.x + yaricap * Math.cos(aci), y = hit.y + yaricap * Math.sin(aci); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.stroke();
  }
  ctx.restore();
}

/** Kesik çizgili ok: a → b, uçta dolu ok başı; kesikler ok yönünde `kayma` pt kayar. */
function kesikOkCiz(ctx, a, b, genislik, renk, kayma) {
  const uz = Math.hypot(b.x - a.x, b.y - a.y), basUz = 12, basYari = 4 + genislik * 0.9;
  if (!(uz > basUz + 6)) return;
  const ux = (b.x - a.x) / uz, uy = (b.y - a.y) / uz, sx = b.x - ux * (basUz - 2), sy = b.y - uy * (basUz - 2);
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(sx, sy);
  ctx.setLineDash([DASH_LENGTH, DASH_GAP]); ctx.lineDashOffset = -kayma; ctx.lineCap = "butt";
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = genislik + 4; ctx.stroke();
  ctx.strokeStyle = renk; ctx.lineWidth = genislik; ctx.stroke();
  ctx.setLineDash([]); ctx.lineDashOffset = 0;
  const bx = b.x - ux * basUz, by = b.y - uy * basUz;
  ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(bx - uy * basYari, by + ux * basYari); ctx.lineTo(bx + uy * basYari, by - ux * basYari); ctx.closePath();
  ctx.lineJoin = "round"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = renk; ctx.fill();
}

function kizilotesiCiz(ctx, d) {
  const isi = yumusat(d.dunya);
  CHANNELS.forEach((k, i) => {
    const s = d.kanallar[i];
    if (s.uzunluk > 18 && isi > 0.003) {
      const uc = { x: k.ground.x + k.direction.x * s.uzunluk, y: k.ground.y + k.direction.y * s.uzunluk };
      kesikOkCiz(ctx, k.ground, uc, G.infraredWidth, R.kizilotesi, d.cizgiKaymasi);
    }
    if (s.donusBuyumesi > 0.003) {
      const f = yumusat(s.donusBuyumesi), bas = k.returnStart, son = k.returnEnd;
      kesikOkCiz(ctx, bas, { x: bas.x + (son.x - bas.x) * f, y: bas.y + (son.y - bas.y) * f }, s.donusGenisligi, R.kizilotesi, d.cizgiKaymasi);
    }
  });
}

function molekullerCiz(ctx, d) {
  const oksijen = "rgb(14,116,144)", karbon = "rgb(71,84,105)";
  for (const m of d.moleculler) {
    const a = yumusat(m.alfa); if (!(a > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(m.x, m.y); ctx.rotate(m.aci);
    ctx.beginPath(); ctx.moveTo(-9.5, 0); ctx.lineTo(9.5, 0); ctx.lineCap = "round";
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5.5; ctx.stroke(); ctx.strokeStyle = karbon; ctx.lineWidth = 2.5; ctx.stroke();
    golgeliTop(ctx, -9.5, 0, 5, oksijen); golgeliTop(ctx, 9.5, 0, 5, oksijen); golgeliTop(ctx, 0, 0, 5.5, karbon);
    ctx.restore();
  }
}

function etiketlerCiz(ctx, d, olcek) {
  yaziBoyu = Math.max(20, 20 * olcek);
  const etiket = (metin, x, y, hiza, renk, alfa, agirlik = "700") => {
    const a = yumusat(alfa); if (!(a > 0.003)) return;
    ctx.save(); ctx.globalAlpha = a; yz(ctx, metin, x, y, renk, agirlik, hiza); ctx.restore();
  };
  etiket("Güneş", 38, 154, "center", R.ink, d.gunesEtiketi);
  etiket("Güneş ışıması", 80, 14, "left", R.solar, d.solarEtiketi);
  etiket("kızılötesi ışıma", 450, 84, "center", R.kizilotesi, d.kizilotesiEtiketi);
  etiket("bulutlar", 46, 258, "center", R.ink, d.bulutEtiketi);
  etiket("sera gazı", 300, 194, "center", R.ink, d.gazEtiketi);
  etiket("yüzey", 424, TUP_ORTA, "left", "#FFFFFF", d.termometre * d.dunya);
  etiket("Şematik gösterim (ölçek ve oranlar gerçek değildir)", 579, 382, "right", "rgba(255,255,255,0.92)", d.not, "500");
  yaziBoyu = 20;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);
  const olcek = Math.max(Math.min(w / G.genislik, h / G.yukseklik), 0.1), ox = (w - G.genislik * olcek) / 2, oy = (h - G.yukseklik * olcek) / 2;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(olcek, olcek);
  atmosferCiz(ctx, d);
  gunesHalesi(ctx,G.sunCenter.x,G.sunCenter.y,G.sunRadius,ortam ?? d.zaman,yumusat(d.gunes));
  const boyutlu = lab?.ciz(ctx, g => {
    const dunya = g.top(G.earthCenter.x,G.earthCenter.y,0,G.earthRadius,0x5388a7,yumusat(d.dunya));
    dunya.scale.z = 65;
    g.gunes(G.sunCenter.x,G.sunCenter.y,G.sunRadius,yumusat(d.gunes));
    for (const x of CLOUD_XS) {
      const y = ringY(x,G.cloudRadius-7);
      const egim = Math.atan((ringY(x+5,G.cloudRadius-7)-ringY(x-5,G.cloudRadius-7))/10);
      for (const [dx,dy,r] of [[-15,0,12],[0,-3,16],[16,0,11]]) {
        const bulut = g.top(x+dx,y+dy+dx*egim,0,r,0xf5faff,yumusat(d.atmosfer));
        bulut.scale.y *= .64;
      }
    }
    for (const m of d.moleculler) {
      for (const yon of [-1,0,1]) {
        const dx = 9.5*yon*Math.cos(m.aci), dy = 9.5*yon*Math.sin(m.aci);
        g.top(m.x+dx,m.y+dy,0,yon ? 5 : 5.5,yon ? 0x147894 : 0x425472,yumusat(m.alfa),.5);
      }
    }
  });
  dunyaCiz(ctx, d, boyutlu); sogurmaCiz(ctx, d); termometreCiz(ctx, d);
  if (!boyutlu) { bulutCiz(ctx,d); gunesCiz(ctx, d); }
  kizilotesiCiz(ctx, d); solarCiz(ctx, d); aciIsaretleriCiz(ctx, d); if (!boyutlu) molekullerCiz(ctx, d);
  ctx.restore();
  ctx.save(); ctx.translate(ox, oy); // etiketler ölçeklenmez (585×395'te olcek = 1)
  etiketlerCiz(ctx, d, olcek);
  ctx.restore();
  ctx.restore();
}

// Sınama için (konsol): GreenhouseTests ile karşılaştırılır.
export const model = { SOLAR_RAYS, CHANNELS, MOLECULES, reflect, outward, durum };
