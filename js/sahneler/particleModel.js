import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
// `particleModel` sahnesi (9. sınıf Enerji, "Sıcaklık mı, iç enerji mi?"): fincanda çay, küvette ılık su; tanecikler, hız okları, iç enerji çubuğu.
// Swift: FizikKit/.../Animations/ParticleModel.swift (model) + FizikDers/.../Views/Animations/ParticleModelView.swift (çizim).
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok, nicelikTR, splitMix64 } from "../anim/cizim.js";

// ---------- Model (ParticleModel.swift) ----------
const TANECIK_CAPI = 0.2, KUVET_SUTUN = 6, KUVET_SIRA = 4, CAY_SUTUN = 4, CAY_SIRA = 2, CAY_HUCRE_GEN = 1.2, CAY_HUCRE_YUK = 2.0;
const CAY_SICAKLIK = 80, KUVET_SICAKLIK = 40, SOGUMUS_SICAKLIK = 60, KUVET_HIZI = 0.8, OK_SURESI = 0.6;
const FAZLAR = [["setup", 2.5], ["speed", 4], ["count", 4], ["half", 5], ["cool", 5]];
const genislik = (tur) => (tur === "cay" ? CAY_SUTUN * CAY_HUCRE_GEN : KUVET_SUTUN);
const yukseklik = (tur) => (tur === "cay" ? CAY_SIRA * CAY_HUCRE_YUK : KUVET_SIRA);
const hizOlcegi = (sicaklik) => 1 + (sicaklik - KUVET_SICAKLIK) / 80;
const kinetik = (hiz) => 0.5 * hiz * hiz;
const TAM_ENERJI = KUVET_SUTUN * KUVET_SIRA * kinetik(KUVET_HIZI);
const CAY_BASLANGIC_PAYI = CAY_SUTUN * CAY_SIRA * kinetik(KUVET_HIZI * hizOlcegi(CAY_SICAKLIK)) / TAM_ENERJI;
const baslangicZamani = (faz) => { let t = 0; for (const [ad, s] of FAZLAR) { if (ad === faz) return t; t += s; } return t; };
const sure = (faz) => FAZLAR.find(([ad]) => ad === faz)?.[1] ?? 0;

function tanecikleriYap(tur, tohum, okHucreleri, grup) {
  const sutunlar = tur === "cay" ? CAY_SUTUN : KUVET_SUTUN, siralar = tur === "cay" ? CAY_SIRA : KUVET_SIRA;
  const hucreGen = tur === "cay" ? CAY_HUCRE_GEN : 1, hucreYuk = tur === "cay" ? CAY_HUCRE_YUK : 1;
  const yaricap = TANECIK_CAPI / 2;
  const erisim = KUVET_HIZI * hizOlcegi(tur === "cay" ? CAY_SICAKLIK : KUVET_SICAKLIK) * OK_SURESI + yaricap + 0.05;
  const g = splitMix64(tohum), hamlar = [];
  for (let sira = 0; sira < siralar; sira++) {
    for (let sutun = 0; sutun < sutunlar; sutun++) {
      const u1 = g.birim(), u2 = g.birim(), u3 = g.birim(), u4 = g.birim();
      const ok_ = okHucreleri.some(([c, r]) => c === sutun && r === sira);
      hamlar.push({ sutun, sira, ham: ok_ ? 1 : 0.6 + 0.8 * u4, aci: 2 * Math.PI * u3, bx: u1, by: u2, ok: ok_ });
    }
  }
  const olcek = new Map();
  for (const gr of new Set(hamlar.map((r) => grup(r.sutun, r.sira)))) {
    const digerleri = hamlar.filter((r) => grup(r.sutun, r.sira) === gr && !r.ok);
    const toplam = digerleri.reduce((a, r) => a + r.ham * r.ham, 0);
    olcek.set(gr, toplam > 0 ? Math.sqrt(digerleri.length / toplam) : 1);
  }
  return hamlar.map((r) => {
    let minX = r.sutun * hucreGen + yaricap, maxX = (r.sutun + 1) * hucreGen - yaricap;
    let minY = r.sira * hucreYuk + yaricap, maxY = (r.sira + 1) * hucreYuk - yaricap;
    if (r.ok) {
      if (r.sutun === 0) minX += erisim;
      if (r.sutun === sutunlar - 1) maxX -= erisim;
      if (r.sira === 0) minY += erisim;
      if (r.sira === siralar - 1) maxY -= erisim;
    }
    return { tur, sutun: r.sutun, sira: r.sira, carpan: r.ok ? 1 : r.ham * olcek.get(grup(r.sutun, r.sira)), aci: r.aci,
      bx: r.bx, by: r.by, okVar: r.ok, minX, maxX, minY, maxY };
  });
}
const CAY_TANECIKLERI = tanecikleriYap("cay", 0x7EA, [[0, 0], [1, 1]], () => 0);
const KUVET_TANECIKLERI = tanecikleriYap("kuvet", 0x7B1, [[1, 1], [3, 1], [4, 2]], (_, sira) => sira);
const tanecikler = (tur) => (tur === "cay" ? CAY_TANECIKLERI : KUVET_TANECIKLERI);

