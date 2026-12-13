// `loopField` sahnesi (11. sınıf Elektrik, Manyetik Alan; program dışı): akım geçen çembersel telin merkezindeki alan.
// Yalnızca web (Swift karşılığı yok). Solda halkanın önden görünüşü (akım saat yönünün tersi → merkezde alan okuyucuya, ⊙),
// sağda halkayı yandan kesen düzlem: üstte ⊙, altta ⊗ tel kesiti; alan çizgileri halkanın içinden sağa geçer.
// Kesit görünüşü −x tarafından bakılır: sağ = +z (önden bakanın okuyucu yönü), yukarı = +y.
// Görünüş (Enerji ünitesi stili): halka sarımları (önden) ve kesitteki tel parçaları 3B laboratuvarda (elektrik3d.js);
//   alan çizgileri, ⊙/⊗ işaretleri, oklar, sağ el yayları ve yazılar 2B üst katmanda. WebGL yoksa 2B çizilir.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, yuvarlakDikdortgen, sinirla } from "../anim/cizim.js";
import { etema, halkaTel, dikTel } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "loop", duration: 1.4 },
  { name: "section", duration: 1.6 },
  { name: "rightHand", duration: 1.8 },
  { name: "radius", duration: 1.6 },
  { name: "turns", duration: 1.8 },
];

// ---------- Model (saf işlevler) ----------
/** Akım yönü halkada saat yönünün tersi (önden bakışta). Halkanın θ konumundaki akım yönü açısı (matematik) = θ + 90°. */
export function akimYonuAcisi(theta) { return theta + Math.PI / 2; }
/** Kesitte iki tel: üstteki (0, +R) saat yönünün tersi akımda −x yönünde (okuyucuya doğru, −x tarafından bakan için ⊙),
 *  alttaki (0, −R) +x yönünde (içe, ⊗). İşaret: +1 = ⊙, −1 = ⊗. */
export function telIsareti(ust) { return ust ? 1 : -1; }
/** İki telin (±R) bir noktadaki alanı (2B, birimsiz): her tel B = s·(−dy, dx)/r². s=+1 ⊙ → saat yönünün tersi. */
export function kesitAlani(px, py, R) {
  let bx = 0, by = 0;
  for (const [ty, s] of [[R, 1], [-R, -1]]) {
    const dx = px, dy = py - ty, r2 = dx * dx + dy * dy;
    bx += s * -dy / r2; by += s * dx / r2;
  }
  return [bx, by];
}
/** Merkezdeki alan oranı (taban = 1 sarım, taban yarıçap): B ∝ N / r. */
export function merkezAlan(N, yaricap, tabanYaricap = 1) { return N * tabanYaricap / yaricap; }

/** Sahne durumu: halka yarıçapı (kesit R, önden r), sarım sayısı, alan oranı. */
export function durum(kare) {
  const yar = yumusat(kare.ilerleme("radius"));
  const donus = kare.ilerleme("turns");
  const geri = yumusat(pencere(donus, 0, 0.3)), sar = yumusat(pencere(donus, 0.3, 0.8));
  // yarıçap oranı: 1 → 1/2 (radius evresi) → 1 (turns evresinin başında) ; sarım 1 → 3
  const yaricapOrani = kare.basladi("turns") ? 0.5 + 0.5 * geri : 1 - 0.5 * yar;
  const N = 1 + 2 * sar;
  return { yaricapOrani, N, alan: merkezAlan(N, yaricapOrani), sarGeri: geri };
}

// ---------- Çizim ----------
const MOR = etema.alan, TURUNCU = etema.akim, TURUNCU_YAZI = etema.akimYazi, INK = etema.yazi, YESIL = etema.yesil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const LCX = 148, LCY = 210, LR = 86;   // sol panel: halka merkezi, taban yarıçap
const SCX = 440, SCY = 210, SR = 62;   // sağ panel: eksen ortası, taban R
const PANEL = { x: 296, y: 62, w: 281, h: 262 };

