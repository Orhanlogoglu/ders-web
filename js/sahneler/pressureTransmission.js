// `pressureTransmission` sahnesi (9. sınıf Akışkanlar, "Sıvılarda Basınç": Pascal ilkesi, küre kap, fışkıran su, iki pistonlu düzenek).
// Swift: FizikKit/.../Animations/PressureTransmission.swift (model) + FizikDers/.../Views/Animations/PressureTransmissionView.swift (çizim).
// Birebir taşıma: tasarım birimi 585×395'te 1 piksel; u = 1 (sahne ortalanır).
import { RENK, yumusat, sinirla, yuvarlakDikdortgen, dikeyGrad, ok, alfaRenk, yazi, sayiTR as sayiGrupluTR } from "../anim/cizim.js";

// Swift TRFormat: 4 basamaklı tam kısım gruplanmaz, 5+ basamak gruplanır ("20 000"). cizim.js sayiTR 1 000 verir.
const sayiTR = (v, o = 2) => sayiGrupluTR(v, o).replace(/^(−?\d) (\d{3})(?=,|$)/, "$1$2");
const nicelikTR = (v, birim, o = 2) => `${sayiTR(v, o)} ${birim}`;

// ---------- Model (PressureTransmission.swift) ----------
const KUCUK_ALAN = 5, BUYUK_ALAN = 20, TEMEL_KUVVET = 10, IKI_KAT_KUVVET = 20, KUCUK_YOL = 2;
const basincHesapla = (kuvvet, alanCM2) => kuvvet / (alanCM2 / 10000);
const kuvvetHesapla = (basinc, alanCM2) => basinc * alanCM2 / 10000;
const G = {
  W: 585, H: 395, merkezX: 292, merkezY: 206, yaricap: 88, boyunYari: 14, pistonAlt: 98,
  delikAcilari: [90, 135, 180, 225, 270], duvarAcilari: [45, 315],
  okPa: 0.0014, kuvvetOkN: 2.5, okKalinlik: 3, fiskirmaOlcek: 11.5, tutamakUst: 56,
  solTup: { left: 90, right: 170 }, sagTup: { left: 290, right: 450 }, tupUst: 130, kanalUst: 272, taban: 332, seviye: 176, cmBasina: 12, plakaKalinlik: 12, kolUzunluk: 28,
};
const fiskirmaUzunlugu = (basinc) => G.fiskirmaOlcek * Math.sqrt(Math.max(basinc, 0) / 1000);
const basincOkUzunlugu = (basinc) => Math.max(basinc, 0) * G.okPa;
const kuvvetOkUzunlugu = (kuvvet) => Math.max(kuvvet, 0) * G.kuvvetOkN;
const pencere = (p, bas, son) => (son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0));

