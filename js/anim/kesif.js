import { tema } from "./enerjiTema.js";
import { prizma } from "./elektrik3d.js";

// Adım anlatımından bağımsız değişkenler. Birimler ve sabit tutulan koşullar
// öğrencinin karşılaştırdığı iki durumda da aynı kalır.
const deneyler={
  measureToGraph: {
    soru:"Isıtıcı aynı sürede daha fazla suyu kaç dereceye getirir?",
    ayar:[["Su kütlesi",100,300,50,200,"g"],["Süre",0,7,.5,4,"dk"]],
    ciz:su
  },
  batEcho: {
    soru:"Engel iki kat uzağa giderse yankıyı ne kadar beklersin?",
    ayar:[["Engel uzaklığı",5,40,5,20,"m"],["Geçen süre",0,250,5,60,"ms"]],
    ciz:yanki
  },
  galileoInclinedPlane: {
    soru:"Aynı sürede küre hangi eğimde daha çok yol alır?",
    ayar:[["Eğim açısı",10,35,5,20,"°"],["Bırakma noktası",0,50,5,0,"cm"],["Süre",0,1,.05,.5,"s"]],
    ciz:egik
  },
  cameraObscura: {
    soru:"Cisim yaklaşınca ters görüntünün boyu nasıl değişir?",
    ayar:[["Cisim uzaklığı",30,60,5,45,"cm"],["Perde uzaklığı",20,50,5,35,"cm"],["Delik çapı",1,6,1,2,"mm"]],
    ciz:oda
  },
  newtonPrism: {
    soru:"Aynı doğrultuda gelen hangi renk daha çok sapar?",
    ayar:[["Işının yatayla açısı",-4,4,1,0,"°"],["Işık",["Beyaz","Kırmızı","Turuncu","Sarı","Yeşil","Mavi","Mor"]]],
    ciz:tayf
  }
};

