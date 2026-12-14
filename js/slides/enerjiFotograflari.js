import * as T from "../vendor/three/three.module.min.js";
import { RoundedBoxGeometry } from "../vendor/three/RoundedBoxGeometry.js";
import { doku, ortamDoku } from "../anim/studyo.js";

const celik=0xa9c2ce, koyu=0x42536b, krem=0xfff2d9, mercan=0xea8c6b, turkuaz=0x78bbb8;
const pi=Math.PI;

// Modelin tabanı y=0. Aynı sahnedeki parçalar malzeme ve geometri paylaşır.
function atolye(sahne) {
  const ortam=ortamDoku(), malzemeler=new Map();
  const kure=new T.SphereGeometry(1,40,24), silindir=new T.CylinderGeometry(1,1,1,48);
  function parca(geo,x,y,z,renk,a=1,parlak=0) {
    const anahtar=[renk,a,parlak].join();
    if(!malzemeler.has(anahtar)) malzemeler.set(anahtar,new T.MeshPhongMaterial({
      color:renk,opacity:a,transparent:a<1,depthWrite:a===1,
      shininess:55,specular:new T.Color().setScalar(.05+parlak*.36),
      envMap:parlak ? ortam : null,reflectivity:parlak*.36
    }));
    const m=new T.Mesh(geo,malzemeler.get(anahtar));
    m.position.set(x,y,z);
    m.castShadow=m.receiveShadow=a===1;
    sahne.add(m);
    return m;
  }
  function kutu(x,y,z,w,h,d,c,r=.06,a=1,p=0) {
    return parca(r ? new RoundedBoxGeometry(w,h,d,2,r) : new T.BoxGeometry(w,h,d),x,y,z,c,a,p);
  }
  function top(x,y,z,w,h,d,...stil) {
    const m=parca(kure,x,y,z,...stil);
    m.scale.set(w,h,d);
    return m;
  }
  function boru(bas,son,r,...stil) {
    const u=new T.Vector3(...bas), v=new T.Vector3(...son), yon=v.clone().sub(u);
    const m=parca(silindir,...u.lerp(v,.5).toArray(),...stil);
    m.scale.set(r,yon.length(),r);
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),yon.normalize());
    return m;
  }
  function halka(x,y,z,r,k,...stil) {
    const m=parca(new T.TorusGeometry(r,k,12,72),x,y,z,...stil);
    m.rotation.x=pi/2;
    return m;
  }
  function torna(x,y,z,profil,...stil) {
    const noktalar=profil.map(([r,h])=>new T.Vector2(r,h));
    return parca(new T.LatheGeometry(noktalar,80),x,y,z,...stil);
  }
  function egri(yol,r,...stil) {
    const c=new T.CatmullRomCurve3(yol.map(v=>new T.Vector3(...v)));
    return parca(new T.TubeGeometry(c,40,r,10,false),0,0,0,...stil);
  }
  function zemin(c,r=4) {
    boru([0,-.36,0],[0,0,0],r,c);
    halka(0,-.31,0,r-.05,.08,c);
  }
  function temizle() {
    const geolar=new Set();
    sahne.traverse(m=>{if(m.geometry) geolar.add(m.geometry);});
    geolar.forEach(g=>g.dispose());
    malzemeler.forEach(m=>{m.map?.dispose();m.dispose();});
    ortam.dispose();
  }
  return {parca,kutu,top,boru,halka,torna,egri,zemin,temizle};
}

