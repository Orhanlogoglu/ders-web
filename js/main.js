import { DERSLER, ders, dersOfSinif, siniflar, dizin, konu, mufredat } from "./content.js";
import { slaytCiz } from "./slides/index.js";
import { satirIci, kac } from "./richtext.js";
import { ac as geriBildirimAc } from "./geribildirim.js";
import { sonDers, sonDersYaz, konuIlerleme, konuIlerlemeYaz } from "./state.js";

const uygulama = document.getElementById("app");
let _dizin;

function ciz(html, renk) {
  uygulama.style.setProperty("--ders-rengi", renk ?? "#1f3a5f");
  uygulama.innerHTML = html;
  window.scrollTo(0, 0);
}

// ── Dersler (giriş) ─────────────────────────────────────────────
function anaSayfa() {
  const son = sonDers();
  ciz(`<main class="giris"><h1>Dersler</h1><p class="alt">Bir ders seçin.</p>
    <div class="ders-kartlari">${DERSLER.map((d) => `<a class="ders-karti" href="#/ders/${d.id}" style="--r:${d.renk}">
      <span class="ders-adi">${d.ad}</span>${son === d.id ? '<span class="son">Son çalışılan</span>' : ""}</a>`).join("")}</div></main>`);
}

// ── Sınıflar ve üniteler ────────────────────────────────────────
async function dersSayfasi(dersId, sinifId) {
  const d = ders(dersId);
  if (!d) return anaSayfa();
  sonDersYaz(dersId);
  const liste = await siniflar(dersId);
  const secili = liste.find((g) => g.id === sinifId) ?? liste[0];
  _dizin ??= await dizin();
  const var_ = _dizin.konular;
  const uniteler = secili.units.map((u) => {
    const konular = (u.topics ?? []).filter((t) => var_[t.id]);
    if (!konular.length) return "";
    return `<section class="unite"><h3>${satirIci(u.title)}</h3><ul>${konular.map((t) => {
      const n = var_[t.id].slayt, ilerleme = Math.min(konuIlerleme(t.id) + 1, n);
      return `<li><a href="#/konu/${t.id}"><span>${satirIci(t.title)}</span><small>${konuIlerleme(t.id) ? `${ilerleme}/${n} slayt` : `${n} slayt`}</small></a></li>`;
    }).join("")}</ul></section>`;
  }).join("");
  ciz(`<main class="ders"><a class="geri" href="#/">‹ Dersler</a><h1>${d.ad}</h1>
    <nav class="siniflar">${liste.map((g) => `<a href="#/ders/${dersId}/${g.id}" class="${g.id === secili.id ? "secili" : ""}">${kac(g.title)}</a>`).join("")}</nav>
    ${uniteler || '<p class="alt">Bu sınıfta henüz web sürümünde konu yok.</p>'}</main>`, d.renk);
}

// ── Konu sunumu ─────────────────────────────────────────────────
async function konuSayfasi(konuId, indeks) {
  const [k, m] = await Promise.all([konu(konuId), mufredat()]);
  const sinif = m.grades.find((g) => konuId.startsWith(g.id + "-")) ?? m.grades.find((g) => g.units.some((u) => u.topics?.some((t) => t.id === konuId)));
  const d = dersOfSinif(sinif?.id ?? konuId);
  const n = k.slides.length;
  const i = Math.max(0, Math.min(n - 1, indeks));
  konuIlerlemeYaz(konuId, i);
  const { html, baglan } = slaytCiz(k.slides[i]);
  ciz(`<div class="sunum">
    <header class="sunum-ust"><a class="geri" href="#/ders/${d.id}/${sinif?.id ?? ""}">‹ ${kac(k.title)}</a><span class="sayac">${i + 1} / ${n}</span><button class="dugme ikincil kucuk" data-islem="geri-bildirim">Geri bildirim</button></header>
    <div class="ilerleme"><i style="width:${((i + 1) / n) * 100}%"></i></div>
    <article class="slayt tur-${k.slides[i].type}">${html}</article>
    <footer class="sunum-alt"><button class="dugme ikincil" data-git="${i - 1}" ${i === 0 ? "disabled" : ""}>‹ Önceki</button>
      <button class="dugme" data-git="${i + 1}" ${i === n - 1 ? "disabled" : ""}>Sonraki ›</button></footer></div>`, d.renk);
  baglan?.(uygulama.querySelector(".slayt"));
  uygulama.querySelector('[data-islem="geri-bildirim"]').addEventListener("click", () => geriBildirimAc({
    ders: d.ad, sinif: sinif?.title ?? "", konu: k.title, slayt: i + 1, toplam: n,
    baslik: (k.slides[i].title ?? "").replace(/[*_]|<\/?u>/g, ""), adres: location.href,
  }));
  const git = (j) => { if (j >= 0 && j < n) location.hash = `#/konu/${konuId}/${j}`; };
  uygulama.querySelectorAll("[data-git]").forEach((b) => b.addEventListener("click", () => git(+b.dataset.git)));
  konuSayfasi.klavye = (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") git(i + 1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") git(i - 1);
  };
}
document.addEventListener("keydown", (e) => {
  if (location.hash.startsWith("#/konu/") && !/INPUT|TEXTAREA/.test(e.target.tagName)) konuSayfasi.klavye?.(e);
});

// ── Yönlendirme ─────────────────────────────────────────────────
async function yonlendir() {
  const [, tur, a, b] = location.hash.split("/");
  try {
    if (tur === "ders") await dersSayfasi(a, b);
    else if (tur === "konu") await konuSayfasi(a, +(b ?? 0) || 0);
    else anaSayfa();
  } catch (e) {
    console.error(e);
    ciz(`<main class="giris"><h1>Açılamadı</h1><p class="alt">İçerik yüklenemedi: ${kac(e.message)}</p><a class="geri" href="#/">‹ Dersler</a></main>`);
  }
}
window.addEventListener("hashchange", yonlendir);
yonlendir();
