// =====================================================================
//  GUION 29 · «¿Te acuerdas de lo que leíste hace un año?»
//  La marea que recuerda: una botella que resonó en ti vuelve con la marea al año,
//  una sola vez, con una línea dorada. Sin avisos ni insignias.
// =====================================================================
function goldBottle(x, y, w, a = 1, rot = -0.12) { glow(x, y, w * 0.9, '255,214,120', 0.55 * a * (0.85 + 0.15 * Math.sin(TT * 5))); sprite('botella.png', x, y, w, { rot }); }
// árbol según la estación (k: 0 verano, 1 otoño, 2 invierno, 3 primavera)
function seasonTree(x, yBase, w, k) {
  const img = asset('arbol.png'); if (!img) return; const h = w * img.naturalHeight / img.naturalWidth;
  const ph = Math.floor(k) % 4;
  ctx.save(); if (ph === 1) ctx.filter = 'sepia(0.9) saturate(2.2) hue-rotate(-12deg)'; if (ph === 2) ctx.filter = 'saturate(0.35) brightness(1.08)';
  sprite('arbol.png', x, yBase - h / 2, w, { sy: 1 + 0.01 * Math.sin(TT * 3) }); ctx.restore();
  if (ph === 2) { ctx.save(); ctx.shadowColor = 'rgba(60,70,90,0.25)'; ctx.shadowBlur = 12; ctx.fillStyle = '#ffffff'; for (const [dx, dy, r] of [[-110, -0.78, 70], [10, -0.86, 90], [120, -0.76, 66], [-40, -0.7, 50]]) { ctx.beginPath(); ctx.ellipse(x + dx * w / 420, yBase + dy * h, r * w / 420, r * 0.45 * w / 420, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  if (ph === 1) { const R = RNG('lv'); for (let i = 0; i < 9; i++) { const u = mod(TT * 0.5 + R.f(), 1); dot(x + R.n(w * 0.45) + Math.sin(TT * 3 + i) * 20, yBase - h * 0.6 + u * h * 0.6, 11, i % 2 ? '#d9822b' : '#e8b030'); } }
  if (ph === 2) { const R = RNG('sn'); for (let i = 0; i < 40; i++) { const u = mod(TT * 0.25 + R.f(), 1); dot(R.r(0, W) + Math.sin(TT * 2 + i) * 15, 200 + u * 1500, 7, 'rgba(255,255,255,0.9)'); } }
}
// ---- 1 · GANCHO (0-3.5): la marea sube y deja una botella brillante
function s_hook() {
  beachT({ sx: 840 });
  personPop('abuelo.png', 270, 1800, 300, -1);
  sandFront(1770);
  const u = EZ.o2(seg(TT, 0, 2.2));
  goldBottle(lerp(900, 700, u), lerp(1280, 1580, u), 300, 1, lerp(0.6, 0.25, u));
  for (let i = 0; i < 3; i++) { const v = mod(TT * 0.7 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - v); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(700, 1480 + v * 50, 200 + v * 180, 22, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  DEFER.push(() => clayCard([{ t: '¿Te acuerdas de lo que' }, { t: 'leíste hace un año?', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 2 · PASA UN AÑO (3.5-7): el árbol cambia de estación
function s_res() {
  const k = (TT - E0) / 3.5 * 4;
  const ph = Math.floor(k) % 4, skies = [['#bfe3ee', '#fdeccb'], ['#f6d2b0', '#fbe6c8'], ['#c9d6e6', '#eef2f6'], ['#cfeedd', '#fdf3d6']];
  skyGrad(skies[ph][0], skies[ph][1], 1450); if (ph !== 2) claySun(860, 860, 80); clouds2(640, 2, 14);
  clayMound(1500, ph === 2 ? '#eef2f6' : '#7fb26a', { amp: 70 });
  seasonTree(540, 1520, 480, k);
  clayMound(1700, ph === 2 ? '#f6f8fb' : '#6ea35a', { amp: 18 });
  DEFER.push(() => clayCard([{ t: 'Pasa un año entero...' }], CX, 400, 66, { rot: 0.015 }));
}
// ---- 3 · VUELVE CON LA MAREA (7-10.5)
function s_cross() {
  seaT({ sx: 240 });
  const u = EZ.o2(seg(TT, E0, E0 + 3.2));
  goldBottle(lerp(1200, 540, u), 1330 + Math.sin(TT * 2.6) * 14, 380, 1, -0.15 + Math.sin(TT * 2) * 0.08);
  birds(E0 + 0.3, 760, 3);
  DEFER.push(() => clayCard([{ t: 'y una botella que te resonó' }, { t: 'vuelve con la marea', hi: true }], CX, 400, 58, { rot: -0.015 }));
}
// ---- 4 · LA LÍNEA DORADA (10.5-14)
function s_arrive() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 });
  personPop('abuelo.png', 300, 1800, 300, E0 - 1);
  sandFront(1770);
  sprite('botella-vacia.png', 760, 1660, 240, { rot: -0.3 });
  const s1 = popS(E0 + 0.4);
  DEFER.push(() => {
    clayCard([{ t: 'Una sola vez,' }, { t: 'con una línea dorada', hi: true }], CX, 380, 64, { rot: 0.015 });
    lineNote('Lo que leíste hace un año', 560, 800, 1.2 * s1, -0.02);
    ctx.save(); ctx.translate(560, 800); ctx.rotate(-0.02); goldLine(-310, 50, 620, EZ.o2(seg(TT, E0 + 1.0, E0 + 2.0))); ctx.restore();
  });
}
// ---- 5 · SIN AVISOS (14-17)
function s_never() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 });
  personPop('abuelo.png', 540, 1800, 330, E0 - 1);
  sandFront(1770);
  glow(540, 1350, 240, '255,214,120', 0.4);
  for (let i = 0; i < 6; i++) { const t = (TT * 0.9 + i / 6) % 1; sparkle(420 + i * 50, 1250 - t * 200, 22 * (1 - t), '#fff3b0'); }
  DEFER.push(() => clayCard([{ t: 'Sin avisos ni insignias:' }, { t: 'solo la marea', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