function bardak({zemin,torna,halka,kutu,top,egri,boru},cay) {
  zemin(cay ? 0xe5bb99 : 0xc2dcdd,3.9);
  if(cay) {
    torna(0,0,0,[[0,.06],[1.9,.06],[2.9,.37],[3.04,.51],[2.9,.54],[1.8,.26],[0,.26]],krem);
    for(const r of [2.51,2.78]) halka(0,.27+(r-1.8)*.26,0,r,.039,mercan);
    for(let i=0;i<14;i++) top(2.23*Math.sin(i*.449),.39,2.23*Math.cos(i*.449),.095,.04,.095,0x547997);
  }
  const y=cay ? .28:.03;
  const profil=cay ? [[1.14,0],[1.32,.2],[1.43,.65],[1.44,1],[1.33,1.44],[1.1,2.1],[1.05,2.63],[1.12,3.2],[1.32,3.83],[1.57,4.5]] : [[1.42,0],[1.49,.13],[1.76,4.85]];
  const [r,h]=profil.at(-1);
  torna(0,y,0,profil,0xbde8f8,.28,.84).renderOrder=4;
  halka(0,y+h,0,r,.055,0xeaffff,.92,.65);
  halka(0,y+.1,0,profil[0][0],.095,0xe6f4fa,.86,.65);
  const yuzey=cay?3.8:3.94;
  const sivi=[[0,.2],...profil.filter(([,a])=>a>=.2 && a<yuzey).map(([b,a])=>[b-.07,a])];
  if(!cay) sivi.push([1.43,.2]);
  sivi.push([cay?1.24:1.63,yuzey],[0,yuzey]);
  torna(0,y,0,sivi,cay?0xa83b12:0x66c4df,cay ? .94:.48,.28).renderOrder=2;
  halka(0,y+yuzey,0,cay?1.24:1.63,.032,cay?0xffac55:0xeaffff);
  for(const t of [-.64,.84]) egri(profil.map(([b,a])=>[b*t,y+a,b*Math.sqrt(1-t*t)]),.038,0xffffff,.66).renderOrder=5;
  if(cay) {
    boru([.25,1.7,-.4],[1.62,6.03,-.45],.072,celik,1,.84);
    top(1.58,5.9,-.45,.16,.4,.09,celik,1,.8).rotation.z=-.32;
    for(const x of [-.64,.1,.68]) egri([[x,4.52,0],[x-.18,5,0],[x+.17,5.68,0],[x,6.31+x*.4,0]],.052,0xffffff,.7);
  } else {
    for(const [x,z,h,a] of [[-.72,.47,3.87,.21],[.57,.64,4.16,-.25],[.24,-.77,3.94,.42],[-.58,-.4,2.95,-.33]]) {
      const m=kutu(x,h,z,1.22,1.19,1.21,0xb4eaff,.18,.88,.7);
      m.rotation.set(a,.32,a*.58);
      top(x-.28,h+.45,z+.53,.16,.06,.07,0xffffff,.86);
    }
    for(let i=0;i<28;i++) {
      const a=i*2.4,h=.65+i%9*.32,r=1.51+h*.058;
      top(r*Math.sin(a),h,r*Math.cos(a),.055,.08,.055,0xd8faff,.78,.88);
    }
  }
}

function bina({zemin,kutu,boru,top},termal) {
  zemin(termal?0x294681:0xc2d8bb,4.45);
  function ev(x,z,w,h,c,pencere) {
    kutu(x,h/2,z,w,h,2.54,c);
    kutu(x,h,z,w+.24,.22,2.8,termal?c:koyu);
    for(const dx of [-1,0,1]) for(const y of [1.1,2.9,4.7]) {
      if(!termal && y===1.1) continue;
      const xx=x+dx*w*.31;
      kutu(xx,y,z+1.29,w*.23,1.19,.15,termal?pencere:krem);
      kutu(xx,y,z+1.38,w*.19,1.01,.06,pencere,.02);
      kutu(xx,y,z+1.43,.05,1.02,.05,termal?c:krem);
      kutu(xx,y-.61,z+1.42,w*.25,.1,.32,termal?c:celik);
    }
  }
  if(termal) {
    ev(-2.11,-1.6,3.24,5.7,0xe4d344,0xff653f);
    ev(1.65,.58,3.87,5.85,0x2c62d3,0x66df9b);
    for(const x of [-3.1,-1.41]) {
      boru([x,0,1],[x,2.9,1],.1,0x213873);
      for(const d of [-1,1]) boru([x,1.5,1],[x+d*.68,3.2,1],.08,0x213873);
    }
  } else {
    ev(0,0,6,5.85,0xf1d8bc,0x7399ad);
    // Cephede kesit olarak açık bırakılan yalıtım levhaları.
    for(let i=0;i<5;i++) for(let j=0;j<3;j++) {
      if(i>2 && j===2) continue;
      kutu(-2.37+i*1.18,.26+j*.5,1.7,1.16,.47,.27,0xffd787,.028);
    }
    for(const x of [-2.87,-1.14,.65,2.86]) boru([x,0,2.13],[x,4.6,2.13],.046,koyu);
    for(const y of [1.64,3.51]) {
      kutu(0,y,2.13,6.02,.12,.75,celik);
      boru([-2.87,y+.82,2.13],[2.86,y+.82,2.13],.045,koyu);
    }
    for(const x of [-3.35,3.38]) {
      boru([x,0,-.9],[x,1.55,-.9],.15,0x936653);
      top(x,1.98,-.9,.71,1.15,.76,0x78aa91);
    }
  }
}

