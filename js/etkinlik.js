// "Köprü kurma" etkinlikleri (açık uçlu): ölçüm tablosunu tamamla → grafik çiz → modeli çıkar → yorumla → öz değerlendir.
// Veri: web/etkinlik/<kimlik>.json; dizin: web/etkinlik/dizin.json ({ <üniteKimliği>: [{ id, baslik, sure, kazanim }] }).
// Yalnızca web'de var (iPad'de şemada yok).
import { satirIci, kac, paragraflar } from "./richtext.js";

const kok = new URL("../etkinlik/", import.meta.url);
const getir = (ad) => fetch(new URL(ad, kok)).then((r) => { if (!r.ok) throw new Error(`${ad}: ${r.status}`); return r.json(); });
let _dizin;
export const etkinlikDizini = async () => (_dizin ??= await getir("dizin.json").catch(() => ({})));
export const etkinlikYukle = (id) => getir(`${id}.json`);

/** Türkçe sayı: "4,5", "4.5", "4,5·10^5" yerine yalnızca düz sayı; boşluk ve birim atılır. */
export function sayiOku(metin) {
  const m = String(metin).trim().replace(/\s+/g, "").replace(",", ".").match(/^[-+]?\d*\.?\d+(?:e[-+]?\d+)?/i);
  return m ? parseFloat(m[0]) : NaN;
}
/** Bağıl hata payı içinde mi (cevap 0 ise mutlak). */
export const yakin = (girilen, cevap, tol = 0.02) => Number.isFinite(girilen) && Math.abs(girilen - cevap) <= Math.max(Math.abs(cevap) * tol, 1e-9);

const sayiYaz = (n) => {
  const a = Math.abs(n);
  if (a !== 0 && (a >= 1e6 || a < 1e-3)) return n.toExponential(2).replace(".", ",").replace("e+", "·10^").replace("e-", "·10^-");
  return String(+n.toPrecision(4)).replace(".", ",");
};

export function listeHtml(birimId, liste) {
  if (!liste?.length) return "";
  return `<section class="etkinlik-bolum"><h2>Köprü kurma etkinlikleri</h2>
    <p class="etkinlik-not">Açık uçlu etkinlikler: veriden tabloya, grafiğe ve matematiksel modele.</p>
    <div class="etkinlik-kartlar">${liste.map((e) => `<a class="kart etkinlik-karti" href="#/etkinlik/${e.id}"><b>${satirIci(e.baslik)}</b><small>${kac(e.kazanim)} · ${kac(e.sure)} dk</small></a>`).join("")}</div></section>`;
}

// ── aşamalar ────────────────────────────────────────────────────
function tabloHtml(a, no) {
  const baslik = `<tr>${a.sutunlar.map((s) => `<th>${satirIci(s)}</th>`).join("")}</tr>`;
  const govde = a.satirlar.map((s, r) => `<tr>${s.map((h, c) => (h !== null && typeof h === "object"
    ? `<td><input class="hucre" inputmode="decimal" autocomplete="off" data-r="${r}" data-c="${c}" aria-label="${kac(a.sutunlar[c])}, satır ${r + 1}"><span class="birim">${satirIci(h.birim ?? "")}</span></td>`
    : `<td>${satirIci(String(h))}</td>`)).join("")}</tr>`).join("");
  return `<div class="etk-tablo-kap"><table class="etk-tablo"><thead>${baslik}</thead><tbody>${govde}</tbody></table></div>
    <div class="etk-denetim"><button class="dugme" data-islem="tablo-kontrol" data-a="${no}">Kontrol et</button><button class="dugme ikincil" data-islem="tablo-goster" data-a="${no}">Cevapları göster</button><span class="etk-sonuc" role="status"></span></div>`;
}

/** SVG içinde HTML etiketleri kullanılamaz (ayrıştırıcı SVG'den çıkar): biçimleri tspan'a çevir. */
const svgYazi = (m) => satirIci(m)
  .replace(/<em>/g, '<tspan font-style="italic">').replace(/<sub>/g, '<tspan baseline-shift="sub" font-size="75%">')
  .replace(/<strong>/g, '<tspan font-weight="700">').replace(/<u>/g, "<tspan>").replace(/<\/(em|sub|strong|u)>/g, "</tspan>");
