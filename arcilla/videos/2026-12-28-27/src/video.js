// =====================================================================
//  GUION 27 · «Un sello por cada país que te respondió»
//  Llegan respuestas de distintas orillas y en un cuaderno se van pegando sellos.
//  Los sellos son solo para quien los recibe: sin total ni comparación con nadie.
// =====================================================================
const ST27 = [['Lima', 'PERÚ'], ['Oaxaca', 'MÉXICO'], ['Lisboa', 'PORTUGAL'], ['Rosario', 'ARGENTINA']];
function stampSlam(x, y, t0, l1, l2, rot) { const u = seg(TT, t0, t0 + 0.22); if (TT < t0) return; const s = u < 1 ? lerp(1.9, 1, EZ.i2(u)) : 1 + 0.04 * Math.max(0, Math.sin((TT - t0 - 0.22) * 14)) * Math.exp(-(TT - t0) * 4); ctx.save(); ctx.globalAlpha = Math.min(1, u * 2); stamp(x, y, s, l1, l2, rot); ctx.restore(); }
function bookStamps(cx, cy, t0, n, gap = 0.45) {
  notebook(cx, cy, 820);
  const P = [[-205, -95, -0.2], [190, -90, 0.18], [-195, 125, 0.12], [205, 130, -0.15]];
  for (let i = 0; i < n; i++) stampSlam(cx + P[i][0], cy + P[i][1], t0 + i * gap, ST27[i][0], ST27[i][1], P[i][2]);
}
// ---- 1 · GANCHO (0-3.5): ella en la playa; los sellos caen alrededor
function s_hook() {
  beachT({ sx: 860 });
  personPop('mujer.png', 540, 1800, 380, -1);
  sandFront(1738);
  const P = [[210, 1000, -0.25], [820, 1170, 0.2], [190, 1300, 0.15], [810, 1430, -0.2]];
  P.forEach((p, i) => stampSlam(p[0], p[1], 0.05 + i * 0.55, ST27[i][0], ST27[i][1], p[2]));
  DEFER.push(() => clayCard([{ t: 'Un sello por cada país' }, { t: 'que te respondió', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 2 · LLEGAN RESPUESTAS (3.5-7): botellas desde distintas orillas
function s_res() {
  seaT({ sx: 240 });
  const L = [[-150, 260, 1250, 0], [1230, 830, 1300, 0.5], [-150, 540, 1470, 1.0]];
  L.forEach(([x0, x1, y, d], i) => { const u = EZ.o2(seg(TT, E0 + d, E0 + d + 1.8)); if (TT >= E0 + d) floatBottle(lerp(x0, x1, u), y, 300 - i * 20, { ph: i * 1.3, rot: x0 < 0 ? -0.2 : 0.2 }); });
  birds(E0 - 0.5, 760, 3);
  DEFER.push(() => clayCard([{ t: 'Te responden' }, { t: 'desde distintas orillas', hi: true }], CX, 400, 62, { rot: 0.015 }));
}
// ---- 3 · EL CUADERNO (7-10.5): un sello por país
function s_cross() {
  fillBg('#f3d9b8');
  for (let i = 0; i < 9; i++) dot(120 * i + 40 + Math.sin(TT + i) * 6, 1700 + (i % 2) * 60, 30, 'rgba(230,190,140,0.5)');
  bookStamps(540, 1130, E0 + 0.3, 4, 0.6);
  DEFER.push(() => clayCard([{ t: 'Cada país que te responde' }, { t: 'deja su sello', hi: true }], CX, 400, 60, { rot: -0.015 }));
}
// ---- 4 · SOLO PARA TI (10.5-14)
function s_arrive() {
  skyGrad('#f3c0b5', '#fbe1c4', 1250); claySun(230, 980, 90); clouds2(620, 2, 14);
  clayWaves(1080, 100, ['#5f9fb0', '#7ab8be', '#98ccc8'], { amp: 16, sp: 1.2 });
  clayMound(1420, SANDT, { amp: 50 });
  personPop('mujer.png', 540, 1800, 400, E0 - 1);
  sandFront(1738);
  glow(540, 1360, 230 * (0.9 + 0.1 * Math.sin(TT * 5)), '255,214,120', 0.45);
  for (let i = 0; i < 5; i++) { const t = (TT * 0.8 + i / 5) % 1; sparkle(430 + i * 55, 1250 - t * 220, 20 * (1 - t), '#fff3b0'); }
  DEFER.push(() => clayCard([{ t: 'Son solo para ti:' }, { t: 'nadie más los ve', hi: true }], CX, 400, 64, { rot: 0.015 }));
}
// ---- 5 · SIN TOTAL (14-17)
function s_never() {
  fillBg('#e9d2ee');
  bookStamps(540, 1150, E0 - 9, 4);
  const u = EZ.o2(seg(TT, E0 + 0.6, E0 + 1.3));
  ctx.save(); ctx.globalAlpha = u; ctx.strokeStyle = '#c4542e'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.restore();
  DEFER.push(() => clayCard([{ t: 'Sin total ni ranking,' }, { t: 'sin comparar con nadie', hi: true }], CX, 400, 60, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
