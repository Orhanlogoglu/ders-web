import { kac, satirIci, paragraflar } from "../richtext.js";
import { gorsel } from "../content.js";
import { grafikHtml } from "../graph.js";

const rozet = (s) => [
  s.enrichment ? '<span class="rozet zenginlestirme">Zenginleştirme</span>' : "",
  s.beyondProgram ? '<span class="rozet program-disi">Program dışı</span>' : "",
].join("");
const baslik = (s, ek = "") => `<header class="slayt-baslik"><h2>${satirIci(s.title ?? "")}</h2>${rozet(s)}${ek}</header>`;
const resim = (ad, alt = "") => ad ? `<img class="gorsel" src="${gorsel(ad)}" alt="${kac(alt)}" loading="lazy">` : "";

const ZORLUK = { easy: "Kolay", standard: "Standart", medium: "Orta", hard: "Zor" };

// Her çizici { html, baglan?(kok) } döndürür; baglan etkileşimleri bağlar.
const cizicilar = {
  title: (s) => ({ html: `<section class="kapak">${resim(s.image)}<h1>${satirIci(s.title)}</h1>${s.subtitle ? `<p class="alt">${satirIci(s.subtitle)}</p>` : ""}</section>` }),

  imageText: (s) => ({ html: `${baslik(s)}<div class="gorsel-metin ${s.style === "spotlight" ? "spot" : ""}">${resim(s.image, s.title)}<div class="metin">${paragraflar(s.body)}</div></div>` }),

  summary: (s) => ({ html: `${baslik(s)}<ul class="ozet">${s.bullets.map((b) => `<li>${satirIci(b)}</li>`).join("")}</ul>` }),

  formula: (s) => ({ html: `${baslik(s)}<div class="formul">${satirIci(s.formula)}</div><ul class="notlar">${(s.notes ?? []).map((n) => `<li>${satirIci(n)}</li>`).join("")}</ul>` }),

  graph: (s) => ({ html: `${baslik(s)}${grafikHtml(s.graph)}` }),

  comparison: (s) => ({ html: `${baslik(s)}${s.subtitle ? `<p class="alt">${satirIci(s.subtitle)}</p>` : ""}
    <div class="tablo-kap"><table><thead><tr>${s.columns.map((c) => `<th>${satirIci(c)}</th>`).join("")}</tr></thead>
    <tbody>${s.rows.map((r) => `<tr>${r.map((h) => `<td>${satirIci(h)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    ${s.note ? `<p class="not">${satirIci(s.note)}</p>` : ""}` }),

  steps: (s) => ({
    html: `${baslik(s)}${s.lead ? `<p class="lead ${s.leadKind ?? ""}">${satirIci(s.lead)}</p>` : ""}
      <ol class="adimlar">${s.steps.map((a, i) => `<li class="adim ${i ? "gizli" : ""}" data-i="${i}">${satirIci(a)}</li>`).join("")}</ol>
      <div class="adim-denetim"><button class="dugme" data-islem="sonraki-adim" ${s.steps.length < 2 ? "hidden" : ""}>Sonraki adım</button></div>`,
    baglan(kok) {
      const dugme = kok.querySelector('[data-islem="sonraki-adim"]');
      dugme?.addEventListener("click", () => {
        const g = kok.querySelector(".adim.gizli");
        g?.classList.remove("gizli");
        if (!kok.querySelector(".adim.gizli")) dugme.hidden = true;
      });
    },
  }),

  quickCheck: (s) => ({
    html: `${baslik(s)}<p class="soru">${satirIci(s.question)}</p>
      <div class="secenekler">${s.options.map((o, i) => `<button class="secenek" data-i="${i}"><b>${"ABCDE"[i]}</b><span>${satirIci(o)}</span></button>`).join("")}</div>
      <div class="geri-bildirim" hidden></div>`,
    baglan(kok) {
      kok.querySelectorAll(".secenek").forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.i, dogru = i === s.answerIndex;
        kok.querySelectorAll(".secenek").forEach((x) => { x.disabled = true; });
        b.classList.add(dogru ? "dogru" : "yanlis");
        kok.querySelector(`.secenek[data-i="${s.answerIndex}"]`).classList.add("dogru");
        const gb = kok.querySelector(".geri-bildirim");
        gb.hidden = false;
        gb.innerHTML = `<strong>${dogru ? "Doğru." : "Yanlış."}</strong> ${satirIci(s.explanation ?? "")}`;
      }));
    },
  }),

  claimCheck: (s) => ({
    html: `${baslik(s)}${s.prompt ? `<p class="lead">${satirIci(s.prompt)}</p>` : ""}
      <div class="onermeler">${s.items.map((it, i) => `<div class="onerme" data-i="${i}"><p>${satirIci(it.statement)}</p>
        <div class="ikili"><button class="dugme" data-karar="true">Doğru</button><button class="dugme" data-karar="false">Yanlış</button></div>
        <div class="geri-bildirim" hidden></div></div>`).join("")}</div>`,
    baglan(kok) {
      kok.querySelectorAll(".onerme").forEach((k) => {
        const it = s.items[+k.dataset.i];
        k.querySelectorAll("[data-karar]").forEach((b) => b.addEventListener("click", () => {
          const dogru = (b.dataset.karar === "true") === (it.verdict === "true");
          k.querySelectorAll("[data-karar]").forEach((x) => { x.disabled = true; });
          b.classList.add(dogru ? "dogru" : "yanlis");
          const gb = k.querySelector(".geri-bildirim");
          gb.hidden = false;
          gb.innerHTML = `<strong>${dogru ? "Doğru cevap." : "Yanlış cevap."}</strong> Önerme ${it.verdict === "true" ? "doğru" : "yanlış"}. ${satirIci(it.explanation ?? "")}`;
        }));
      });
    },
  }),

  writtenQuestion: (s) => ({
    html: `${baslik(s, ZORLUK[s.difficulty] ? `<span class="rozet zorluk">${ZORLUK[s.difficulty]}</span>` : "")}
      <div class="yazili"><div class="soru-kart"><p class="soru">${satirIci(s.question)}</p>${resim(s.image, "Soru görseli")}</div>
      <div class="cozum-kap">${s.graph ? grafikHtml(s.graph) : ""}<ol class="cozum">${s.solution.map((a, i) => `<li class="adim gizli" data-i="${i}">${satirIci(a)}</li>`).join("")}</ol>
      <p class="yanit gizli"><strong>Cevap:</strong> ${satirIci(s.answer ?? "")}</p>
      <button class="dugme" data-islem="cozum">Çözümü göster</button></div></div>`,
    baglan(kok) {
      const dugme = kok.querySelector('[data-islem="cozum"]');
      dugme.addEventListener("click", () => {
        const g = kok.querySelector(".cozum .gizli");
        if (g) { g.classList.remove("gizli"); dugme.textContent = kok.querySelector(".cozum .gizli") ? "Sonraki adım" : "Cevabı göster"; return; }
        kok.querySelector(".yanit").classList.remove("gizli");
        dugme.hidden = true;
      });
    },
  }),

  // Henüz web'e taşınmadı: sahne adı ve (varsa) anlatım cümleleri gösterilir.
  animation: (s) => ({ html: `${baslik(s)}${sahneYerTutucu(s, s.scene, (s.beats ?? []).map((b) => b.caption))}` }),
  simulation: (s) => ({ html: `${baslik(s)}${sahneYerTutucu(s, s.simulation, [])}` }),
};

function sahneYerTutucu(s, ad, aciklamalar) {
  const tur = s.type === "simulation" ? "simülasyon" : "animasyon";
  return `<div class="yer-tutucu" data-sahne="${kac(ad)}"><div class="yer-tutucu-kutu"><strong>Bu ${tur} henüz web sürümünde yok</strong>
    <span>iPad uygulamasında görülebilir (sahne: ${kac(ad)}).</span></div>
    ${aciklamalar.length ? `<ol class="anlatim">${aciklamalar.map((a) => `<li>${satirIci(a)}</li>`).join("")}</ol>` : ""}</div>`;
}

export function slaytCiz(s) {
  return (cizicilar[s.type] ?? ((x) => ({ html: `${baslik(x)}<p class="not">Bu slayt türü (${kac(x.type)}) web sürümünde desteklenmiyor.</p>` })))(s);
}
