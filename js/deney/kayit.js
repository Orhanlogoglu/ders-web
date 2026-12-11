// Deney modu olan simülasyonların kaydı (Swift ExperimentRegistry). Yeni deney: deneyler/<kimlik>.js yazılır ve buraya bir satır eklenir.
// Anahtar simülasyon kimliğidir (slayttaki "simulation"); değer deney modülünü tembel yükler.
export const DENEYLER = {
  simplePendulum: () => import("./deneyler/simplePendulum.js"),
  springPendulum: () => import("./deneyler/springPendulum.js"),
  freeFall: () => import("./deneyler/freeFall.js"),
  ohmsLaw: () => import("./deneyler/ohmsLaw.js"),
  newtonsSecondLaw: () => import("./deneyler/newtonsSecondLaw.js"),
  constantVelocityMotion: () => import("./deneyler/constantVelocityMotion.js"),
  constantAccelerationMotion: () => import("./deneyler/constantAccelerationMotion.js"),
  energyConservation: () => import("./deneyler/energyConservation.js"),
  uniformCircularMotion: () => import("./deneyler/uniformCircularMotion.js"),
  heatAndTemperature: () => import("./deneyler/heatAndTemperature.js"),
  phaseChange: () => import("./deneyler/phaseChange.js"),
  iceWaterMix: () => import("./deneyler/iceWaterMix.js"),
  thermalEquilibrium: () => import("./deneyler/thermalEquilibrium.js"),
  conductionRate: () => import("./deneyler/conductionRate.js"),
  hydraulicLift: () => import("./deneyler/hydraulicLift.js"),
  coulombLab: () => import("./deneyler/coulombLab.js"),
  torqueLab: () => import("./deneyler/torqueLab.js"),
  magnetCoilLab: () => import("./deneyler/magnetCoilLab.js"),
  fluxLab: () => import("./deneyler/fluxLab.js"),
  rotatingCoilLab: () => import("./deneyler/rotatingCoilLab.js"),
  transformerLab: () => import("./deneyler/transformerLab.js"),
  straightWireLab: () => import("./deneyler/straightWireLab.js"),
  loopLab: () => import("./deneyler/loopLab.js"),
  solenoidLab: () => import("./deneyler/solenoidLab.js"),
  electricFieldLab: () => import("./deneyler/electricFieldLab.js"),
  travelingWave: () => import("./deneyler/travelingWave.js"),
  rippleDiffraction: () => import("./deneyler/rippleDiffraction.js"),
  twoSourceInterference: () => import("./deneyler/twoSourceInterference.js"),
  doubleSlit: () => import("./deneyler/doubleSlit.js"),
  singleSlit: () => import("./deneyler/singleSlit.js"),
  photoelectric: () => import("./deneyler/photoelectric.js"),
};

export const deneyVarMi = (kimlik) => Object.hasOwn(DENEYLER, kimlik);
export const deneyYukle = (kimlik) => DENEYLER[kimlik]();
