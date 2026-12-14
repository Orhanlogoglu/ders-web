// Fotoğrafın yanında açılan temsili kesitler; parça boyutları ölçekli değildir.
const metal=0xbacdd9, koyu=0x374968, bakir=0xe79660, mavi=0x426a9f;
function hubble({boru,kutu,top,halka}) {
  // Optik tüp ve açık ön kapak
  boru([0,1.1,0],[0,5.93,0],1.04,metal,1,.86);
  boru([0,.28,0],[0,2.54,0],1.29,0x8ba6bb,1,.76);
  for(const y of [.35,1.64,2.53,4.86,5.91]) halka(0,y,0,y<3?1.29:1.04,.068,koyu);
  boru([0,5.94,0],[0,5.99,0],.96,koyu);
  boru([0,6,0],[0,6.02,0],.71,0x57809d,1,.84);
  boru([0,6.87,-1.33],[0,6.92,-1.22],1.04,metal,1,.68);
  for(const d of [-1,1]) {
    boru([0,3.11,0],[d*4.43,3.11,0],.09,bakir);
    kutu(d*3.06,3.11,0,2.88,2.38,.14,koyu);
    for(let j=0;j<6;j++) for(let i=0;i<5;i++)
      kutu(d*(1.9+j*.46),2.2+i*.45,.086,.43,.42,.04,(j+i)%2?0x406d9d:0x517fac,.01,1,.44);
    boru([d*.92,1.2,0],[d*2.16,.7,0],.06,koyu);
    top(d*2.16,.7,0,.44,.12,.42,metal);
  }
  for(let j=0;j<12;j++) {
    const a=j*Math.PI/6;
    kutu(1.31*Math.sin(a),1.02,1.31*Math.cos(a),.59,1.06,.12,j%3?metal:bakir).rotation.y=a;
  }
}

function dedektor({boru,kutu,halka}) {
  for(const [r,c,z] of [[3.48,0xbb6e60,.45],[2.99,metal,.6],[2.54,mavi,.78],[1.99,bakir,.98],[1.52,metal,1.22],[1.02,0x72a8a9,1.33],[.62,koyu,1.48]]) {
    boru([0,3,-1.42],[0,3,z],r,c,1,.35);
    halka(0,3,z,r-.05,.063,koyu).rotation.x=0;
    for(let j=0;j<16;j++) {
      const a=j*Math.PI/8;
      kutu((r-.25)*Math.sin(a),3+(r-.25)*Math.cos(a),z+.04,.045,.41,.07,koyu).rotation.z=-a;
    }
  }
  boru([0,3,1.48],[0,3,3.53],.19,metal,1,.7);
  for(const d of [-1,1]) {
    kutu(d*3.59,2.53,0,.25,6.34,2.9,mavi);
    for(const y of [0,2,4,5.66]) kutu(d*3.65,y,0,1,.14,3.26,bakir);
  }
}

function gokkusagi({top,zemin,boru}) {
  zemin(0x92c9af,4.32);
  [0xec8a78,0xf6ad72,0xf9d981,0x87c59f,0x81bdea,0x999add,0xb48dc2].forEach((renk,i)=>{
    // Her renk aynı merkez etrafında yarım çember çizer.
    const r=4.08-i*.247;
    for(let j=0;j<32;j++) {
      const nokta=n=>[r*Math.cos(n*Math.PI/32),r*Math.sin(n*Math.PI/32),-.36];
      boru(nokta(j),nokta(j+1),.134,renk);
    }
  });
  for(const d of [-1,1]) {
    for(let j=-1;j<=1;j++) top(2.32*d+j*.75,5.64+(j?0:.3),-.7,.89,j ? .5 : .78,.58,0xffffff);
    for(let i=0;i<4;i++) top(d*(1.41+i*.51),4.91-i%2*.25,.1,.06,.13,.06,0x74b4d6);
  }
  top(0,.04,1.4,2.61,.14,1.35,0x80c4d6);
  for(const x of [-2.85,2.92]) {
    boru([x,0,1],[x,1.23,1],.11,0xa07959);
    top(x,1.47,1,.57,.87,.58,0x589582);
  }
}

export const sahneler={
  "g9-fizik-bilimi-hubble.jpg":[hubble,"Hubble Uzay Teleskobu, optik tüpü ve iki güneş paneli"],
  "g9-fizik-bilimi-dedektor.jpg":[dedektor,"Parçacık dedektörünün eş merkezli katmanları ve demet borusu"],
  "g9-fizik-bilimi-gokkusagi.jpg":[gokkusagi,"Çift gökkuşağındaki birincil yayın renk sıralaması"]
};