const G = { w: 560, h: 380, sol: 66, sag: 34, ust: 22, alt: 58 };
function eksenler(g) {
  const px = (x) => G.sol + ((x - g.x.min) / (g.x.max - g.x.min)) * (G.w - G.sol - G.sag);
  const py = (y) => G.h - G.alt - ((y - g.y.min) / (g.y.max - g.y.min)) * (G.h - G.alt - G.ust);
  const tik = (min, max, adim) => { const a = []; for (let v = min; v <= max + adim * 1e-6; v += adim) a.push(+v.toFixed(10)); return a; };
  const xs = tik(g.x.min, g.x.max, g.x.adim), ys = tik(g.y.min, g.y.max, g.y.adim);
  let s = "";
  for (const x of xs) s += `<line x1="${px(x)}" y1="${py(g.y.min)}" x2="${px(x)}" y2="${py(g.y.max)}" class="g-izgara"/><text x="${px(x)}" y="${G.h - G.alt + 20}" class="g-tik" text-anchor="middle">${sayiYaz(x)}</text>`;
  for (const y of ys) s += `<line x1="${px(g.x.min)}" y1="${py(y)}" x2="${px(g.x.max)}" y2="${py(y)}" class="g-izgara"/><text x="${G.sol - 8}" y="${py(y) + 5}" class="g-tik" text-anchor="end">${sayiYaz(y)}</text>`;
  s += `<line x1="${px(g.x.min)}" y1="${py(g.y.min)}" x2="${px(g.x.max)}" y2="${py(g.y.min)}" class="g-eksen"/><line x1="${px(g.x.min)}" y1="${py(g.y.min)}" x2="${px(g.x.min)}" y2="${py(g.y.max)}" class="g-eksen"/>`;
  s += `<text x="${(G.sol + G.w - G.sag) / 2}" y="${G.h - 8}" class="g-etiket" text-anchor="middle">${svgYazi(g.x.etiket)}</text>`;
  s += `<text x="16" y="${(G.ust + G.h - G.alt) / 2}" class="g-etiket" text-anchor="middle" transform="rotate(-90 16 ${(G.ust + G.h - G.alt) / 2})">${svgYazi(g.y.etiket)}</text>`;
  return { px, py, svg: s };
}
function grafikHtml(g, no, i) {
  const e = eksenler(g);
  return `<figure class="etk-grafik"><figcaption>${satirIci(g.baslik)}</figcaption>
    <svg viewBox="0 0 ${G.w} ${G.h}" class="etk-svg" data-a="${no}" data-g="${i}" role="img" aria-label="${kac(g.baslik)}; noktaları tıklayarak işaretleyin">${e.svg}<g class="g-cevap"></g><g class="g-noktalar"></g></svg></figure>`;
}

function aşamaHtml(a, no) {
  let ic = "";
  if (a.tur === "tablo") ic = tabloHtml(a, no);
  else if (a.tur === "grafik") ic = `<p class="etk-ipucu">Noktayı işaretlemek için grafiğe tıklayın; yanlış koyduğunuz noktaya tekrar tıklayarak silin.</p><div class="etk-grafikler">${a.grafikler.map((g, i) => grafikHtml(g, no, i)).join("")}</div>
      <div class="etk-denetim"><button class="dugme" data-islem="grafik-kontrol" data-a="${no}">Kontrol et</button><button class="dugme ikincil" data-islem="grafik-goster" data-a="${no}">Doğru grafiği göster</button><button class="dugme ikincil" data-islem="grafik-temizle" data-a="${no}">Temizle</button><span class="etk-sonuc" role="status"></span></div>`;
  else if (a.tur === "sayi") ic = `<div class="etk-sayilar">${a.parcalar.map((p, i) => `<label class="etk-sayi"><span>${satirIci(p.etiket)}</span><input class="hucre" inputmode="decimal" autocomplete="off" data-i="${i}"><span class="birim">${satirIci(p.birim ?? "")}</span></label>`).join("")}</div>
      <div class="etk-denetim"><button class="dugme" data-islem="sayi-kontrol" data-a="${no}">Kontrol et</button><button class="dugme ikincil" data-islem="sayi-goster" data-a="${no}">Cevapları göster</button><span class="etk-sonuc" role="status"></span></div>`;
  else if (a.tur === "yorum") ic = `<div class="etk-yorumlar">${a.parcalar.map((p, i) => `<div class="etk-yorum"><label>${satirIci(p.etiket)}<textarea rows="3" data-i="${i}" placeholder="Kendi cümlelerinizle yazın…"></textarea></label><div class="etk-ornek gizli">${satirIci(p.ornek)}</div></div>`).join("")}</div>
      <div class="etk-denetim"><button class="dugme" data-islem="yorum-goster" data-a="${no}">Örnek yanıtları göster</button></div>`;
  return `<section class="etk-asama kart" data-a="${no}"><h3><span class="rakam-rozeti dolu">${no + 1}</span>${satirIci(a.baslik)}</h3><div class="etk-metin">${paragraflar(a.istem)}</div>${ic}</section>`;
}

