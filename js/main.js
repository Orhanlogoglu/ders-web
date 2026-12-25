import { anaUniteler, sonUniteYaz, DERSLER, ders, dersOfSinif, siniflar, dizin, konu, mufredat, konuKonumu, kaynakSatiri, gorsel, bankaUnitesi, altkonular, slaytAlti, altListesi, altEtiketi, soruDosyasi, gorunur } from "./content.js";
import { belgeHtml } from "./belgeler.js";
import { sorulariSec, listeHtml, soruHtml, soruBaglan, kitapHtml, ekBaglan, dogruMu } from "./sorular.js";
import { soruSonucuYaz, soruSonuclariniSil } from "./state.js";
import { etkinlikDizini, etkinlikYukle, etkinlikHtml, etkinlikBaglan, listeHtml as etkinlikListesi } from "./etkinlik.js";
import { slaytCiz } from "./slides/index.js";
import { satirIci, kac } from "./richtext.js";
import { ac as geriBildirimAc } from "./geribildirim.js";
import { kalemKur } from "./kalem.js";
import { dengeliDuzen } from "./anim/duzen.js";
import { sigdir } from "./sigdir.js";
import { sonDers, sonDersYaz, konuIlerleme, konuIlerlemeYaz } from "./state.js";
import { alanRengi, alanSimgesi, DERS_SIMGELERI } from "./giris/tema.js";
import { kapakDosyasi } from "./giris/kapaklar.js";
import { logolariBaglan } from "./giris/logolar.js";
import { simge, ok } from "./simgeler/simgeler.js";
import { UNITE_SIMGELERI } from "./simgeler/unite.js";

const uygulama = document.getElementById("app");
let _dizin;
let kanca = null;
let sonSlayt = { konu: null, i: -1 }; // bir önceki gösterilen slayt (geri dönüşte adımları açmak için) // açık slaydın ileri/geri/temizle kancaları (animasyon adımları)

function ciz(html, renk, sinif = "") {
  uygulama.style.setProperty("--ders", renk ?? "var(--vurgu)");
  uygulama.className = sinif;
  uygulama.innerHTML = html;
  window.scrollTo(0, 0);
  logolariBaglan(uygulama);
  // Sunum ekranlarında düğme üst çubukta; diğer her sayfada (ders listesi, sınıf, ünite, soru listesi) köşede yüzer.
  if (sinif !== "sunum-sayfasi") {
    const dugme = document.createElement("button");
    dugme.className = "kapsul geribildirim-yuzer";
    dugme.innerHTML = `${simge("pencil")}<span>Geri bildirim</span>`;
    dugme.addEventListener("click", () => {
      const baslik = uygulama.querySelector("h1")?.textContent?.trim() ?? "";
      const altBaslik = uygulama.querySelector(".ust-metin p")?.textContent?.trim() ?? "";
      geriBildirimAc({ ders: "", sinif: "", konu: [baslik, altBaslik].filter(Boolean).join(" — ") || "Ana sayfa", baslik: "", adres: location.href });
    });
    uygulama.append(dugme);
  }
}

const uniteSimgesi = (unite) => UNITE_SIMGELERI[unite.id] ?? alanSimgesi(unite.field);
const sinifNo = (baslik) => baslik.match(/\d+/)?.[0] ?? null;
const konuSayisi = (sinif) => anaUniteler(sinif).reduce((n, u) => n + (u.topics?.length ?? 0), 0);
const gerekirse = (cond, s) => (cond ? s : "");

/** Yuvarlak simge düğmesi (CircleIconButton, 60 pt). */
const daireDugme = (ad, etiket, ozellik = "") => `<${ozellik.includes("href=") ? "a" : "button"} class="daire-dugme" aria-label="${kac(etiket)}" ${ozellik}>${simge(ad)}</${ozellik.includes("href=") ? "a" : "button"}>`;

/** Dersin logosu: ders renginde %14 yuvarlak yüzeyin içinde hareketli Canvas çizimi (SubjectLogo). */
const dersLogosu = (d, sinif = "") => `<span class="ders-logosu ${sinif}" style="--r:${d.renk}" aria-hidden="true"><canvas data-logo="${d.id}"></canvas></span>`;

/** Dersler ekranının işareti: dört dersin simgesi 2×2 (AppMark). */
const uygulamaIsareti = () => `<span class="uygulama-isareti" aria-hidden="true">${DERSLER.map((d) => `<i style="--r:${d.renk}">${simge(DERS_SIMGELERI[d.id])}</i>`).join("")}</span>`;

// ── Dersler (giriş) ─────────────────────────────────────────────
async function anaSayfa() {
  const son = sonDers();
  const m = await mufredat();
  const kartlar = DERSLER.map((d) => {
    const liste = m.grades.filter((g) => g.id[0] === d.onek && (!g.schoolType || g.schoolType === "anadolu-lisesi"));
    const no = liste.map((g) => +sinifNo(g.title)).filter(Boolean);
    const aralik = no.length ? (Math.min(...no) === Math.max(...no) ? `${no[0]}. sınıf` : `${Math.min(...no)}–${Math.max(...no)}. sınıf`) : "";
    const uniteler = liste.reduce((n, g) => n + anaUniteler(g).length, 0), konular = liste.reduce((n, g) => n + konuSayisi(g), 0);
    return `<a class="kart ders-karti" href="#/ders/${d.id}" style="--r:${d.renk}">
      <span class="son ${son === d.id ? "" : "gizli-rozet"}">Son çalışılan</span>
      ${dersLogosu(d, "buyuk")}
      <span class="ders-metin"><b class="ders-adi">${d.ad}</b><span class="ders-aralik">${aralik}</span><span class="sayi">${uniteler} ünite · ${konular} konu</span></span>
      <i class="ders-serit"></i></a>`;
  }).join("");
  ciz(`<main class="ekran giris">
    <header class="ust">${uygulamaIsareti()}<div class="ust-metin"><h1>Dersler</h1><p>Bir ders seçin</p></div>${daireDugme("doc.richtext", "Müfredat belgesi", 'href="#/belgeler"')}</header>
    <div class="kart-dizisi">${kartlar}</div></main>`, null, "acik-zemin");
}

