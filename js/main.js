import { DERSLER, ders, dersOfSinif, siniflar, dizin, konu, mufredat, konuKonumu, kaynakSatiri, gorsel } from "./content.js";
import { slaytCiz } from "./slides/index.js";
import { satirIci, kac } from "./richtext.js";
import { ac as geriBildirimAc } from "./geribildirim.js";
import { sonDers, sonDersYaz, konuIlerleme, konuIlerlemeYaz } from "./state.js";
import { alanRengi, alanSimgesi, DERS_SIMGELERI } from "./giris/tema.js";
import { kapakDosyasi } from "./giris/kapaklar.js";
import { logolariBaglan } from "./giris/logolar.js";
import { simge, ok } from "./simgeler/simgeler.js";
import { UNITE_SIMGELERI } from "./simgeler/unite.js";

const uygulama = document.getElementById("app");
let _dizin;
let kanca = null; // açık slaydın ileri/geri/temizle kancaları (animasyon adımları)

function ciz(html, renk, sinif = "") {
  uygulama.style.setProperty("--ders", renk ?? "var(--vurgu)");
  uygulama.className = sinif;
  uygulama.innerHTML = html;
  window.scrollTo(0, 0);
  logolariBaglan(uygulama);
}

const uniteSimgesi = (unite) => UNITE_SIMGELERI[unite.id] ?? alanSimgesi(unite.field);
const sinifNo = (baslik) => baslik.match(/\d+/)?.[0] ?? null;
const konuSayisi = (sinif) => sinif.units.reduce((n, u) => n + (u.topics?.length ?? 0), 0);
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
    const uniteler = liste.reduce((n, g) => n + g.units.length, 0), konular = liste.reduce((n, g) => n + konuSayisi(g), 0);
    return `<a class="kart ders-karti" href="#/ders/${d.id}" style="--r:${d.renk}">
      <span class="son ${son === d.id ? "" : "gizli-rozet"}">Son çalışılan</span>
      ${dersLogosu(d, "buyuk")}
      <span class="ders-metin"><b class="ders-adi">${d.ad}</b><span class="ders-aralik">${aralik}</span><span class="sayi">${uniteler} ünite · ${konular} konu</span></span>
      <i class="ders-serit"></i></a>`;
  }).join("");
  ciz(`<main class="ekran giris">
    <header class="ust">${uygulamaIsareti()}<div class="ust-metin"><h1>Dersler</h1><p>Bir ders seçin</p></div></header>
    <div class="kart-dizisi">${kartlar}</div></main>`, null, "acik-zemin");
}

// ── Sınıf seçimi ────────────────────────────────────────────────
function sinifKartlari(d, liste) {
  const kartlar = liste.map((g) => {
    const no = sinifNo(g.title);
    const dizi = g.units.length <= 4 ? 2 : 3;
    const satirlar = [];
    for (let i = 0; i < g.units.length; i += dizi) satirlar.push(g.units.slice(i, i + dizi));
    const mozaik = satirlar.map((s) => `<div class="mozaik-satir">${s.map((u) => {
      const renk = alanRengi(u.field), dosya = kapakDosyasi(u.id);
      return `<span class="mozaik-kare" style="--alan:${renk}">${dosya ? `<img src="${gorsel(dosya)}" alt="" loading="lazy">` : ""}<i></i></span>`;
    }).join("")}</div>`).join("");
    return `<a class="kart sinif-karti" href="#/ders/${d.id}/${g.id}" aria-label="${kac(g.title)}, ${g.units.length} ünite, ${konuSayisi(g)} konu">
      <span class="sinif-no"><b>${no ?? kac(g.title)}</b><span>Sınıf</span></span>
      <span class="mozaik" aria-hidden="true">${mozaik}</span>
      <span class="sayi"><span>${g.units.length} ünite</span><span>${konuSayisi(g)} konu</span></span></a>`;
  }).join("");
  return `<main class="ekran sinif-secimi">
    <header class="ust">${daireDugme("chevron.left", "Derslere dön", 'href="#/"')}${dersLogosu(d)}
      <div class="ust-metin"><h1>${d.ad}</h1><p>Sınıf seçin</p></div></header>
    <div class="kart-dizisi">${kartlar}</div></main>`;
}