/** PressureTransmission.state(frame, ambient:) */
function durum(kare, ortam) {
  const sure = (ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;
  const zaman = (() => { let t = 0; kare.fazlar.forEach((p, i) => { if (i < kare.indeks) t += p.duration; }); if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration; return t; })();
  const tc = kare.ilerleme("closed") * sure("closed"), tp = kare.ilerleme("push") * sure("push"), tj = kare.ilerleme("jets") * sure("jets"), tt = kare.ilerleme("twoPistons") * sure("twoPistons");
  const jetsP = kare.ilerleme("jets");
  const kuvvet = TEMEL_KUVVET * pencere(tp, 0.6, 2.6) + (IKI_KAT_KUVVET - TEMEL_KUVVET) * pencere(tj, 2.8, 4.4);
  const basinc = basincHesapla(kuvvet, KUCUK_ALAN);
  const tipalar = jetsP > 0 ? 1 - pencere(tj, 0, 0.4) : 1;
  const buyume = pencere(tj, 0.4, 1.6);
  const hidroKuvvet = TEMEL_KUVVET * pencere(tt, 1.2, 2.4), hidroBasinc = basincHesapla(hidroKuvvet, KUCUK_ALAN);
  const inis = KUCUK_YOL * pencere(tt, 3.0, 5.4);
  return {
    time: zaman, intro: pencere(tc, 0, 1.2), labels: pencere(tc, 1.2, 2.2), sphere: 1 - pencere(tt, 0, 0.5),
    force: kuvvet, pressure: basinc, plugs: tipalar, jetLength: fiskirmaUzunlugu(basinc) * buyume,
    hydraulic: pencere(tt, 0.5, 1.1), hydroForce: hidroKuvvet, hydroPressure: hidroBasinc,
    largeForce: kuvvetHesapla(hidroBasinc, BUYUK_ALAN), smallDrop: inis, largeRise: inis * KUCUK_ALAN / BUYUK_ALAN,
    flow: ortam ?? zaman,
  };
}

// ---------- Çizim (PressureTransmissionView.swift) ----------
const C = { suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2", damla: "#8FC0EC", mantar: "#C9A06A", mantarKenar: "#7A5A33" };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function katman(ctx, opaklik, cizici) {
  const a = yumusat(opaklik);
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= a; cizici(); ctx.restore();
}
function cokgen(ctx, n, kapali = false) { ctx.beginPath(); n.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (kapali) ctx.closePath(); }
const kure = (aci, r) => { const a = aci * Math.PI / 180; return [G.merkezX + r * Math.sin(a), G.merkezY - r * Math.cos(a)]; };
const kuvvetOku = (ctx, x0, y0, x1, y1, kalinlik) => ok(ctx, x0, y0, x1, y1, { renk: RENK.kuvvet, kalinlik });
/** "F = 10 N": simge italik, gerisi düz. oran: 0 sol, 0,5 orta, 1 sağ hiza. */
function nicelik(ctx, simge, geri, x, y, oran, renk) {
  const f = (i) => { ctx.font = `${i ? "italic " : ""}bold 20px ${FONT}`; };
  f(true); const w1 = ctx.measureText(simge).width; f(false); const w2 = ctx.measureText(geri).width;
  const sol = x - (w1 + w2) * oran;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  f(true); ctx.fillText(simge, sol, y); f(false); ctx.fillText(geri, sol + w1, y);
}
const basincYazisi = (kuvvet) => nicelikTR(Math.round(kuvvet) * 2000, "Pa", 0);
function celikKutu(ctx, x, y, w, h, kenar = 2.2, tam = false) {
  yuvarlakDikdortgen(ctx, x, y, w, h, 2);
  ctx.fillStyle = tam ? RENK.celikUst : dikeyGrad(ctx, y, y + h, RENK.celikUst, RENK.celikAlt); ctx.fill();
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = kenar; ctx.lineJoin = "round"; ctx.stroke();
}

function fiskirmaCiz(ctx, d) {
  const uz = d.jetLength;
  if (!(uz > 2)) return;
  const dolu = uz * 0.55;
  for (const aci of G.delikAcilari) {
    const nokta = (m) => kure(aci, G.yaricap + m);
    cokgen(ctx, [nokta(-2), nokta(dolu)]); ctx.lineCap = "round";
    ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 8.5; ctx.stroke();
    cokgen(ctx, [nokta(-2), nokta(dolu)]); ctx.strokeStyle = C.suAlt; ctx.lineWidth = 5; ctx.stroke();
    const aralik = 13, faz = -d.flow * 52;
    ctx.save(); ctx.setLineDash([0.1, aralik]); ctx.lineDashOffset = faz;
    cokgen(ctx, [nokta(dolu), nokta(uz)]); ctx.strokeStyle = C.suCizgi; ctx.lineWidth = 8.5; ctx.stroke();
    cokgen(ctx, [nokta(dolu), nokta(uz)]); ctx.strokeStyle = C.damla; ctx.lineWidth = 5; ctx.stroke();
    ctx.restore();
  }
}

function kureBasincOklari(ctx, basinc) {
  const uz = basincOkUzunlugu(basinc);
  if (!(uz > 8)) return;
  for (const aci of [...G.delikAcilari, ...G.duvarAcilari]) {
    const uc = kure(aci, G.yaricap - 3), kuyruk = kure(aci, G.yaricap - 3 - uz);
    kuvvetOku(ctx, kuyruk[0], kuyruk[1], uc[0], uc[1], G.okKalinlik);
  }
  kuvvetOku(ctx, G.merkezX, G.pistonAlt + 3 + uz, G.merkezX, G.pistonAlt + 3, G.okKalinlik);
}

function kurePistonCiz(ctx, d) {
  const cx = G.merkezX;
  celikKutu(ctx, cx - 4, 66, 8, 21);
  celikKutu(ctx, cx - 13, 86, 26, 12);
  celikKutu(ctx, cx - 28, 58, 56, 8);
  const uz = kuvvetOkUzunlugu(d.force);
  if (uz > 6) kuvvetOku(ctx, cx, G.tutamakUst - uz, cx, G.tutamakUst, 4);
}

function kureCiz(ctx, d) {
  const boyun = G.boyunYari, kenarY = 74;
  const birlesY = G.merkezY - Math.sqrt(G.yaricap * G.yaricap - boyun * boyun), birlesAci = Math.asin(boyun / G.yaricap) * 180 / Math.PI;
  const dis = [[G.merkezX - boyun, kenarY], [G.merkezX - boyun, birlesY]];
  for (let aci = 360 - birlesAci; aci > birlesAci; aci -= 3) dis.push(kure(aci, G.yaricap));
  dis.push(kure(birlesAci, G.yaricap), [G.merkezX + boyun, birlesY], [G.merkezX + boyun, kenarY]);
  const su = dis.slice(); su[0] = [G.merkezX - boyun, G.pistonAlt]; su[su.length - 1] = [G.merkezX + boyun, G.pistonAlt];
  fiskirmaCiz(ctx, d);
  cokgen(ctx, su, true); ctx.fillStyle = dikeyGrad(ctx, G.pistonAlt, G.merkezY + G.yaricap, C.suUst, C.suAlt); ctx.fill();
  kureBasincOklari(ctx, d.pressure);
  cokgen(ctx, dis); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  for (const aci of G.delikAcilari) {
    const m = kure(aci, G.yaricap), a = aci * Math.PI / 180;
    const nor = [Math.sin(a), -Math.cos(a)], teg = [-nor[1], nor[0]];
    const at = (boyuna, disa) => [m[0] + teg[0] * boyuna + nor[0] * disa, m[1] + teg[1] * boyuna + nor[1] * disa];
    cokgen(ctx, [at(-5, -4), at(5, -4), at(5, 4), at(-5, 4)], true); ctx.fillStyle = C.suAlt; ctx.fill();
    if (d.plugs > 0.003) {
      ctx.save(); ctx.globalAlpha *= d.plugs;
      const pop = (1 - d.plugs) * 16;
      cokgen(ctx, [at(-7, pop - 6), at(7, pop - 6), at(6, pop + 9), at(-6, pop + 9)], true);
      ctx.fillStyle = C.mantar; ctx.fill(); ctx.strokeStyle = C.mantarKenar; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
      ctx.restore();
    }
  }
  kurePistonCiz(ctx, d);
  katman(ctx, d.labels, () => {
    yazi(ctx, "piston", 334, 92, { boyut: 20, kalin: true, renk: RENK.ink, hiza: "left", taban: "middle" });
    yazi(ctx, "su", G.merkezX, G.merkezY, { boyut: 20, kalin: true, renk: RENK.ink, hiza: "center", taban: "middle" });
  });
  const okunan = sinirla(d.force / 2);
  if (okunan > 0.003) {
    ctx.save(); ctx.globalAlpha *= okunan;
    nicelik(ctx, "F", " = " + nicelikTR(Math.round(d.force), "N", 0), 318, 22, 0, RENK.kuvvet);
    nicelik(ctx, "P", " = " + basincYazisi(d.force), 250, 96, 1, RENK.kuvvet);
    ctx.restore();
  }
}

function hidrolikCiz(ctx, d) {
  const sol = G.solTup, sag = G.sagTup;
  const dusus = d.smallDrop * G.cmBasina, yukselis = d.largeRise * G.cmBasina, ySol = G.seviye + dusus, ySag = G.seviye - yukselis;
  ctx.beginPath(); ctx.rect(sol.left, ySol, sol.right - sol.left, G.taban - ySol); ctx.rect(sol.left, G.kanalUst, sag.right - sol.left, G.taban - G.kanalUst);
  ctx.rect(sag.left, ySag, sag.right - sag.left, G.taban - ySag);
  ctx.fillStyle = dikeyGrad(ctx, G.seviye, G.taban, C.suUst, C.suAlt); ctx.fill();
  const uz = basincOkUzunlugu(d.hydroPressure), kal = G.okKalinlik;
  if (uz > 8) {
    for (const x of [115, 145]) kuvvetOku(ctx, x, ySol + 3 + uz, x, ySol + 3, kal);
    for (const x of [316, 352, 388, 424]) kuvvetOku(ctx, x, ySag + 3 + uz, x, ySag + 3, kal);
    for (const x of [120, 420]) kuvvetOku(ctx, x, G.taban - 3 - uz, x, G.taban - 3, kal);
    kuvvetOku(ctx, sol.left + 3 + uz, 250, sol.left + 3, 250, kal);
    kuvvetOku(ctx, sag.right - 3 - uz, 250, sag.right - 3, 250, kal);
  }
  cokgen(ctx, [[sol.left, G.tupUst], [sol.left, G.taban], [sag.right, G.taban], [sag.right, G.tupUst]]);
  ctx.strokeStyle = RENK.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  cokgen(ctx, [[sol.right, G.tupUst], [sol.right, G.kanalUst], [sag.left, G.kanalUst], [sag.left, G.tupUst]]); ctx.stroke();
  const piston = (x1, x2, alt) => {
    const px = x1 + 3, pw = x2 - x1 - 6, py = alt - G.plakaKalinlik;
    celikKutu(ctx, px, py, pw, G.plakaKalinlik);
    ctx.beginPath(); ctx.ellipse(px + pw / 2, py - 3 + 3, pw / 2, 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = RENK.celikUst; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 1.8; ctx.stroke();
  };
  piston(sol.left, sol.right, ySol); piston(sag.left, sag.right, ySag);
  const solMerkez = (sol.left + sol.right) / 2, plakaUst = ySol - G.plakaKalinlik, tutamakY = plakaUst - G.kolUzunluk;
  celikKutu(ctx, solMerkez - 4, tutamakY, 8, plakaUst - 3 - tutamakY, 2.2, true);
  celikKutu(ctx, solMerkez - 28, tutamakY - 8, 56, 8, 2.2, true);
  const k1 = kuvvetOkUzunlugu(d.hydroForce);
  if (k1 > 6) kuvvetOku(ctx, solMerkez, tutamakY - 8 - k1, solMerkez, tutamakY - 8, 4);
  const sagMerkez = (sag.left + sag.right) / 2, k2 = kuvvetOkUzunlugu(d.largeForce);
  if (k2 > 6) kuvvetOku(ctx, sagMerkez, ySag - G.plakaKalinlik - 5, sagMerkez, ySag - G.plakaKalinlik - 5 - k2, 4);
  const okunan = sinirla(d.hydroForce / 2);
  if (okunan > 0.003) {
    ctx.save(); ctx.globalAlpha *= okunan;
    nicelik(ctx, "F", "₁ = " + nicelikTR(Math.round(d.hydroForce), "N", 0), 150, 108, 0, RENK.kuvvet);
    nicelik(ctx, "F", "₂ = " + nicelikTR(Math.round(d.largeForce), "N", 0), 392, 70, 0, RENK.kuvvet);
    nicelik(ctx, "P", " = " + basincYazisi(d.hydroForce), 270, 302, 0.5, RENK.ink);
    ctx.restore();
  }
  nicelik(ctx, "A", "₁ = " + nicelikTR(KUCUK_ALAN, "cm²", 0), 130, 360, 0.5, RENK.ink);
  nicelik(ctx, "A", "₂ = " + nicelikTR(BUYUK_ALAN, "cm²", 0), 370, 360, 0.5, RENK.ink);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam), u = Math.min(w / G.W, h / G.H);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, RENK.labUst, RENK.labAlt); ctx.fillRect(0, 0, w, h);
  ctx.translate((w - G.W * u) / 2, (h - G.H * u) / 2); ctx.scale(u, u);
  katman(ctx, yumusat(d.intro) * yumusat(d.sphere), () => kureCiz(ctx, d));
  katman(ctx, d.hydraulic, () => hidrolikCiz(ctx, d));
  ctx.restore();
}

export const model = { basincHesapla, kuvvetHesapla, fiskirmaUzunlugu, durum };
