import { gorsel } from "../content.js";
import { ekSahneKur } from "../anim/enerji3d.js";
import { prizma } from "../anim/elektrik3d.js";

const dallar = [
  ["Mekanik","Kuvvetin hareketi veya dengeyi nasıl değiştirdiğine bak."],
  ["Optik","Işığın yönü hangi yüzeyde değişiyor?"],
  ["Katı hâl fiziği","Katının iç yapısı ve elektriksel özellikleri nasıl ilişkili?"],
  ["Termodinamik","Isı aktarımının sıcaklığa veya hâle etkisini düşün."],
  ["Nükleer fizik","Atom çekirdeğindeki değişimler ve çekirdekten yayılan ışınlara odaklan."],
  ["Elektromanyetizma","Akım, elektrik yükü ve manyetik alanı düşün."],
  ["Yüksek enerji ve plazma fiziği","Yüksek enerjili parçacıkları ve iyonlaşmış gazları düşün."],
  ["Atom fiziği","Elektronların enerji düzeyleri arasında geçiş yapması ışıkla nasıl ilişkili?"]
];
const kartlar = [
  ["Rampadan inen top",0],["Prizmada renkler",1],["Kristal yapı",2],["Ocakta ısınan su",3],
  ["Bölünen çekirdek",4],["Pusula ve mıknatıs",5],["Hızlandırıcı",6],["Atomda elektronlar",7],
  ["Gazlı lamba",7],["Pil ve ampul",5],["Tahterevalli",0],["Yıldırım",6],
  ["Eriyen buz",3],["Radyasyon işareti",4],["Düz ayna",1],["Yarı iletken çip",2]
];

// Her kart için ayrı WebGL bağlamı açmadan tek kareden küçük modeller üret.
function modeller(g) {
  const k=0x49617b, m=0x78b9dc, t=0x71bcae, a=0xe88967, s=0xffc46c;
  kartlar.forEach((_,i)=>{
    const x=90+180*(i%4), y=60+120*Math.floor(i/4);
    const top=(u,v,r,c,z=0)=>g.top(x+u,y+v,z,r,c,1,.36);
    const cubuk=(u,v,b,d,r,c,z=0)=>g.boru(x+u,y+v,x+b,y+d,z,r,c,1,.35);
    const kutu=(u,v,w,h,c,z=0)=>g.kutu(x+u,y+v,z,w,h,18,c);
    const kama=(pts,c)=>prizma(g,x,y,pts,28,c);
    switch(i) {
      case 0:
        kama([[-60,-24],[65,39],[-60,39]],t); top(-23,-26,18,a); break;
      case 1:
        kama([[0,-47],[-38,38],[38,38]],m);
        cubuk(-76,6,-21,0,3,k,17);
        cubuk(-21,0,22,5,3,0xffffff,17);
        [a,s,t,m,0x9d85bc].forEach((c,j)=>cubuk(22,5,79,-21+j*15,3,c,17)); break;
      case 2:
        for(let u=-1;u<=1;u++) for(let v=-1;v<=1;v++) {
          if(u<1) cubuk(u*38,v*36,u*38+38,v*36,3,k);
          if(v<1) cubuk(u*38,v*36,u*38,v*36+36,3,k);
          top(u*38,v*36,13,(u+v)%2?m:t);
        } break;
      case 3: g.ocak(x,58,y+23,y+45,1);g.beher(x,43,y-41,y+23,y-16);break;
      case 4:
        for(const d of [-1,1]) for(let j=0;j<6;j++)
          top(d*36+15*Math.cos(j*2),d*12+15*Math.sin(j*2),13,j%2?a:m,j);
        for(const d of [-1,1]) top(d*8,d*37,7,k);
        break;
      case 5:
        kutu(-32,-16,70,28,a);kutu(-32,12,70,28,m);
        g.sil(x+40,y,0,32,9,k).rotation.x=Math.PI/2;
        cubuk(23,19,57,-19,4,s,10);top(40,0,5,0xffffff,14);break;
      case 6:
        for(const r of [35,47]) g.halka(x,y,r,k).rotation.x=.28;
        for(const d of [-1,1]) {kutu(41*d,0,24,34,m,18);top(0,d*40,8,a,20);}break;
      case 7:
        for(const d of [-1,1]) g.halka(x,y,53,k).rotation.set(1.15,0,d*.7);
        top(0,0,16,a);top(40,-31,8,m);top(-40,-31,8,m);break;
      case 8:
        kutu(0,0,130,40,0xe3d8fa);cubuk(-61,0,61,0,9,0xb589df,12);
        for(const d of [-1,1]) kutu(d*64,0,17,48,k);break;
      case 9:
        g.sil(x-36,y,0,20,72,t);g.sil(x-36,y-32,0,21,16,k);
        top(36,-12,30,s);kutu(36,22,31,26,k);
        cubuk(-36,35,36,35,3,k);cubuk(-36,-40,36,-40,3,k);break;
      case 10:
        kama([[-19,39],[0,1],[19,39]],t);kutu(0,0,145,10,k).rotation.z=.25;
        top(-55,-4,16,a);top(53,-31,16,s);break;
      case 11:
        for(const d of [-1,0,1]) top(d*31,-25+Math.abs(d)*9,26,0x92abc3);
        kama([[-3,-18],[-22,15],[-3,15],[-11,49],[24,2],[6,2],[18,-18]],s).position.z=30;break;
      case 12:
        g.sil(x,y+31,0,60,6,m,.65);
        for(const d of [-1,1]) g.kutu(x+d*24,y,0,44,52,46,0xa5ddfa,.86,.55).rotation.y=d*.36;break;
      case 13:
        g.sil(x,y,0,50,7,s).rotation.x=Math.PI/2;
        for(let j=0;j<3;j++) {
          const u=j*2*Math.PI/3;
          const pt=(r,v)=>[r*Math.sin(u+v),r*Math.cos(u+v)];
          kama([pt(13,-.48),pt(41,-.48),pt(41,0),pt(41,.48),pt(13,.48)],k).position.z=8;
        }
        top(0,0,8,k,20);break;
      case 14:
        kutu(40,0,12,94,k);cubuk(-52,-38,33,0,3,a);cubuk(33,0,-52,38,3,m);break;
      case 15:
        for(let j=-3;j<=3;j++) kutu(j*13,0,6,92,g.celik);
        kutu(0,0,108,68,k,12);kutu(0,0,50,43,t,24);break;
    }
  });
}

