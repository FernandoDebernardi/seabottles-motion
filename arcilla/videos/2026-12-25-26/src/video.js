// =====================================================================
//  GUION 26 · «Cuando tu botella se hunde, el mar te escribe»
//  La botella termina su viaje y baja despacio al fondo; arriba llega una despedida
//  que cuenta el viaje (días que navegó, si alguien la leyó), nunca cuántas personas.
// =====================================================================
function sea26(o = {}) { seaT({ sx: o.sx ?? 820, a: o.a, b: o.b, sun: o.sun }); }
// ---- 1 · GANCHO (0-3.5): la botella flota y empieza a hundirse
function s_hook() {
  sea26();
  birds(-0.6, 760, 3);
  const sink = EZ.i2(seg(TT, 1.6, 3.5));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1290 + 20 * Math.sin(TT * 2)); ctx.clip();
  floatBottle(540, 1250 + sink * 260, 420, { rot: -0.12 + sink * 0.5 });
  ctx.restore();
  for (let i = 0; i < 4; i++) { const u = mod(TT * 0.9 + i / 4, 1); ctx.save(); ctx.globalAlpha = (1 - u) * sink; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(540, 1300, 120 + u * 220, 20 + u * 30, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  DEFER.push(() => clayCard([{ t: 'Cuando tu botella se hunde,' }, { t: 'el mar te escribe', hi: true }], CX, 400, 58, { rot: -0.015 }));
}
// ---- 2 · NAVEGA UNOS DÍAS (3.5-7): días y noches pasan rápido
function s_res() {
  const k = 0.5 + 0.5 * Math.sin((TT - E0) * 3.6 - 1.2);   // 1 = día, 0 = noche
  skyGrad(mixH('#1d2a4f', '#bfe3ee', k), mixH('#3b4a7a', '#fdeccb', k), 1250);
  if (k < 0.5) stars('n26', 80, 1000, 40);
  const ang = (TT - E0) * 1.15;
  if (k > 0.35) claySun(540 + Math.cos(ang) * 380, 1000 - Math.abs(Math.sin(ang * 1.7)) * 300, 80);
  else moon(540 - Math.cos(ang) * 360, 760, 70);
  clayWaves(1160, 110, [mixH('#2f5f80', '#4f9bb0', k), mixH('#3d6f8a', '#6fb4bd', k)], { amp: 18, sp: 1.4 });
  floatBottle(lerp(260, 820, seg(TT, E0, E0 + 3.5)), 1330, 360);
  DEFER.push(() => clayCard([{ t: 'Navega unos días' }, { t: 'de mar en mar', hi: true }], CX, 400, 64, { rot: 0.015 }));
}
// ---- 3 · BAJA DESPACIO (7-10.5): bajo el agua, hasta el fondo
function s_cross() {
  underwater();
  sprite('algas.png', 190, 1560, 330);
  sprite('algas.png', 900, 1600, 260, { sx: -1 });
  const u = EZ.o2(seg(TT, E0, E0 + 3.2));
  const x = 560 + Math.sin(TT * 1.6) * 30, y = lerp(250, 1450, u);
  bubbles(26, x, y - 60, 7);
  sprite('botella.png', x, y, 330, { rot: 0.5 + Math.sin(TT * 1.3) * 0.15 + u * 0.6 });
  const tu = seg(TT, E0 + 0.3, E0 + 3.5); sprite('tortuga.png', lerp(-200, 1250, tu), 1080 + Math.sin(TT * 2) * 18, 300, { rot: Math.sin(TT * 2) * 0.05 });
  DEFER.push(() => clayCard([{ t: 'Un día termina su viaje' }, { t: 'y baja despacio', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 4 · LA DESPEDIDA (10.5-14): arriba llega una nota que cuenta el viaje
function s_arrive() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 });
  floatBottle(820, 1250, 200, { ph: 1 });
  const s1 = popS(E0 + 0.5), s2 = popS(E0 + 1.6);
  DEFER.push(() => {
    clayCard([{ t: 'Y te llega una despedida' }, { t: 'que cuenta su viaje', hi: true }], CX, 380, 60, { rot: 0.015 });
    lineNote('Navegó 6 días', 470, 760, 1.25 * s1, -0.03);
    lineNote('Alguien la abrió: sí', 590, 1010, 1.25 * s2, 0.025);
  });
}
// ---- 5 · NUNCA CUÁNTAS PERSONAS (14-17): la botella descansa en el fondo
function s_never() {
  underwater();
  sprite('algas.png', 300, 1570, 360);
  sprite('botella.png', 660, 1560, 330, { rot: 1.35 });
  bubbles(27, 660, 1480, 5, 0.7);
  sprite('tortuga.png', lerp(1250, 700, EZ.o2(seg(TT, E0, E0 + 2.5))), 1180 + Math.sin(TT * 2) * 14, 280, { sx: -1 });
  DEFER.push(() => clayCard([{ t: 'Nunca te dice' }, { t: 'cuántas personas la leyeron', hi: true }], CX, 400, 56, { rot: -0.015 }));
}
function s_close() {
  sea26({ sx: 240 });
  floatBottle(540, 1420, 440);
  birds(E0 + 0.2, 900, 3);
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
