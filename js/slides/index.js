import { kartEtkinligi } from "./fizikKartlari.js";
import { zihinHaritasi, suGrafigi } from "./fizikBilimi.js";
import { iletimGrafigi } from "./iletimGrafigi.js";
import { fotografBaglan } from "./fotograf.js";
import { enerjiSekli, sekilBaglan } from "./enerjiSekilleri.js";
import { kac, satirIci } from "../richtext.js";
import { gorsel } from "../content.js";
import { grafikHtml } from "../graph.js";
import { animasyonHtml, animasyonBaglan } from "../anim/oynatici.js";
import { simulasyonHtml, simulasyonBaglan } from "../anim/simulasyon.js";
import { simge, ok } from "../simgeler/simgeler.js";

// Görünüş iPad uygulamasındaki Slides.swift / PresentationFrame.swift ile aynı kurallara uyar (ölçüler app.css'te, 1180×820 pt'ye göre).
// Alan simgesi `[data-alan-simgesi]` yer tutucusudur; konu sayfası (main.js) ünitenin simgesiyle doldurur.
const alanSimgesi = (sinif = "") => `<span class="alan-simgesi ${sinif}" data-alan-simgesi aria-hidden="true"></span>`;
const baslik = (s, ek = "") => (s.title ? `<header class="slayt-baslik"><h2 class="slayt-baslik-metin">${satirIci(s.title)}</h2>${ek}</header>` : "");
/** Görsel ve altında lisansın gereği kaynak satırı (kaynak metni main.js doldurur). `doldur`: fotoğraf çerçeveyi doldurur. */
const resim = (ad, alt = "", doldur = false) => ad
  ? `<figure class="gorsel-kap ${doldur ? "doldur" : ""}"><img class="gorsel" src="${gorsel(ad)}" alt="${kac(alt)}" loading="lazy"><figcaption class="kaynak" data-kaynak="${kac(ad)}"></figcaption></figure>` : "";

const ZORLUK = { easy: ["Kolay", "std"], standard: ["Standart", "std"], medium: ["Orta", "orta"], hard: ["Zor", "zor"] };
const YARGI = { true: ["Doğru", "checkmark.circle.fill", "yargi-dogru"], false: ["Yanlış", "xmark.circle.fill", "yargi-yanlis"], depends: ["Duruma bağlı", "questionmark.circle.fill", "yargi-duruma"] };
const ipucu = (etiket, islem) => `<button class="dugme ipucu" data-islem="${islem}">${etiket}${ok("sag", 3)}</button>`;

// ── İçerik metnini kartlara ayırma (FizikKit/Format/SlideParts.swift) ──
const duz = (m) => m.replaceAll("*", "").trim();
function sondakiParantez(metin) {
  if (!metin.endsWith(")")) return [metin, null];
  const a = metin.lastIndexOf(" (");
  if (a < 0) return [metin, null];
  const ic = metin.slice(a + 2, -1);
  if (!ic || ic.includes("(") || ic.includes(")")) return [metin, null];
  const ad = metin.slice(0, a).trim();
  return ad ? [ad, ic] : [metin, null];
}
function formulNotu(not) {
  const m = not.trim(), k = m.indexOf(": ");
  if (k >= 0) {
    const sembol = m.slice(0, k), geri = m.slice(k + 2).trim();
    if (duz(sembol) && duz(sembol).length <= 6 && geri) {
      const [ad, ayrinti] = sondakiParantez(geri);
      return { tur: "degisken", sembol, ad, ayrinti };
    }
    return { tur: "not", metin: m };
  }
  if (m.includes(" = ") && !m.endsWith(".") && duz(m).length <= 48) return { tur: "esitlik", metin: m };
  return { tur: "not", metin: m };
}
function terim(madde) {
  const s = madde.trim();
  if (!s.startsWith("**")) return null;
  const kapan = s.indexOf("**", 2);
  if (kapan < 0) return null;
  let etiket = s.slice(2, kapan).trim(), geri = s.slice(kapan + 2).trim(), ayrinti = null;
  if (etiket.endsWith(":")) etiket = etiket.slice(0, -1);
  else if (geri.startsWith(":")) geri = geri.slice(1);
  else if (geri.startsWith("(") && geri.includes("):")) { const e = geri.indexOf("):"); ayrinti = geri.slice(1, e); geri = geri.slice(e + 2); } else return null;
  etiket = etiket.trim(); geri = geri.trim();
  return etiket && geri ? { etiket, ayrinti, metin: geri } : null;
}
const terimler = (maddeler) => {
  if (maddeler.length < 2) return null;
  const sonuc = maddeler.map(terim);
  return sonuc.every(Boolean) ? sonuc : null;
};
const SORU_TURLERI = {
  question: ["Soru", "questionmark.circle.fill"], prompt: ["Düşünelim", "bubble.left.and.text.bubble.right.fill"],
  activity: ["Etkinlik", "hand.raised.fill"], data: ["Veri", "tablecells.fill"], note: [null, null],
};
const paragrafKartlari = (metin) => String(metin).split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
/** Uzun metinde iPad'deki gibi yazı küçülür (28 → 24 → 21 pt): karakter sayısına göre sınıf. */
const boy = (n, a, b) => (n > b ? "k21" : n > a ? "k24" : "");
const rakam = (n, sinif = "") => `<span class="rakam-rozeti ${sinif}">${n}</span>`;