function isitici({zemin,boru,kutu,top,egri}) {
  zemin(0xe7b4a0,4.37);
  for(let i=-8;i<=8;i++) kutu(i*.41,.04,0,.39,.14,Math.sqrt(16-(i*.41)**2)*2,0xd99179);
  for(const x of [-2.61,2.61]) {
    for(const z of [2.2,-1.6]) boru([x,.12,z],[x,4.83,-1.6],.09,koyu);
    boru([x,.16,2.2],[x,.16,-1.6],.08,koyu);
  }
  for(let i=-6;i<=6;i++) {
    const x=i*.416;
    boru([x,.57,2.12],[x,4.55,-1.4],.163,0x294766,1,.6);
    boru([x,.54,2.15],[x,4.58,-1.43],.199,0x85d5f4,.31,.83);
  }
  kutu(0,.54,2.14,5.77,.32,.44,celik);
  boru([-3.29,5,-1.6],[3.29,5,-1.6],.95,0xe7f1ed,1,.58);
  for(const s of [-1,1]) {
    for(const x of [2.28,3.27]) boru([s*x,5,-1.6],[s*(x+.12),5,-1.6],.978,turkuaz);
    top(s*3.38,5,-1.6,.23,.9,.9,celik,1,.62);
    egri([[s*3.52,5,-1.6],[s*3.88,5,-1.6],[s*3.88,4.48,-1.6],[s*3.88,.2,-1.6]],.08,s>0?mercan:0x629ecc);
  }
  kutu(0,5,-.65,1.1,.34,.08,koyu);
  for(const x of [-.3,0,.3]) top(x,5,-.58,.08,.08,.05,x?turkuaz:mercan);
}

function termometre({kutu,boru,top,halka}) {
  kutu(0,3,-.45,5.2,7.62,.36,0xb9d9d6,.17);
  const levha=kutu(0,3,-.22,4.67,7.15,.14,0xffffff);
  levha.material.map=doku(680,1040,(c,w,h)=>{
    c.fillStyle="#fff9eb"; c.fillRect(0,0,w,h);
    c.fillStyle="#34455b"; c.font="bold 53px Arial"; c.textAlign="center";
    c.fillText("°C",w/2,80);
    for(let i=0;i<=50;i++) {
      const y=858-i*14;
      c.fillRect(378,y-2,i%5?47:86,4);
      if(i%5===0) c.fillText(i*2,533,y+18);
    }
    c.fillStyle="#ad5046"; c.font="bold 68px Arial";
    c.fillText("24 °C",158,666);
    c.fillRect(72,688,232,5);
  });
  boru([0,.2,.1],[0,6.07,.1],.182,0xaedbee,.4,.48);
  halka(0,6.06,.1,.16,.028,celik);
  top(0,.25,.1,.32,.46,.32,0x91cadd,.48,.58);
  top(0,.25,.1,.24,.36,.24,0xdc5344);
  boru([0,.25,.1],[0,3+(520-858+12*14)*7.15/1040,.1],.085,0xdc5344);
}