async function ikonlar(kok) {
  const c=document.createElement("canvas");
  c.width=1440; c.height=960;
  const lab=await ekSahneKur(c,{w:720,h:480,sabit:true});
  if(!lab) return;
  try {
    const ctx=c.getContext("2d");
    ctx.scale(2,2);
    if(!kok.isConnected || !lab.ciz(ctx,modeller)) return;
    kok.querySelectorAll("[data-kart]").forEach(b=>{
      const i=+b.dataset.kart, resim=b.querySelector("canvas");
      resim.getContext("2d").drawImage(c,i%4*360,Math.floor(i/4)*240,360,240,0,0,360,240);
      resim.style.background="none";
    });
  } finally { lab.temizle(); }
}

export function kartEtkinligi(oyun) {
  const liste=kartlar.slice(0,oyun?16:8).map(([ad],i)=>{
    const dosya=gorsel("g9-fizik-bilimi-alt-dallar-"+(i<8?1:2)+".png");
    return `<button data-kart="${i}" aria-pressed="false"><small>${i+1}</small>
      <canvas aria-hidden="true" width="360" height="240" style="background-image:url('${dosya}');background-position:${i%4*100/3}% ${i%8<4?0:83}%"></canvas>
      <span>${ad}</span></button>`;
  }).join("");
  const talimat=oyun?"Aynı alt dala ait iki kartı seçin veya birini diğerine sürükleyin.":"Bir kart seçin ve olayı hangi özelliğine göre sınıflandıracağınızı tartışın.";
  return {
    html:`<section class="fb-oyun ${oyun?"esle":"incele"}">
      <div class="fb-ust"><h2>${oyun?"Alt dalları eşleştirelim":"Görselleri inceleyelim"}</h2>
      ${oyun?'<b data-puan>0 / 8</b><button class="kapsul" data-anahtar>Cevapları göster</button><button class="kapsul" data-sifir>Yeniden</button>':""}</div>
      <p role="status">${talimat}</p><div class="fb-kartlar">${liste}</div></section>`,
    baglan(kok) {
      ikonlar(kok).catch(console.warn);
      const alan=kok.querySelector(".fb-kartlar"), mesaj=kok.querySelector('[role="status"]');
      const dugmeler=[...alan.children], cevap=kok.querySelector("[data-anahtar]");
      let secili=null, goster=false, bas=null;
      const bitti=new Set();
      function yenile() {
        dugmeler.forEach((b,i)=>{
          const [ad,dal]=kartlar[i], tam=bitti.has(dal);
          b.classList.toggle("dogru",tam);
          b.disabled=tam || goster;
          b.style.order=goster?String(dal):"";
          b.setAttribute("aria-pressed",String(i===secili));
          b.querySelector("span").textContent=goster?dallar[dal][0]:tam?"✓ "+ad:ad;
          b.setAttribute("aria-label",`${i+1}. ${ad}${tam||goster?", "+dallar[dal][0]:""}`);
        });
        if(oyun) kok.querySelector("[data-puan]").textContent=bitti.size+" / 8";
      }
      function sec(i) {
        const [ad,dal]=kartlar[i], [isim,ipucu]=dallar[dal];
        if(goster || bitti.has(dal)) return;
        if(i===secili) { secili=null; mesaj.textContent=talimat; }
        else if(!oyun || secili===null) {
          secili=i;
          mesaj.textContent=ad+" · "+(oyun?"Şimdi eşini seçin.":ipucu);
        } else if(kartlar[secili][1]===dal) {
          bitti.add(dal);
          mesaj.textContent=(bitti.size===8?"Sekiz çifti de buldunuz! ":"")+isim+" · "+kartlar[secili][0]+" ve "+ad+".";
          secili=null;
        } else mesaj.textContent="Tekrar deneyin. "+dallar[kartlar[secili][1]][1];
        yenile();
      }
      alan.onclick=e=>{const b=e.target.closest("[data-kart]");if(b) sec(+b.dataset.kart);};
      if(!oyun) return;
      alan.onpointerdown=e=>{
        const b=e.target.closest("[data-kart]");
        if(!b || b.disabled || !e.isPrimary) return;
        bas={b,x:e.clientX,y:e.clientY};
        b.setPointerCapture(e.pointerId);
      };
      alan.onpointermove=e=>{
        if(!bas || !e.isPrimary) return;
        const dx=e.clientX-bas.x,dy=e.clientY-bas.y;
        if(!bas.tasindi && Math.hypot(dx,dy)<8) return;
        bas.tasindi=true;
        bas.b.style.translate=dx+"px "+dy+"px";
        bas.b.classList.add("tasiniyor");
      };
      alan.onlostpointercapture=alan.onpointercancel=alan.onpointerup=e=>{
        if(!bas || !e.isPrimary) return;
        const {b,tasindi}=bas; bas=null;
        if(!tasindi) return;
        b.classList.remove("tasiniyor"); b.style.translate="";
        if(e.type!=="pointerup") return;
        const hedef=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-kart]");
        // Sürüklemenin ardındaki tarayıcı tıklamasını ikinci seçim sayma.
        b.onclick=ev=>ev.stopPropagation();
        setTimeout(()=>{b.onclick=null;},0);
        if(hedef && hedef!==b && !hedef.disabled) {secili=+b.dataset.kart;sec(+hedef.dataset.kart);}
      };
      function ayarla(ac) {
        goster=ac;secili=null;
        alan.classList.toggle("anahtar",ac);
        mesaj.textContent=ac?"Aynı alt dalın iki örneğini karşılaştırın.":talimat;
        cevap.textContent=ac?"Oyuna dön":"Cevapları göster";
        yenile();
      }
      cevap.onclick=()=>ayarla(!goster);
      kok.querySelector("[data-sifir]").onclick=()=>{bitti.clear();ayarla(false);};
    }
  };
}