// ── Sınıf seçimi ────────────────────────────────────────────────
function sinifKartlari(d, liste) {
  const kartlar = liste.map((g) => {
    const no = sinifNo(g.title), uniteler = anaUniteler(g);
    const dizi = uniteler.length <= 4 ? 2 : 3;
    const satirlar = [];
    for (let i = 0; i < uniteler.length; i += dizi) satirlar.push(uniteler.slice(i, i + dizi));
    const mozaik = satirlar.map((s) => `<div class="mozaik-satir">${s.map((u) => {
      const renk = alanRengi(u.field), dosya = kapakDosyasi(u.id);
      return `<span class="mozaik-kare" style="--alan:${renk}">${dosya ? `<img src="${gorsel(dosya)}" alt="" loading="lazy">` : ""}<i></i></span>`;
    }).join("")}</div>`).join("");
    return `<a class="kart sinif-karti" href="#/ders/${d.id}/${g.id}" aria-label="${kac(g.title)}, ${uniteler.length} ünite, ${konuSayisi(g)} konu">
      <span class="sinif-no"><b>${no ?? kac(g.title)}</b><span>Sınıf</span></span>
      <span class="mozaik" aria-hidden="true">${mozaik}</span>
      <span class="sayi"><span>${uniteler.length} ünite</span><span>${konuSayisi(g)} konu</span></span></a>`;
  }).join("");
  return `<main class="ekran sinif-secimi">
    <header class="ust">${daireDugme("chevron.left", "Derslere dön", 'href="#/"')}${dersLogosu(d)}
      <div class="ust-metin"><h1>${d.ad}</h1><p>Sınıf seçin</p></div></header>
    <div class="kart-dizisi">${kartlar}</div></main>`;
}

// ── Sınıf: üniteler (solda) ve seçili ünitenin konuları (sağda) ──
/** Ünitenin soru bankası kartı (yoksa boş). */
function bankaKarti(unite) {
  const b = bankaUnitesi(unite.id, _dizin.banka ?? {});
  if (!b) return "";
  const n = Object.values(_dizin.banka[b]).reduce((a, c) => a + c, 0);
  return `<a class="kart konu-satiri banka-karti" href="#/sorular/${unite.id}">${simge("questionmark.circle.fill", "banka-simge")}<b class="konu-ad">Soru bankası</b><small class="sayi">${n} soru</small></a>`;
}

function sinifSayfasi(d, sinif, uniteId) {
  const var_ = _dizin.konular;
  const secili = sinif.units.find((u) => u.id === uniteId) ?? sinif.units[0];
  sonUniteYaz(secili.id);
  const programlar = { onceki: `Önceki Ortaöğretim ${d.ad} Dersi Öğretim Programı`, maarif: "Türkiye Yüzyılı Maarif Modeli" };
  const ana = anaUniteler(sinif).length;
  const eskiBaslik = `<p class="program" style="margin:calc(10 * var(--u)) 0 0;padding:calc(10 * var(--u)) calc(8 * var(--u)) 0;border-top:1px solid rgba(127,127,127,.35);font-weight:700">Yalnızca 2018 programında</p>`;
  const satirlar = sinif.units.map((u, i) => `${u.eski && i === ana ? eskiBaslik : ""}<a class="unite-satiri ${u.id === secili.id ? "secili" : ""}" href="#/ders/${d.id}/${sinif.id}/${u.id}" style="--alan:${alanRengi(u.field)}" ${u.id === secili.id ? 'aria-current="true"' : ""}>
      <i class="serit"></i><span class="unite-ic"><span class="unite-no">${simge(uniteSimgesi(u))}<span>${u.eski ? "Ek ünite" : `${i + 1}. Ünite`}</span></span>
      <b class="unite-ad">${satirIci(u.title)}</b><span class="sayi">${u.topics.length} konu</span></span></a>`).join("");
  const konular = secili.topics.map((t, i) => {
    const varlik = var_[t.id];
    if (!varlik) {
      return `<div class="kart konu-satiri hazirlaniyor"><span class="rakam-rozeti">${i + 1}</span><b class="konu-ad">${satirIci(t.title)}</b><span class="durum-rozeti">Hazırlanıyor</span></div>`;
    }
    const n = varlik.slayt, ilerleme = Math.min(konuIlerleme(t.id) + 1, n);
    return `<a class="kart konu-satiri" href="#/konu/${t.id}${t.sharedSlide ? `/${t.sharedSlide}` : ""}"><span class="rakam-rozeti dolu">${i + 1}</span><b class="konu-ad">${satirIci(t.title)}</b>
      <small class="sayi">${konuIlerleme(t.id) ? `${ilerleme}/${n} slayt` : `${n} slayt`}</small></a>`;
  }).join("");
  return `<main class="ekran sinif-ekrani">
    <header class="ust">${daireDugme("chevron.left", "Sınıflar", `href="#/ders/${d.id}"`)}
      <div class="ust-metin"><h1 class="orta">${kac(sinif.title)}</h1><p class="program">${kac(programlar[secili.eski ? "onceki" : sinif.program] ?? "")}</p></div></header>
    <div class="sinif-govde">
      <nav class="unite-listesi" aria-label="Üniteler">${satirlar}</nav>
      <section class="unite-ayrinti" style="--alan:${alanRengi(secili.field)}">
        <h2 class="slayt-baslik-metin">${satirIci(secili.title)}</h2>
        <div class="konu-listesi">${konular || '<p class="alt">Bu ünitede henüz web sürümünde konu yok.</p>'}${bankaKarti(secili)}</div></section>
    </div></main>`;
}

