// Isı deneyleri için optik ayrıntılar. Ölçüler sahnenin mantıksal pikseli.
function gecis(g, duraklar) {
  for (const [konum, renk] of duraklar) g.addColorStop(konum, renk);
  return g;
}

function oval(ctx, x, y, rx, ry, renk) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, 2*Math.PI);
  ctx.fillStyle = renk;
  ctx.fill();
}

export function cam(ctx, x, r, ust, alt, seviye, saat = 0, hareket = 0) {
  ctx.save();
  const sol = x-r, sag = x+r, derinlik = Math.min(7, r*.115);
  const yatay = (duraklar) => gecis(ctx.createLinearGradient(sol, 0, sag, 0), duraklar);
  // Silindirin kenarlarında kırılma ve pencerenin camdaki yansıması.
  const camRengi = yatay([
    [0,"#264458bc"], [.016,"#f9ffffdc"], [.035,"#35668166"], [.064,"#ffffff90"],
    [.086,"#ffffff16"], [.115,"#ffffffdb"], [.17,"#ffffff55"], [.18,"#ffffff08"],
    [.38,"#c7e2ed0c"], [.72,"#47749216"], [.82,"#29577a32"], [.87,"#ffffff12"],
    [.896,"#ffffffb0"], [.915,"#ffffff1a"], [.96,"#1f48615e"], [.986,"#ffffffcc"], [1,"#264458ba"]
  ]);
  oval(ctx, x, alt, r, derinlik*.82, "#21405b40");
  oval(ctx, x, alt-1, r-1, derinlik*.7, camRengi);
  ctx.fillStyle = camRengi;
  ctx.fillRect(sol, ust, 2*r, alt-ust);
  ctx.lineWidth = 1.15;
  ctx.strokeStyle = "#34536caf";
  ctx.beginPath();
  ctx.moveTo(sol,ust);
  ctx.lineTo(sol,alt);
  ctx.bezierCurveTo(sol,alt+derinlik,sag,alt+derinlik,sag,alt);
  ctx.lineTo(sag,ust);
  ctx.stroke();
  // Miktarı değiştirmeden yüzeydeki ışık şeridini hareket ettir.
  if (alt-seviye > 3) {
    const h = Math.min(derinlik, (alt-seviye)*.42);
    oval(ctx,x,seviye,r-1,h,yatay([[0,"#1c526d66"],[.18,"#ffffff9f"],[.52,"#ffffff38"],[.87,"#ffffffa3"],[1,"#1c526d60"]]));
    ctx.strokeStyle = "#23465b80";
    ctx.stroke();
    for (let i=0; i<3; i++) {
      const t = saat*(2+i*.46)+i*2;
      oval(ctx,x+r*((i-1)*.5+.105*hareket*Math.sin(t)),seviye+h*.32*Math.cos(i*3+t)*hareket,
        r*(.14+.06*hareket*Math.cos(t)),.7,"#ffffffdc");
    }
  }
  ctx.strokeStyle = "#21445ccc";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  for (let i=1; i<10; i++) {
    const y = alt-(alt-ust)*i/10;
    ctx.moveTo(sol+r*.14,y);
    ctx.quadraticCurveTo(sol+r*.22,y+1,sol+r*(i%2 ? .32 : .46),y+1.4);
  }
  ctx.stroke();
  oval(ctx,x,ust,r+2,derinlik,"#aacbda44");
  ctx.strokeStyle = "#406073";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  oval(ctx,x,ust,r-1,derinlik*.68,"#ffffff70");
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.restore();
}