export function kesifKur(kok,ad) {
  const deney=deneyler[ad];
  if(!deney) return;
  const yan=kok.querySelector(".anim-yan"), panel=document.createElement("section");
  panel.className="fb-kesif";
  panel.innerHTML=`<button class="kapsul" aria-expanded="false">Kendin dene</button>
    <div hidden><p>${deney.soru}</p>${deney.ayar.map(([ad,min,max,step,v])=>
      Array.isArray(min)?`<label>${ad}<select>${min.map((m,i)=>`<option value="${i}">${m}</option>`).join("")}</select></label>`:
      `<label>${ad}<output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join("")}
      <p role="status"></p></div>`;
  yan.prepend(panel);
  const btn=panel.querySelector("button"), govde=panel.querySelector("div"), sonuc=panel.querySelector('[role="status"]');
  const veriler=[];
  let kirli=true;
  panel.querySelectorAll("input,select").forEach((el,i)=>{
    const oku=()=>{
      kirli=true;
      veriler[i]=+el.value;
      if(el.tagName==="INPUT") {
        const metin=veriler[i].toLocaleString("tr-TR")+" "+deney.ayar[i][5];
        el.previousElementSibling.textContent=metin;
        el.setAttribute("aria-valuetext",metin);
      }
    };
    el.oninput=oku; oku();
  });
  function ac(aktif) {
    kirli=true;
    govde.hidden=!aktif;
    yan.classList.toggle("kesif-acik",aktif);
    btn.setAttribute("aria-expanded",String(aktif));
    btn.textContent=aktif?"Anlatıma dön":"Kendin dene";
  }
  btn.onclick=()=>ac(govde.hidden);
  return {
    yenile(){kirli=true;},
    get kirli(){return kirli;},
    get aktif(){return !govde.hidden;},
    kapat(){ac(false);},
    ciz(ctx,lab,modul) {
      kirli=false;
      const fon=ctx.createLinearGradient(0,0,0,395);
      fon.addColorStop(0,tema.ust); fon.addColorStop(1,tema.alt);
      ctx.fillStyle=fon;ctx.fillRect(0,0,585,395);
      const bilgi=deney.ciz(ctx,lab,veriler,modul);
      if(sonuc.textContent!==bilgi) sonuc.textContent=bilgi;
    }
  };
}

function yazi(c,m,x,y,renk=tema.yazi) {
  c.fillStyle=renk;c.font="bold 22px Arial";c.textAlign="center";c.fillText(m,x,y);
}
function yol(c,noktalar,renk,kal=3) {
  c.beginPath();
  noktalar.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.strokeStyle=renk;c.lineWidth=kal;c.lineJoin="round";c.stroke();
}
const tr=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:1});

function su(c,lab,[m,t]) {
  // 200 g için slayttaki 16 °C/dk artış. Kayıplar ihmal edilir.
  const T=u=>Math.min(100,20+u*3200/m), seviye=290-m*.53;
  yazi(c,"Sabit güçlü ısıtıcı",146,42);
  if(!lab?.ciz(c,g=>{
    g.beher(144,91,99,290,seviye);
    g.olcer(161,66,275,263-T(t)*1.86,1,0,0xd75a49,7);
    g.ocak(144,110,291,322,1);
    if(T(t)===100) for(let i=0;i<15;i++) g.top(91+i*23%109,seviye+9+i*19%(272-seviye),29,3,0xffffff,.9);
  })) {
    c.fillStyle="#8ed3df";c.fillRect(56,seviye,178,290-seviye);
    yol(c,[[54,99],[54,290],[236,290],[236,99]],tema.soguk);
    yol(c,[[51,305],[239,305]],tema.sicak,13);
    yol(c,[[160,275],[160,263-T(t)*1.86]],tema.sicak,8);
  }
  const pt=u=>[326+31*u,300-2*T(u)];
  yazi(c,"Sıcaklık (°C)",420,52);
  yol(c,[[326,80],[326,300],[557,300]],tema.yazi);
  for(const n of [0,50,100]) yazi(c,n,295,307-2*n);
  for(let i=0;i<=7;i++) yazi(c,i,326+i*31,330);
  const kaynama=m/40;
  yol(c,[pt(0),pt(Math.min(t,kaynama)),pt(t)],tema.yesil,5);
  c.beginPath();c.arc(...pt(t),8,0,Math.PI*2);c.fillStyle=tema.sicak;c.fill();
  yazi(c,tr(T(t))+" °C",144,365,tema.sicak); yazi(c,"Zaman (dk)",465,369);
  return (t>=kaynama?"Su kaynıyor.":"Su henüz kaynamıyor.")+" Örnek modelde kaynama sıcaklığı 100 °C, başlangıç 20 °C. Isı kaybı yok.";
}

function yanki(c,lab,[d,ms],modul) {
  const x=85+11*d, sure=2000*d/340;
  yazi(c,"Sesin gidişi ve dönüşü",292,49);
  if(!lab?.ciz(c,g=>{
    modul.yarasa3B(g,85,200,0,1);
    g.kutu(x+9,196,0,18,216,45,0x9c9eb4);
  })) {
    c.fillStyle=tema.mor;c.fillRect(x,85,18,220);c.beginPath();c.arc(85,200,17,0,7);c.fill();
  }
  const gidis=ms<sure/2, oran=Math.min(1,ms/sure);
  const konum=85+11*d*(1-Math.abs(2*oran-1));
  yol(c,[[85,153],[Math.min(x,85+22*d*oran),153]],tema.soguk,5);
  if(!gidis)yol(c,[[x,247],[konum,247]],tema.sicak,5);
  c.beginPath();c.arc(konum,gidis?153:247,9,0,7);c.fillStyle=gidis?tema.soguk:tema.sicak;c.fill();
  yazi(c,d+" m",(85+x)/2,115);
  yazi(c,ms>=sure?"Yankı ulaştı":gidis?"Ses engele gidiyor":"Ses geri dönüyor",292,352);
  return "Ses hızı 340 m/s kabul edildi. Ses "+2*d+" m yol alır. Yankı "+tr(sure)+" ms sonra ulaşır.";
}

function egik(c,lab,[aci,bas,t]) {
  const a=aci*Math.PI/180, u=Math.cos(a),v=Math.sin(a);
  // Kaymadan yuvarlanan homojen dolu küre, 2 m uzunluğunda rampa.
  const s=Math.min(2,bas/100+5/14*9.81*v*t*t);
  const konum=d=>[53+220*u*d+15*v,323-220*v*(2-d)-15*u];
  const [x,y]=konum(s), pts=[[53,323],[53,323-440*v],[53+440*u,323]];
  if(!lab?.ciz(c,g=>{
    prizma(g,0,0,pts,48,0xd8ae80);
    g.top(x,y,0,15,g.celik,1,.95);
  })) {
    yol(c,pts,tema.ikincil); c.fillStyle="#ebcc99";c.fill();
    c.beginPath();c.arc(x,y,15,0,7);c.fillStyle=tema.ikincil;c.fill();
  }
  for(let j=0;j<Math.floor(t/.2+.001);j++) {
    const d=bas/100+5/14*9.81*v*(.2*j)**2;
    if(d>=2) break;
    c.beginPath();c.arc(...konum(d),6,0,7);c.fillStyle=tema.sicak;c.fill();
  }
  yazi(c,"0,2 saniye aralıklarla konum",394,47);
  yazi(c,"Alınan yol  "+tr(100*s-bas)+" cm",292,372);
  return "2 m uzunluğundaki rampada dolu küre durgun hâlden kaymadan yuvarlanır."+(s>=2?" Küre rampanın sonuna ulaştı.":"");
}

function oda(c,lab,[u,v,cap]) {
  const x=310-4*u, perde=310+4*v, h=62*v/u;
  yazi(c,"Cisim",x,62);yazi(c,"Delik",310,62);yazi(c,"Perde",perde,62);
  if(!lab?.ciz(c,g=>{
    for(const d of [-1,1]) g.kutu(310,195+d*(63+cap),0,15,126-2*cap,24,0x95694d);
    g.kutu(perde+8,195,0,15,255,45,0xb9cfd6);
  })) {
    c.fillStyle=tema.yazi;c.fillRect(303,69,14,126-2*cap);c.fillRect(303,195+2*cap,14,126-2*cap);
    c.fillRect(perde,68,12,255);
  }
  for(const d of [-1,1]) {
    const renk=d<0?tema.sicak:tema.soguk;
    yol(c,[[x,195],[x,195+d*62]],renk,16);
    yol(c,[[x,195+d*62],[310,195],[perde,195-d*h]],renk,2);
    c.save();c.filter="blur("+((cap-1)*(1+v/u)*.65)+"px)";
    yol(c,[[perde,195],[perde,195-d*h]],renk,15);c.restore();
  }
  yazi(c,"Ters görüntü · "+tr(v/u)+" kat",292,367);
  return "Geometrik modelde delik genişledikçe görüntü bulanıklaşır. Delik görünür olması için büyütüldü.";
}

function tayf(c,lab,[aci,renk],modul) {
  const {izle,PRIZMA1,RENKLER,perdeY}=modul;
  c.fillStyle="#34465e";c.fillRect(0,0,585,395);
  c.save();c.translate(-24,-30);c.scale(1.18,1.18);
  if(!lab?.ciz(c,g=>prizma(g,0,0,PRIZMA1,45,0xbce7ff,{a:.58}))) {
    yol(c,PRIZMA1,"#cbe8fd");c.fillStyle="#7895b4";c.fill();
  }
  yol(c,[[480,94],[480,339]],"#fff6df",8);
  const egim=Math.tan(aci*Math.PI/180);
  for(const r of renk?[RENKLER[renk-1]]:RENKLER) {
    const iz=izle([PRIZMA1],r.n,[62,150-156*egim],[Math.cos(aci*Math.PI/180),Math.sin(aci*Math.PI/180)]);
    if(!iz) continue;
    yol(c,[...iz.noktalar,[480,perdeY(iz)]],r.c,3);
    if(!renk) yol(c,iz.noktalar.slice(0,2),"white",4);
  }
  c.restore();
  yazi(c,renk?RENKLER[renk-1].ad:"Beyaz ışık",109,82,"white");
  return "Açı yataya göre aşağı yönde artar. Renk ayrımı görülebilsin diye kırılma indisleri arasındaki fark büyütüldü.";
}
