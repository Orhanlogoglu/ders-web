import { kac, satirIci } from "../richtext.js";
import { tema } from "../anim/enerjiTema.js";

const sayi = n => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

// Levhanın ön yüz genişliği kalınlıkla orantılıdır.
function levha(cm) {
  const w = cm * 7;
  return `<g transform="translate(${-w/2},0)">
    <path fill="#f9d6ad" d="M0 0h${w}v64H0z"/>
    <path fill="#ffebcb" d="M0 0l27 -15h${w}l-27 15z"/>
    <path fill="#84b6cf" d="M${w} 0l27 -15v64l-27 15z"/>
    <path fill="#ed997a" d="M0 0l27 -15h5L5 0v64H0z"/>
    <path stroke="#fff" stroke-width="2" opacity=".75" d="M5 0h${w-5}l27 -15"/>
  </g>`;
}

export function iletimGrafigi(g, baslik) {
  const { name, points } = g.series[0];
  const dar = matchMedia("(max-width: 700px)");
  let secim = 0;

  function grafik() {
    const w = dar.matches ? 420 : 1000, h = dar.matches ? 404 : 420;
    const sol = dar.matches ? 36 : 58, alt = h - 75, ust = 56;
    const x = cm => sol + (w-sol-32)*cm/10;
    const y = hiz => alt - (alt-ust)*hiz/9;
    const yaz = (a,b,m,hiza="middle") => `<text x="${a}" y="${b}" text-anchor="${hiza}">${m}</text>`;
    const yol = (d,renk,kalin=1) => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${kalin}"/>`;
    const izgara = [];
    for(let i=1;i<=10;i++) {
      izgara.push(yol(`M${x(i)} ${ust}V${alt}`,tema.ince),yaz(x(i),alt+28,i));
    }
    for(let i=0;i<=9;i++) {
      izgara.push(yol(`M${sol} ${y(i)}H${x(10)}`,tema.kalin),yaz(sol-12,y(i)+7,i,"end"));
    }
    // P = k A ΔT / d. İlk noktadan sabiti bul, yuvarlanmış değerleri etiketlerde koru.
    const [ilk, hiz] = points[0], son = points.at(-1)[0];
    const egri = Array.from({length:161},(_,i)=>{
      const d = ilk+(son-ilk)*i/160;
      return `${i?"L":"M"}${x(d).toFixed(2)} ${y(ilk*hiz/d).toFixed(2)}`;
    }).join(" ");
    const iz = (d,p) => `M${sol} ${y(p)}H${x(d)}V${alt}`;
    const noktalar = points.map(([d,p],i)=>{
      const etiket = `${d} cm, ${sayi(p)} cal/s`;
      return `<g class="iletim-nokta" data-nokta="${i}" data-yol="${iz(d,p)}" transform="translate(${x(d)} ${y(p)})"
        role="button" tabindex="0" aria-label="${etiket}" aria-pressed="${i===secim}">
        <circle r="21" fill="transparent"/>
        <circle class="hale" r="15" fill="#f7c6ad"/>
        <circle class="merkez" r="8" stroke="white" stroke-width="3"/>
        ${yaz(i===0?21:dar.matches && i===2?13:0,i===0?5:-19,sayi(p),i===0?"start":i===points.length-1?"end":"middle")}
      </g>`;
    }).join("");
    const [d,p]=points[secim];
    return `<svg viewBox="0 0 ${w} ${h}" role="group" aria-label="${kac(g.yLabel)} ve ${kac(g.xLabel)}">
      <text x="${w-12}" y="25" text-anchor="end" fill="${tema.ikincil}" font-size="${dar.matches?16:20}">Bir nokta seçin</text>
      <g class="grafik-yazi">${izgara.join("")}</g>
      ${yol(`M${sol} ${ust-10}V${alt}H${w-10}`,tema.yazi,2)}
      <path fill="${tema.yazi}" d="M${sol} ${ust-16}l-5 12h10z M${w-4} ${alt}l-12 -5v10z"/>
      <g class="grafik-birim">${yaz(10,26,kac(g.yLabel),"start")}${yaz(w-20,h-9,kac(g.xLabel),"end")}</g>
      <path data-iz stroke="${tema.sicak}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
      ${yol(egri,tema.yesil,5)}
      ${noktalar}
      <g transform="translate(${w-(dar.matches?219:361)} ${ust+2}) scale(${dar.matches ? .81 : 1.2})">
        <rect width="243" height="110" rx="18" fill="#fff9f0" stroke="#ecdac7"/>
        <g data-levha transform="translate(44 31)">${levha(d)}</g>
        <g transform="translate(115 0)" text-anchor="start">
          <text y="28" font-size="17">${kac(name)}</text>
          <text data-kalinlik y="59" fill="${tema.soguk}" font-size="25" font-weight="700">${d} cm</text>
          <text data-hiz y="89" fill="${tema.sicak}" font-size="19" font-weight="700">${sayi(p)} cal/s</text>
        </g>
      </g>
    </svg>`;
  }

  return {
    html: `${baslik}<figure class="sk iletim-grafik">
      <div data-cizim>${grafik()}</div>
      <figcaption>${satirIci(g.note)}</figcaption>
    </figure>`,
    baglan(kok) {
      const alan = kok.querySelector("[data-cizim]");
      function sec(i) {
        secim=i;
        const [d,p]=points[i];
        const noktalar=alan.querySelectorAll("[data-nokta]");
        noktalar.forEach((el,j)=>el.setAttribute("aria-pressed",String(j===i)));
        alan.querySelector("[data-iz]").setAttribute("d",noktalar[i].dataset.yol);
        alan.querySelector("[data-levha]").innerHTML=levha(d);
        alan.querySelector("[data-kalinlik]").textContent=d+" cm";
        alan.querySelector("[data-hiz]").textContent=sayi(p)+" cal/s";
      }
      function etkinlestir(e) {
        const hedef=e.target.closest("[data-nokta]");
        if(!hedef) return;
        e.preventDefault();
        sec(+hedef.dataset.nokta);
      }
      alan.addEventListener("click",etkinlestir);
      alan.addEventListener("keydown",e=>{
        if(e.key==="Enter" || e.key===" ") etkinlestir(e);
      });
      const boyutlandir=()=>{ alan.innerHTML=grafik(); sec(secim); };
      dar.addEventListener("change",boyutlandir);
      sec(secim);
      return { temizle(){ dar.removeEventListener("change",boyutlandir); } };
    }
  };
}
