// Soru bankası (iPad: QuestionBankView / QuestionModeView): ünite seç → konu ve zorluk süz → soru sunumu.
// Ekranda yalnızca doğrulanmış, zenginleştirme ve program dışı olmayan sorular görünür (content.js gorunur).
import { soruDosyasi, gorunur, gorsel } from "./content.js";
import { satirIci, kac, paragraflar } from "./richtext.js";
import { grafikHtml } from "./graph.js";
import { soruSonucu, soruSonucuYaz } from "./state.js";

export const ZORLUK = { 1: ["Kolay", "std"], 2: ["Orta", "orta"], 3: ["Zor", "zor"] };
export const TUR = { concept: "Kavram", calculation: "Hesaplama", graph: "Grafik", experiment: "Deney" };
export const KALIP = { oncullu: "Öncüllü", sekilli: "Şekilli", grafikli: "Grafikli", seri: "Seri ve bağlam grubu" };
export const KAYNAK = { ozgun: "Özgün", osym: "ÖSYM tarzı" };
export const DURUM = { yeni: "Çözmediklerim", yanlis: "Yanlışlarım", dogru: "Doğrularım" };
const kaliplari = (q) => [q.statements?.length && "oncullu", q.figure && "sekilli", q.graph && "grafikli", (q.tags ?? []).some((t) => /^(seri|grup):/.test(t)) && "seri"].filter(Boolean);
const ROMEN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** Seçime uyan sorular: dosyalar verilen sırada (konular, sonra karma), her dosyada dosyadaki sırada. */
export async function sorulariSec(bankaUnitesi, dosyalar, secim) {
  const gelen = await Promise.all(dosyalar.map(async (ad) => ({ ad, d: await soruDosyasi(bankaUnitesi, ad) })));
  const liste = [];
  for (const { ad, d } of gelen) {
    if (secim.dosyalar.size && !secim.dosyalar.has(ad)) continue;
    for (const q of d.questions) {
      if (!(secim.disi ? q.verified && !q.enrichment : gorunur(q))) continue;
      if (secim.zorluk.size && !secim.zorluk.has(q.difficulty)) continue;
      if (secim.tur.size && !secim.tur.has(q.questionType)) continue;
      if (secim.kalip.size && !kaliplari(q).some((k) => secim.kalip.has(k))) continue;
      if (secim.kaynak.size && !secim.kaynak.has(q.similarTo || q.source === "ÖSYM tarzı" ? "osym" : "ozgun")) continue;
      if (secim.durum.size) {
        const r = soruSonucu(q.id), d = r === undefined ? "yeni" : r ? "dogru" : "yanlis";
        if (!secim.durum.has(d)) continue;
      }
      if (secim.ara) {
        const m = [q.story, q.stem, ...(q.statements ?? []), ...(q.options ?? [])].join(" ").toLocaleLowerCase("tr");
        if (!secim.ara.toLocaleLowerCase("tr").split(/\s+/).every((k) => m.includes(k))) continue;
      }
      liste.push({ dosya: ad, q });
    }
  }
  return liste;
}

const ozet = (q) => {
  const m = (q.stem || q.story || "").replace(/<\/?u>|[*]|_\{|\}/g, "");
  return m.length > 110 ? m.slice(0, 108) + "…" : m;
};
const rozet = (q) => (ZORLUK[q.difficulty] ? `<span class="zorluk-rozeti ${ZORLUK[q.difficulty][1]}">${ZORLUK[q.difficulty][0]}</span>` : "");

/** Süzgeç düğmeleri: tek düğme = bir değeri aç/kapat; "Hepsi" boşaltır. */
const dugme = (grup, deger, ad, secili) => `<button class="kapsul secim ${secili ? "secili" : ""}" data-grup="${grup}" data-deger="${kac(deger)}" aria-pressed="${secili}">${kac(ad)}</button>`;

