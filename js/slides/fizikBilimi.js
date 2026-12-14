import { kac, satirIci } from "../richtext.js";

const disiplinler=[
  ["Matematik","Grafik, tablo, denklem","Bir termometreden aldığın ölçümleri grafiğe aktardığında suyun ne zaman kaynadığını nasıl anlarsın?"],
  ["Kimya","Pil, yanma, atomun yapısı","Pildeki kimyasal değişim elektrik devresine nasıl enerji sağlar?"],
  ["Biyoloji","Kas, göz, kalp sinyalleri","Göz merceği, ışığın yönünü değiştirerek görüntünün oluşmasına nasıl katkı sağlar?"],
  ["Müzik","Titreşen tel, ses, yankı","Bir gitar telinin titreşim sıklığı değişirse duyduğun ses nasıl değişir?"],
  ["Astronomi","Gezegen hareketi, yıldız ışığı","Bir yıldızdan gelen ışık bize yıldızın sıcaklığı hakkında nasıl bilgi verir?"],
  ["Uzay bilimleri","Roket, uydu, uzay aracı","Bir uyduyu Dünya çevresinde yörüngede tutan etkileşim nedir?"]
];

export function zihinHaritasi() {
  return {
    html:`<section class="fb-zihin"><h2>Fiziğin diğer disiplinlerle ilişkisi</h2>
      <div class="fb-ag">
        <div class="fb-merkez"><strong>Fizik</strong>Madde, enerji ve aralarındaki etkileşimler</div>
        ${disiplinler.map(([ad,ornek],i)=>`<button data-dal="${i}" aria-pressed="false"><strong>${ad}</strong>${ornek}</button>`).join("")}
      </div><p role="status">Bir disiplin seçin. Örneklerden yola çıkarak fizik ile bağlantısını tartışın.</p></section>`,
    baglan(kok) {
      const dugmeler=kok.querySelectorAll("[data-dal]");
      dugmeler.forEach((b,i)=>b.onclick=()=>{
        dugmeler.forEach(d=>d.setAttribute("aria-pressed",String(d===b)));
        kok.querySelector('[role="status"]').textContent=disiplinler[i][2];
      });
    }
  };
}

export function suGrafigi(g,baslik) {
  const noktalar=g.series[0].points;
  const x=t=>55+t*72, y=T=>302-T*2.46;
  const cizgi=noktalar.map(([t,T])=>[x(t),y(T)].join(",")).join(" ");
  return {
    html:`${baslik}<figure class="fb-su">
      <svg viewBox="0 0 600 385" role="group" aria-label="Su sıcaklığının zamanla değişimi">
        <text x="8" y="27">${kac(g.yLabel)}</text><text x="578" y="372" text-anchor="end">${kac(g.xLabel)}</text>
        ${[0,20,40,60,80,100].map(v=>`<path d="M55 ${y(v)}H559" stroke="#bed5d2"/><text x="46" y="${y(v)+7}" text-anchor="end">${v}</text>`).join("")}
        <path d="M55 42V302H575" stroke="#415870" stroke-width="3" fill="none"/>
        <polyline points="${cizgi}" stroke="#26786f" stroke-linejoin="round" fill="none" stroke-width="6"/>
        <path data-iz stroke="#b75643" stroke-width="2" stroke-dasharray="7 5" fill="none"/>
        ${noktalar.map(([t,T])=>`<text x="${x(t)}" y="334" text-anchor="middle">${t}</text>
          <g role="button" tabindex="0" data-dk="${t}" aria-label="${t} dakika, ${T} derece Celsius">
          <circle cx="${x(t)}" cy="${y(T)}" r="30" fill="transparent"/>
          <circle cx="${x(t)}" cy="${y(T)}" r="10" stroke="white" stroke-width="4"/></g>`).join("")}
      </svg>
      <div class="fb-olcum"><svg viewBox="0 0 70 188" aria-hidden="true"><rect x="20" y="9" width="22" height="156" rx="11" fill="#e7f4fb" stroke="#6791aa" stroke-width="3"/>
        ${Array.from({length:11},(_,i)=>`<path d="M43 ${22+i*13}h${i%2?8:16}" stroke="#56758a" stroke-width="2"/>`).join("")}
        <path data-sutun stroke="#d56850" stroke-width="11" stroke-linecap="round"/><circle cx="31" cy="164" r="18" fill="#d56850"/></svg>
        <div><small>Grafikte bir nokta seçin</small><output></output></div>
      </div><figcaption>${satirIci(g.note)}</figcaption></figure>`,
    baglan(kok) {
      const dugmeler=kok.querySelectorAll("[data-dk]");
      function sec(i) {
        const [t,T]=noktalar[i];
        dugmeler.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
        kok.querySelector("[data-iz]").setAttribute("d",`M55 ${y(T)}H${x(t)}V302`);
        kok.querySelector("[data-sutun]").setAttribute("d",`M31 164V${152-1.3*T}`);
        kok.querySelector("output").innerHTML=`<strong>${t} dk · ${T} °C</strong>${t===0?"Başlangıç sıcaklığı":T<100?"Su ısınıyor.":t===5?"Kaynama başlıyor.":"Kaynama sürüyor. Sıcaklık sabit."}`;
      }
      dugmeler.forEach((b,i)=>{
        b.onclick=()=>sec(i);
        b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sec(i);}};
      });
      sec(5);
    }
  };
}
