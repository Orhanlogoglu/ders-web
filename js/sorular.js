// Soru bankası (iPad: QuestionBankView / QuestionModeView): ünite seç → konu ve zorluk süz → soru sunumu.
// Ekranda yalnızca doğrulanmış, zenginleştirme ve program dışı olmayan sorular görünür (content.js gorunur).
import { soruDosyasi, bankaKlasoru, gorunur, gorsel, altEtiketi, ekSorular } from "./content.js";
import { satirIci, kac, paragraflar } from "./richtext.js";
import { grafikHtml } from "./graph.js";
import { soruSonucu, soruSonucuYaz } from "./state.js";

export const ZORLUK = { 1: ["Kolay", "std"], 2: ["Orta", "orta"], 3: ["Zor", "zor"] };
export const TUR = { concept: "Kavram", calculation: "Hesaplama", graph: "Grafik", experiment: "Deney" };
export const KALIP = { oncullu: "Öncüllü", sekilli: "Şekilli", grafikli: "Grafikli", seri: "Seri ve bağlam grubu" };
export const KAYNAK = { ozgun: "Özgün", osym: "ÖSYM tarzı" };
export const DURUM = { yeni: "Çözmediklerim", yanlis: "Yanlışlarım", dogru: "Doğrularım" };
const kaliplari = (q) => [q.statements?.length && "oncullu", q.figure && "sekilli", q.graph && "grafikli", (q.tags ?? []).some((t) => /^(seri|grup):/.test(t)) && "seri"].filter(Boolean);
// Biçim: çoktan seçmeli (varsayılan), doğru-yanlış, açık uçlu (ikisi web'e özel: web/sorular-ek).
export const BICIM = { coktan: "Çoktan seçmeli", dogruYanlis: "Doğru-yanlış", acikUclu: "Açık uçlu" };
export const bicim = (q) => q.bicim ?? "coktan";
/** İşaretin (çoktan seçmelide şık, doğru-yanlışta 0=Doğru 1=Yanlış) doğru olup olmadığı. */
export const dogruMu = (q, i) => (bicim(q) === "dogruYanlis" ? (i === 0) === q.dogru : i === q.answerIndex);
/** Cevap anahtarındaki harf. */
export const anahtarHarf = (q) => (bicim(q) === "dogruYanlis" ? (q.dogru ? "D" : "Y") : bicim(q) === "acikUclu" ? "AU" : "ABCDE"[q.answerIndex]);
const ROMEN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/** Seçime uyan sorular: dosyalar verilen sırada (konular, sonra karma), her dosyada dosyadaki sırada. */
export async function sorulariSec(bankaUnitesi, dosyalar, secim) {
  const gelen = await Promise.all(dosyalar.map(async (ad) => ({ ad, d: await soruDosyasi(bankaUnitesi, ad), ek: await ekSorular(ad) })));
  const tum = [], sayilar = {}, altSayilar = {};
  for (const { ad, d, ek } of gelen) {
    const klasor = bankaKlasoru(bankaUnitesi, ad);
    for (const q0 of [...d.questions, ...ek]) {
      const q = klasor === bankaUnitesi ? q0 : { ...q0, klasor };
      if (!(secim.disi ? q.verified && !q.enrichment : gorunur(q))) continue;
      if (secim.zorluk.size && !secim.zorluk.has(q.difficulty)) continue;
      if (secim.bicim?.size && !secim.bicim.has(bicim(q))) continue;
      const alt = altEtiketi(q);
      if (secim.tur.size && !secim.tur.has(q.questionType)) continue;
      if (secim.kalip.size && !kaliplari(q).some((k) => secim.kalip.has(k))) continue;
      if (secim.kaynak.size && !secim.kaynak.has(q.similarTo || q.source === "ÖSYM tarzı" ? "osym" : "ozgun")) continue;
      if (secim.durum.size) {
        const r = soruSonucu(q.id), dd = r === undefined ? "yeni" : r ? "dogru" : "yanlis";
        if (!secim.durum.has(dd)) continue;
      }
      if (secim.ara) {
        const m = [q.story, q.stem, q.ifade, ...(q.statements ?? []), ...(q.options ?? [])].join(" ").toLocaleLowerCase("tr");
        if (!secim.ara.toLocaleLowerCase("tr").split(/\s+/).every((k) => m.includes(k))) continue;
      }
      sayilar[ad] = (sayilar[ad] ?? 0) + 1;
      if (secim.dosyalar.has(ad) && alt) altSayilar[alt] = (altSayilar[alt] ?? 0) + 1;
      if (secim.alt?.size && !secim.alt.has(alt)) continue;
      tum.push({ dosya: ad, q });
    }
  }
  const liste = secim.dosyalar.size ? tum.filter((x) => secim.dosyalar.has(x.dosya)) : tum;
  liste.altSayilar = altSayilar; // seçili konulardaki alt başlık başına eşleşen soru (alt süzgeci hariç)
  liste.sayilar = sayilar; // her konudaki (konu süzgeci hariç) eşleşen soru sayısı
  return liste;
}