export function listeHtml({ unite, konular, secim, sorular, geri, bankaUnitesi }) {
  const zorluklar = [1, 2, 3].map((z) => dugme("zorluk", z, ZORLUK[z][0], secim.zorluk.has(z))).join("");
  const turler = Object.entries(TUR).map(([k, ad]) => dugme("tur", k, ad, secim.tur.has(k))).join("");
  const kaliplar = Object.entries(KALIP).map(([k, ad]) => dugme("kalip", k, ad, secim.kalip.has(k))).join("");
  const kaynaklar = Object.entries(KAYNAK).map(([k, ad]) => dugme("kaynak", k, ad, secim.kaynak.has(k))).join("");
  const durumlar = Object.entries(DURUM).map(([k, ad]) => dugme("durum", k, ad, secim.durum.has(k))).join("");
  const dosyalar = konular.map((k) => dugme("dosya", k.ad, k.baslik, secim.dosyalar.has(k.ad))).join("");
  const satirlar = sorular.map((s, i) => `<a class="kart soru-satiri" href="#/soru/${unite}/${i}">
      <span class="rakam-rozeti dolu">${i + 1}</span><span class="soru-ozet">${satirIci(ozet(s.q))}</span>
      <span class="soru-etiket">${rozet(s.q)}${TUR[s.q.questionType] ? `<small>${TUR[s.q.questionType]}</small>` : ""}</span></a>`).join("");
  return `<div class="banka-suzgec">
      <div class="suzgec-satir"><b>Konu</b><div class="kapsullar">${dosyalar}</div></div>
      <div class="suzgec-satir"><b>Zorluk</b><div class="kapsullar">${zorluklar}</div></div>
      <div class="suzgec-satir"><b>Tür</b><div class="kapsullar">${turler}</div></div>
      <div class="suzgec-satir"><b>Kalıp</b><div class="kapsullar">${kaliplar}</div></div>
      <div class="suzgec-satir"><b>Kaynak</b><div class="kapsullar">${kaynaklar}</div></div>
      <div class="suzgec-satir"><b>Durum</b><div class="kapsullar">${durumlar}</div></div>
      <div class="suzgec-satir"><b>Ara</b><div class="kapsullar"><input type="search" class="suzgec-ara" placeholder="Sorularda ara (örn. transformatör)" value="${kac(secim.ara ?? "")}" aria-label="Sorularda ara">
        <button class="kapsul secim ${secim.disi ? "secili" : ""}" data-grup="disi" data-deger="1" aria-pressed="${!!secim.disi}">Program dışı soruları da göster</button>
        <button class="kapsul" data-islem="temizle">Süzgeçleri temizle</button></div></div></div>
    <p class="banka-sayi" role="status">${sorular.length} soru${sorular.length ? "" : " — seçime uyan soru yok"}</p>
    <div class="soru-listesi">${satirlar}</div>`;
}

/** Tek soru: öykü, öncüller, kök, görsel/grafik, seçenekler; işaretleyince doğru/yanlış, çözüm adım adım. */
export function soruHtml(q, bankaUnitesi) {
  const oncul = q.statements?.length
    ? `<ul class="onculler">${q.statements.map((t, i) => `<li><b>${ROMEN[i] ?? i + 1}.</b><span>${satirIci(t)}</span></li>`).join("")}</ul>` : "";
  // Şekil solda (soruyla birlikte), grafik sağda (seçeneklerin üstünde); ikisi de varsa ikisi de gösterilir.
  let gorsel_ = "", grafik_ = "";
  if (q.figure) gorsel_ = `<figure class="soru-sekil"><img src="${gorsel(`questions/${bankaUnitesi}/${q.figure.file}`)}" alt="${kac(q.figure.alt ?? "")}" loading="lazy"></figure>`;
  if (q.graph) { try { grafik_ = `<div class="sk grafik-kart">${grafikHtml(q.graph)}</div>`; } catch { grafik_ = ""; } }
  // İki sütun: solda büyük soru kartı (öykü, öncüller, kök, şekil ve grafik), sağda seçenekler, geri bildirim ve çözüm;
  // dar ekranda alt alta. Bütün görseller soru kartında: seçenekler sağda tam yükseklikte kullanılır.
  const gorseller = gorsel_ || grafik_ ? `<div class="soru-gorseller ${gorsel_ && grafik_ ? "cift" : ""}">${gorsel_}${grafik_}</div>` : "";
  return `<div class="soru-ikili"><section class="soru-kart-buyuk"><div class="soru-ust">${rozet(q)}${TUR[q.questionType] ? `<span class="soru-tur">${TUR[q.questionType]}</span>` : ""}</div>
    ${q.story ? `<div class="soru-hikaye">${paragraflar(q.story)}</div>` : ""}
    ${oncul}
    <p class="soru-kok">${satirIci(q.stem)}</p>
    ${gorseller}</section>
    <div class="soru-sag"><div class="secenekler">${q.options.map((o, i) => `<button class="secenek sk" data-i="${i}"><b>${"ABCDE"[i]}</b><span>${satirIci(o)}</span></button>`).join("")}</div>
    <p class="soru-geri gizli" role="status"></p>
    <div class="adim-denetim"><button class="dugme" data-islem="cozum">Çözümü göster</button></div>
    <ol class="cozum">${(q.solutionSteps ?? []).map((a, i) => `<li class="adim sk gizli" data-no="${i + 1}"><span class="adim-metin">${satirIci(a)}</span></li>`).join("")}</ol>
</div></div>`;
}

