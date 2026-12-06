// =====================================================================
//  GUION 21 · «¿Quién encendió hoy el faro?»
//  En La arena, el faro amanece apagado; la primera persona que entra lo enciende y
//  quien llega después ve de qué ciudad y país vino la luz, nunca quién fue.
// =====================================================================
const FARO = { x: 790, base: 1330, w: 240 };
function faroTop() { const img = asset('faro.png'); const h = img ? FARO.w * img.naturalHeight / img.naturalWidth : 580; return [FARO.x, FARO.base - h + h * 0.17]; }
// el faro sobre su loma de rocas, en el agua a la derecha; lit 0..1
function faroScene(lit, sweep = true) {
  const img = asset('faro.png'), h = img ? FARO.w * img.naturalHeight / img.naturalWidth : 580;
  const [lx, ly] = faroTop();
  if (lit > 0 && sweep) beam(lx, ly, Math.PI + 0.35 * Math.sin(TT * 1.2) - 0.12, 1100, 0.42 * lit);
  sprite('faro.png', FARO.x, FARO.base - h / 2 + 40, FARO.w, { shadow: true });
  if (lit > 0) { glow(lx, ly, 300 * (0.85 + 0.15 * Math.sin(TT * 6)), '255,226,150', 0.85 * lit); dot(lx, ly, 26 * lit, `rgba(255,248,210,${lit})`); }
  rockHill(FARO.x, 1420, 520, 150);
  clayWaves(1450, 90, ['#6fb4bd'], { amp: 12, sp: 1.2 });
}
function sea21() { clayWaves(1230, 95, ['#3f7f99', '#4f9bb0', '#6fb4bd'], { amp: 14, sp: 1.2 }); }
// ---- 1 · GANCHO (0-3.5): de noche, el faro ya encendido barre el mar
function s_hook() {
  nightSky('#16203f', '#34457a'); moon(230, 860, 60);
  sea21(); faroScene(1);
  floatBottle(330, 1520, 250, { ph: 1 });
  clayMound(1720, SANDT, { amp: 30 });
  DEFER.push(() => clayCard([{ t: '¿Quién encendió' }, { t: 'hoy el faro?', hi: true }], CX, 400, 80, { rot: -0.015 }));
}
// ---- 2 · AMANECE APAGADO (3.5-7)
function s_dawn() {
  const u = seg(TT, E0, E0 + 3.5);
  skyGrad('#f4b49a', '#fde3c0', 1250); claySun(260, lerp(1200, 1000, EZ.o2(u)), 90); clouds2(640, 2, 14);
  sea21(); faroScene(0);
  clayMound(1720, SANDT, { amp: 30 });
  DEFER.push(() => clayCard([{ t: 'En Seabottles, el faro' }, { t: 'amanece apagado', hi: true }], CX, 400, 66, { rot: 0.015 }));
}
// ---- 3 · LA PRIMERA PERSONA LO ENCIENDE (7-10.5)
function s_light() {
  skyGrad('#f4b49a', '#fde3c0', 1250); claySun(260, 1000, 90); clouds2(640, 2, 14);
  sea21();
  const on = EZ.o2(seg(TT, E0 + 1.6, E0 + 2.0));
  faroScene(on);
  if (on > 0) for (let i = 0; i < 6; i++) { const t = (TT * 1.4 + i / 6) % 1; const [lx, ly] = faroTop(); sparkle(lx + Math.cos(i) * 140 * t, ly - 60 - t * 160, 24 * (1 - t), '#fff3b0'); }
  clayMound(1720, SANDT, { amp: 30 });
  personPop('mujer-abrigo.png', 300, 1860, 300, E0 + 0.2);
  DEFER.push(() => clayCard([{ t: 'La primera persona' }, { t: 'que llega lo enciende', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 4 · QUIEN LLEGA DESPUÉS VE DE DÓNDE VINO LA LUZ (10.5-14)
function s_city() {
  skyGrad('#bfe3ee', '#fdeccb', 1250); claySun(260, 960, 90); clouds2(620, 2, 14);
  sea21(); faroScene(1);
  clayMound(1720, SANDT, { amp: 30 });
  personPop('abuelo-barba.png', 320, 1860, 250, E0 + 0.1);
  DEFER.push(() => { clayCard([{ t: 'Quien llega después ve' }, { t: 'de dónde vino la luz', hi: true }], CX, 380, 62, { rot: 0.015 }); stamp(CX - 40, 720, 1.45 * popS(E0 + 0.9), 'VALPARAÍSO', 'CHILE'); });
}
// ---- 5 · NUNCA QUIÉN FUE (14-17): al atardecer el haz barre el mar y la botella pasa
function s_never() {
  skyGrad('#f3b8a8', '#fbe1c4', 1250); claySun(240, 1080, 88); clouds2(620, 2, 10);
  sea21(); faroScene(1);
  floatBottle(lerp(160, 420, seg(TT, E0, E0 + 3)), 1520, 250, { ph: 2 });
  clayMound(1720, SANDT, { amp: 30 });
  DEFER.push(() => clayCard([{ t: 'Nunca quién fue.' }, { t: 'Mañana se apaga solo', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
function s_close() {
  nightSky('#1d2a4f', '#3b4a7a'); moon(230, 860, 60);
  sea21(); faroScene(1);
  floatBottle(360, 1520, 300, { ph: 0.5 });
  clayMound(1720, SANDT, { amp: 30 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