export function buz(ctx, x, y, boy, aci=0) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(aci);
  ctx.scale(boy/40,boy/40);
  const sekil = new Path2D("M-19 -10 Q-19 -14 -15 -16 L-7 -20 L16 -18 Q20 -18 20 -13 L18 11 Q18 14 14 16 L8 20 L-15 18 Q-20 17 -20 12Z");
  ctx.fillStyle = gecis(ctx.createLinearGradient(-18,-20,14,20),[
    [0,"#ffffff"],[.33,"#b5e7f9"],[.52,"#eefcff"],[.82,"#90cbe9"],[1,"#468db9"]
  ]);
  ctx.fill(sekil);
  ctx.strokeStyle = "#477fa3bb";
  ctx.lineWidth = 1.4;
  ctx.stroke(sekil);
  ctx.clip(sekil);
  ctx.fillStyle = "#ffffffb0";
  ctx.fill(new Path2D("M-20 -12L-6 -21H22L11 -10Z M-18 13L-16 -11L-13 -8Z M-15 17L6 15L11 19Z"));
  ctx.fillStyle = "#286fa744";
  ctx.fill(new Path2D("M11 -10L21 -18V14L8 20Z M-14 13L-5 7L7 16Z"));
  ctx.strokeStyle = "#ffffffd9";
  ctx.beginPath();
  ctx.moveTo(-15,-11);
  ctx.lineTo(10,-10);
  ctx.lineTo(8,15);
  ctx.stroke();
  for (const [u,v,r] of [[-8,3,2],[-4,-1,1.1],[4,8,1.4],[2,5,.7],[14,-4,1]]) {
    oval(ctx,u,v,r,r,"#659dbe99");
    oval(ctx,u-.4,v-.6,r*.78,r*.8,"#ffffffef");
  }
  ctx.restore();
}