/** Soru ekranının etkileşimi; { ileri, geri } kancası döner (ok tuşları önce çözüm adımlarını açar/kapatır). */
export function soruBaglan(kok, q) {
  const secenekler = [...kok.querySelectorAll(".secenek")];
  const geri = kok.querySelector(".soru-geri");
  const dugme_ = kok.querySelector('[data-islem="cozum"]');
  const adimlar = [...kok.querySelectorAll(".cozum .adim")];
  let cevaplandi = false;
  const isaretle = (i) => {
    if (cevaplandi) return;
    cevaplandi = true;
    secenekler.forEach((b, j) => { b.disabled = true; b.classList.toggle("dogru", j === q.answerIndex); b.classList.toggle("yanlis", j === i && i !== q.answerIndex); });
    if (i >= 0) soruSonucuYaz(q.id, i === q.answerIndex);
    const neden = i !== q.answerIndex ? q.distractorRationale?.[i] : null;
    geri.classList.remove("gizli");
    geri.innerHTML = i < 0 ? `Doğru yanıt <strong>${"ABCDE"[q.answerIndex]}</strong>.` : i === q.answerIndex ? "<strong>Doğru!</strong> Çözümü adım adım görebilirsiniz."
      : `<strong>Yanlış.</strong> Doğru yanıt ${"ABCDE"[q.answerIndex]}.${neden ? ` Muhtemel düşünce: ${satirIci(neden)}` : ""}`;
  };
  secenekler.forEach((b, i) => b.addEventListener("click", () => isaretle(i)));
  const aciklar = () => adimlar.filter((a) => !a.classList.contains("gizli"));
  // Çözüm başlayınca yanlış seçenekler gizlenir: çözüm adımları aynı ekrana sığar (kaydırma yok).
  const cozumDurumu = () => kok.classList.toggle("cozumde", aciklar().length > 0);
  const guncelle = () => { cozumDurumu(); dugme_.textContent = aciklar().length ? (aciklar().length < adimlar.length ? "Sonraki adım" : "") : "Çözümü göster"; dugme_.hidden = aciklar().length === adimlar.length && adimlar.length > 0; };
  const ileriAdim = () => {
    const g = adimlar.find((a) => a.classList.contains("gizli"));
    if (!g) return false;
    g.classList.remove("gizli");
    if (!cevaplandi) isaretle(-1);
    guncelle();
    return true;
  };
  dugme_.addEventListener("click", ileriAdim);
  if (!adimlar.length) dugme_.hidden = true;
  return {
    ileri: ileriAdim,
    geri() {
      const a = aciklar();
      if (!a.length) return false;
      a.at(-1).classList.add("gizli");
      guncelle();
      return true;
    },
    temizle() {},
  };
}
