import { RENK as temel } from "./cizim.js";
import { tema } from "./enerjiTema.js";

export const RENK = { ...temel, yazi: tema.yazi, ikincil: tema.ikincil, isi: tema.sicak,
  kuvvet: tema.sicak, vurgu: tema.soguk, cizgi: tema.kalin, genel: tema.mor, dogru: tema.yesil };

export function zemin(ctx,w,h) {
  const fon = ctx.createLinearGradient(0,0,0,h);
  fon.addColorStop(0,tema.ust);
  fon.addColorStop(1,tema.alt);
  ctx.fillStyle = fon;
  ctx.fillRect(0,0,w,h);
}

const su = 0x73cada, yag = 0xf1bf68;
export function isitma(g,x,w,ust,masa,s,oran,aktif,t,rezistans,termometre,olcek,seviye) {
  const alt = masa-w*.085, h = Math.max(26,(alt-ust-5)*oran);
  if (s.madde.kati) {
    g.kutu(x,alt-h/2,0,w,h,w*.65,g.celik,1,.85);
  } else {
    g.beher(x,w/2,ust,alt,alt-h,1,s.sira ? yag : su);
    if (aktif) g.tasinim(x,w/2,alt-h,alt,t,1);
  }
  g.boru(8,38,24,18,0,2,g.koyu);
  g.boru(24,18,rezistans,16,0,2,g.koyu);
  g.kutu(rezistans,23,0,21,32,18,g.koyu);
  g.kutu(rezistans,31,10,12,4,2,aktif ? 0xff9570 : g.celik);
  g.boru(rezistans,36,rezistans,alt-21,0,3,0x76899e,1,.75);
  for(let i=0;i<4;i++) g.halka(rezistans,alt-21+i*5,10,aktif ? 0xff764c : g.koyu);
  g.olcer(termometre,olcek-5,alt-9,seviye,1,0,0xd85549,6);
}

function buz(g,x,y,z,k,renk=0xb3e4fa) {
  const parca = g.kutu(x,y,z,k,k,k,renk,.92,.62);
  parca.renderOrder=4;
  parca.rotation.y = Math.sin(x)*.26;
  parca.rotation.z = Math.cos(x)*.12;
  g.kutu(x-k*.19,y-k*.27,z+k*.51,k*.32,k*.07,1,0xffffff,.8).renderOrder=5;
}

export function hal(g,x,r,ust,alt,s,d,adet,pay,sivi,kayniyor) {
  const yuzey = alt-(alt-ust-8)*.7*s.kutle/250*sivi;
  const suMu = s.sira===0;
  g.ocak(x,r*1.16,alt,alt+15,d.isitiyor ? 1 : 0);
  g.beher(x,r,ust,alt,yuzey,1,suMu ? su : 0xc3addf,sivi>0 ? 1 : 0);
  const k = Math.min(r*.36,(alt-ust)*.21);
  for(let i=0;i<adet*pay;i++) {
    const boy = k*Math.cbrt(Math.min(1,adet*pay-i));
    const satir = Math.floor(i/4);
    const y = alt-k*(satir+.56);
    buz(g,x+(i%4-1.5)*k*1.15,suMu ? Math.min(y,yuzey+k*(.25-satir)) : y,0,boy,suMu ? 0xafdcf8 : 0xe1d8ef);
  }
  for(let i=0;i<18;i++) {
    const f = (d.t*.8+i*.618)%1, dx = Math.sin(i*7.3)*r*.68;
    if(kayniyor && alt-yuzey>6) g.top(x+dx,alt-3-f*(alt-yuzey-6),r*.36,1+f*2,0xffffff,.85);
    if(d.kaynamisKesir>0) g.top(x+dx+6*Math.sin(f*6),yuzey-f*(yuzey-63),0,2+f*4,0x95b6cb,(1-f)*.54);
  }
  const md=s.madde, oran=(d.sicaklik-md.ilkSicaklik)/(md.kaynamaNoktasi-md.ilkSicaklik);
  g.olcer(x+r*.62,ust-34,alt-8,alt-15-(alt-ust+12)*oran,1,-r*.4);
}

// Ön yüzü açık kesit, suyun içindeki maddeleri ve ısı oklarını görünür tutar.
function kalorimetre(g,sol,sag,ust,alt,duvar,yuzey,renk) {
  const x=(sol+sag)/2, w=sag-sol, h=alt-ust, derinlik=Math.min(w*.65,108);
  g.kutu(x,ust+h/2,-derinlik/2,w,h,6,0xd0e2e4);
  for(const kenar of [sol-duvar/2,sag+duvar/2]) {
    g.kutu(kenar,ust+h/2,0,duvar,h,derinlik,0xe4cbb0);
    g.kutu(kenar,ust,0,duvar+4,7,derinlik+4,0x799aa4);
  }
  g.kutu(x,alt+4,0,w+2*duvar,10,derinlik,0x799aa4);
  g.kutu(x,(alt+yuzey)/2,0,w,alt-yuzey,derinlik,renk,.34,.25).renderOrder=3;
  g.kutu(x,yuzey,0,w,2,derinlik,0xe4ffff,.42).renderOrder=4;
}

