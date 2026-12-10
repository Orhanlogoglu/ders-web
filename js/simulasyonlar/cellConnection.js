// Üreteçlerin bağlanması (FİZ.10.3.5): özdeş 1,5 V'luk pillerin seri, seri (biri ters) ve paralel bağlanması; yük bir lamba.
// Lambanın parlaklığı, toplam potansiyel fark, akım, pil başına akım ve tek pile göre tükenme süresi gösterilir.
// Birebir taşıma: FizikKit/Physics/Circuits.swift (CellBattery) ve FizikDers/Views/CircuitSimulations.swift
// (CellConnectionSimulation, CellCanvas).
// Web'de ayrım: iPad'deki "Pil çıkar / Pil ekle" düğmeleri ve "n pil" yazısı yerine 1–4 aralıklı "Pil sayısı" kaydırıcısı.
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import { SemaKalemi, RENKLER, BOY } from "./_devre.js";

const BAGLANTI = ["Seri", "Seri, biri ters", "Paralel"];
const SERI = 0, TERS = 1, PARALEL = 2;
const PIL_VOLTU = 1.5;

export const ayarlar = [
  { id: "connection", ad: "Bağlantı", tur: "secim", secenekler: BAGLANTI, varsayilan: 0 },
  { id: "count", ad: "Pil sayısı", min: 1, max: 4, adim: 1, varsayilan: 2, birim: "pil", ondalik: 0 },
  { id: "resistance", ad: "Lambanın direnci *R*", min: 1, max: 12, adim: 1, varsayilan: 3, birim: "Ω", ondalik: 0 },
];
export const zamanli = false;

/** CellBattery: tek pil her bağlamada tek pildir (effectiveConnection). */
function batarya(deger) {
  const sayi = Number.isFinite(deger.count) ? Math.min(Math.max(Math.round(deger.count), 1), 4) : 2;
  const direnc = Number.isFinite(deger.resistance) ? Math.min(Math.max(deger.resistance, 1), 12) : 3;
  const secili = Math.min(Math.max(Math.round(deger.connection ?? 0), 0), 2);
  const bag = sayi === 1 ? SERI : secili;
  const toplamV = bag === SERI ? sayi * PIL_VOLTU : bag === TERS ? (sayi - 2) * PIL_VOLTU : PIL_VOLTU;
  const akim = toplamV / direnc;
  const pilBasina = bag === PARALEL ? akim / sayi : akim;
  const omur = pilBasina > 1e-12 ? (PIL_VOLTU / direnc) / pilBasina : null;
  return { sayi, direnc, bag, toplamV, akim, pilBasina, omur, tersSira: bag === TERS ? sayi - 1 : null };
}

function omurYazisi(oran) {
  if (oran == null) return "Akım yok: piller tükenmez.";
  if (Math.abs(oran - 1) < 1e-9) return "Tek pilinkiyle aynı";
  if (oran > 1) return `Tek pilin ${sayiTR(oran, 0)} katı (daha geç tükenir)`;
  const parcalar = { 2: "yarısı", 3: "üçte biri", 4: "dörtte biri" };
  const k = Math.round(1 / oran);
  return `Tek pilin ${parcalar[k] ?? `1/${k}'i`} (daha çabuk tükenir)`;
}

export function okumalar(deger) {
  const b = batarya(deger);
  return [
    { ad: "*V*", deger: sayiTR(b.toplamV, 1), birim: "V" },
    { ad: "*I*", deger: sayiTR(b.akim, 2), birim: "A" },
    { ad: "Pil başına", deger: sayiTR(b.pilBasina, 2), birim: "A" },
    { ad: "Tükenme süresi: " + omurYazisi(b.omur), deger: "", birim: "" },   // uzun metin: değer sütununa sığmaz
  ];
}

export function aciklama(deger) {
  const b = batarya(deger);
  return `${b.sayi} pil, ${BAGLANTI[b.bag].toLowerCase()} bağlı, lamba; potansiyel fark ${nicelikTR(b.toplamV, "volt", 1)}, akım ${nicelikTR(b.akim, "amper", 2)}`;
}

export function ciz(ctx, w, h, durum) {
  const b = batarya(durum.deger);
  const kalem = new SemaKalemi(ctx);
  const { soft, accent, warning, glow } = RENKLER;
  const P = (x, y) => ({ x, y });
  const kucuk = { boyut: BOY.minimum };

  const sol = 50, ust = 70;
  const sag = Math.max(w - 60, sol + 300), alt = Math.max(h - 40, ust + 160);
  const n = b.sayi;
  // Parlaklık: güçle (I²·R) orantılı, karekökle yumuşatılmış; 4 seri pil ve 3 Ω = 1.
  const guc = b.akim * b.akim * b.direnc;
  const parlama = Math.min(1, Math.sqrt(guc / 12));

  if (b.bag === PARALEL) {
    const ray1 = sol, ray2 = sol + 150;
    const ys = Array.from({ length: n }, (_, i) => ust + (alt - ust) * (i + 0.5) / n);
    kalem.tel([P(ray1, ys[0]), P(ray1, ys[n - 1])]);
    kalem.tel([P(ray2, ys[0]), P(ray2, ys[n - 1])]);
    for (const y of ys) {
      kalem.pil(P(ray1, y), P(ray2, y), { artiB: true });   // + uç sağda (ray2)
      kalem.nokta(P(ray1, y), 4); kalem.nokta(P(ray2, y), 4);
    }
    kalem.tel([P(ray2, ys[0]), P(ray2, ust - 30), P(sag, ust - 30)]);
    kalem.tel([P(ray1, ys[n - 1]), P(ray1, alt + 20), P(sag, alt + 20)]);
    kalem.lamba(P(sag, ust - 30), P(sag, alt + 20), parlama, glow);
  } else {
    const aralik = (sag - sol) * 0.7, adim = aralik / n;
    for (let i = 0; i < n; i++) {
      const a = P(sol + adim * i, ust), c = P(sol + adim * (i + 1), ust);
      const ters = b.tersSira === i;
      kalem.pil(a, c, { artiB: !ters, renk: ters ? warning : null });
      if (ters) kalem.yazi("ters", P((a.x + c.x) / 2, ust - 44), { renk: warning, ...kucuk });
    }
    kalem.tel([P(sol + aralik, ust), P(sag, ust)]);
    kalem.tel([P(sol, ust), P(sol, alt), P(sag, alt)]);
    kalem.lamba(P(sag, ust), P(sag, alt), parlama, glow);
  }
  kalem.yazi("*R* = " + nicelikTR(b.direnc, "Ω", 0), P(sag - 44, (ust + alt) / 2), { hiza: "sag", ...kucuk });
  kalem.yazi("Her pil " + nicelikTR(PIL_VOLTU, "V", 1), P(sol, 8), { hiza: "sol", dikey: "ust", renk: soft, ...kucuk });
  if (b.akim > 0) {
    kalem.yazi("*I* = " + nicelikTR(b.akim, "A", 2), P(sag - 44, (ust + alt) / 2 + 34), { hiza: "sag", renk: accent, ...kucuk });
  }
}
