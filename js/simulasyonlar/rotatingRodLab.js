// Dönen iletken çubuk: bir ucundan ve ortasından dönerken emk (11. sınıf, İndüksiyon akımı; PROGRAM DIŞI). Yalnızca web (Swift yok).
// Serbest mod burada; Deney modu deney/deneyler/rotatingRodLab.js ve aynı çizimi kullanır.
// Düzenek: ℓ boyundaki iletken çubuk, düzgün B'ye (sayfaya dik) dik bir düzlemde sabit ω ile döner; eksen (O) ya çubuğun bir ucundadır ya da ortasındadır.
// Fizik: eksenden r uzaklıktaki noktanın hızı v = ω·r (çubuğa dik). Her noktada E = v·B → dε = B·ω·r·dr.
//   Eksen ile uç arası (uzaklık a):  ε = ∫₀ᵃ B·ω·r dr = ½·B·ω·a²  (a = ℓ bir uçtan döner; a = ℓ/2 ortadan döner)  [Lenz yolu: ε = B·dA/dt, dA/dt = ½·a²·ω].
//   Bir ucundan dönen çubuk: eksen–serbest uç arası ε = ½·B·ω·ℓ².
//   Ortasından dönen çubuk: merkez–uç arası ε = ½·B·ω·(ℓ/2)² = ⅛·B·ω·ℓ²; iki uç aynı kutupta olduğundan UÇLAR ARASI potansiyel farkı 0.
// Kutup (x sağa, y yukarı, B ⊗ = −z, çubuk saat yönünün tersine): sağdaki noktada v = +ŷ, v×B = ŷ×(−ẑ) = −x̂ → + yük içe (merkeze) itilir;
//   dış uç (−), merkez/eksen (+). Genel: dış uç eksiyse (B ⊗ ve saat yönünün tersi) ⇔ (B işareti)·(dönüş işareti) > 0; biri ters ise kutuplar yer değiştirir.
// Sayı örneği (varsayılan: B = 0,5 T, ℓ = 0,6 m, f = 2 dev/s → ω = 12,566 rad/s): bir uçtan ε = 0,5·0,5·12,566·0,36 = 1,131 V; ortadan merkez–uç 0,283 V, uçlar arası 0.
// Görünüş (Enerji ünitesi stili): çubuk ve eksen 3B laboratuvarda (elektrik3d.js; serbest modda durum.lab); alan işaretleri, yükler, oklar, etiketler 2B.
//   Dönme yavaşlatılmıştır (ekranda 0,2·f dev/s); okumalar gerçek f'ye göredir.
import { zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
import { YAZI, sinir, vektor, zemin, olcer, etiket, govde, alanIzgarasi } from "./induksiyonOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const VARSAYILAN = { B: 0.5, l: 0.6, f: 2, mod: 0, yonB: 0, yonW: 0 };
export const ARALIK = { B: [0.2, 1], l: [0.4, 1], f: [0.5, 5] };
export const omega = (f) => 2 * Math.PI * f;
/** Eksenden a uzaklıktaki uç ile eksen arası emk (V): ½·B·ω·a². */
export const emkYari = (B, w, a) => 0.5 * B * w * a * a;
/** mod 0: bir ucundan, 1: ortasından. Döner: { oU: eksen–uç, uU: uçlar arası } (V). */
export function emkler(mod, B, w, l) {
  return mod === 0 ? { oU: emkYari(B, w, l), uU: emkYari(B, w, l) } : { oU: emkYari(B, w, l / 2), uU: 0 };
}

export function kur(d) {
  const s = {
    B: sinir(d.B, ARALIK.B, VARSAYILAN.B), l: sinir(d.l, ARALIK.l, VARSAYILAN.l), f: sinir(d.f, ARALIK.f, VARSAYILAN.f),
    mod: d.mod === 1 ? 1 : 0, sB: d.yonB === 1 ? -1 : 1, sw: d.yonW === 1 ? -1 : 1,
  };
  s.w = omega(s.f); Object.assign(s, emkler(s.mod, s.B, s.w, s.l));
  s.disEksi = s.sB * s.sw > 0;                      // dış uçlar (−), eksen/merkez (+)
  s.vUc = s.w * (s.mod === 0 ? s.l : s.l / 2);      // en uzak noktanın hızı (m/s)
  return s;
}

export const ayarlar = [
  { id: "mod", ad: "Dönme ekseni", tur: "secim", secenekler: ["bir ucundan", "ortasından"], varsayilan: 0 },
  { id: "B", ad: "Manyetik alan *B*", min: 0.2, max: 1, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1 },
  { id: "l", ad: "Çubuğun boyu ℓ", min: 0.4, max: 1, adim: 0.1, varsayilan: 0.6, birim: "m", ondalik: 1 },
  { id: "f", ad: "Dönme sıklığı *f*", min: 0.5, max: 5, adim: 0.5, varsayilan: 2, birim: "dev/s", ondalik: 1 },
  { id: "yonB", ad: "Manyetik alan yönü", tur: "secim", secenekler: ["içe (⊗)", "dışa (⊙)"], varsayilan: 0 },
  { id: "yonW", ad: "Dönüş yönü", tur: "secim", secenekler: ["saat yönünün tersi", "saat yönü"], varsayilan: 0 },
];
export const zamanli = true;
export const formuller = [
  "*v* = *ω*·*r*,   *ω* = 2π*f*",
  "Bir ucundan dönen çubuk: *ε* = ½·*B*·*ω*·ℓ²",
  "Ortasından dönen: merkez–uç *ε* = ½·*B*·*ω*·(ℓ/2)² = ⅛·*B*·*ω*·ℓ²",
  "Ortasından dönen çubukta uçlar arası potansiyel farkı 0",
  "*ε* = *B*·ΔA/Δt: çubuğun taradığı alan değişir.",
];

export function okumalar(deger) {
  const s = kur(deger);
  const bir = s.mod === 0;
  return [
    { ad: "Açısal hız *ω* = 2π*f*", deger: sayiTR(s.w, 2), birim: "rad/s" },
    { ad: bir ? "Eksen–serbest uç *ε* = ½·*B*·*ω*·ℓ²" : "Merkez–uç *ε* = ½·*B*·*ω*·(ℓ/2)²", deger: sayiTR(s.oU, 3), birim: "V" },
    { ad: "Uçlar arası potansiyel farkı", deger: sayiTR(s.uU, 3), birim: "V" },
    { ad: "Uç noktanın hızı", deger: sayiTR(s.vUc, 2), birim: "m/s" },
    { ad: "Dış uç(lar)ın kutbu", deger: s.disEksi ? "eksi (−)" : "artı (+)", birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${nicelikTR(s.l, "m", 1)} boyundaki çubuk ${s.sB > 0 ? "sayfaya giren" : "sayfadan çıkan"} ${nicelikTR(s.B, "T", 1)} alanda ${nicelikTR(s.f, "dev/s", 1)} ile ${s.mod === 0 ? "bir ucundan" : "ortasından"} dönüyor; eksenle uç arası ${nicelikTR(s.oU, "V", 3)}, uçlar arası ${nicelikTR(s.uU, "V", 3)}`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, HIZ = etema.hiz, INK = etema.yazi, SOLUK = etema.ikincil;
export const CX = 236, CY = 190, GORSEL = 0.2;      // eksen; ekrandaki dönme yavaşlatması
/** Çubuğun ekran uzunluğu (px): ℓ = 0,4…1,0 m → 80…140 px (ölçekli değil; boy karşılaştırması için yaklaşık orantılı). */
export const cubukPx = (l) => 40 + 100 * l;
/** Ekranda dönme açısı (rad, saat yönünün tersi +). t: sn. */
export const aciOf = (f, sw, t) => sw * 2 * Math.PI * f * GORSEL * t;

/** g: model + { theta (rad), ana, alt, anaRenk, vurgu, lab }. */
export function cizSahne(ctx, w, h, g) {
  const lp = cubukPx(g.l), bir = g.mod === 0, th = g.theta ?? 0;
  const ca = Math.cos(th), sa = -Math.sin(th);                       // ekranda (y aşağı) birim vektör
  const a0 = bir ? 0 : -lp / 2, a1 = bir ? lp : lp / 2;              // eksenden çubuğun iki ucu (işaretli uzaklık)
  const P = (a) => [CX + a * ca, CY + a * sa];
  const [x0, y0] = P(a0), [x1, y1] = P(a1);
  ctx.save();
  zemin(ctx, w, h);
  yuvarlakDikdortgen(ctx, 14, 52, w - 28, 276, 12);
  ctx.fillStyle = alfaRenk(MOR, 0.06); ctx.fill(); ctx.strokeStyle = alfaRenk(MOR, 0.3); ctx.lineWidth = 1.5; ctx.stroke();
  alanIzgarasi(ctx, 44, 74, w - 44, 316, 11, 4, g.sB, { atla: (x, y) => Math.hypot(x - CX, y - CY) < lp + 14 || (x > 405 && y > 105 && y < 220) });
  // taranan alan (kama): son 55°
  const Rk = Math.max(Math.abs(a0), Math.abs(a1)), geri = -g.sw * 0.95;   // kama: çubuğun geride bıraktığı son ~55°
  ctx.fillStyle = alfaRenk(etema.akim, 0.12);
  for (const [k, r] of bir ? [[0, lp]] : [[0, lp / 2], [Math.PI, lp / 2]]) {
    ctx.beginPath(); ctx.moveTo(CX, CY);
    ctx.arc(CX, CY, r, -(th + k), -(th + k) - geri, g.sw < 0);   // ekran açısı = −(matematik açısı); geri taraf çubuğun arkasıdır
    ctx.closePath(); ctx.fill();
  }
  // yörünge çemberi
  ctx.strokeStyle = alfaRenk(SOLUK, 0.45); ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.arc(CX, CY, Rk, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  govde(ctx, g.lab, (l) => {
    l.boru(x0, y0, x1, y1, 4, 5.5, R3.bakir, 1, 0.8);
    l.sil(CX, CY, 6, 9, 14, R3.koyu, 1, 0.5).rotation.x = Math.PI / 2;
  }, () => {
    ctx.lineCap = "round"; ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = "#8A4F1F"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.fillStyle = "#47546A"; ctx.beginPath(); ctx.arc(CX, CY, 9, 0, 7); ctx.fill();
  });
  // yük işaretleri: dış uç(lar) eksi ya da artı, eksen/merkez karşıt
  const dis = g.disEksi, rDis = dis ? "−" : "+", rIc = dis ? "+" : "−", cDis = dis ? etema.guney : etema.kuzey, cIc = dis ? etema.kuzey : etema.guney;
  const isaret = (a, yazi, renk) => { const [px0, py0] = P(a), x = px0 - sa * 19, y = py0 + ca * 19; ctx.beginPath(); ctx.arc(x, y, 10.5, 0, 7); ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 2.2; ctx.stroke(); zenginYazi(ctx, yazi, x, y + 1, { boyut: 20, kalin: true, renk, hiza: "center", taban: "middle" }); };
  const uclar = bir ? [lp * 0.93, lp * 0.72, lp * 0.51] : [lp * 0.45, lp * 0.27, -lp * 0.45, -lp * 0.27];
  for (const a of uclar) isaret(a, rDis, cDis);
  if (bir) { for (const a of [lp * 0.09, lp * 0.3]) isaret(a, rIc, cIc); } else { isaret(0, rIc, cIc); }
  // hız okları (teğet): uç noktada ve yarı noktada; boy ∝ r
  const tx = sa * g.sw, ty = -ca * g.sw;                              // teğet (dönme yönünde)
  const hizOk = (a, renk) => { const [x, y] = P(a); const L = 12 + 0.32 * Math.abs(a); vektor(ctx, x, y, x + tx * L * Math.sign(a || 1), y + ty * L * Math.sign(a || 1), renk, 4, 10); };
  hizOk(a1, HIZ); if (bir) hizOk(lp / 2, HIZ); else hizOk(a0, HIZ);
  const [lx, ly] = P(a1 + 16 * Math.sign(a1 || 1));
  zenginYazi(ctx, "*v*", lx + tx * 26, ly + ty * 26, { boyut: 20, kalin: true, renk: HIZ, hiza: "center", taban: "middle" });
  // eksen etiketi
  etiket(ctx, "O", CX - 20, CY + (bir ? 22 : 24), { hiza: "right", renk: SOLUK });
  // etiketler
  etiket(ctx, `*B* ${g.sB > 0 ? "⊗" : "⊙"}  ${nicelikTR(g.B, "T", 1)}`, 18, 28);
  etiket(ctx, `ℓ = ${nicelikTR(g.l, "m", 1)}`, 18, 62, { renk: SOLUK });
  // sağ panel: potansiyel farkları
  const px = 424, py = 130;
  zenginYazi(ctx, bir ? "Bir ucundan döner" : "Ortasından döner", px, py, { boyut: YAZI, kalin: true, renk: INK, taban: "middle" });
  etiket(ctx, bir ? `O–uç: ${nicelikTR(g.oU, "V", 3)}` : `merkez–uç: ${nicelikTR(g.oU, "V", 3)}`, px, py + 36, { renk: etema.gerilim });
  etiket(ctx, `uçlar arası: ${nicelikTR(g.uU, "V", 3)}`, px, py + 72, { renk: g.uU > 0 ? etema.gerilim : etema.kuzey });
  etiket(ctx, bir ? "*ε* = ½·*B*·*ω*·ℓ²" : "*ε* = ½·*B*·*ω*·(ℓ/2)² = ⅛·*B*·*ω*·ℓ²", 320, bir ? 372 : 372, { hiza: "center" });
  etiket(ctx, bir ? "Eksen yük deposu gibi: tüm çubuk aynı yönde itilir" : "İki yarı aynı kutuplanır: uçlar arası fark yok", 320, 402, { hiza: "center", renk: SOLUK });
  olcer(ctx, w, { ana: g.ana ?? `*ε* = ${nicelikTR(g.oU, "V", 3)}`, alt: g.alt ?? (bir ? "eksen ile serbest uç arası" : "merkez ile uç arası"), anaRenk: g.anaRenk ?? etema.gerilim, vurgu: g.vurgu });
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const theta = durum.azHareket ? 0.9 : aciOf(s.f, s.sw, durum.t);
  cizSahne(ctx, w, h, { ...s, theta, lab: durum.lab });
}