export function karisim(g,sol,sag,ust,alt,duvar,yuzey,c) {
  kalorimetre(g,sol,sag,ust,alt,duvar,yuzey,su);
  const n=c.kalipSayisi, m=c.d.buzKutle;
  if(!n || m<=.05) return;
  const k=Math.min(2.7*Math.sqrt(m/n),34,(sag-sol)/4);
  const katman=Math.min(14,Math.max(0,m-c.s.buz)*.12);
  if(katman) g.kutu((sol+sag)/2,yuzey,0,sag-sol,katman,82,0xd2edff,.85);
  for(let i=0;i<n;i++) {
    const x=(sol+sag)/2+(i%3-(Math.min(n,3)-1)/2)*(k+4);
    buz(g,x,yuzey+k*(.1-Math.floor(i/3)),0,k);
  }
}

export function denge(g,ic,duvar,yuzey,s,gv,dolu,parilti) {
  kalorimetre(g,ic.x,ic.x+ic.w,ic.y,ic.y+ic.h,duvar,yuzey,s.sogukSira ? yag : su);
  const {x,y,w,h}=gv, cx=x+w/2;
  if(s.sicakMadde.sivi) {
    g.nesne("cam",cx,y+h/2,0,w/2,h,w/2,g.celik,.45,.75).renderOrder=2;
    g.sil(cx,y+h*(1-dolu/2),0,w/2-2,h*dolu,0xf48764,1,.25);
    g.sil(cx,y+h-2,0,w/2,4,g.celik,1,.8);
    for(const kenar of [y,y+h]) g.halka(cx,kenar,w/2,g.koyu);
  } else {
    const renk=[g.celik,0xc3cdd1,0x8394a9,0xd99675][s.sicakSira] ?? g.celik;
    g.kutu(cx,y+h/2,0,w,h,w,renk,1,.8).material.emissive.set(0xe85629).multiplyScalar(parilti*.45);
  }
}

export function iletim(g,s,sol,sag,cubuk,sicaklik) {
  const y=sol.y+sol.h/2;
  for(const b of [sol,sag]) {
    const x=b.x+b.w/2;
    const blok=g.kutu(x,y,0,b.w,b.h,132,b===sol ? 0xf3a78a : 0x8dbdd9,1,.28);
    if(b===sol) blok.material.emissive.set(0xff5325).multiplyScalar(s.fark/180);
    for(const dy of [-48,48]) g.kutu(x,y+dy,67,40,5,3,0xffffff,.72);
    g.kutu(x,y+68,0,b.w+10,10,140,g.koyu);
  }
  const adim=cubuk.w/40;
  for(let i=0;i<40;i++) {
    const f=sicaklik((i+.5)/40), x=cubuk.x+i*adim;
    const renk=s.madde.renk.reduce((v,c,j)=>v*256+Math.round(c*112+[119,172,215][j]*.56+[132,-44,-123][j]*.56*f),0);
    g.nesne("cam",x+adim/2,y,0,cubuk.h/2,adim+.03,cubuk.h/2,renk,1,.53).rotation.z=Math.PI/2;
  }
}

export function mutfak(g) {
  g.sil(280,232,0,90,116,g.celik,.36,.8);
  for(const y of [174,289]) g.halka(280,y,90,g.koyu);
  g.sil(280,242,0,85,91,0xe69a61,.8);
  g.sil(280,290,0,90,9,g.celik,1,.8);
  for(const x of [180,380]) g.kutu(x,197,0,34,14,32,g.koyu);
  g.boru(334,228,430,94,0,5,0x8299ac,1,.9);
  g.nesne("top",331,235,0,16,10,6,g.celik,1,.9);
  g.sil(160,118,0,66,9,g.celik,1,.7).rotation.z=.28;
  g.top(156,105,0,11,g.koyu);
  g.el(482-508*.64,1,.2,214-224*.64,.64);
}

export function oda(g) {
  g.gunes(552,78,21,1);
  for(const y of [205,296]) g.boru(245,y,375,y,0,7,0xb89184,1,.4);
  for(let i=0;i<7;i++) {
    g.kutu(260+i*20,252,0,17,101,31,0xf4d3bc,1,.35);
    g.kutu(260+i*20,251,16,6,77,3,0xe6b99e);
  }
  g.sil(244,300,0,9,16,g.celik);
  g.el(120-508*.58,1,.17,218-224*.58,.58);
}

export function sahil(g) {
  g.gunes(62,56,39,1);
  for(const z of [-28,28]) {
    g.boru(119,300,138,189,z,4,g.koyu);
    g.boru(160,300,160,189,z,4,g.koyu);
  }
  for(let i=0;i<3;i++) g.kutu(126+i*5,269-i*28,0,8,7,56,g.celik);
  g.kutu(150,190,0,45,9,62,g.celik);
  let x=170,y=192;
  for(let i=1;i<=12;i++) {
    const t=i/12, u=170+70*t+6*t*t, v=192+156*t-56*t*t;
    g.kutu((x+u)/2,(y+v)/2,0,Math.hypot(u-x,v-y)+2,6,58,g.celik,1,.7).rotation.z=-Math.atan2(v-y,u-x);
    for(const z of [-28,28]) g.boru(x,y-3,u,v-3,z,4,0x728da1);
    x=u; y=v;
  }
  g.sil(319,261,0,12,59,0xf6be99);
  g.kutu(329,290,0,52,20,26,0xf6be99);
  g.sil(319,236,0,14,15,0x87a5bd);
}
