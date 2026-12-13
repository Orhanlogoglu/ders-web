import { ekSahneKur } from "../anim/enerji3d.js";
import { tema, gunesHalesi } from "../anim/enerjiTema.js";
import { ok, golge } from "../anim/cizim.js";

const kirmizi = "#BC5047", mavi = "#386C98";
const etiket = (c, metin, x, y, boy = 28, renk = tema.yazi) => {
  c.font = `bold ${boy}px Arial, sans-serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = renk;
  c.fillText(metin,x,y);
};

function kart(c,x,y,w,h,renk) {
  c.beginPath();
  c.roundRect(x,y,w,h,22);
  c.fillStyle = renk;
  c.fill();
}

function yol(c,renk,...noktalar) {
  const [sonY,sonX,y,x] = [...noktalar].reverse();
  c.beginPath();
  c.moveTo(noktalar[0],noktalar[1]);
  for(let i=2;i<noktalar.length-2;i+=2) c.lineTo(noktalar[i],noktalar[i+1]);
  c.lineJoin = "round";
  c.lineCap = "round";
  c.strokeStyle = renk;
  c.lineWidth = 5;
  c.stroke();
  ok(c,x,y,sonX,sonY,{renk,kalinlik:5,hale:false});
}

function haller(c,lab) {
  for(const [x,ad,renk] of [[102,"Katı","#e1edf9"],[360,"Sıvı","#d4f0eb"],[618,"Gaz","#eee6f7"]]) {
    kart(c,x-87,204,174,248,renk);
    golge(c,x,365,65,12,.09);
    etiket(c,ad,x,413,36);
  }
  yol(c,kirmizi,102,200,102,111,618,111,618,200);
  yol(c,mavi,618,456,618,545,102,545,102,456);
  etiket(c,"Süblimleşme",360,73,32,kirmizi);
  etiket(c,"Kırağılaşma",360,587,32,mavi);
  for(const [x,ileri,geri] of [[231,"Erime","Donma"],[489,"Buharlaşma","Yoğuşma"]]) {
    yol(c,kirmizi,x-52,275,x+52,275);
    yol(c,mavi,x+52,371,x-52,371);
    etiket(c,ileri,x,166,27,kirmizi);
    etiket(c,geri,x,493,27,mavi);
  }
  return lab.ciz(c,g=>{
    for(const [x,y,z,a] of [[76,333,0,.22],[132,334,3,-.24],[104,276,0,.13]]) {
      const kup=g.kutu(x,y,z,54,54,54,0x91c6ea,.92,.85);
      kup.rotation.y=a;
      kup.rotation.z=a*.45;
      g.kutu(x-10,y-16,z+28,15,4,1,0xffffff,.84);
    }
    g.beher(360,62,238,357,274);
    for(const [x,y,z] of [[-46,-41,6],[9,-54,20],[49,-15,-12],[-7,-8,0],[-49,18,4],[24,36,18],[-25,55,7],[56,60,-8]]) {
      g.top(618+x,299+y,z,13,0xb59add,1,.24);
    }
  });
}

function yollar(c,lab) {
  kart(c,50,23,620,80,"#dcebe9");
  etiket(c,"Maddesel ortam gerekir mi?",360,64,34);
  yol(c,tema.ikincil,236,103,236,200);
  yol(c,tema.ikincil,598,103,598,359);
  etiket(c,"Evet",178,147,29,tema.yesil);
  etiket(c,"Hayır",537,147,29,tema.mor);
  kart(c,33,204,406,76,"#e5e6f4");
  etiket(c,"Madde akar mı?",236,243,33);
  for(const [x,ad] of [[122,"Hayır"],[360,"Evet"]]) {
    yol(c,tema.ikincil,x,280,x,359);
    etiket(c,ad,x+62,316,27,ad==="Evet" ? tema.yesil : tema.mor);
  }
  for(const [x,ad,alt,renk] of [[122,"İletim","Madde akmaz","#fae5d8"],[360,"Konveksiyon","Akışkan akar","#d5eee8"],[598,"Işıma","Boşlukta da olur","#f8edcc"]]) {
    kart(c,x-109,365,218,260,renk);
    etiket(c,ad,x,549,31);
    etiket(c,alt,x,592,25,tema.ikincil);
  }
  golge(c,122,500,82,9,.1);
  golge(c,360,502,73,10,.1);
  gunesHalesi(c,598,445,50,0,1);
  if(!lab.ciz(c,g=>{
    g.boru(64,450,180,450,0,17,g.celik,1,.85);
    for(const [x,renk] of [[62,0xf09e80],[182,0x89b7d9]]) g.kutu(x,450,0,42,84,60,renk);
    g.ocak(360,70,481,500,1);
    g.beher(360,61,393,481,412);
    g.gunes(598,445,50,1);
  })) return false;
  yol(c,kirmizi,92,413,152,413);
  yol(c,kirmizi,335,461,335,419);
  yol(c,mavi,385,419,385,461);
  return true;
}

const satirlar = [
  ["Nedir?", "Taneciklerin ortalama kinetik enerjisinin göstergesi", "Sıcaklık farkı nedeniyle aktarılan enerji", "Taneciklerin kinetik ve potansiyel enerjilerinin toplamı"],
  ["Birimi", "°C ya da K", "Kalori (cal) veya joule (J)", "Kalori (cal) veya joule (J)"],
  ["Nasıl anlaşılır?", "Termometreyle ölçülür.", "Sıcaklık veya hâl değişiminden anlaşılabilir.", "İş yoksa değişimi, alınan veya verilen ısıdan bulunur."],
  ["Cisimde var mı?", "Evet", "Hayır, yalnızca aktarılır.", "Evet"]
];

function kavramlar(c,lab) {
  for(const x of [180,540,900]) golge(c,x,131,86,10,.09);
  if(!lab.ciz(c,g=>{
    g.beher(180,60,58,123,82);
    g.olcer(191,12,110,35,1,0,0xe16b56,7);
    for(const [x,renk] of [[463,0xec987a],[617,0x8ebddd]]) g.kutu(x,83,0,65,85,73,renk,1,.35);
    for(const z of [-21,21]) for(const x of [-48,0,48]) for(const y of [48,96]) {
      g.top(900+x,y,z,21,z<0 ? 0x9982bd : 0xc2ace4,1,.25);
    }
  })) return false;
  yol(c,kirmizi,507,83,573,83);
  return true;
}

const sekiller = {
  "g9-enerji-hal-degisimleri.png": [720,650,haller,"Katıdan sıvıya erime, sıvıdan gaza buharlaşma, katıdan gaza süblimleşme. Tersleri sırasıyla donma, yoğuşma ve kırağılaşmadır."],
  "g9-enerji-siniflama.png": [720,650,yollar,"Isı aktarım yolları için karar ağacı. Maddesel ortam gerekmiyorsa ışıma, gerekiyorsa madde akışına göre konveksiyon veya iletim."],
  "g9-enerji-kavram-tablosu.png": [1080,150,kavramlar,"Termometre, sıcaktan soğuğa enerji aktarımı ve tanecikler."]
};

export function sekilBaglan(im,ad) {
  const [w,h,ciz,aciklama] = sekiller[ad];
  const tuval = document.createElement("canvas");
  tuval.width=w*2;
  tuval.height=h*2;
  tuval.className="gorsel";
  tuval.setAttribute("role","img");
  tuval.setAttribute("aria-label",aciklama);
  const c=tuval.getContext("2d");
  c.scale(2,2);
  const alan=document.createElement("div");
  alan.className="enerji-sekil";
  alan.append(tuval);
  if(ciz===kavramlar) {
    alan.classList.add("kavramlar");
    const tablo=document.createElement("table");
    tablo.innerHTML=`<thead><tr><th scope="col">Özellik</th><th scope="col">Sıcaklık</th><th scope="col">Isı</th><th scope="col">İç enerji</th></tr></thead>
      <tbody>${satirlar.map(([ad,...hucreler])=>`<tr><th scope="row">${ad}</th>${hucreler.map(m=>`<td>${m}</td>`).join("")}</tr>`).join("")}</tbody>`;
    alan.append(tablo);
  }
  let lab, kapali=false;
  function yenile() {
    c.clearRect(0,0,w,h);
    if(!ciz(c,lab)) {
      alan.replaceWith(im);
      return;
    }
    if(im.isConnected) im.replaceWith(alan);
  }
  ekSahneKur(tuval,{w,h,yenile}).then(sahne=>{
    if(!sahne) return;
    if(kapali || !im.isConnected) return sahne.temizle();
    lab=sahne;
    yenile();
  }).catch(console.warn);
  return { temizle() { kapali=true; lab?.temizle(); } };
}

export const enerjiSekli = ad => Object.hasOwn(sekiller,ad);