// ── Sınıf: üniteler (solda) ve seçili ünitenin konuları (sağda) ──
function sinifSayfasi(d, sinif, uniteId) {
  const var_ = _dizin.konular;
  const secili = sinif.units.find((u) => u.id === uniteId) ?? sinif.units[0];
  const programlar = { onceki: `Önceki Ortaöğretim ${d.ad} Dersi Öğretim Programı`, maarif: "Türkiye Yüzyılı Maarif Modeli" };
  const satirlar = sinif.units.map((u, i) => `<a class="unite-satiri ${u.id === secili.id ? "secili" : ""}" href="#/ders/${d.id}/${sinif.id}/${u.id}" style="--alan:${alanRengi(u.field)}" ${u.id === secili.id ? 'aria-current="true"' : ""}>
      <i class="serit"></i><span class="unite-ic"><span class="unite-no">${simge(uniteSimgesi(u))}<span>${i + 1}. Ünite</span></span>
      <b class="unite-ad">${satirIci(u.title)}</b><span class="sayi">${u.topics.length} konu</span></span></a>`).join("");
  const konular = secili.topics.map((t, i) => {
    const varlik = var_[t.id];
    if (!varlik) {
      return `<div class="kart konu-satiri hazirlaniyor"><span class="rakam-rozeti">${i + 1}</span><b class="konu-ad">${satirIci(t.title)}</b><span class="durum-rozeti">Hazırlanıyor</span></div>`;
    }
    const n = varlik.slayt, ilerleme = Math.min(konuIlerleme(t.id) + 1, n);
    return `<a class="kart konu-satiri" href="#/konu/${t.id}"><span class="rakam-rozeti dolu">${i + 1}</span><b class="konu-ad">${satirIci(t.title)}</b>
      <small class="sayi">${konuIlerleme(t.id) ? `${ilerleme}/${n} slayt` : `${n} slayt`}</small></a>`;
  }).join("");
  return `<main class="ekran sinif-ekrani">
    <header class="ust">${daireDugme("chevron.left", "Sınıflar", `href="#/ders/${d.id}"`)}
      <div class="ust-metin"><h1 class="orta">${kac(sinif.title)}</h1><p class="program">${kac(programlar[sinif.program] ?? "")}</p></div></header>
    <div class="sinif-govde">
      <nav class="unite-listesi" aria-label="Üniteler">${satirlar}</nav>
      <section class="unite-ayrinti" style="--alan:${alanRengi(secili.field)}">
        <h2 class="slayt-baslik-metin">${satirIci(secili.title)}</h2>
        <div class="konu-listesi">${konular || '<p class="alt">Bu ünitede henüz web sürümünde konu yok.</p>'}</div></section>
    </div></main>`;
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

const rozet = (s) => [
  gerekirse(s.beyondProgram, `<span class="etiket">${simge("plus.circle.fill")}<span>Ek bilgi</span></span>`),
  gerekirse(s.enrichment, `<span class="etiket">${simge("sparkles")}<span>Zenginleştirme</span></span>`),
].join("");

async function konuSayfasi(konuId, indeks) {
  const [k, konum] = await Promise.all([konu(konuId), konuKonumu(konuId)]);
  const sinif = konum?.sinif;
  const d = dersOfSinif(sinif?.id ?? konuId);
  const alan = konum?.unite?.field;
  const n = k.slides.length;
  const i = Math.max(0, Math.min(n - 1, indeks));
  konuIlerlemeYaz(konuId, i);
  const s = k.slides[i];
  const { html, baglan } = slaytCiz(s, { alan: alanRengi(alan) });
  const geri = `#/ders/${d.id}/${sinif?.id ?? ""}${konum ? "/" + konum.unite.id : ""}`;
  const simgeAdi = konum ? uniteSimgesi(konum.unite) : alanSimgesi(alan);
  ciz(`<div class="sunum-zemin"><div class="sunum" style="--alan:${alanRengi(alan)}">
    <header class="sunum-ust">${daireDugme("xmark", "Kapat", `href="${geri}"`)}
      <span class="sunum-simge">${simge(simgeAdi)}</span><span class="sunum-baslik">${satirIci(k.title)}</span>
      <span class="sunum-ek">${rozet(s)}<button class="kapsul" data-islem="geri-bildirim">${simge("pencil")}<span>Geri bildirim</span></button></span></header>
    <div class="sahne"><article class="slayt tur-${s.type}">${html}</article></div>
    <footer class="sunum-alt">
      <button class="ok-dugme" data-git="${i - 1}" aria-label="Önceki slayt" ${i === 0 ? "disabled" : ""}>${ok("sol")}</button>
      <div class="ilerleme" role="status" aria-label="Slayt ${i + 1} / ${n}">${noktalar(i, n)}<span class="sayac"><span class="gizli-sayac">${n} / ${n}</span><span class="gercek">${i + 1} / ${n}</span></span></div>
      <button class="ok-dugme birincil" data-git="${i + 1}" aria-label="Sonraki slayt" ${i === n - 1 ? "disabled" : ""}>${ok("sag")}</button></footer></div></div>`, d.renk, "sunum-sayfasi");
  kanca?.temizle?.();
  kanca = baglan?.(uygulama.querySelector(".slayt")) ?? null;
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
  if (location.hash.startsWith("#/konu/") && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) konuSayfasi.klavye?.(e);
});

// ── Yönlendirme ─────────────────────────────────────────────────
async function yonlendir() {
  document.querySelectorAll("dialog").forEach((d) => d.close()); // geri bildirim penceresi sayfayla kalmasın
  const [, tur, a, b, c] = location.hash.split("/");
  try {
    if (tur === "ders") await dersSayfasi(a, b, c);
    else if (tur === "konu") await konuSayfasi(a, +(b ?? 0) || 0);
    else await anaSayfa();
  } catch (e) {
    console.error(e);
    ciz(`<main class="ekran"><header class="ust">${daireDugme("chevron.left", "Derslere dön", 'href="#/"')}<div class="ust-metin"><h1>Açılamadı</h1><p>İçerik yüklenemedi: ${kac(e.message)}</p></div></header></main>`, null, "acik-zemin");
  }
}
window.addEventListener("hashchange", yonlendir);
yonlendir();