function varlik(p, seviye) {
  if (p.tur !== "kuvet") return 1;
  const satirYuk = 1 / KUVET_SIRA;
  return sinirla((seviye - p.sira * satirYuk) / satirYuk);
}

function ucgen(deger, aralik) {
  if (!(aralik > 0) || !Number.isFinite(deger)) return 0;
  const periyot = 2 * aralik;
  let m = deger % periyot; if (m < 0) m += periyot;
  return m <= aralik ? m : periyot - m;
}
function ucgenEgimi(deger, aralik) {
  if (!(aralik > 0) || !Number.isFinite(deger)) return 1;
  const periyot = 2 * aralik;
  let m = deger % periyot; if (m < 0) m += periyot;
  return m < aralik ? 1 : -1;
}
function cayiSicakligi(zaman) {
  const bas = baslangicZamani("cool"), uz = sure("cool");
  if (!(uz > 0)) return CAY_SICAKLIK;
  const u = sinirla((zaman - bas) / uz);
  return CAY_SICAKLIK + (SOGUMUS_SICAKLIK - CAY_SICAKLIK) * u;
}
function ayarliZaman(tur, zaman) {
  const t = Math.max(zaman, 0);
  if (tur !== "cay") return t;
  const hizli = hizOlcegi(CAY_SICAKLIK), yavas = hizOlcegi(SOGUMUS_SICAKLIK), bas = baslangicZamani("cool"), uz = sure("cool");
  if (t <= bas) return hizli * t;
  const u = Math.min(t - bas, uz), rampa = hizli * u - (hizli - yavas) * u * u / (2 * uz);
  const sonra = t > bas + uz ? yavas * (t - bas - uz) : 0;
  return hizli * bas + rampa + sonra;
}
function hareket(p, phi, sicaklik) {
  const taban = KUVET_HIZI * p.carpan, aralikX = p.maxX - p.minX, aralikY = p.maxY - p.minY;
  const ux = p.bx * aralikX + taban * Math.cos(p.aci) * phi, uy = p.by * aralikY + taban * Math.sin(p.aci) * phi;
  const hiz = taban * hizOlcegi(sicaklik);
  return { x: p.minX + ucgen(ux, aralikX), y: p.minY + ucgen(uy, aralikY),
    vx: hiz * Math.cos(p.aci) * ucgenEgimi(ux, aralikX), vy: hiz * Math.sin(p.aci) * ucgenEgimi(uy, aralikY) };
}
function ortamAyarliZaman(tur, ortam, sogumaGecen) {
  if (tur !== "cay") return ortam;
  const hizli = hizOlcegi(CAY_SICAKLIK), yavas = hizOlcegi(SOGUMUS_SICAKLIK);
  if (sogumaGecen == null || !(sogumaGecen > 0)) return hizli * ortam;
  const uz = sure("cool"), u = Math.min(sogumaGecen, uz);
  const rampa = hizli * u - (hizli - yavas) * u * u / (2 * uz);
  return hizli * (ortam - sogumaGecen) + rampa + yavas * Math.max(sogumaGecen - uz, 0);
}