async function belgeSayfasi(dersId, belgeId) {
  const id = ders(dersId) ? dersId : (sonDers() ?? "fizik");
  const d = ders(id);
  ciz(`<main class="ekran belge-ekrani">
    <header class="ust">${daireDugme("chevron.left", "Geri", `href="${ders(dersId) ? `#/ders/${d.id}` : "#/"}"`)}
      <div class="ust-metin"><h1 class="orta">Müfredat belgesi</h1><p class="program">MEB öğretim programları</p></div></header>
    ${belgeHtml(DERSLER, id, belgeId)}</main>`, d.renk, "acik-zemin");
}

async function dersSayfasi(dersId, sinifId, uniteId) {
  const d = ders(dersId);
  if (!d) return anaSayfa();
  sonDersYaz(dersId);
  const liste = await siniflar(dersId);
  _dizin ??= await dizin();
  const sinif = liste.find((g) => g.id === sinifId);
  if (!sinif) return ciz(sinifKartlari(d, liste), d.renk, "acik-zemin");
  ciz(sinifSayfasi(d, sinif, uniteId), d.renk, "acik-zemin");
  const unl = uygulama.querySelector(".unite-listesi"), sec = unl?.querySelector(".secili"); // seçili ünite listede görünsün
  if (unl && getComputedStyle(unl).flexDirection === "column") unl.style.maxHeight = `${innerHeight - unl.getBoundingClientRect().top - 16}px`;
  if (sec) { const L = unl.getBoundingClientRect(), r = sec.getBoundingClientRect(); if (r.bottom > L.bottom || r.top < L.top) unl.scrollTop += r.top - L.top - (L.height - r.height) / 2; if (r.right > L.right || r.left < L.left) unl.scrollLeft += r.left - L.left - (L.width - r.width) / 2; }
}

// ── Konu sunumu ─────────────────────────────────────────────────
/** Alt çubuktaki noktalı ilerleme (DotProgress): geçilenler soluk mavi, geçerli büyük mavi, gelecekler soluk gri. */
function noktalar(i, n) {
  const enBuyuk = 7, adimEn = 22;
  const w = Math.min(320, Math.max(n - 1, 0) * adimEn + 2 * enBuyuk), h = 28;
  const adim = n > 1 ? (w - 2 * enBuyuk) / (n - 1) : 0;
  const r = n > 1 ? Math.min(4.5, Math.max(1.5, (adim - 3) / 2)) : 4.5;
  const gecerli = Math.min(enBuyuk, r * 1.6);
  const ilk = n > 1 ? enBuyuk : w / 2;
  let ic = "";
  for (let k = 0; k < n; k++) {
    const sinif = k < i ? "g" : k === i ? "s" : "y";
    ic += `<circle class="${sinif}" cx="${(ilk + k * adim).toFixed(2)}" cy="${h / 2}" r="${k === i ? gecerli : r}"/>`;
  }
  return `<svg class="noktalar" viewBox="0 0 ${w} ${h}" style="--w:${w};--h:${h}" aria-hidden="true">${ic}</svg>`;
}

// Program dışı (beyondProgram) slaytlarda başlığın altına görünür "Ek bilgi" notu.
const ekBilgiNotu = `<p class="ek-bilgi-notu" style="margin:0;padding:calc(8 * var(--u)) calc(16 * var(--u));border-left:calc(5 * var(--u)) solid var(--alan,var(--vurgu));border-radius:calc(8 * var(--u));background:rgba(127,127,127,.10);font-size:calc(22 * var(--u));line-height:1.3;color:var(--yazi)"><strong>Ek bilgi:</strong> Bu slayt öğretim programında yer almaz; ek bilgi olarak verilmiştir.</p>`;
const ekBilgiEkle = (s, html) => !s.beyondProgram ? html
  : /<header class="slayt-baslik">[\s\S]*?<\/header>/.test(html) ? html.replace(/(<header class="slayt-baslik">[\s\S]*?<\/header>)/, `$1${ekBilgiNotu}`)
  : ekBilgiNotu + html;

const rozet = (s) => [
  gerekirse(s.beyondProgram, `<span class="etiket">${simge("plus.circle.fill")}<span>Ek bilgi</span></span>`),
  gerekirse(s.enrichment, `<span class="etiket">${simge("sparkles")}<span>Zenginleştirme</span></span>`),
].join("");

const SONRA_BANKA = ["m9-sayilar-", "g12-kuvvet-ve-hareket-", "g12-enerji-", "g12-dalgalar-", "g12-dalga-mekanigi-", "g12-modern-fizigin-goruntuleme-", "g12-basit-harmonik-", "g12-modern-fizik-ozel-", "g12-modern-fizik-compton-", "g12-modern-fizigin-laser-", "g12-modern-fizigin-nanoteknoloji", "g12-modern-fizigin-yari-iletken-", "g12-modern-fizigin-super-iletkenler", "g12-modern-fizik-kuantum-", "g12-modern-fizik-fotoelektrik-", "g12-atom-fizigine-giris-", "g12-cembersel-hareket-", "g9-enerji-", "g9-akiskanlar-", "g9-kuvvet-ve-hareket-", "g9-fizik-bilimi-", "g10-dalgalar-", "g10-kuvvet-ve-hareket-", "g10-enerji-", "g10-elektrik-", "g11-kuvvet-ve-hareket-", "g11-elektrik-", "g11-optik-"];
async function konuSayfasi(konuId, indeks) {
  const [k, konum] = await Promise.all([konu(konuId), konuKonumu(konuId)]);
  const sinif = konum?.sinif;
  const d = dersOfSinif(sinif?.id ?? konuId);
  const alan = konum?.unite?.field;
  _dizin ??= await dizin();
  const bk = konum ? konuBankasi(konum.unite.id, konuId) : null;
  const bankaYolu = bk ? await bankaBaglantisi(konum.unite.id, konuId, bk, indeks) : "";
  const n = k.slides.length;
  const i = Math.max(0, Math.min(n - 1, indeks));
  // Öğretmen isteği (2026-12-23; 11. sınıf Kuvvet ve Hareket, Elektrik): konu anlatımı bitince "ileri" konunun soru bankasına geçer.
  const sonraBanka = bk && i === n - 1 && SONRA_BANKA.some((u) => konuId.startsWith(u)) ? `#/sorular/${konum.unite.id}/${bk.ad}` : "";
  konuIlerlemeYaz(konuId, i);
  const ortak = konum?.giris.sharedTopicId && !konum.giris.sharedSlide ? konum.giris.title : null; // ortak konu, açıldığı programdaki adıyla
  const s = ortak && i === 0 && k.slides[0].type === "title" ? { ...k.slides[0], title: ortak } : k.slides[i];
  const { html, baglan } = slaytCiz(s, { alan: alanRengi(alan), konuId });
  const geri = `#/ders/${d.id}/${sinif?.id ?? ""}${konum ? "/" + konum.unite.id : ""}`;
  const simgeAdi = konum ? uniteSimgesi(konum.unite) : alanSimgesi(alan);
  ciz(`<div class="sunum-zemin"><div class="sunum" style="--alan:${alanRengi(alan)}">
    <header class="sunum-ust">${daireDugme("xmark", "Kapat", `href="${geri}"`)}
      <span class="sunum-simge">${simge(simgeAdi)}</span><span class="sunum-baslik">${satirIci(ortak ?? k.title)}</span>
      <span class="sunum-ek">${rozet(s)}${bk ? `<a class="kapsul" data-islem="soru-bankasi" href="${bankaYolu}">${simge("questionmark.circle.fill")}<span>Soru bankası</span></a>` : ""}<button class="kapsul" data-islem="kalem" aria-pressed="false">${simge("scribble.variable")}<span>Tahtaya çiz</span></button><button class="kapsul" data-islem="geri-bildirim">${simge("pencil")}<span>Geri bildirim</span></button></span></header>
    <div class="sahne"><article class="slayt tur-${s.type}">${ekBilgiEkle(s, html)}</article></div>
    <footer class="sunum-alt">
      <button class="ok-dugme" data-git="${i - 1}" aria-label="Önceki slayt" ${i === 0 ? "disabled" : ""}>${ok("sol")}</button>
      <div class="ilerleme" role="status" aria-label="Slayt ${i + 1} / ${n}">${noktalar(i, n)}<span class="sayac"><span class="gizli-sayac">${n} / ${n}</span><span class="gercek">${i + 1} / ${n}</span></span></div>
      ${sonraBanka ? `<button class="ok-dugme birincil" data-git="${n}" style="width:auto;border-radius:999px;display:flex;align-items:center;gap:calc(10 * var(--u));padding:0 calc(26 * var(--u));font-size:calc(26 * var(--u));font-weight:600">Soru bankası ${ok("sag").replace("<svg", '<svg style="width:auto;height:50%"')}</button>`
    : `<button class="ok-dugme birincil" data-git="${i + 1}" aria-label="Sonraki slayt" ${i === n - 1 ? "disabled" : ""}>${ok("sag")}</button>`}</footer></div></div>`, d.renk, "sunum-sayfasi");
  kanca?.temizle?.();
  dengeliDuzen(uygulama.querySelector(".slayt"), konuId);
  kanca = baglan?.(uygulama.querySelector(".slayt")) ?? null;
  kalemKur(uygulama.querySelector(".sunum"));
  sigdir(uygulama.querySelector(".sahne"));
  // Önceki slayta dönülünce adımlı slayt iPad'deki gibi tamamen açık gelir.
  if (sonSlayt.konu === konuId && sonSlayt.i === i + 1) kanca?.hepsiniAc?.();
  sonSlayt = { konu: konuId, i };
  kaynaklariYaz(uygulama);
  uygulama.querySelectorAll("[data-alan-simgesi]").forEach((e) => { e.innerHTML = simge(simgeAdi); });
  uygulama.querySelectorAll("[data-hatirla]").forEach(async (e) => {
    const adlar = (await Promise.all(e.dataset.hatirla.split(",").map(konuKonumu))).filter(Boolean).map((x) => `${x.sinif.title}: ${x.giris.title}`);
    e.querySelector("span").textContent = ["Hatırlayalım", ...adlar].join(" · ");
  });
  uygulama.querySelector('[data-islem="geri-bildirim"]').addEventListener("click", () => geriBildirimAc({
    ders: d.ad, sinif: sinif?.title ?? "", konu: k.title, slayt: i + 1, toplam: n,
    baslik: (s.title ?? "").replace(/[*_]|<\/?u>/g, ""), adres: location.href,
  }));
  const git = (j) => {
    if (j > i && kanca?.ileri?.()) return;
    if (j < i && kanca?.geri?.()) return;
    if (j === n && sonraBanka) { location.hash = sonraBanka; return; }
    if (j >= 0 && j < n) location.hash = `#/konu/${konuId}/${j}`; };
  uygulama.querySelectorAll("[data-git]").forEach((b) => b.addEventListener("click", () => git(+b.dataset.git)));
  konuSayfasi.klavye = (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") git(i + 1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") git(i - 1);
  };
}