const ozet = (q) => {
  const m = ((bicim(q) === "dogruYanlis" ? q.ifade : "") || q.story || q.stem || "").replace(/<\/?u>|[*]|_\{|\}/g, "");
  return m.length > 150 ? m.slice(0, 148) + "…" : m;
};
const rozet = (q) => (ZORLUK[q.difficulty] ? `<span class="zorluk-rozeti ${ZORLUK[q.difficulty][1]}">${ZORLUK[q.difficulty][0]}</span>` : "");

/** Süzgeç düğmeleri: tek düğme = bir değeri aç/kapat. */
const dugme = (grup, deger, ad, secili, sayi) => `<button class="kapsul secim ${secili ? "secili" : ""}" data-grup="${grup}" data-deger="${kac(deger)}" aria-pressed="${secili}">${kac(ad)}${sayi !== undefined ? ` <small>${sayi}</small>` : ""}</button>`;
const SEKIL_ADI = { oncullu: "Öncüllü", sekilli: "Şekilli", grafikli: "Grafikli", seri: "Seri" };

/** İki bölmeli soru bankası: solda süzgeç paneli (kendi içinde kayar), sağda kart ızgarası (kendi içinde kayar). */
export function listeHtml({ altlar = [], unite, konular, secim, sorular, etkinlikler = "", panelAcik = false, gorunum = "kart", kitap = null, bankaUnitesi, yakin = 1, adet = 6, sayfa = 0 }) {
  const grup = (baslik, ic) => `<section class="p-grup"><h3>${baslik}</h3>${ic}</section>`;
  const say = sorular.sayilar ?? {};
  const konuOge = (k) => `<button class="konu-oge secim ${secim.dosyalar.has(k.ad) ? "secili" : ""}" data-grup="dosya" data-deger="${kac(k.ad)}" aria-pressed="${secim.dosyalar.has(k.ad)}"><span>${satirIci(k.baslik)}</span><small>${say[k.ad] ?? 0}</small></button>`;
  const panel = `<aside class="banka-panel" aria-label="Süzgeçler">
      <input type="search" class="suzgec-ara" placeholder="Sorularda ara…" value="${kac(secim.ara ?? "")}" aria-label="Sorularda ara">
      ${grup("Konu", `<div class="p-konular">${konular.map(konuOge).join("")}</div>`)}
      ${altlar.length ? grup("Alt başlık", `<div class="kapsullar">${dugme("alt", "", "Tümü", !secim.alt?.size)}${altlar.map((a) => dugme("alt", a.alt, a.ad, secim.alt?.has(a.alt), sorular.altSayilar?.[a.alt] ?? 0)).join("")}</div>`) : ""}
      ${grup("Biçim", `<div class="kapsullar">${Object.entries(BICIM).map(([k, ad]) => dugme("bicim", k, ad, secim.bicim?.has(k))).join("")}</div>`)}
      ${grup("Zorluk", `<div class="kapsullar">${[1, 2, 3].map((z) => dugme("zorluk", z, ZORLUK[z][0], secim.zorluk.has(z))).join("")}</div>`)}
      ${grup("Tür", `<div class="kapsullar">${Object.entries(TUR).map(([k, ad]) => dugme("tur", k, ad, secim.tur.has(k))).join("")}</div>`)}
      ${grup("Kalıp", `<div class="kapsullar">${Object.entries(KALIP).map(([k, ad]) => dugme("kalip", k, ad, secim.kalip.has(k))).join("")}</div>`)}
      ${grup("Kaynak", `<div class="kapsullar">${Object.entries(KAYNAK).map(([k, ad]) => dugme("kaynak", k, ad, secim.kaynak.has(k))).join("")}</div>`)}
      ${grup("Durum", `<div class="kapsullar">${Object.entries(DURUM).map(([k, ad]) => dugme("durum", k, ad, secim.durum.has(k))).join("")}</div>`)}
      <div class="p-alt"><button class="kapsul secim ${secim.disi ? "secili" : ""}" data-grup="disi" data-deger="1" aria-pressed="${!!secim.disi}">Program dışı da göster</button>
        <button class="kapsul" data-islem="temizle">Temizle</button>
        <button class="kapsul" data-islem="sifirla" title="Bu tarayıcıdaki doğru/yanlış kayıtlarını siler">Sonuçlarımı sıfırla</button></div></aside>`;
  let dogru = 0, yanlis = 0;
  for (const s of sorular) { const r = soruSonucu(s.q.id); if (r === true) dogru++; else if (r === false) yanlis++; }
  const kartlar = sorular.map((s, i) => {
    const r = soruSonucu(s.q.id);
    const etiket = kaliplari(s.q).map((k) => `<span class="sk-kalip">${SEKIL_ADI[k]}</span>`).join("");
    return `<a class="kart soru-karti ${r === true ? "cozuldu" : r === false ? "yanlisti" : ""}" href="#/soru/${unite}/${i}">
      <div class="sk-ust"><span class="rakam-rozeti dolu">${i + 1}</span>${rozet(s.q)}${bicim(s.q) !== "coktan" ? `<small>${BICIM[bicim(s.q)]}</small>` : TUR[s.q.questionType] ? `<small>${TUR[s.q.questionType]}</small>` : ""}<span class="sk-durum" aria-label="${r === true ? "Doğru çözüldü" : r === false ? "Yanlış cevaplandı" : ""}">${r === true ? "✓" : r === false ? "✗" : ""}</span></div>
      <p class="sk-ozet">${satirIci(ozet(s.q))}</p>${etiket ? `<div class="sk-alt">${etiket}</div>` : ""}</a>`;
  }).join("");
  return `<div class="banka-govde ${panelAcik ? "panel-acik" : ""}">${panel}
    <section class="banka-sonuc"><div class="sonuc-ust"><button class="kapsul panel-dugme" data-islem="panel">Süzgeçler</button>
      <div class="gorunum-anahtar" role="group" aria-label="Görünüm"><button class="kapsul gorunum-dugme ${gorunum === "kart" ? "secili" : ""}" data-islem="gorunum" data-deger="kart">Kartlar</button><button class="kapsul gorunum-dugme ${gorunum === "sayfa" ? "secili" : ""}" data-islem="gorunum" data-deger="sayfa">Sayfalar</button></div>
      <p class="banka-sayi" role="status"><b>${sorular.length}</b> soru${sorular.length ? "" : " — seçime uyan soru yok"}${dogru + yanlis ? ` · <span class="d">${dogru} doğru</span> · <span class="y">${yanlis} yanlış</span>` : ""}</p></div>
      ${gorunum === "sayfa" ? kitap.araclar : etkinlikler}
      ${gorunum === "sayfa" ? `<div class="kitap-alan" style="--yakin:${yakin}">${kitap.html}</div>${kitap.alt ?? ""}` : `<div class="soru-izgara">${kartlar}</div>`}</section></div>`;
}