// Çayın ayarlı zamanını ortam saatiyle biriktirir (Swift AmbientClock): Φ += s·Δt
const SAAT = { son: null, faz: 0 };
function saatIlerlet(ortam, olcek) {
  if (SAAT.son != null && ortam < SAAT.son) { SAAT.son = null; SAAT.faz = 0; } // yeni görünüm
  if (SAAT.son != null && ortam > SAAT.son) SAAT.faz += (ortam - SAAT.son) * olcek;
  SAAT.son = Math.max(SAAT.son ?? ortam, ortam);
  return SAAT.faz;
}

function sogumaGecenOf(kare) {
  const i = kare.fazlar.findIndex((f) => f.name === "cool");
  if (i < 0 || kare.indeks < i) return null;
  return kare.indeks === i ? kare.gecen : kare.fazlar[i].duration;
}
function zamanOf(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** ParticleModel.state(frame, ambient:, teaPhase:) */
function durum(kare, ortam) {
  const zaman = zamanOf(kare), kurulum = kare.ilerleme("setup");
  const seviye = 1 - 0.5 * pencere(kare.ilerleme("half"), 0.15, 0.7);
  const cayPhi = ortam != null ? saatIlerlet(ortam, hizOlcegi(cayiSicakligi(zaman))) : null;

  const kap = (tur, gorunum, tanecikGorunumu) => {
    const liste = tanecikler(tur).map((p) => {
      let m;
      if (ortam != null) {
        const phi = tur === "kuvet" ? ortam : (cayPhi ?? ortamAyarliZaman("cay", ortam, sogumaGecenOf(kare)));
        m = hareket(p, phi, tur === "cay" ? cayiSicakligi(zaman) : KUVET_SICAKLIK);
      } else m = hareket(p, ayarliZaman(p.tur, zaman), p.tur === "cay" ? cayiSicakligi(zaman) : KUVET_SICAKLIK);
      const v = varlik(p, tur === "kuvet" ? seviye : 1);
      const hiz = Math.hypot(m.vx, m.vy);
      return { ...m, hiz, varlik: v, opaklik: tanecikGorunumu * v, okVar: p.okVar, enerjiPayi: v * kinetik(hiz) / TAM_ENERJI };
    });
    return { tur, gorunum, sicaklik: tur === "cay" ? cayiSicakligi(zaman) : KUVET_SICAKLIK, seviye: tur === "kuvet" ? seviye : 1, tanecikler: liste };
  };
  return {
    zaman,
    cay: kap("cay", pencere(kurulum, 0, 0.4), pencere(kurulum, 0.3, 0.7)),
    kuvet: kap("kuvet", pencere(kurulum, 0.1, 0.5), pencere(kurulum, 0.4, 0.8)),
    basliklar: pencere(kurulum, 0.5, 1),
    oklar: pencere(kare.ilerleme("speed"), 0, 0.3), hizNotu: pencere(kare.ilerleme("speed"), 0.2, 0.5),
    sayiNotu: pencere(kare.ilerleme("count"), 0, 0.25), enerjiCubugu: pencere(kare.ilerleme("count"), 0.2, 0.7),
    yariNotu: pencere(kare.ilerleme("half"), 0.7, 1), sogumaNotu: pencere(kare.ilerleme("cool"), 0, 0.3),
  };
}

// ---------- Çizim (ParticleModelView.swift) ----------
const R = {
  ink: tema.yazi, ikincil: tema.ikincil, labUst: tema.ust, labAlt: tema.alt, hiz: tema.soguk,
  cayTanecik: "#B76047", cayOzut: "#F6D5C6", suTanecik: "#477EA3", suSivi: "#D7E8F8",
};
const SATIR = 24, FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MARJ = 10, DIK_MARJ = 4, DUVAR = 3, ARA = 34, KULP = 26, BASLIK_ARA = 6, ALT = 8, SATIR_ARA = 2;
const ETIKET_GEN = 80, CUBUK_ARA = 6, CUBUK_YUK = 14, KOSE = 12;

function yz(ctx, metin, x, y, renk, agirlik, hiza = "center") {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
const genislikOlc = (ctx, m, a) => { ctx.font = `${a} 20px ${FONT}`; return ctx.measureText(m).width; };
function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
/** Swift drawShadedBall: taban renk, kenarda koyulaşma, sol üstte ışık. */
function golgeliTop(ctx, cx, cy, r, renk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}
const sicaklikMetni = (v) => nicelikTR(Math.round(v), "°C", 0);

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt); ctx.fillRect(0, 0, w, h);

  const cayB = genislik("cay"), kuvetB = genislik("kuvet"), kuvetYuk = yukseklik("kuvet");
  const sabitGen = 4 * DUVAR + ARA, satirlarYuk = 3 * SATIR + 2 * SATIR_ARA;
  const sabitYuk = 2 * DIK_MARJ + 2 * SATIR + BASLIK_ARA + 2 * DUVAR + ALT + satirlarYuk;
  const olcek = Math.max(Math.min((w - 2 * MARJ - sabitGen) / (cayB + kuvetB), (h - sabitYuk) / kuvetYuk), 1);
  const icerikGen = (cayB + kuvetB) * olcek + sabitGen;
  const icerikYuk = 2 * SATIR + BASLIK_ARA + kuvetYuk * olcek + 2 * DUVAR + ALT + satirlarYuk;
  const sol = MARJ + (w - 2 * MARJ - icerikGen) / 2, ust = DIK_MARJ + (h - 2 * DIK_MARJ - icerikYuk) / 2;
  const cayX = sol + DUVAR, kuvetX = cayX + cayB * olcek + DUVAR + ARA + DUVAR;
  const icUst = ust + 2 * SATIR + BASLIK_ARA + DUVAR, icAlt = icUst + kuvetYuk * olcek, satirlarUst = icAlt + DUVAR + ALT, icYuk = icAlt - icUst;
  const yaricap = TANECIK_CAPI / 2 * olcek;

  const kaplar = [
    { tur: "cay", d: d.cay, x: cayX, gen: cayB * olcek, renk: R.cayTanecik, sivi: R.cayOzut },
    { tur: "kuvet", d: d.kuvet, x: kuvetX, gen: kuvetB * olcek, renk: R.suTanecik, sivi: R.suSivi },
  ];
  const nokta = (k, x, y) => [k.x + x * olcek, icAlt - y * olcek];

  // Sıvı, gölge
  for (const k of kaplar) {
    const g = yumusat(k.d.gorunum); if (!(g > 0)) continue;
    ctx.save(); ctx.globalAlpha = g;
    yumusakGolge(ctx, k.x + k.gen / 2, icAlt + DUVAR + 2, k.gen + 12, 10, 0.22);
    const suUst = icAlt - k.d.seviye * icYuk;
    ctx.fillStyle = k.sivi; ctx.fillRect(k.x, suUst, k.gen, icAlt - suUst);
    ctx.beginPath(); ctx.moveTo(k.x, suUst); ctx.lineTo(k.x + k.gen, suUst);
    ctx.strokeStyle = alfaRenk(k.renk, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
    if (suUst > icUst) { ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(k.x, icUst, k.gen, suUst - icUst); }
    ctx.restore();
  }
  // Ayrılan yarı
  const yariG = yumusat(d.yariNotu);
  if (yariG > 0) {
    const k = kaplar[1];
    ctx.save(); ctx.globalAlpha = yariG;
    const suUst = icAlt - k.d.seviye * icYuk;
    yuvarlakDikdortgen(ctx, k.x + 2, icUst + 2, k.gen - 4, Math.max(suUst - icUst - 4, 0), 6);
    ctx.strokeStyle = R.ikincil; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    yz(ctx, "ayrılan yarı", k.x + k.gen / 2, (icUst + suUst) / 2, R.ikincil, "500");
    ctx.restore();
  }
  if (!lab?.ciz(ctx, g => {
    for (const k of kaplar) {
      const a = yumusat(k.d.gorunum);
      const x = k.x+k.gen/2;
      const h = k.d.seviye*icYuk;
      g.kutu(x,icAlt-h/2,0,k.gen,h,42,k.tur === "cay" ? 0xf19652 : 0x58bafa,a*.31,.6);
      g.kutu(x,icAlt,0,k.gen+5,5,44,g.celik,a);
      for (const yan of [-1,1]) g.kutu(x+yan*k.gen/2,icAlt-icYuk/2,0,5,icYuk,44,g.celik,a);
      if (k.tur === "cay") {
        const kulp = g.nesne("kulp",k.x+k.gen,icUst+.44*icYuk,-2,.22*icYuk,21,24,g.celik,a);
        kulp.rotation.z = -Math.PI/2;
      }
      k.d.tanecikler.forEach((p,i) => {
        const [cx,cy] = nokta(k,p.x,p.y);
        g.top(cx,cy,10*Math.sin(i*2),yaricap,k.renk,p.opaklik,.55);
      });
    }
  })) {
    // Tanecikler
    for (const k of kaplar) for (const p of k.d.tanecikler) {
      if (!(p.opaklik > 0.01)) continue;
      const [cx, cy] = nokta(k, p.x, p.y);
      if (ortam != null) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(k.x, icAlt - k.d.seviye * icYuk, k.gen, k.d.seviye * icYuk);
        ctx.clip();
        ctx.lineCap = "round";
        for (let i = 1; i <= 4; i++) {
          const dt = i * .018 * olcek;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx - dt * p.vx, cy + dt * p.vy);
          ctx.strokeStyle = alfaRenk(k.renk, .09 * p.opaklik);
          ctx.lineWidth = yaricap * (1.5 - i * .2);
          ctx.stroke();
        }
        ctx.restore();
      }
      golgeliTop(ctx, cx, cy, yaricap, k.renk, p.opaklik);
    }
    // Duvarlar, kulp
    for (const k of kaplar) {
      const g = yumusat(k.d.gorunum); if (!(g > 0)) continue;
      ctx.save(); ctx.globalAlpha = g;
      const x0 = k.x - DUVAR / 2, x1 = k.x + k.gen + DUVAR / 2, yAlt = icAlt + DUVAR / 2, yUst = icUst - DUVAR;
      ctx.beginPath(); ctx.moveTo(x0, yUst); ctx.lineTo(x0, yAlt - KOSE); ctx.quadraticCurveTo(x0, yAlt, x0 + KOSE, yAlt);
      ctx.lineTo(x1 - KOSE, yAlt); ctx.quadraticCurveTo(x1, yAlt, x1, yAlt - KOSE); ctx.lineTo(x1, yUst);
      ctx.strokeStyle = R.ink; ctx.lineWidth = DUVAR; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      if (k.tur === "cay") {
        const y1 = icUst + 0.22 * icYuk, y2 = icUst + 0.66 * icYuk;
        ctx.beginPath(); ctx.moveTo(x1 + DUVAR / 2, y1);
        ctx.bezierCurveTo(x1 + KULP + 4, y1 - 4, x1 + KULP + 4, y2 + 4, x1 + DUVAR / 2, y2);
        ctx.lineWidth = 4; ctx.stroke();
      }
      ctx.restore();
    }
  }
  // Hız okları
  const okG = yumusat(d.oklar);
  if (okG > 0) {
    for (const k of kaplar) for (const p of k.d.tanecikler) {
      if (!(p.okVar && p.opaklik > 0.01) || !(p.hiz > 0)) continue;
      const [cx, cy] = nokta(k, p.x, p.y), ux = p.vx / p.hiz, uy = -p.vy / p.hiz;
      ctx.save(); ctx.globalAlpha = okG * p.opaklik;
      ok(ctx, cx + ux * (yaricap + 1), cy + uy * (yaricap + 1), cx + p.vx * OK_SURESI * olcek, cy - p.vy * OK_SURESI * olcek, { renk: R.hiz, kalinlik: 3 });
      ctx.restore();
    }
  }
  // Adlar ve sıcaklıklar
  const bG = yumusat(d.basliklar);
  if (bG > 0) {
    ctx.save(); ctx.globalAlpha = bG;
    for (const k of kaplar) {
      const mx = k.x + k.gen / 2;
      yz(ctx, k.tur === "cay" ? "Fincanda çay" : "Küvette ılık su", mx, ust + SATIR / 2, R.ink, "700");
      yz(ctx, sicaklikMetni(k.d.sicaklik), mx, ust + SATIR * 1.5, k.renk, "700");
    }
    ctx.restore();
  }
  // Satırlar
  const s1 = satirlarUst + SATIR / 2, s2 = s1 + SATIR + SATIR_ARA, s3 = s2 + SATIR + SATIR_ARA;
  const hizG = yumusat(d.hizNotu), sayiG = yumusat(d.sayiNotu), cubukG = yumusat(d.enerjiCubugu), sogG = yumusat(d.sogumaNotu);
  const satir = (metin, k, y, opaklik) => {
    if (!(opaklik > 0.001)) return;
    const gn = genislikOlc(ctx, metin, "500"), mx = k.x + k.gen / 2, x = Math.min(Math.max(mx, MARJ + gn / 2), w - MARJ - gn / 2);
    ctx.save(); ctx.globalAlpha = opaklik; yz(ctx, metin, x, y, R.ink, "500"); ctx.restore();
  };
  for (const k of kaplar) {
    if (k.tur === "cay") {
      satir("ortalamada hızlı", k, s1, hizG * (1 - sogG)); satir("ısı verir, yavaşlar", k, s1, sogG); satir("az tanecik", k, s2, sayiG);
    } else {
      satir("ortalamada yavaş", k, s1, hizG * (1 - yariG)); satir("ortalama hız aynı", k, s1, yariG);
      satir("çok tanecik", k, s2, sayiG * Math.max(1 - 2 * yariG, 0)); satir("yarısı kadar tanecik", k, s2, Math.max(2 * yariG - 1, 0));
    }
  }
  // Enerji çubukları
  if (cubukG > 0) {
    const tam = kaplar[1].gen - ETIKET_GEN - CUBUK_ARA;
    for (const k of kaplar) {
      ctx.save(); ctx.globalAlpha = cubukG;
      yz(ctx, "iç enerji", k.x, s3, R.ink, "500", "left");
      const bx = k.x + ETIKET_GEN + CUBUK_ARA, by = s3 - CUBUK_YUK / 2;
      let x = bx;
      for (const p of k.d.tanecikler) {
        const gen = p.enerjiPayi * tam * cubukG;
        if (gen > 0.5) { yuvarlakDikdortgen(ctx, x + 0.75, by, Math.max(gen - 1.5, 0.5), CUBUK_YUK, 2); ctx.fillStyle = k.renk; ctx.fill(); }
        x += gen;
      }
      ctx.restore();
      if (k.tur === "cay" && sogG > 0) {
        ctx.save(); ctx.globalAlpha = sogG;
        yuvarlakDikdortgen(ctx, bx, by - 1, CAY_BASLANGIC_PAYI * tam * cubukG, CUBUK_YUK + 2, 3);
        ctx.strokeStyle = R.ikincil; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}

// Sınama için (konsol): ParticleModelTests ile karşılaştırılır.
export const model = { ucgen, ayarliZaman, ortamAyarliZaman, cayiSicakligi, TAM_ENERJI, CAY_BASLANGIC_PAYI, CAY_TANECIKLERI, KUVET_TANECIKLERI, durum };
