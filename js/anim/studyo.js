import * as T from "../vendor/three/three.module.min.js";

export function doku(w, h, boya) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  boya(c.getContext("2d"), w, h);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Stüdyo ışıklarının cam ve çelikteki yansıması.
export function ortamDoku() {
  const map = doku(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    for (const [u, c] of [[0,"#fff"],[.42,"#8fa9bc"],[.51,"#293e53"],[.66,"#c5d8e3"],[1,"#354c61"]]) g.addColorStop(u,c);
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    for (const x of [20,132,320,465]) {
      ctx.fillStyle = "#142c40"; ctx.fillRect(x-9,38,39,160);
      ctx.fillStyle = "#fff"; ctx.fillRect(x,40,14,141); ctx.fillRect(x+17,40,3,141);
    }
  });
  map.mapping = T.EquirectangularReflectionMapping;
  return map;
}