/** Basılı soru bankası gibi sayfa görünümü: sayfada birkaç soru, iki sütun, yakınlaştırma. */
const kitapSoru = (s, no, bankaUnitesi, cevaplar, secilen, hikayeGoster = true) => {
  const q = s.q;
  const oncul = q.statements?.length ? `<ul class="onculler">${q.statements.map((t, i) => `<li><b>${ROMEN[i] ?? i + 1}.</b><span>${satirIci(t.replace(/^(I{1,3}|IV|V)\.\s+/, ""))}</span></li>`).join("")}</ul>` : "";
  const sekil = q.figure ? `<figure class="soru-sekil"><img src="${gorsel(`questions/${q.klasor ?? bankaUnitesi}/${q.figure.file}`)}" alt="${kac(q.figure.alt ?? "")}" loading="lazy"></figure>` : "";
  let grafik = ""; if (q.graph) { try { grafik = `<div class="sk grafik-kart">${grafikHtml(q.graph)}</div>`; } catch { grafik = ""; } }
  const sec = secilen[q.id];
  if (bicim(q) !== "coktan") return `<article class="kitap-soru kitap-ek" data-id="${kac(q.id)}"><a class="kitap-no" href="#/soru/${s.unite}/${no}" title="Tek soru">${no + 1}.</a>
    <div class="kitap-metin">${q.story && hikayeGoster ? `<div class="soru-hikaye">${paragraflar(q.story)}</div>` : ""}${bicim(q) === "dogruYanlis" ? `<p class="soru-kok dy-ifade">${satirIci(q.ifade)}</p>` : `<p class="soru-kok">${satirIci(q.stem)}</p>`}${sekil}${grafik}
    ${ekKontrolHtml(q, secilen, cevaplar)}</div></article>`;
  return `<article class="kitap-soru" data-id="${kac(q.id)}"><a class="kitap-no" href="#/soru/${s.unite}/${no}" title="Tek soru ve çözüm">${no + 1}.</a>
    <div class="kitap-metin">${q.story ? `<div class="soru-hikaye">${paragraflar(q.story)}</div>` : ""}${oncul}<p class="soru-kok">${satirIci(q.stem)}</p>${sekil}${grafik}
    <div class="kitap-sec">${q.options.map((o, i) => `<button class="kitap-secenek ${sec === i && !cevaplar && sec === q.answerIndex ? "" : ""} ${cevaplar || sec !== undefined ? (i === q.answerIndex ? "dogru" : sec === i ? "yanlis" : "") : ""}" ${sec !== undefined || cevaplar ? "disabled" : ""} data-soru="${kac(q.id)}" data-i="${i}"><b>${"ABCDE"[i]})</b><span>${satirIci(o)}</span></button>`).join("")}</div>${(q.solutionSteps ?? []).length ? `<button class="kitap-cozum" data-soru="${kac(q.id)}">Çözümü göster</button>` : ""}</div></article>`;
};
export function kitapHtml(sorular, { sayfa, adet, bankaUnitesi, baslik, cevaplar, secilen, unite }) {
  const toplamSayfa = Math.max(1, Math.ceil(sorular.length / adet)), p = Math.min(Math.max(0, sayfa), toplamSayfa - 1);
  const dilim = sorular.slice(p * adet, p * adet + adet);
  const anahtar = cevaplar && dilim.length ? `<div class="kitap-anahtar"><b>Cevap anahtarı:</b> ${dilim.map((s, i) => `${p * adet + i + 1}-${anahtarHarf(s.q)}`).join(" · ")}</div>` : "";
  return { p, toplamSayfa, html: `<div class="kitap-sayfa"><header class="kitap-ust"><span>${satirIci(baslik)}</span><span>${dilim.length ? `${p * adet + 1}–${p * adet + dilim.length}` : ""}</span></header>
    <div class="kitap-sutunlar">${dilim.map((s, i) => kitapSoru({ ...s, unite }, p * adet + i, bankaUnitesi, cevaplar, secilen, !(i > 0 && s.q.grup && dilim[i - 1].q.grup === s.q.grup))).join("") || '<p class="bos">Seçime uyan soru yok.</p>'}</div>${anahtar}
    <footer class="kitap-alt">${p + 1}</footer></div>` };
}