function soba({zemin,kutu,boru,halka,top,egri}) {
  zemin(0xe7c9a6);
  for(const x of [-1.65,1.65]) for(const z of [-1,1]) kutu(x,.39,z,.41,.8,.43,koyu);
  kutu(0,1.99,0,4.36,2.93,2.99,0x536579,.19);
  for(const y of [.64,3.47]) kutu(0,y,0,4.61,.23,3.22,koyu);
  kutu(0,2.14,1.55,3.64,2.02,.26,celik,.12);
  kutu(0,2.14,1.72,3.32,1.79,.18,0x492f39,.09);
  for(let i=-3;i<=3;i++) {
    const h=.72+.52*Math.cos(i*3)+.2*Math.sin(i);
    for(const [k,c] of [[1,0xf67a3e],[.61,0xffd176]]) {
      const a=top(i*.38,1.52+h*k*.42,1.86+(1-k)*.29,.29*k,h*k*.64,.08,c);
      a.rotation.z=.24*Math.sin(i*2);
      a.material.emissive.set(c).multiplyScalar(.47);
    }
  }
  for(const x of [-.59,.59]) boru([x-.72,1.42,2.1],[x+.72,1.52,2.1],.146,0x92523d);
  for(let i=-3;i<=3;i++) kutu(i*.32,.93,1.51,.22,.13,.1,0x243245);
  boru([-1.39,3.56,-.65],[-1.39,6.5,-.65],.49,koyu);
  for(const y of [3.7,5.23,6.48]) halka(-1.39,y,-.65,.5,.068,celik);
  boru([.52,3.61,.26],[.52,4.86,.26],1.13,0xa5cfc6,1,.47);
  top(.52,4.87,.26,1.16,.25,1.16,celik,1,.7);
  top(.52,5.19,.26,.24,.16,.24,koyu);
  for(const x of [-.78,1.82]) kutu(x,4.55,.26,.62,.21,.42,koyu);
  for(const x of [.18,.91]) egri([[x,5.3,.26],[x-.17,5.73,.26],[x+.13,6.13,.26],[x,6.56,.26]],.05,0xffffff,.78);
}

function deniz({zemin,kutu,top,boru,parca},buz) {
  zemin(buz?0x5795b4:0x5cbaba,4.48);
  for(let i=0;i<19;i++) {
    const x=3.75*Math.sin(i*5.2),z=1.4+(i%5)*.5;
    if(x*x+z*z<17) top(x,.01,z,.18+i%3*.13,.026,.054,0xd1f5ef);
  }
  if(buz) {
    // Deniz seviyesinin altında kalan yüzleri tabana indir.
    const buzKutlesi=new T.DodecahedronGeometry(1);
    const konum=buzKutlesi.attributes.position;
    for(let i=0;i<konum.count;i++) konum.setY(i,Math.max(0,konum.getY(i)));
    buzKutlesi.computeVertexNormals();
    for(let i=0;i<21;i++) {
      const x=(i%7-3)*.96,z=Math.floor(i/7)*1.02-2.1+Math.abs(x)*.24;
      const h=4.49-z*.56+Math.cos(i*4.6)*.65;
      const m=parca(buzKutlesi,x,0,z,[0xabe1ee,0x76b9d4,0xcfeef1][i%3]);
      m.scale.set(1.17,h,1.23);

      m.rotation.y=i;
    }
    for(let i=0;i<9;i++) {
      const x=3.13*Math.sin(i*3.81);
      const m=parca(buzKutlesi,x,0,1.43+i%3*.58,0xd3f1f7);
      m.scale.set(.33+i%3*.17,.31+i%4*.15,.48);
      m.rotation.y=i;
    }
  } else {
    top(-.46,.01,-1.05,4.04,.53,3.18,0xf6d69e);
    boru([-1.16,.32,-.92],[-1.16,4.15,-.92],.078,0xb77b5e);
    for(let i=0;i<12;i++) {
      const geo=new T.ConeGeometry(2.35,1.13,6,1,true,i*pi/6,pi/6);
      const m=parca(geo,-1.16,3.86,-.92,i%2?krem:mercan);
      m.material.side=T.DoubleSide;
    }
    top(-1.16,4.47,-.92,.14,.12,.14,krem);
    const havlu=kutu(-.58,.53,.21,2.66,.055,.98,0xfff1dc);
    havlu.rotation.y=.1;
    for(const x of [-1.64,-1.49,.36,.51]) kutu(x,.57,.21-(x+.58)*.1,.074,.026,.94,turkuaz).rotation.y=.1;
    top(2.43,4.99,-2.13,.85,.85,.85,0xffc056).material.emissive.set(0x99501a);
    for(const x of [1.54,2.17,2.62]) top(x,3.36,-2.65,.69,x===2.17 ? .61:.36,.55,0xfffcf2);
  }
}

