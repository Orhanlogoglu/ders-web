// WebGL olmayan cihazlar Three.js paketini indirmeden 2B çizime devam eder.
export async function ekSahneKur(tuval, secenek) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha:true, antialias:true });
  if (!gl) return null;
  const { laboratuvar } = await import("./laboratuvar.js");
  return laboratuvar(tuval, canvas, gl, secenek);
}