// Her çizici { html, baglan? } döndürür; baglan etkileşimleri bağlar.
const cizicilar = {
  title: (s) => ({ baglan: kok => fotografBaglan(kok.querySelector(".kapak img"),s.image), html: `<section class="kapak"><div class="kapak-metin">${alanSimgesi("kapak-simge")}<h1>${satirIci(s.title)}</h1><i class="alt-cizgi uzun"></i>${s.subtitle ? `<p class="kapak-alt">${satirIci(s.subtitle)}</p>` : ""}</div>${resim(s.image, s.title, true)}</section>` }),

  imageText: (s) => {
    if (s.image === "g9-fizik-bilimi-alt-dallar-1.png") return kartEtkinligi(false);
    if (s.image === "g9-fizik-bilimi-alt-dallar-2.png") return kartEtkinligi(true);
    if (s.image === "g9-fizik-bilimi-zihin-haritasi.png") return zihinHaritasi();
    const paragraf = paragrafKartlari(s.body ?? "");
    if (!s.image) {
      const [ilk, ...geri] = paragraf;
      return { html: `${baslik(s)}<div class="ifade">${ilk ? `<div class="sk ton ifade-ana">${alanSimgesi()}<p>${satirIci(ilk)}</p></div>` : ""}${geri.length ? `<div class="ifade-diger">${geri.map((p) => `<div class="sk"><p>${satirIci(p).replace(/\n/g, "<br>")}</p></div>`).join("")}</div>` : ""}</div>` };
    }
    const spot = s.style === "spotlight" && paragraf.length;
    const kart = !paragraf.length ? "" : spot
      ? `<div class="sk ton spot-kart ${boy(paragraf.join("").length, 200, 330)}">${alanSimgesi()}<p class="spot-ilk">${satirIci(paragraf[0])}</p>${paragraf.slice(1).map((p) => `<p class="spot-diger">${satirIci(p)}</p>`).join("")}</div>`
      : `<div class="sk metin-kart ${boy(paragraf.join("").length, 330, 480)}">${paragraf.map((p) => `<p>${satirIci(p).replace(/\n/g, "<br>")}</p>`).join("")}</div>`;
    return {
      html: `${baslik(s)}<div class="gorsel-metin ${spot ? "spot" : ""}">${resim(s.image, s.title, spot)}${kart}</div>`,
      baglan(kok) {
        // Çok yatay görsel (kolaj) yan yana sığmaz: metnin üstüne tam genişlikte yerleşir.
        const im = kok.querySelector(".gorsel-kap img"), kap = kok.querySelector(".gorsel-metin");
        if (im && enerjiSekli(s.image)) return sekilBaglan(im,s.image);
        const fotograf = fotografBaglan(im,s.image);
        if (fotograf) return fotograf;
        if (!im || !kap || !kart) return;
        const dene = () => { if (im.naturalHeight && im.naturalWidth / im.naturalHeight > 1.9) kap.classList.add("yatay"); };
        im.complete ? dene() : im.addEventListener("load", dene, { once: true });
      },
    };
  },

  summary: (s) => ({ html: `${baslik({ title: s.title ?? "Özet" })}<ul class="ozet ${s.bullets.length >= 4 ? "iki" : ""} ${boy(s.bullets.join("").length, s.bullets.length >= 4 ? 330 : 500, 600)}">${s.bullets.map((b) => `<li class="sk">${ok("sag", 3.5)}<span>${satirIci(b)}</span></li>`).join("")}</ul>` }),

  formula: (s) => {
    const notlar = (s.notes ?? []).map(formulNotu);
    const degiskenler = notlar.filter((n) => n.tur === "degisken"), esitlikler = notlar.filter((n) => n.tur === "esitlik"), sozler = notlar.filter((n) => n.tur === "not");
    return { html: `${baslik(s)}<div class="formul-duzeni"><div class="formul">${satirIci(s.formula)}</div>
      ${degiskenler.length ? `<div class="degiskenler" style="--n:${degiskenler.length}">${degiskenler.map((d) => `<div class="sk degisken"><span class="sembol">${satirIci(d.sembol)}</span><span class="ad">${satirIci(d.ad)}</span>${d.ayrinti ? `<span class="ayrinti">${satirIci(d.ayrinti)}</span>` : ""}</div>`).join("")}</div>` : ""}
      ${esitlikler.length ? `<div class="esitlikler">${esitlikler.map((e) => `<span class="esitlik">${satirIci(e.metin)}</span>`).join("")}</div>` : ""}
      ${sozler.map((e) => `<div class="sk ton soz">${simge("lightbulb.fill")}<span>${satirIci(e.metin)}</span></div>`).join("")}</div>` };
  },

  graph: (s, bilgi) => bilgi.konuId === "g9-fizik-bilimi-fizik-bilimi" ? suGrafigi(s.graph,baslik(s))
    : bilgi.konuId === "g9-enerji-isi-iletim-hizi" && s.graph.series[0]?.name === "Strafor levha"
    ? iletimGrafigi(s.graph, baslik(s))
    : ({ html: `${baslik(s)}<div class="sk grafik-kart">${grafikHtml(s.graph)}</div>` }),

  // Karşılaştırma: iPad'deki gibi satır satır açılır; gizli satırlar yer tutar ve soluk sıra numarası gösterir (ComparisonSlideView).
  comparison: (s) => ({
    html: `${baslik(s)}${s.subtitle ? `<p class="alt-satir">${satirIci(s.subtitle)}</p>` : ""}
    <div class="tablo-kap"><table class="adimli"><thead><tr>${s.columns.map((c) => `<th>${satirIci(c)}</th>`).join("")}</tr></thead>
    <tbody>${s.rows.map((r, i) => `<tr class="satir ${i ? "gizli" : "simdiki"}">${r.slice(0, s.columns.length).map((h, c) => `<td${c ? "" : ` data-no="${i + 1}"`}>${satirIci(h)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    ${s.note ? `<div class="sk ton soz ${s.rows.length > 1 ? "belirsiz" : ""}">${simge("lightbulb.fill")}<span>${satirIci(s.note)}</span></div>` : ""}
    <div class="adim-denetim" ${s.rows.length < 2 ? "hidden" : ""}>${ipucu("Sonraki satır", "sonraki-adim")}</div>`,
    baglan(kok) {
      const satirlar = [...kok.querySelectorAll("tbody tr.satir")], not = kok.querySelector(".soz"), dugme = kok.querySelector('[data-islem="sonraki-adim"]');
      let n = 1;
      const goster = () => {
        satirlar.forEach((r, i) => { r.classList.toggle("gizli", i >= n); r.classList.toggle("simdiki", i === n - 1 && n < satirlar.length + 1 && satirlar.length > 1); });
        not?.classList.toggle("belirsiz", n < satirlar.length);
        dugme?.closest(".adim-denetim")?.toggleAttribute("hidden", n >= satirlar.length);
      };
      const ileri = () => { if (n >= satirlar.length) return false; n++; goster(); return true; };
      dugme?.addEventListener("click", ileri);
      return { ileri, geri() { if (n <= 1) return false; n--; goster(); return true; }, hepsiniAc() { n = satirlar.length; goster(); } };
    },
  }),

  steps: (s) => {
    const tur = s.leadKind ?? (s.lead?.includes("?") ? "question" : "note");
    const [etiket, simgeAdi] = SORU_TURLERI[tur] ?? SORU_TURLERI.note;
    const kartlar = terimler(s.steps);
    const sutun = !s.lead && !kartlar && s.steps.length > 4 ? "iki" : "";
    const liste = s.steps.map((a, i) => {
      const gizli = `adim ${i ? "gizli" : ""}`;
      if (kartlar) {
        const t = kartlar[i];
        return `<li class="${gizli} sk terim" data-i="${i}" data-no="${i + 1}"><div class="terim-ust">${rakam(i + 1)}<b>${satirIci(t.etiket)}</b></div>${t.ayrinti ? `<span class="terim-ayrinti">${satirIci(t.ayrinti)}</span>` : ""}<p>${satirIci(t.metin)}</p></li>`;
      }
      return `<li class="${gizli} sk" data-i="${i}" data-no="${i + 1}">${rakam(i + 1)}<span class="adim-metin">${satirIci(a)}</span></li>`;
    }).join("");
    const hatirla = s.recallFrom?.length ? `<p class="hatirla" data-hatirla="${kac(s.recallFrom.join(","))}">${simge("arrow.uturn.backward")}<span>Hatırlayalım</span></p>` : "";
    const soru = s.lead ? `<div class="sk ton lead-kart ${tur}">${etiket ? `<div class="lead-etiket">${simge(simgeAdi)}<span>${etiket}</span></div>` : ""}<p>${satirIci(s.lead)}</p></div>` : "";
    return {
      html: `${baslik(s)}${hatirla}<div class="adimlar-duzeni ${s.lead ? "yan" : ""} ${boy(s.steps.join("").length + (s.lead?.length ?? 0), s.lead ? 170 : 330, s.lead ? 330 : 600)}">${soru}<ol class="adimlar ${kartlar ? "terimler" : ""} ${sutun}" ${kartlar ? `style="--kol:${kolonSayisi(s.steps.length)}"` : ""}>${liste}</ol></div>`,
      baglan(kok) {
        const dugme = kok.querySelector('[data-islem="sonraki-adim"]');
        const ac = () => {
          const g = kok.querySelector(".adim.gizli");
          if (!g) return false;
          g.classList.remove("gizli");
          if (!kok.querySelector(".adim.gizli")) dugme?.closest(".adim-denetim")?.setAttribute("hidden", "");
          return true;
        };
        dugme?.addEventListener("click", ac);
        kok.querySelector(".adimlar")?.addEventListener("click", ac); // ekrandaki düğme yok: karta dokunmak da sıradaki adımı açar
        // İleri oku önce adımları açar, hepsi açılınca sonraki slayta geçer; geri oku adımları sondan kapatır (iPad gibi).
        return {
          ileri: ac,
          hepsiniAc() { while (ac()); },
          geri() {
            const acik = [...kok.querySelectorAll(".adim:not(.gizli)")];
            if (acik.length <= 1) return false;
            acik.at(-1).classList.add("gizli");
            dugme?.closest(".adim-denetim")?.removeAttribute("hidden");
            return true;
          },
        };
      },
    };
  },

  quickCheck: (s) => ({
    html: `${baslik({ title: s.title ?? "Hızlı yoklama" })}<div class="sk ton soru-kart">${simge("questionmark.circle.fill", "soru-simge")}<p class="soru">${satirIci(s.question)}</p></div>
      <div class="secenekler">${s.options.map((o, i) => `<button class="secenek sk" data-i="${i}"><b>${"ABCDE"[i]}</b><span>${satirIci(o)}</span>${simge("checkmark.circle.fill", "tik")}${simge("xmark.circle.fill", "capraz")}</button>`).join("")}</div>
      <div class="geri-bildirim sk ton" hidden></div>`,
    baglan(kok) {
      let acildi = false;
      const ac = (b, i) => {
        const dogru = i === s.answerIndex;
        acildi = true;
        kok.querySelectorAll(".secenek").forEach((x) => { x.disabled = true; });
        if (b) b.classList.add(dogru ? "dogru" : "yanlis");
        kok.querySelector(`.secenek[data-i="${s.answerIndex}"]`).classList.add("dogru");
        const gb = kok.querySelector(".geri-bildirim");
        gb.hidden = false;
        gb.innerHTML = `${simge("checkmark.seal.fill")}<span><strong>${b ? (dogru ? "Doğru." : "Yanlış.") : `Doğru yanıt ${"ABCDE"[s.answerIndex]}.`}</strong> ${satirIci(s.explanation ?? "")}</span>`;
      };
      kok.querySelectorAll(".secenek").forEach((b) => b.addEventListener("click", () => { if (!acildi) ac(b, +b.dataset.i); }));
      // İleri oku (ya da sınıfın tahmininden sonra) doğru yanıtı ve gerekçeyi açar.
      return { ileri() { if (acildi) return false; ac(null, s.answerIndex); return true; }, geri() { return false; }, hepsiniAc() { if (!acildi) ac(null, s.answerIndex); } };
    },
  }),

  // İddia ve gerekçe: iddialar baştan görünür; yargı ve gerekçe dokunarak ya da ileri okuyla sırayla açılır (ClaimCheckSlideView).
  claimCheck: (s) => ({
    html: `${baslik(s)}${s.prompt ? `<p class="alt-satir">${satirIci(s.prompt)}</p>` : ""}
      <div class="onermeler ${s.items.length > 1 ? "cift" : ""}">${s.items.map((it, i) => {
        const [ad, simgeAdi, sinif] = YARGI[it.verdict] ?? YARGI.depends;
        return `<button class="onerme sk" data-i="${i}" type="button"><div class="onerme-ust">${s.items.length > 1 ? rakam(i + 1) : ""}<p>${satirIci(it.statement)}</p></div>
          <div class="yargi ${sinif} gizli-yargi"><div class="yargi-baslik">${simge(simgeAdi)}<span>${ad}</span></div><p>${satirIci(it.explanation ?? "")}</p></div>
          <div class="yargi-ipucu">${simge("hand.tap")}<span>Doğru mu, yanlış mı? · Dokun ya da ilerle</span></div></button>`;
      }).join("")}</div>
      <div class="adim-denetim">${ipucu("Yanıtı aç", "sonraki-adim")}</div>`,
    baglan(kok) {
      const kartlar = [...kok.querySelectorAll(".onerme")], dugme = kok.querySelector('[data-islem="sonraki-adim"]');
      const dokunulan = new Set();
      let n = 0;
      const goster = () => {
        kartlar.forEach((k, i) => {
          const acik = i < n || dokunulan.has(i);
          k.classList.toggle("acik", acik);
          k.classList.toggle("simdiki", n > 0 && i === n - 1);
          k.querySelector(".yargi").classList.toggle("gizli-yargi", !acik);
          k.querySelector(".yargi-ipucu").hidden = acik;
          k.classList.remove("yargi-dogru", "yargi-yanlis", "yargi-duruma");
          if (acik) k.classList.add(k.querySelector(".yargi").dataset.sinif);
        });
        dugme?.closest(".adim-denetim")?.toggleAttribute("hidden", n >= kartlar.length);
      };
      kartlar.forEach((k, i) => { k.querySelector(".yargi").dataset.sinif = "yargi-" + (k.querySelector(".yargi").className.match(/yargi-(\w+)/)?.[1] ?? "duruma"); k.addEventListener("click", () => { dokunulan.add(i); goster(); }); });
      dugme?.addEventListener("click", () => { if (n < kartlar.length) { n++; goster(); } });
      goster();
      return { ileri() { if (n >= kartlar.length) return false; n++; goster(); return true; }, geri() { if (n <= 0) return false; n--; goster(); return true; }, hepsiniAc() { n = kartlar.length; goster(); } };
    },
  }),

  writtenQuestion: (s) => ({
    html: `${baslik(s, ZORLUK[s.difficulty] ? `<span class="zorluk-rozeti ${ZORLUK[s.difficulty][1]}">${ZORLUK[s.difficulty][0]}</span>` : "")}
      <div class="yazili"><div class="sk soru-kart"><p class="soru">${satirIci(s.question)}</p>${resim(s.image, "Soru görseli")}</div>
      <div class="cozum-kap">${s.graph ? `<div class="sk grafik-kart">${grafikHtml(s.graph)}</div>` : ""}<ol class="cozum">${s.solution.map((a, i) => `<li class="adim sk gizli" data-i="${i}" data-no="${i + 1}">${rakam(i + 1)}<span class="adim-metin">${satirIci(a)}</span></li>`).join("")}</ol>
      <p class="yanit sk ton gizli">${simge("checkmark.seal.fill")}<span><strong>Cevap:</strong> ${satirIci(s.answer ?? "")}</span></p>
      <button class="dugme" data-islem="cozum">Çözümü göster</button></div></div>`,
    baglan(kok) {
      const dugme = kok.querySelector('[data-islem="cozum"]');
      dugme.addEventListener("click", () => {
        const g = kok.querySelector(".cozum .gizli");
        if (g) { g.classList.remove("gizli"); dugme.textContent = kok.querySelector(".cozum .gizli") ? "Sonraki adım" : "Cevabı göster"; return; }
        kok.querySelector(".yanit").classList.remove("gizli");
        dugme.hidden = true;
      });
      const yanit = kok.querySelector(".yanit");
      const adimlar_ = () => [...kok.querySelectorAll(".cozum .adim")];
      return {
        ileri() { if (dugme.hidden) return false; dugme.click(); return true; },
        hepsiniAc() { adimlar_().forEach((x) => x.classList.remove("gizli")); yanit.classList.remove("gizli"); dugme.hidden = true; },
        geri() {
          if (!yanit.classList.contains("gizli")) { yanit.classList.add("gizli"); dugme.hidden = false; dugme.textContent = "Cevabı göster"; return true; }
          const acik = [...kok.querySelectorAll(".cozum .adim:not(.gizli)")];
          if (!acik.length) return false;
          acik.at(-1).classList.add("gizli");
          dugme.textContent = acik.length > 1 ? "Sonraki adım" : "Çözümü göster";
          return true;
        },
      };
    },
  }),

  animation: (s, bilgi) => ({ html: `${baslik(s)}${animasyonHtml(s)}`, baglan: (kok) => animasyonBaglan(kok, s, bilgi) }),
  simulation: (s) => ({ html: `${baslik(s)}${simulasyonHtml(s)}`, baglan: (kok) => simulasyonBaglan(kok, s) }),
};

// Kart ızgarası: 4 → 2+2, 5 → 3+2, 6 → 3+3 (üst sıra dolu, alt sıra ortalı); 7–8 → 4 sütun.
const kolonSayisi = (n) => (n <= 3 ? Math.max(1, n) : n === 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : n === 9 ? 3 : 4);

export function slaytCiz(s, bilgi = {}) {
  // Yalnızca web'de olan animasyon: iPad'de de geçerli bir slayt (ör. steps) üzerine `webScene: {scene, beats, start}` eklenir;
  // web bunu animasyon oynatıcısıyla gösterir, iPad alan adını yok sayıp yazılı slaydı gösterir.
  if (s.webScene) s = { ...s, type: "animation", scene: s.webScene.scene, beats: s.webScene.beats, start: s.webScene.start ?? {} };
  // Aynı yöntemle yalnızca-web simülasyon (serbest mod + Deney modu): `webSim: {simulation, start}`; iPad yazılı adımları gösterir.
  else if (s.webSim) s = { ...s, type: "simulation", simulation: s.webSim.simulation, start: s.webSim.start ?? {} };
  return (cizicilar[s.type] ?? ((x) => ({ html: `${baslik(x)}<div class="sk"><p class="not">${simge("exclamationmark.triangle")} Bu slayt türü (${kac(x.type)}) web sürümünde desteklenmiyor.</p></div>` })))(s, bilgi);
}