function rubrikHtml(r) {
  const top = r.reduce((s, x) => s + x.puan, 0);
  return `<section class="etk-asama kart etk-rubrik"><h3>Öz değerlendirme <small>(${top} puan)</small></h3>
    <p class="etk-ipucu">Kendi yanıtlarınızı beklenen yanıtla karşılaştırın ve aldığınız puanı seçin.</p>
    ${r.map((x, i) => `<div class="etk-olcut"><div><b>${satirIci(x.olcut)}</b><p>${satirIci(x.beklenen)}</p></div>
      <select data-i="${i}" aria-label="${kac(x.olcut)} puanı">${Array.from({ length: x.puan + 1 }, (_, p) => `<option value="${p}">${p} / ${x.puan}</option>`).join("")}</select></div>`).join("")}
    <p class="etk-toplam" role="status">Toplam: <b>0</b> / ${top}</p></section>`;
}

export function etkinlikHtml(e) {
  return `<div class="etk-kapak kart"><div class="etk-ust"><span class="etk-kazanim">${kac(e.kazanim)}</span><span class="etk-sure">${kac(e.sure)} dk</span></div>
    <h2>${satirIci(e.baslik)}</h2><div class="etk-metin">${paragraflar(e.senaryo)}</div></div>
    ${e.asamalar.map((a, i) => aşamaHtml(a, i)).join("")}${rubrikHtml(e.rubrik)}`;
}