/** Doğru-yanlış düğmeleri ya da açık uçlu yanıt kutusu + örnek yanıt + öz puanlama (durum `secilen` içinde tutulur). */
export function ekKontrolHtml(q, secilen, cevaplar) {
  if (bicim(q) === "dogruYanlis") {
    const sec = secilen[q.id], acik = cevaplar || sec !== undefined, dogruIdx = q.dogru ? 0 : 1;
    return `<div class="kitap-sec dy">${[["D", "Doğru"], ["Y", "Yanlış"]].map(([h, ad], i) => `<button class="kitap-secenek dy-dugme ${acik ? (i === dogruIdx ? "dogru" : sec === i ? "yanlis" : "") : ""}" ${acik ? "disabled" : ""} data-soru="${kac(q.id)}" data-i="${i}"><b>(${h})</b><span>${ad}</span></button>`).join("")}</div>
      <p class="dy-gerekce ${acik ? "" : "gizli"}" role="status"><strong>${q.dogru ? "Doğru." : "Yanlış."}</strong> ${satirIci(q.gerekce ?? "")}</p>`;
  }
  const goster = cevaplar || secilen[`g:${q.id}`];
  const toplam = (q.puanlama ?? []).reduce((t, x) => t + x.puan, 0);
  const aldi = (q.puanlama ?? []).reduce((t, x, i) => t + (+secilen[`p:${q.id}:${i}`] || 0), 0);
  return `<textarea class="acik-yanit" rows="5" data-soru="${kac(q.id)}" placeholder="Yanıtınızı kendi cümlelerinizle yazın…" aria-label="Yanıtınız">${kac(secilen[`y:${q.id}`] ?? "")}</textarea>
    <div class="acik-denetim"><button class="dugme acik-goster" data-soru="${kac(q.id)}">${goster ? "Örnek yanıtı gizle" : "Örnek yanıtı göster"}</button></div>
    <div class="acik-ornek ${goster ? "" : "gizli"}"><h4>Örnek yanıt</h4><div>${paragraflar(q.ornekYanit ?? "")}</div>
      <h4>Öz değerlendirme <small>(${toplam} puan)</small></h4><p class="etk-ipucu">Yanıtınızı ölçütlerle karşılaştırın, her ölçüt için aldığınız puanı seçin.</p>
      ${(q.puanlama ?? []).map((x, i) => `<label class="acik-olcut"><span>${satirIci(x.olcut)}</span><select data-soru="${kac(q.id)}" data-i="${i}" aria-label="${kac(x.olcut)} puanı">${Array.from({ length: x.puan + 1 }, (_, p) => `<option value="${p}" ${+secilen[`p:${q.id}:${i}`] === p ? "selected" : ""}>${p} / ${x.puan}</option>`).join("")}</select></label>`).join("")}
      <p class="acik-toplam" role="status">Toplam: <b>${aldi}</b> / ${toplam}</p></div>`;
}