const modeller={
  "cay-buhari":g=>bardak(g,true), "buzlu-su":g=>bardak(g,false),
  mantolama:g=>bina(g,false), "termal-kamera":g=>bina(g,true),
  "gunes-isitici":isitici, termometre, soba, buzul:g=>deniz(g,true), kumsal:g=>deniz(g,false)
};

export function kur(tuval,ad,model=modeller[ad]) {
  const gl=tuval.getContext("webgl2",{alpha:true,antialias:true});
  if(!gl) return null;
  const renderer=new T.WebGLRenderer({canvas:tuval,context:gl,alpha:true});
  renderer.setSize(1200,1080,false);
  const sahne=new T.Scene(), kamera=new T.OrthographicCamera(-5.25,5.25,4.725,-4.725,.1,90);
  if(ad==="hubble") {
    kamera.zoom=.89;
    kamera.updateProjectionMatrix();
  }
  const g=atolye(sahne);
  function temizle() {
    g.temizle();
    isik.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  const isik=new T.DirectionalLight(0xfff1df,2.08);
  isik.position.set(-5,10,6);
  isik.castShadow=true;
  Object.assign(isik.shadow.camera,{left:-8,right:8,top:9,bottom:-7,near:.1,far:32});
  isik.shadow.mapSize.set(1024,1024);
  isik.shadow.normalBias=.025;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  sahne.add(isik,new T.HemisphereLight(0xfffcf8,0xd1ddfc,1.84));
  const olcek=ad==="termometre", termal=ad==="termal-kamera";
  const aci=olcek?0:termal?-.065:.37, yukseklik=olcek?0:termal ? .12:.29;
  let yatay=aci,dikey=yukseklik,bas;
  function ciz() {
    kamera.position.set(20*Math.sin(yatay)*Math.cos(dikey),3+20*Math.sin(dikey),20*Math.cos(yatay)*Math.cos(dikey));
    kamera.lookAt(0,3,0);
    renderer.render(sahne,kamera);
  }
  try { model(g); ciz(); } catch(e) { temizle(); throw e; }
  renderer.shadowMap.autoUpdate=false;
  tuval.onpointerdown=e=>{
    tuval.setPointerCapture(e.pointerId);
    bas={id:e.pointerId,x:e.clientX,y:e.clientY,yatay,dikey};
  };
  tuval.onlostpointercapture=()=>{bas=null;};
  tuval.onpointermove=e=>{
    if(bas?.id!==e.pointerId) return;
    const w=tuval.getBoundingClientRect().width;
    yatay=T.MathUtils.clamp(bas.yatay+(bas.x-e.clientX)*2/w,olcek?-.28:-.9,olcek ? .28:.9);
    dikey=T.MathUtils.clamp(bas.dikey+(e.clientY-bas.y)/w,olcek?-.04:.04,olcek ? .04:.54);
    ciz();
  };
  tuval.ondblclick=()=>{yatay=aci; dikey=yukseklik; ciz();};
  return {temizle,ciz};
}
