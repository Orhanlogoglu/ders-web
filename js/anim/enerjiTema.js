// Açık yüzeylerdeki yazı ve eğriler, deney nesnelerinden daha koyu kalır.
export const tema = {
  ust: "#FFFCF6", alt: "#E4F0EC", yazi: "#34455B", ikincil: "#506579",
  soguk: "#386C98", sicak: "#AC5042", mor: "#66538E", yesil: "#287568",
  ince: "#DFE9E6", kalin: "#B6D0CB",
};

// Aynı avuç silueti Canvas yoluna ve Three.js'in katı modeline uygulanır.
export function elYolu(yol, yon=1) {
  const egri = (x1,y1,x2,y2,x,y) => yol.bezierCurveTo(x1,yon*y1,x2,yon*y2,x,yon*y);
  yol.moveTo(502,330*yon);
  egri(504,302,504,281,496,269);
  egri(488,257,485,252,478,239);
  egri(471,226,458,222,461,216);
  egri(464,209,474,213,480,219);
  egri(486,224,490,232,493,229);
  egri(496,225,490,191,487,168);
  egri(486,157,497,155,499,165);
  egri(502,179,504,201,506,202);
  egri(509,203,504,164,505,153);
  egri(505,142,517,142,518,153);
  egri(519,166,519,199,521,199);
  egri(524,199,523,166,526,159);
  egri(529,149,539,153,538,164);
  egri(537,178,534,204,536,205);
  egri(539,206,542,183,546,178);
  egri(550,171,559,175,557,183);
  egri(552,205,554,223,551,242);
  egri(549,257,541,268,540,279);
  egri(539,291,542,319,544,330);
  yol.closePath();
}

export function gunesHalesi(ctx,x,y,r,t,a) {
  if (a <= .003) return;
  ctx.save();
  ctx.translate(x,y);
  ctx.globalAlpha *= a;
  const hale = ctx.createRadialGradient(0,0,r*.65,0,0,r*1.95);
  hale.addColorStop(0,"#ffda80a6");
  hale.addColorStop(.55,"#ffe6a767");
  hale.addColorStop(1,"#ffdc7800");
  ctx.fillStyle = hale;
  ctx.fillRect(-2*r,-2*r,4*r,4*r);
  ctx.lineCap = "round";
  ctx.strokeStyle = "#e9a049";
  ctx.lineWidth = 2.6;
  for (let i=0;i<12;i++) {
    ctx.rotate(Math.PI/6);
    ctx.beginPath();
    ctx.moveTo(0,r*1.07);
    ctx.lineTo(0,r*(1.26+.1*(i%2)+.045*Math.sin(t*2+i)));
    ctx.stroke();
  }
  ctx.restore();
}