/** Açık uçlu etkileşimi (yazdıkça kaydeder; örnek yanıt ve puan yerinde güncellenir); doğru-yanlış için `dyKendi` ile tıklamayı da bağlar. */
export function ekBaglan(kok, sorular, secilen, { dyKendi = false } = {}) {
  const bul = (id) => sorular.find((q) => q.id === id);
  kok.querySelectorAll(".acik-yanit").forEach((t) => t.addEventListener("input", () => { secilen[`y:${t.dataset.soru}`] = t.value; }));
  kok.querySelectorAll(".acik-goster").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.soru, ac = !secilen[`g:${id}`];
    secilen[`g:${id}`] = ac;
    b.textContent = ac ? "Örnek yanıtı gizle" : "Örnek yanıtı göster";
    b.closest(".kitap-metin, .soru-kart-buyuk, .soru-sag")?.querySelector(".acik-ornek")?.classList.toggle("gizli", !ac);
  }));
  kok.querySelectorAll(".acik-olcut select").forEach((s) => s.addEventListener("change", () => {
    const id = s.dataset.soru, q = bul(id); if (!q) return;
    secilen[`p:${id}:${s.dataset.i}`] = +s.value;
    const toplam = q.puanlama.reduce((t, x) => t + x.puan, 0), aldi = q.puanlama.reduce((t, x, i) => t + (+secilen[`p:${id}:${i}`] || 0), 0);
    s.closest(".acik-ornek").querySelector(".acik-toplam b").textContent = aldi;
    soruSonucuYaz(id, aldi * 2 >= toplam); // yarıdan fazla puan = "doğru" sayılır (Doğrularım/Yanlışlarım)
  }));
  if (dyKendi) kok.querySelectorAll(".dy-dugme").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.soru, q = bul(id), i = +b.dataset.i; if (!q || secilen[id] !== undefined) return;
    secilen[id] = i; soruSonucuYaz(id, dogruMu(q, i));
    const di = q.dogru ? 0 : 1;
    kok.querySelectorAll(`.dy-dugme[data-soru="${id}"]`).forEach((x, j) => { x.disabled = true; x.classList.toggle("dogru", j === di); x.classList.toggle("yanlis", j === i && i !== di); });
    kok.querySelector(".dy-gerekce")?.classList.remove("gizli");
  }));
}