/** Etkileşim: tablo, grafik (tıklayarak nokta), sayı, yorum ve öz değerlendirme. */
export function etkinlikBaglan(kokEl, e) {
  const asama = (no) => kokEl.querySelector(`.etk-asama[data-a="${no}"]`);
  const sonuc = (no, m, tamam) => { const s = asama(no).querySelector(".etk-sonuc"); s.textContent = m; s.className = `etk-sonuc ${tamam ? "dogru" : "yanlis"}`; };
  // tablo
  const hucreler = (no) => [...asama(no).querySelectorAll("input.hucre")];
  const hucreCevap = (a, inp) => a.satirlar[+inp.dataset.r][+inp.dataset.c];
  // grafik
  const noktalar = {};
  const grafikCiz = (no, i) => {
    const g = e.asamalar[no].grafikler[i], ex = eksenler(g), svg = asama(no).querySelector(`svg[data-g="${i}"]`);
    const liste = noktalar[`${no}.${i}`] ?? [];
    svg.querySelector(".g-noktalar").innerHTML = liste.map((n) => `<circle cx="${ex.px(n.x)}" cy="${ex.py(n.y)}" r="6" class="g-nokta ${n.durum ?? ""}"/>`).join("");
  };
  kokEl.querySelectorAll(".etk-svg").forEach((svg) => svg.addEventListener("click", (ev) => {
    const no = +svg.dataset.a, i = +svg.dataset.g, g = e.asamalar[no].grafikler[i], ex = eksenler(g);
    const r = svg.getBoundingClientRect(), vx = ((ev.clientX - r.left) / r.width) * G.w, vy = ((ev.clientY - r.top) / r.height) * G.h;
    const x = g.x.min + ((vx - G.sol) / (G.w - G.sol - G.sag)) * (g.x.max - g.x.min);
    const y = g.y.min + ((G.h - G.alt - vy) / (G.h - G.alt - G.ust)) * (g.y.max - g.y.min);
    if (x < g.x.min - 1e-9 || x > g.x.max + 1e-9 || y < g.y.min - 1e-9 || y > g.y.max + 1e-9) return;
    const anahtar = `${no}.${i}`, liste = (noktalar[anahtar] ??= []);
    const yakinlik = liste.findIndex((n) => Math.hypot(ex.px(n.x) - vx, ex.py(n.y) - vy) < 12);
    if (yakinlik >= 0) liste.splice(yakinlik, 1); else liste.push({ x, y });
    grafikCiz(no, i);
  }));
  const grafikKontrol = (no) => {
    let dogru = 0, toplam = 0;
    e.asamalar[no].grafikler.forEach((g, i) => {
      const liste = (noktalar[`${no}.${i}`] ??= []), tx = 0.045 * (g.x.max - g.x.min), ty = 0.045 * (g.y.max - g.y.min);
      const kullanilan = new Set();
      for (const [x, y] of g.noktalar) {
        toplam++;
        const j = liste.findIndex((n, k) => !kullanilan.has(k) && Math.abs(n.x - x) <= tx && Math.abs(n.y - y) <= ty);
        if (j >= 0) { kullanilan.add(j); dogru++; }
      }
      liste.forEach((n, k) => { n.durum = kullanilan.has(k) ? "dogru" : "yanlis"; });
      grafikCiz(no, i);
    });
    sonuc(no, dogru === toplam ? `Tüm noktalar yerinde (${dogru}/${toplam}).` : `${dogru} / ${toplam} nokta doğru yerde; kırmızı noktalar ya da eksik noktalar var.`, dogru === toplam);
  };
  const grafikGoster = (no) => e.asamalar[no].grafikler.forEach((g, i) => {
    const ex = eksenler(g), svg = asama(no).querySelector(`svg[data-g="${i}"]`);
    const p = g.noktalar.map(([x, y]) => [ex.px(x), ex.py(y)]);
    const pUc = p.reduce((m, q) => (q[0] > m[0] ? q : m), p[0]);
    const yol = g.cizgi === "dogru" ? `<line x1="${ex.px(0)}" y1="${ex.py(0)}" x2="${pUc[0]}" y2="${pUc[1]}" class="g-cevap-cizgi"/>`
      : g.cizgi === "egri" ? `<polyline points="${p.map((q) => q.join(",")).join(" ")}" class="g-cevap-cizgi" fill="none"/>` : "";
    svg.querySelector(".g-cevap").innerHTML = yol + p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="g-cevap-nokta"/>`).join("");
  });
  kokEl.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-islem]"); if (!b) return;
    const no = +b.dataset.a, a = e.asamalar[no];
    switch (b.dataset.islem) {
      case "tablo-kontrol": {
        let d = 0; const h = hucreler(no);
        for (const inp of h) { const c = hucreCevap(a, inp), ok = yakin(sayiOku(inp.value), c.cevap, c.tol ?? 0.02); inp.classList.toggle("dogru", ok); inp.classList.toggle("yanlis", !ok); if (ok) d++; }
        sonuc(no, d === h.length ? "Tablo tamam." : `${d} / ${h.length} hücre doğru.`, d === h.length);
        break; }
      case "tablo-goster": for (const inp of hucreler(no)) { inp.value = sayiYaz(hucreCevap(a, inp).cevap); inp.classList.remove("yanlis"); inp.classList.add("dogru"); } sonuc(no, "Cevaplar gösterildi.", true); break;
      case "grafik-kontrol": grafikKontrol(no); break;
      case "grafik-goster": grafikGoster(no); sonuc(no, "Doğru noktalar ve çizgi gösterildi.", true); break;
      case "grafik-temizle": a.grafikler.forEach((_, i) => { noktalar[`${no}.${i}`] = []; grafikCiz(no, i); asama(no).querySelector(`svg[data-g="${i}"] .g-cevap`).innerHTML = ""; }); sonuc(no, "", true); break;
      case "sayi-kontrol": {
        let d = 0; const h = [...asama(no).querySelectorAll("input.hucre")];
        h.forEach((inp, i) => { const p = a.parcalar[i], ok = yakin(sayiOku(inp.value), p.cevap, p.tol ?? 0.03); inp.classList.toggle("dogru", ok); inp.classList.toggle("yanlis", !ok); if (ok) d++; });
        sonuc(no, d === h.length ? "Hepsi doğru." : `${d} / ${h.length} doğru.`, d === h.length);
        break; }
      case "sayi-goster": asama(no).querySelectorAll("input.hucre").forEach((inp, i) => { inp.value = sayiYaz(a.parcalar[i].cevap); inp.classList.add("dogru"); inp.classList.remove("yanlis"); }); sonuc(no, "Cevaplar gösterildi.", true); break;
      case "yorum-goster": asama(no).querySelectorAll(".etk-ornek").forEach((x) => x.classList.remove("gizli")); break;
    }
  });
  kokEl.querySelectorAll(".etk-rubrik select").forEach((s) => s.addEventListener("change", () => {
    kokEl.querySelector(".etk-toplam b").textContent = [...kokEl.querySelectorAll(".etk-rubrik select")].reduce((t, x) => t + +x.value, 0);
  }));
}
