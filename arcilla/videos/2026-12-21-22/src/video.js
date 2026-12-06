// =====================================================================
//  GUION 22 · «Hoy el tema es la lluvia. ¿Qué escribirías?»
//  Reseñas del mundo: un tema por día, una línea tuya, y las de otras personas de a tres,
//  con su ciudad y su país, sin nombres y sin contador.
// =====================================================================
function rainyBeach(r = 1) {
  skyGrad(mixH('#bfe3ee', '#8e9db3', r), mixH('#fdeccb', '#c9d3dc', r), 1250);
  if (r < 1) claySun(820, 960, 90 * (1 - r) + 1);
  rainCloud(mod(200 + TT * 12, W + 400) - 200, 560, 1.1); rainCloud(mod(760 + TT * 12, W + 400) - 200, 660, 0.9);
  clayWaves(1180, 100, ['#4f8ea3', '#5fa0b2', '#7ab8be'], { amp: 18, sp: 1.3 });
  clayMound(1500, SANDT, { amp: 40 });
}
const MANO_T = [0.03, 0.97];   // punta del lápiz en la imagen (fracción)
function handAt(x, y, w, jig) { const img = asset('mano-lapiz.png'); if (!img) return; const h = w * img.naturalHeight / img.naturalWidth; sprite('mano-lapiz.png', x + w * (0.5 - MANO_T[0]), y + h * (0.5 - MANO_T[1]) + jig, w); }
// ---- 1 · GANCHO (0-3.5): llueve sobre la playa
function s_hook() {
  rainyBeach(1);
  personPop('senor-paraguas.png', 700, 1850, 300, -1);
  floatBottle(280, 1330, 230, { ph: 1 });
  rain(1);
  DEFER.push(() => clayCard([{ t: 'Hoy el tema es la lluvia.' }, { t: '¿Qué escribirías?', hi: true }], CX, 400, 70, { rot: -0.015 }));
}
// ---- 2 · UNA LÍNEA TUYA (3.5-7): la mano escribe en una nota
function s_write() {
  rainyBeach(1); personPop('senor-paraguas.png', 700, 1850, 300, -1); rain(0.7);
  const txt = 'Huele a tierra mojada.', f = ev(E0 + 0.5, 1.8);
  DEFER.push(() => {
    clayCard([{ t: 'Cada día, un tema' }, { t: 'y una línea tuya', hi: true }], CX, 380, 66, { rot: 0.015 });
    lineNote(txt, CX, 720, 1.3 * popS(E0 + 0.1), -0.02, null, null, f);
    if (TT < E0 + 2.8) {
      ctx.save(); ctx.font = `46px "Patrick Hand", cursive`; const tw = ctx.measureText(txt).width; ctx.restore();
      const s = 1.3, w0 = (tw + 90) * s, tx = CX - w0 / 2 + 34 * s + tw * s * f, ty = 720 + 16 * s;
      const away = EZ.i2(seg(TT, E0 + 2.35, E0 + 2.8));
      handAt(tx + away * 600, ty - away * 300, 330, f < 1 ? Math.sin(TT * 22) * 4 : 0);
    }
  });
}
const NOTAS = [['Aquí la lluvia suena a tejado.', 'LISBOA', 'PORTUGAL'], ['Llueve y el café sabe mejor.', 'BOGOTÁ', 'COLOMBIA'], ['Camino sin paraguas a propósito.', 'OSAKA', 'JAPÓN']];
function threeNotes(t0, k = 1) { NOTAS.forEach(([t, a, b], i) => lineNote(t, CX + (i % 2 ? 20 : -10), 580 + i * 160, 0.96 * popS(t0 + i * 0.35) * k, i % 2 ? 0.015 : -0.02, a, b)); }
// ---- 3 · LAS DE OTRAS PERSONAS, DE A TRES (7-10.5)
function s_others() {
  rainyBeach(0.8); rain(0.5);
  floatBottle(300, 1330, 230, { ph: 2 });
  DEFER.push(() => { clayCard([{ t: 'Y lees las de otras' }, { t: 'personas, de a tres', hi: true }], CX, 380, 64, { rot: -0.015 }); threeNotes(E0 + 0.3); });
}
// ---- 4 · SIN NOMBRES (10.5-14)
function s_names() {
  rainyBeach(0.6); rain(0.35);
  floatBottle(300, 1330, 230, { ph: 2 });
  const b = 1 + 0.05 * Math.max(0, Math.sin((TT - E0) * 5));
  DEFER.push(() => { clayCard([{ t: 'Con su ciudad y su país,' }, { t: 'nunca con su nombre', hi: true }], CX, 380, 62, { rot: 0.015 }); threeNotes(-9, b); });
}
// ---- 5 · MAÑANA, OTRO TEMA (14-17): para de llover y sale el sol
function s_tomorrow() {
  const r = 1 - EZ.io(seg(TT, E0, E0 + 1.8));
  rainyBeach(r * 0.6); rain(r * 0.35);
  personPop('senor-paraguas.png', 700, 1850, 300, E0 - 1);
  floatBottle(lerp(240, 400, seg(TT, E0, E0 + 3)), 1330, 240, { ph: 0 });
  DEFER.push(() => clayCard([{ t: 'Mañana el mar' }, { t: 'propone otro tema', hi: true }], CX, 400, 68, { rot: -0.015 }));
}
function s_close() {
  rainyBeach(0);
  sprite('botella.png', 520, 1640, 440, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