/** Tek soru: öykü, öncüller, kök, görsel/grafik, seçenekler; işaretleyince doğru/yanlış, çözüm adım adım. */
const _ekDurum = {}; // tek soru ekranında doğru-yanlış/açık uçlu durumu (sayfa gezinince korunur)
export function soruHtml(q, bankaUnitesi) {
  if (bicim(q) !== "coktan") {
    const sekil = q.figure ? `<figure class="soru-sekil"><img src="${gorsel(`questions/${q.klasor ?? bankaUnitesi}/${q.figure.file}`)}" alt="${kac(q.figure.alt ?? "")}" loading="lazy"></figure>` : "";
    let grafik = ""; if (q.graph) { try { grafik = `<div class="sk grafik-kart">${grafikHtml(q.graph)}</div>`; } catch { grafik = ""; } }
    const gorseller = sekil || grafik ? `<div class="soru-gorseller ${sekil && grafik ? "cift" : ""}">${sekil}${grafik}</div>` : "";
    return `<div class="soru-ikili"><section class="soru-kart-buyuk"><div class="soru-ust">${rozet(q)}<span class="soru-tur">${BICIM[bicim(q)]}</span></div>
      ${q.story ? `<div class="soru-hikaye">${paragraflar(q.story)}</div>` : ""}
      <p class="soru-kok">${satirIci(bicim(q) === "dogruYanlis" ? q.ifade : q.stem)}</p>${gorseller}</section>
      <div class="soru-sag kitap-metin">${ekKontrolHtml(q, _ekDurum, false)}</div></div>`;
  }
  const oncul = q.statements?.length
    ? `<ul class="onculler">${q.statements.map((t, i) => `<li><b>${ROMEN[i] ?? i + 1}.</b><span>${satirIci(t.replace(/^(I{1,3}|IV|V)\.\s+/, ""))}</span></li>`).join("")}</ul>` : "";
  // Şekil solda (soruyla birlikte), grafik sağda (seçeneklerin üstünde); ikisi de varsa ikisi de gösterilir.
  let gorsel_ = "", grafik_ = "";
  if (q.figure) gorsel_ = `<figure class="soru-sekil"><img src="${gorsel(`questions/${q.klasor ?? bankaUnitesi}/${q.figure.file}`)}" alt="${kac(q.figure.alt ?? "")}" loading="lazy"></figure>`;
  if (q.graph) { try { grafik_ = `<div class="sk grafik-kart">${grafikHtml(q.graph)}</div>`; } catch { grafik_ = ""; } }
  // İki sütun: solda büyük soru kartı (öykü, öncüller, kök, şekil ve grafik), sağda seçenekler, geri bildirim ve çözüm;
  // dar ekranda alt alta. Bütün görseller soru kartında: seçenekler sağda tam yükseklikte kullanılır.
  const gorseller = gorsel_ || grafik_ ? `<div class="soru-gorseller ${gorsel_ && grafik_ ? "cift" : ""}">${gorsel_}${grafik_}</div>` : "";
  // Uzun soruda görsel sağ sütuna, seçeneklerin üstüne geçer (tek ekrana sığsın); kısa seçenekler yan yana dizilir.
  // Görsel, satır sayısı az olan sütuna konur.
  const satir = (t, en) => Math.ceil((t ?? "").replace(/[*_^{}]/g, "").length / en);
  const solYuk = satir(q.story, 50) + satir(q.stem, 48) + (q.statements ?? []).reduce((a, t) => a + satir(t, 44), 0) + 1;
  const kisaMi = q.options.every((o) => o.replace(/[*_^{}]/g, "").length <= 14);
  const sagYuk = kisaMi ? 5 : q.options.reduce((a, o) => a + 0.8 + satir(o, 46), 0) + 1.5;
  const sagda = gorseller && solYuk > sagYuk;
  const kisa = sagda && kisaMi;
  return `<div class="soru-ikili"><section class="soru-kart-buyuk"><div class="soru-ust">${rozet(q)}${TUR[q.questionType] ? `<span class="soru-tur">${TUR[q.questionType]}</span>` : ""}</div>
    ${q.story ? `<div class="soru-hikaye">${paragraflar(q.story)}</div>` : ""}
    ${oncul}
    <p class="soru-kok">${satirIci(q.stem)}</p>
    ${sagda ? "" : gorseller}</section>
    <div class="soru-sag">${sagda ? gorseller.replace('class="soru-gorseller', 'class="soru-gorseller sagda') : ""}<div class="secenekler ${kisa ? "kisa" : ""}">${q.options.map((o, i) => `<button class="secenek sk" data-i="${i}"><b>${"ABCDE"[i]}</b><span>${satirIci(o)}</span></button>`).join("")}</div>
    <p class="soru-geri gizli" role="status"></p>
    <div class="adim-denetim"><button class="dugme" data-islem="cozum">Çözümü göster</button></div>
    <ol class="cozum">${(q.solutionSteps ?? []).map((a, i) => `<li class="adim sk gizli" data-no="${i + 1}"><span class="adim-metin">${satirIci(a)}</span></li>`).join("")}</ol>
</div></div>`;
}

/** Soru ekranının etkileşimi; { ileri, geri } kancası döner (ok tuşları önce çözüm adımlarını açar/kapatır). */
export function soruBaglan(kok, q) {
  if (bicim(q) !== "coktan") {
    ekBaglan(kok, [q], _ekDurum, { dyKendi: true });
    return { ileri: () => false, geri: () => false, temizle() {} };
  }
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