export function termometre(ctx, x, ust, y, oran) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x-5,ust,10,y-ust,5);
  ctx.fillStyle = gecis(ctx.createLinearGradient(x-5,0,x+5,0),[
    [0,"#7793a4"],[.22,"#fff"],[.62,"#f5fbff"],[1,"#88a1af"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#244155";
  ctx.lineWidth = 1.1;
  ctx.stroke();
  const uzunluk = (y-ust-6)*Math.max(0,Math.min(1,oran));
  ctx.fillStyle = "#cd3018";
  ctx.fillRect(x-1.9,y-uzunluk,3.8,uzunluk);
  for (let i=1; i<=20; i++) {
    ctx.fillStyle = "#354556";
    ctx.fillRect(x-4.6,y-i*(y-ust-6)/20,i%5 ? 1.6 : 3,.9);
  }
  oval(ctx,x,y,7,7,gecis(ctx.createRadialGradient(x-2.5,y-3,0,x,y,7),[
    [0,"#fff1cd"],[.29,"#fd653b"],[.7,"#ce2713"],[1,"#781910"]
  ]));
  ctx.stroke();
  ctx.restore();
}

export function isiticiCiz(ctx, x, ust, gen, h, guc, taban, sogutma = false) {
  ctx.save();
  const sol = x-gen/2;
  ctx.beginPath();
  ctx.roundRect(sol,ust,gen,h,5);
  ctx.fillStyle = gecis(ctx.createLinearGradient(sol,0,sol+gen,0),[
    [0,"#33414b"],[.05,"#97a6af"],[.18,"#f1f5f6"],[.37,"#bac7ce"],
    [.72,"#7a8b97"],[.91,"#cdd6d8"],[1,"#374656"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#293745";
  ctx.lineWidth = 1.25;
  ctx.stroke();
  // Cam taban ile gövde arasındaki seramik plaka.
  const r = gen*.45;
  ctx.fillStyle = gecis(ctx.createLinearGradient(x-r,0,x+r,0),[
    [0,"#1c2735"],[.18,"#455260"],[.53,"#344450"],[.93,"#1f2832"],[1,"#465965"]
  ]);
  ctx.fillRect(x-r,taban+2,2*r,ust-taban);
  oval(ctx,x,taban+2,r,4,"#596874");
  if (guc > 0 || sogutma) {
    ctx.save();
    ctx.globalAlpha *= sogutma ? 1 : guc;
    const renk = sogutma ? "#22abff" : "#ff5812";
    ctx.shadowColor = renk;
    ctx.shadowBlur = 8;
    ctx.fillStyle = renk;
    ctx.fillRect(x-r,taban+5,2*r,3);
    ctx.fillStyle = sogutma ? "#c7f3ff" : "#ffdf8b";
    ctx.fillRect(x-r,taban+6,2*r,1);
    ctx.restore();
  }
  oval(ctx,sol+11,ust+h*.6,3,3,sogutma ? "#22abff" : guc > .05 ? "#f33b12" : "#5c3930");
  ctx.stroke();
  ctx.fillStyle = "#273745";
  for (let i=0; i<5; i++) ctx.fillRect(sol+gen-26+i*4,ust+h*.45,2,h*.31);
  ctx.restore();
}
// Hareketli noktayı iki eksene izdüşür.
export function kilavuz(ctx, sol, alt, x, y, renk) {
  ctx.save();
  ctx.globalAlpha *= .62;
  ctx.strokeStyle = renk;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4,5]);
  ctx.beginPath();
  ctx.moveTo(sol,y);
  ctx.lineTo(x,y);
  ctx.lineTo(x,alt);
  ctx.stroke();
  ctx.restore();
}

export function metal(ctx, yol, ust, alt) {
  const g = ctx.createLinearGradient(0,ust,0,alt);
  g.addColorStop(0,'#ffffff22');
  g.addColorStop(.16,'#ffffff99');
  g.addColorStop(.45,'#ffffff08');
  g.addColorStop(.88,'#10284442');
  g.addColorStop(1,'#10284488');
  ctx.fillStyle = g;
  ctx.fill(yol);
}

// Isınan sıvıda iki simetrik taşınım hücresi. İzler merkezden yükselir.
export function tasinim(ctx, x, r, ust, alt, saat, guc) {
  if (guc <= .01 || alt-ust < 28) return;
  ctx.save();
  ctx.globalAlpha *= guc * .55;
  ctx.lineCap = 'round';
  for (const yon of [-1,1]) {
    for (let i=0; i<4; i++) {
      const a = saat*1.65 + i*Math.PI/2;
      for (let j=0; j<7; j++) {
        ctx.beginPath();
        for (let k=0; k<=1; k++) {
          const t = a - (j-k)*.09;
          const px = x + yon*r*(.49-.33*Math.cos(t));
          const py = (ust+alt)/2 - (alt-ust)*.38*Math.sin(t);
          if (k) ctx.lineTo(px,py);
          else ctx.moveTo(px,py);
        }
        ctx.strokeStyle = 'rgba(255,255,255,' + (.76-j*.1) + ')';
        ctx.lineWidth = 2.6-j*.24;
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function gunes(ctx, x, y, r) {
  ctx.save();
  const g = ctx.createRadialGradient(x-r*.22,y-r*.25,0,x,y,r);
  g.addColorStop(0,'#fffce0');
  g.addColorStop(.56,'#ffe471');
  g.addColorStop(.91,'#ffc15d');
  g.addColorStop(1,'#f7a64b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x,y,r*.89,0,2*Math.PI);
  ctx.fill();
  ctx.restore();
}

export function alevCiz(ctx, x, y, h, egim) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1,h/30);
  const g = ctx.createLinearGradient(0,-30,0,0);
  g.addColorStop(0,'#ffc56b');
  g.addColorStop(.52,'#fa9160');
  g.addColorStop(1,'#da6245');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-8,0);
  ctx.bezierCurveTo(-12,-12,egim+1,-17,egim,-30);
  ctx.bezierCurveTo(egim+1,-23,13,-10,8,0);
  ctx.fill();
  ctx.fillStyle = '#ffed82';
  ctx.fill(new Path2D('M-5 0Q-6 -6 1 -18Q8 -5 5 0Z'));
  ctx.fillStyle = '#fffde2';
  ctx.fill(new Path2D('M-3 0Q-3 -4 0 -9Q4 -4 3 0Z'));
  ctx.restore();
}

export function kabarcik(ctx, x, y, r, opaklik) {
  ctx.save();
  ctx.globalAlpha *= opaklik;
  oval(ctx,x,y,r,r,gecis(ctx.createRadialGradient(x,y,0,x,y,r),[
    [0,"#ffffff18"],[.7,"#deffff66"],[.86,"#ffffffcf"],[1,"#19597cbb"]
  ]));
  oval(ctx,x-r*.35,y-r*.44,r*.27,r*.18,"#ffffff");
  ctx.restore();
}
