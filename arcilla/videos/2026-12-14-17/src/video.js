// =====================================================================
//  GUION 17 · «El mismo mar, a cualquier hora»
//  Un día entero en 17 segundos: el agua sigue la hora de tu reloj.
// =====================================================================
const SKY_K = [[0, '#6c6fa8', '#f6b49a', 0.15], [3.0, '#9fd3ea', '#fdeccb', 0], [7.2, '#8fc9e6', '#fbe3b8', 0], [9.6, '#d9826a', '#f8c27f', 0.1], [10.9, '#1d2a4f', '#3b4a7a', 1], [17.0, '#1d2a4f', '#33426f', 1]];
function skyAt(t) {
  for (let i = 0; i < SKY_K.length - 1; i++) { const [t0, a0, b0, n0] = SKY_K[i], [t1, a1, b1, n1] = SKY_K[i + 1]; if (t <= t1) { const u = EZ.io(seg(t, t0, t1)); return [mixH(a0, a1, u), mixH(b0, b1, u), lerp(n0, n1, u)]; } }
  const k = SKY_K[SKY_K.length - 1]; return [k[1], k[2], k[3]];
}
function dayWorld(o = {}) {
  const [a, b, night] = skyAt(TT);
  skyGrad(a, b, 1250);
  if (night > 0.3) { ctx.save(); ctx.globalAlpha = (night - 0.3) / 0.7; stars('d17', 80, 1000, 46); ctx.restore(); }
  const du = seg(TT, -0.6, 10.4);   // el sol cruza el cielo de izquierda a derecha
  if (du < 1) claySun(lerp(130, 950, du), 1150 - 470 * Math.sin(Math.PI * du), 90, { col: du > 0.85 ? '#ef8f45' : '#f0bf3c' });
  if (TT > 10.3) { const mu = EZ.o2(seg(TT, 10.3, 13.5)); moon(lerp(880, 760, mu), lerp(1180, 620, mu), 70); }
  if (night < 0.6) clouds2(560, 2, 18);
  const tint = (c) => mixH(c, '#1b2550', night * 0.55);
  clayWaves(1160, 110, [tint('#4f9bb0'), tint('#6fb4bd')], { amp: 16, sp: 1.2 });
  if (o.mid) o.mid(tint);
  floatBottle(o.bx ?? 540, 1320, 280);
  clayWaves(1420, 110, [tint('#8fcac6'), tint('#5aa5b5'), tint('#4f9bb0')], { amp: 16, sp: 1.2 });
  if (night > 0.5) { ctx.save(); ctx.globalAlpha = 0.35 * night; ctx.fillStyle = '#fff3c8'; for (let i = 0; i < 6; i++) { const y = 1250 + i * 70; ctx.beginPath(); ctx.ellipse(780 + Math.sin(TT * 2 + i) * 30, y, 90 - i * 8, 6, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
}
function s_hook() { dayWorld(); DEFER.push(() => clayCard([{ t: 'El mismo mar,' }, { t: 'a cualquier hora', hi: true }], CX, 400, 72, { rot: -0.015 })); }
function s_clock() {
  dayWorld({ mid: () => { const u = seg(TT, E0 - 0.3, E0 + 3.8); sprite('velero.png', lerp(-160, 1240, u), 1105 + Math.sin(TT * 2.4) * 8, 190, { rot: Math.sin(TT * 2.4) * 0.05 }); } });
  DEFER.push(() => clayCard([{ t: 'En Seabottles, el agua' }, { t: 'sigue tu reloj', hi: true }], CX, 380, 62, { rot: 0.015 }));
}
function s_dusk() {
  dayWorld({ bx: 420, mid: () => {
    const u = seg(TT, E0 + 0.5, E0 + 2.1); if (u <= 0 || u >= 1) return;
    const x = lerp(260, 900, u), y = 1190 - 380 * 4 * u * (1 - u), dx = 640, dy = -380 * 4 * (1 - 2 * u);
    sprite('delfin.png', x, y, 300, { rot: Math.atan2(dy, dx) + 0.42 });
    if (u > 0.9) splashClay(900, 1200, seg(TT, E0 + 2.0, E0 + 2.6));
  } });
  if (TT > E0 + 0.45 && TT < E0 + 1.1) splashClay(260, 1200, seg(TT, E0 + 0.45, E0 + 1.05));
  DEFER.push(() => clayCard([{ t: 'De día brilla' }, { t: 'y atardece contigo', hi: true }], CX, 380, 64, { rot: -0.015 }));
}
function s_night() { dayWorld(); DEFER.push(() => clayCard([{ t: '…y de noche' }, { t: 'sale la luna', hi: true }], CX, 380, 68, { rot: 0.015 })); }
function s_float() { dayWorld({ bx: lerp(300, 700, seg(TT, E0, E0 + 3)) }); DEFER.push(() => clayCard([{ t: 'Las botellas flotan' }, { t: 'al ritmo de tu día', hi: true }], CX, 380, 64, { rot: -0.015 })); }
function s_close() {
  skyGrad('#bfe3ee', '#fdeccb', 1250); claySun(820, 960, 90); clouds2(640, 2, 14);
  clayWaves(1080, 100, ['#5f9fb0', '#7ab8be', '#98ccc8'], { amp: 16, sp: 1.2 }); clayMound(1420, SANDT, { amp: 50 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