/** Görsellerin altına lisansın gereği kaynak satırını yazar (iPad: AssetImageView). */
function kaynaklariYaz(kok) {
  kok.querySelectorAll("[data-kaynak]").forEach(async (el) => {
    const satir = await kaynakSatiri(el.dataset.kaynak);
    if (satir) el.textContent = satir; else el.remove();
  });
}

document.addEventListener("keydown", (e) => {
  if (/^#\/(konu|soru)\//.test(location.hash) && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) konuSayfasi.klavye?.(e);
});

// ── Soru bankası ────────────────────────────────────────────────
let banka = null; // { unite, secim, sorular } — liste ve soru ekranı aynı süzgeci paylaşır
async function uniteBilgisi(uniteId) {
  const m = await mufredat();
  for (const sinif of m.grades) for (const unite of sinif.units) if (unite.id === uniteId) return { sinif, unite };
  return null;
}
/** Konunun banka dosyası adı (12. sınıf fen lisesi üniteleri Anadolu bankasını kullanır) ve sorusu varsa {b, ad}. */
function konuBankasi(uniteId, konuId) {
  const b = bankaUnitesi(uniteId, _dizin?.banka ?? {});
  if (!b) return null;
  const ad = uniteId !== b && konuId.startsWith(uniteId) ? b + konuId.slice(uniteId.length) : konuId;
  return _dizin.banka[b][ad] ? { b, ad } : null;
}
/** Sunumdaki "Soru bankası" bağlantısı: slaytın alt başlığında en az 8 görünür soru varsa yalnız o alt başlık, yoksa konunun tümü. */
const ALT_EN_AZ = 8;
async function bankaBaglantisi(uniteId, konuId, bk, slayt) {
  const taban = `#/sorular/${uniteId}/${bk.ad}`;
  try {
    const altlar = (await altkonular())[konuId];
    const a = slaytAlti(altlar, Math.max(0, Math.min(slayt, 999)));
    if (!a) return taban;
    const d = await soruDosyasi(bk.b, bk.ad);
    const say = d.questions.filter((q) => gorunur(q) && altEtiketi(q) === a.alt).length;
    return say >= ALT_EN_AZ ? `${taban}/${a.alt}` : taban;
  } catch { return taban; }
}
async function bankaHazirla(uniteId, konuAd, altId) {
  _dizin ??= await dizin();
  const konum = await uniteBilgisi(uniteId);
  const b = konum && bankaUnitesi(uniteId, _dizin.banka ?? {});
  if (!b) return null;
  if (banka?.unite !== uniteId || (konuAd && (banka.konuAd !== konuAd || (banka.altId ?? "") !== (altId ?? "")))) {
    const var_ = _dizin.banka[b];
    const konular = konum.unite.topics.map((t) => {
      const ad = konum.unite.id !== b && t.id.startsWith(konum.unite.id) ? b + t.id.slice(konum.unite.id.length) : t.id;
      return { ad, id: t.id, baslik: t.title };
    }).filter((k, i, L) => var_[k.ad] && L.findIndex((x) => x.ad === k.ad) === i);
    const karma = var_.karma ? [{ ad: "karma", baslik: "Ünite karması" }] : [];
    banka = { unite: uniteId, b, konum, konular: [...konular, ...karma], secim: { dosyalar: new Set(), zorluk: new Set(), tur: new Set(), kalip: new Set(), kaynak: new Set(), durum: new Set(), alt: new Set(), bicim: new Set(), ara: "", disi: false }, sorular: [], gorunum: "kart", sayfa: 0, yakin: 1, adet: 6, cevaplar: false, secilen: {} };
    // Sunumdaki "Soru bankası" düğmesi: yalnız o konunun soruları, sayfa görünümünde, sayfada 16 soru.
    if (konuAd && banka.konular.some((x) => x.ad === konuAd)) { banka.konuAd = konuAd; banka.altId = altId ?? ""; banka.secim.dosyalar.add(konuAd); if (altId) banka.secim.alt.add(altId); banka.gorunum = "sayfa"; banka.adet = 16; }
  }
  banka.sorular = await sorulariSec(b, banka.konular.map((k) => k.ad), banka.secim);
  return banka;
}
async function bankaSayfasi(uniteId, konuAd, altId) {
  const k = await bankaHazirla(uniteId, konuAd, altId);
  if (!k) return ciz(`<main class="ekran"><header class="ust">${daireDugme("chevron.left", "Geri", 'href="#/"')}<div class="ust-metin"><h1>Soru bankası yok</h1><p>Bu ünite için soru bankası henüz web sürümünde yok.</p></div></header></main>`, null, "acik-zemin");
  const d = dersOfSinif(k.konum.sinif.id);
  const geri = `#/ders/${d.id}/${k.konum.sinif.id}/${uniteId}`;
  const etkinlikler = etkinlikListesi(uniteId, (await etkinlikDizini())[uniteId]);
  const altlariBul = async () => { // süzgeçte tek konu seçiliyse onun alt başlıkları
    const secili = k.secim.dosyalar.size === 1 ? k.konular.find((x) => x.ad === [...k.secim.dosyalar][0]) : null;
    k.altlar = secili?.id ? altListesi((await altkonular())[secili.id]) : [];
  };
  const goster = () => {
    const kap = uygulama.querySelector(".banka-icerik");
    const eski = { panel: kap.querySelector(".banka-panel")?.scrollTop ?? 0, sonuc: kap.querySelector(".banka-sonuc")?.scrollTop ?? 0 };
    let kitap = null;
    if (k.gorunum === "sayfa") {
      const r = kitapHtml(k.sorular, { sayfa: k.sayfa, adet: k.adet, bankaUnitesi: k.b, baslik: `${k.konum.unite.title} · Soru bankası`, cevaplar: k.cevaplar, secilen: k.secilen, unite: uniteId });
      k.sayfa = r.p;
      kitap = { html: r.html, araclar: `<div class="kitap-araclar" role="toolbar" aria-label="Sayfa araçları">
        <button class="daire-dugme kucuk" data-islem="sayfa-onceki" aria-label="Önceki sayfa" ${r.p === 0 ? "disabled" : ""}>‹</button>
        <span class="kitap-sayfa-no">Sayfa <b>${r.p + 1}</b> / ${r.toplamSayfa}</span>
        <button class="daire-dugme kucuk" data-islem="sayfa-sonraki" aria-label="Sonraki sayfa" ${r.p >= r.toplamSayfa - 1 ? "disabled" : ""}>›</button>
        <span class="ayrac"></span>
        <button class="daire-dugme kucuk" data-islem="yakin-azalt" aria-label="Küçült" ${k.yakin <= 0.6 ? "disabled" : ""}>−</button><span class="kitap-yuzde">%${Math.round(k.yakin * 100)}</span><button class="daire-dugme kucuk" data-islem="yakin-art" aria-label="Büyüt" ${k.yakin >= 2 ? "disabled" : ""}>+</button>
        <span class="ayrac"></span>
        <label class="kitap-adet">Sayfada <select data-islem="adet">${[2, 4, 6, 8, 12, 16, 20].map((n) => `<option ${n === k.adet ? "selected" : ""}>${n}</option>`).join("")}</select> soru</label>
        <button class="kapsul" data-islem="yazdir" title="Bütün sayfaları kâğıda yazdır (tarayıcıdan PDF olarak da kaydedebilirsiniz)">Yazdır</button>
        <button class="kapsul ${k.cevaplar ? "secili" : ""}" data-islem="cevaplar" aria-pressed="${k.cevaplar}">${k.cevaplar ? "Cevapları gizle" : "Cevapları göster"}</button></div>` };
    }
    kap.innerHTML = listeHtml({ altlar: k.altlar, unite: uniteId, konular: k.konular, secim: k.secim, sorular: k.sorular, etkinlikler, panelAcik: k.panelAcik, gorunum: k.gorunum, kitap, bankaUnitesi: k.b, yakin: k.yakin });
    ekBaglan(kap, k.sorular.map((x) => x.q), k.secilen);
    kap.querySelector(".banka-panel").scrollTop = eski.panel;
    if (k.kaydirmaSakla !== false) kap.querySelector(".banka-sonuc").scrollTop = eski.sonuc;
    k.kaydirmaSakla = true;
    { const sonuc = kap.querySelector(".banka-sonuc"), ust = kap.querySelector(".sonuc-ust"); if (sonuc && ust) sonuc.style.setProperty("--ust-yuk", `${ust.offsetHeight}px`); }
    kap.querySelectorAll('[data-islem="gorunum"]').forEach((bt) => bt.addEventListener("click", () => { k.gorunum = bt.dataset.deger; k.kaydirmaSakla = false; goster(); }));
    const sayfaGit = (d) => { k.sayfa = Math.max(0, k.sayfa + d); k.kaydirmaSakla = false; goster(); };
    kap.querySelectorAll('[data-islem="sayfa-onceki"]').forEach((b) => b.addEventListener("click", () => sayfaGit(-1)));
    kap.querySelectorAll('[data-islem="sayfa-sonraki"]').forEach((b) => b.addEventListener("click", () => sayfaGit(1)));
    kap.querySelector('[data-islem="yakin-azalt"]')?.addEventListener("click", () => { k.yakin = Math.max(0.6, +(k.yakin - 0.1).toFixed(2)); goster(); });
    kap.querySelector('[data-islem="yakin-art"]')?.addEventListener("click", () => { k.yakin = Math.min(2, +(k.yakin + 0.1).toFixed(2)); goster(); });
    kap.querySelector('select[data-islem="adet"]')?.addEventListener("change", (ev) => { const ilk = k.sayfa * k.adet; k.adet = +ev.target.value; k.sayfa = Math.floor(ilk / k.adet); goster(); });
    kap.querySelector('[data-islem="yazdir"]')?.addEventListener("click", async () => {
      // Süzgeçteki bütün sorular, seçilen "sayfada soru" sayısıyla sayfa sayfa; yalnızca yazdırma sırasında oluşturulur.
      const T = Math.max(1, Math.ceil(k.sorular.length / k.adet));
      const alan = document.createElement("div");
      alan.id = "yazdir-alan";
      alan.innerHTML = Array.from({ length: T }, (_, p) => kitapHtml(k.sorular, { sayfa: p, adet: k.adet, bankaUnitesi: k.b, baslik: `${k.konum.unite.title} · Soru bankası`, cevaplar: k.cevaplar, secilen: k.cevaplar ? k.secilen : {}, unite: uniteId }).html).join("").replace(/ loading="lazy"/g, "");
      document.body.append(alan);
      document.body.classList.add("yazdirma");
      await Promise.all([...alan.querySelectorAll("img")].map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
      const bitir = () => { document.body.classList.remove("yazdirma"); alan.remove(); window.removeEventListener("afterprint", bitir); };
      window.addEventListener("afterprint", bitir);
      window.print();
    });
    kap.querySelector('[data-islem="cevaplar"]')?.addEventListener("click", () => {
      k.cevaplar = !k.cevaplar;
      if (k.cevaplar) for (const s of k.sorular) { const i = k.secilen[s.q.id]; if (i !== undefined) soruSonucuYaz(s.q.id, dogruMu(s.q, i)); }
      goster();
    });
    // Çözümü göster: sorunun yanındaki düğme çözümü açılır pencerede gösterir (sonuç kaydı etkilenmez).
    kap.querySelectorAll(".kitap-cozum").forEach((bt) => bt.addEventListener("click", () => {
      const sq = k.sorular.find((x) => x.q.id === bt.dataset.soru); if (!sq) return;
      const q = sq.q, no = k.sorular.indexOf(sq) + 1;
      const d = document.createElement("dialog"); d.className = "cozum-penceresi";
      d.innerHTML = `<form method="dialog"><h3>Soru ${no} · Çözüm</h3><p class="cozum-cevap">Doğru cevap: <b>${"ABCDE"[q.answerIndex]}) ${satirIci(q.options[q.answerIndex])}</b></p>
        <ol class="cozum-adimlar">${(q.solutionSteps ?? []).map((a) => `<li>${satirIci(a)}</li>`).join("")}</ol><div class="cozum-alt"><button class="dugme" value="kapat" autofocus>Kapat</button></div></form>`;
      d.addEventListener("close", () => d.remove());
      d.addEventListener("click", (ev) => { if (ev.target === d) d.close(); });
      document.body.append(d); d.showModal();
    }));
    // Şık işaretlenince hemen doğru/yanlış gösterilir (çözüm açılmaz); sonuç "Doğrularım/Yanlışlarım" için kaydedilir.
    kap.querySelectorAll(".kitap-secenek").forEach((bt) => bt.addEventListener("click", () => {
      const id = bt.dataset.soru, i = +bt.dataset.i;
      if (k.cevaplar || k.secilen[id] !== undefined) return;
      const s = k.sorular.find((x) => x.q.id === id);
      if (!s) return;
      k.secilen[id] = i;
      soruSonucuYaz(id, dogruMu(s.q, i));
      goster();
    }));
    // Sonuçları sıfırla: iki adım (ilk tıklama onay ister, 4 sn içinde ikinci tıklama siler); tarayıcı penceresi açılmaz.
    const sifirla = kap.querySelector('[data-islem="sifirla"]');
    sifirla?.addEventListener("click", () => {
      if (!k.sifirlaHazir) {
        k.sifirlaHazir = true; sifirla.textContent = "Silmek için tekrar tıklayın"; sifirla.classList.add("secili");
        setTimeout(() => { if (k.sifirlaHazir && sifirla.isConnected) { k.sifirlaHazir = false; sifirla.textContent = "Sonuçlarımı sıfırla"; sifirla.classList.remove("secili"); } }, 4000);
        return;
      }
      k.sifirlaHazir = false; soruSonuclariniSil(); k.secilen = {}; k.cevaplar = false; yenile();
    });
    kap.querySelector('[data-islem="panel"]')?.addEventListener("click", () => { k.panelAcik = !k.panelAcik; kap.querySelector(".banka-govde").classList.toggle("panel-acik", k.panelAcik); });
    const yenile = async () => { k.kaydirmaSakla = false; k.sayfa = 0; k.sorular = await sorulariSec(k.b, k.konular.map((x) => x.ad), k.secim); await altlariBul(); goster(); };
    uygulama.querySelectorAll(".secim").forEach((bt) => bt.addEventListener("click", async () => {
      if (bt.dataset.grup === "disi") { k.secim.disi = !k.secim.disi; return yenile(); }
      if (bt.dataset.grup === "alt" && !bt.dataset.deger) { k.secim.alt.clear(); return yenile(); }
      if (bt.dataset.grup === "dosya") k.secim.alt.clear(); // konu değişince alt başlık süzgeci sıfırlanır
      const grup = { bicim: k.secim.bicim, alt: k.secim.alt, dosya: k.secim.dosyalar, zorluk: k.secim.zorluk, tur: k.secim.tur, kalip: k.secim.kalip, kaynak: k.secim.kaynak, durum: k.secim.durum }[bt.dataset.grup];
      const v = bt.dataset.grup === "zorluk" ? +bt.dataset.deger : bt.dataset.deger;
      grup.has(v) ? grup.delete(v) : grup.add(v);
      yenile();
    }));
    const ara = uygulama.querySelector(".suzgec-ara");
    ara?.addEventListener("change", () => { k.secim.ara = ara.value.trim(); yenile(); });
    ara?.addEventListener("keydown", (e) => { if (e.key === "Enter") { k.secim.ara = ara.value.trim(); yenile(); } });
    uygulama.querySelector('[data-islem="temizle"]')?.addEventListener("click", () => {
      Object.assign(k.secim, { ara: "", disi: false });
      for (const g of [k.secim.bicim, k.secim.alt, k.secim.dosyalar, k.secim.zorluk, k.secim.tur, k.secim.kalip, k.secim.kaynak, k.secim.durum]) g.clear();
      yenile();
    });
  };
  ciz(`<main class="ekran sinif-ekrani banka-ekrani" style="--alan:${alanRengi(k.konum.unite.field)}">
    <header class="ust">${daireDugme("chevron.left", "Ünite", `href="${geri}"`)}
      <div class="ust-metin"><h1 class="orta">Soru bankası</h1><p class="program">${kac(k.konum.sinif.title)} · ${satirIci(k.konum.unite.title)}</p></div></header>
    <div class="banka-icerik"></div></main>`, d.renk, "acik-zemin");
  await altlariBul();
  goster();
}
async function etkinlikSayfasi(id) {
  const e = await etkinlikYukle(id);
  const konum = await uniteBilgisi(e.unitId);
  const d = konum ? dersOfSinif(konum.sinif.id) : null;
  ciz(`<main class="ekran sinif-ekrani etkinlik-ekrani" style="--alan:${alanRengi(konum?.unite.field)}">
    <header class="ust">${daireDugme("chevron.left", "Soru bankası", `href="#/sorular/${e.unitId}"`)}
      <div class="ust-metin"><h1 class="orta">Köprü kurma</h1><p class="program">${konum ? `${kac(konum.sinif.title)} · ${satirIci(konum.unite.title)}` : ""}</p></div></header>
    <div class="etk-icerik">${etkinlikHtml(e)}</div></main>`, d?.renk, "acik-zemin");
  etkinlikBaglan(uygulama.querySelector(".etk-icerik"), e);
}
async function soruSayfasi(uniteId, indeks) {
  const k = await bankaHazirla(uniteId);
  if (!k || !k.sorular.length) return location.replace(`#/sorular/${uniteId}`);
  const n = k.sorular.length, i = Math.max(0, Math.min(n - 1, indeks));
  const { q, dosya } = k.sorular[i];
  const d = dersOfSinif(k.konum.sinif.id), alan = k.konum.unite.field;
  const geri = `#/sorular/${uniteId}`;
  const konuAdi = k.konular.find((x) => x.ad === dosya)?.baslik ?? "";
  ciz(`<div class="sunum-zemin"><div class="sunum" style="--alan:${alanRengi(alan)}">
    <header class="sunum-ust">${daireDugme("xmark", "Soru listesi", `href="${geri}"`)}
      <span class="sunum-simge">${simge("questionmark.circle.fill")}</span><span class="sunum-baslik">${satirIci(konuAdi)}</span>
      <span class="sunum-ek"><button class="kapsul" data-islem="kalem" aria-pressed="false">${simge("scribble.variable")}<span>Tahtaya çiz</span></button><button class="kapsul" data-islem="geri-bildirim">${simge("pencil")}<span>Geri bildirim</span></button></span></header>
    <div class="sahne"><article class="slayt tur-bankaSorusu">${soruHtml(q, k.b)}</article></div>
    <footer class="sunum-alt">
      <button class="ok-dugme" data-git="${i - 1}" aria-label="Önceki soru" ${i === 0 ? "disabled" : ""}>${ok("sol")}</button>
      <div class="ilerleme" role="status"><span class="sayac"><span class="gercek">Soru ${i + 1} / ${n}</span></span></div>
      <button class="ok-dugme birincil" data-git="${i + 1}" aria-label="Sonraki soru" ${i === n - 1 ? "disabled" : ""}>${ok("sag")}</button></footer></div></div>`, d.renk, "sunum-sayfasi");
  kanca?.temizle?.();
  kanca = soruBaglan(uygulama.querySelector(".slayt"), q);
  kalemKur(uygulama.querySelector(".sunum"));
  uygulama.querySelector(".sunum").classList.add("genis-duzen");
  sigdir(uygulama.querySelector(".sahne"));
  uygulama.querySelector('[data-islem="geri-bildirim"]').addEventListener("click", () => geriBildirimAc({
    ders: d.ad, sinif: k.konum.sinif.title, konu: `Soru bankası: ${konuAdi}`, slayt: i + 1, toplam: n,
    baslik: q.id, adres: location.href,
  }));
  const git = (j) => {
    if (j > i && kanca?.ileri?.()) return;
    if (j < i && kanca?.geri?.()) return;
    if (j >= 0 && j < n) location.hash = `#/soru/${uniteId}/${j}`; };
  uygulama.querySelectorAll("[data-git]").forEach((b) => b.addEventListener("click", () => git(+b.dataset.git)));
  konuSayfasi.klavye = (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") git(i + 1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") git(i - 1);
  };
}

// ── Yönlendirme ─────────────────────────────────────────────────
async function yonlendir() {
  document.querySelectorAll("dialog").forEach((d) => d.close()); // geri bildirim penceresi sayfayla kalmasın
  const [, tur, a, b, c] = location.hash.split("/");
  try {
    if (tur === "ders") await dersSayfasi(a, b, c);
    else if (tur === "konu") await konuSayfasi(a, +(b ?? 0) || 0);
    else if (tur === "belgeler") await belgeSayfasi(a, b)
    else if (tur === "sorular") await bankaSayfasi(a, b, c);
    else if (tur === "soru") await soruSayfasi(a, +(b ?? 0) || 0);
    else if (tur === "etkinlik") await etkinlikSayfasi(a);
    else await anaSayfa();
  } catch (e) {
    console.error(e);
    ciz(`<main class="ekran"><header class="ust">${daireDugme("chevron.left", "Derslere dön", 'href="#/"')}<div class="ust-metin"><h1>Açılamadı</h1><p>İçerik yüklenemedi: ${kac(e.message)}</p></div></header></main>`, null, "acik-zemin");
  }
}
document.addEventListener("keydown", (ev) => {
  if (!location.hash.startsWith("#/sorular/") || banka?.gorunum !== "sayfa" || /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
  const d = ev.key === "ArrowRight" || ev.key === "PageDown" ? '[data-islem="sayfa-sonraki"]' : ev.key === "ArrowLeft" || ev.key === "PageUp" ? '[data-islem="sayfa-onceki"]' : ev.key === "+" || ev.key === "=" ? '[data-islem="yakin-art"]' : ev.key === "-" ? '[data-islem="yakin-azalt"]' : null;
  if (d) { ev.preventDefault(); uygulama.querySelector(d)?.click(); }
});
window.addEventListener("hashchange", yonlendir);
yonlendir();