function uc(ctx, x, y, aciMat, boy = 12, renk = MOR) {
  const dx = Math.cos(aciMat), dy = -Math.sin(aciMat);
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function noktaIsareti(ctx, x, y, r, tur, renk = INK, alfa = 1) { // tur +1 ⊙, −1 ⊗
  ctx.save(); ctx.globalAlpha *= alfa;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.22); ctx.strokeStyle = renk; ctx.stroke();
  ctx.fillStyle = renk; ctx.strokeStyle = renk; ctx.lineCap = "round";
  if (tur > 0) { ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, 7); ctx.fill(); }
  else { const k = r * 0.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.stroke(); }
  ctx.restore();
}

/** Apollonius dairesi: λ = r_üst/r_alt; üst tel etrafında merkez y = R(1+λ²)/(1−λ²), yarıçap 2λR/(1−λ²) (y yukarı, eksenden). */
export function alanDairesi(lambda, R) {
  const p = 1 - lambda * lambda;
  return { cy: R * (1 + lambda * lambda) / p, rad: 2 * lambda * R / p };
}

/** Halka sarımları (önden): N sarım, aralarında 9 px; [{ rr, a }]. */
function sarimlar(r, olcek, N) {
  const liste = [];
  for (let k = 0; k < 3; k++) { const a = k === 0 ? 1 : sinirla(N - k, 0, 1); if (a > 0.01) liste.push({ rr: r - k * 9 * Math.min(1, olcek * 1.2), a }); }
  return liste;
}
/** Kesitteki teller: [{ y, isr, a }] (isr +1 üst ⊙, −1 alt ⊗). */
function kesitTelleri(R, N) {
  const liste = [];
  for (let k = 0; k < 3; k++) {
    const a = k === 0 ? 1 : sinirla(N - k, 0, 1); if (a < 0.01) continue;
    const dy = k === 0 ? 0 : k === 1 ? -20 : 20;
    for (const isr of [1, -1]) liste.push({ y: SCY - isr * (R + dy), isr, a });
  }
  return liste;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  const kes = yumusat(kare.ilerleme("section")), el = yumusat(kare.ilerleme("rightHand"));
  const olcek = d.yaricapOrani;
  const N = d.N;
  const r = LR * olcek, R = SR * olcek;
  const halkalar = sarimlar(r, olcek, N), teller = kesitTelleri(R, N);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const panelZemin = () => {
    ctx.save(); ctx.globalAlpha = kes;
    yuvarlakDikdortgen(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 10); ctx.fillStyle = "rgba(251,250,244,0.9)"; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.stroke();
    ctx.restore();
  };
  // kesit paneli zemini 3B tellerin arkasında kalsın diye önce çizilir
  const panelOnce = !!lab && kes > 0.01;
  if (panelOnce) panelZemin();

  // 3B: önden halka sarımları (bakır) ve kesitte sayfaya dik tel parçaları
  const boyutlu = lab?.ciz(ctx, g => {
    for (const s of halkalar) halkaTel(g, LCX, LCY, s.rr, { tel: 3.6, a: s.a });
    if (kes > 0.01) for (const t of teller) dikTel(g, SCX, t.y, { r: N > 1.2 ? 10 : 12.5, z0: -14, z1: 3, a: t.a * kes });
  });

  // ---- Sol panel: önden görünüş ----
  yazi(ctx, "Önden görünüş", 16, 26, { kalin: true, taban: "middle" });
  // dış ⊗ (geri dönen alan) ve iç ⊙ (alan okuyucuya)
  if (kes > 0.01) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) noktaIsareti(ctx, LCX + sx * 112, LCY + sy * 112, 9, -1, alfaRenk(MOR, 0.7), kes * 0.8);
  ctx.save();
  // halka(lar) (2B yedek)
  if (!boyutlu) {
    ctx.lineWidth = 6; ctx.strokeStyle = INK;
    for (const s of halkalar) { ctx.globalAlpha = s.a; ctx.beginPath(); ctx.arc(LCX, LCY, s.rr, 0, 2 * Math.PI); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  // akım okları (saat yönünün tersi), dış sarım üstünde
  for (const a of [20, 140, 260]) { const th = a * Math.PI / 180; uc(ctx, LCX + r * Math.cos(th), LCY - r * Math.sin(th), akimYonuAcisi(th), 20, YESIL); }
  ctx.restore();
  // merkezdeki alan: küçük ⊙ halkası + büyük ⊙ (boyu alanla büyür)
  const kucukYar = r * 0.68;
  for (let k = 0; k < 6; k++) { const th = k * Math.PI / 3 + 0.3; noktaIsareti(ctx, LCX + kucukYar * Math.cos(th), LCY - kucukYar * Math.sin(th), 5, 1, alfaRenk(MOR, 0.75), 0.9); }
  const buyuk = 12 * d.alan; // alan oranı 1 : 2 : 3
  noktaIsareti(ctx, LCX, LCY, Math.min(buyuk, 40), 1, MOR);

  // ---- Sağ panel: kesit ----
  if (kes > 0.01) {
    if (!panelOnce) panelZemin();
    ctx.save(); ctx.globalAlpha = kes;
    yazi(ctx, "Kesit (yandan)", 308, 26, { kalin: true, taban: "middle" });
    ctx.save();
    ctx.beginPath(); ctx.rect(PANEL.x + 2, PANEL.y + 2, PANEL.w - 4, PANEL.h - 4); ctx.clip();
    const lambdalar = [0.3, 0.5, 0.7];
    ctx.strokeStyle = MOR; ctx.lineWidth = 3;
    for (const lam of lambdalar) {
      const { cy, rad } = alanDairesi(lam, Math.max(R, 30));
      for (const isr of [1, -1]) {
        const yy = SCY - isr * cy;
        ctx.beginPath(); ctx.arc(SCX, yy, rad, 0, 2 * Math.PI); ctx.stroke();
        // yön okları: üst telde saat yönünün tersi (eksene en yakın nokta → sağa); alt telde saat yönü (→ yine sağa)
        const yak = SCY - isr * (cy - rad); // eksene en yakın nokta, alan sağa
        uc(ctx, SCX, yak, 0, 15);
        uc(ctx, SCX, SCY - isr * (cy + rad), Math.PI, 15); // en uzak nokta: sola (dönüş)
      }
    }
    // eksen: alan ortada sağa (büyük ok, boyu alanla)
    const bo = Math.min(40 * d.alan, 150);
    okCiz(ctx, SCX - bo / 2, SCY, SCX + bo / 2, SCY, { renk: MOR, kalinlik: 7 });
    ctx.restore();
    // teller (3B'de bakır tel parçasının üst yüzüne işaret)
    for (const t of teller) noktaIsareti(ctx, SCX, t.y, N > 1.2 ? (boyutlu ? 7.5 : 9) : (boyutlu ? 9.5 : 11), t.isr, INK, t.a);
    yazi(ctx, "B", SCX + 62, SCY - 16, { kalin: true, taban: "middle", renk: MOR });
    ctx.restore();
  }

  // ---- Sağ el kuralı ----
  if (el > 0.01 && !kare.basladi("radius") || el > 0.01 && kare.ilerleme("radius") < 1 && kare.basladi("radius")) {
    ctx.save(); ctx.globalAlpha = el * (1 - yumusat(kare.ilerleme("radius")));
    // dört parmak: halkanın dışında, akım yönünde kıvrılan turuncu yaylar
    ctx.strokeStyle = TURUNCU; ctx.lineWidth = 7; ctx.lineCap = "round";
    const rr = LR + 22;
    for (const a0 of [20, 140, 260]) {
      const bas = (a0 + 20) * Math.PI / 180, son = (a0 + 90) * Math.PI / 180;
      ctx.beginPath(); ctx.arc(LCX, LCY, rr, -son, -bas); ctx.stroke(); // matematik açıları, ters yönde ekrana
      uc(ctx, LCX + rr * Math.cos(son), LCY - rr * Math.sin(son), son + Math.PI / 2, 20, TURUNCU);
    }
    yazi(ctx, "dört parmak: akım", LCX, 334, { kalin: true, hiza: "center", taban: "middle", renk: TURUNCU_YAZI });
    yazi(ctx, "başparmak: alan", LCX, 360, { kalin: true, hiza: "center", taban: "middle", renk: MOR });
    ctx.restore();
  }
  ctx.restore();
}

export const model = { durum, akimYonuAcisi, kesitAlani, merkezAlan, alanDairesi };
