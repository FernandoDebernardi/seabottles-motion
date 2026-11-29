// =====================================================================
//  GUION 16 · «¿Necesitas un respiro de las redes?»
//  La botella descansa con el mar en calma; nada se borra («El mar me espera»).
// =====================================================================
// avisos de arcilla (burbujas rojas con puntos) que caen al mar y se hunden
function notifRain(t0, n) {
  const R = RNG('notif', 16);
  for (let i = 0; i < n; i++) {
    const ts = t0 + i * 0.2, x = R.r(150, 930), d = 1.05, u = (TT - ts) / d;
    if (u < 0) continue;
    const yW = 1110 + R.r(-10, 40);
    if (u < 1) {
      const y = lerp(-80, yW, EZ.i2(u)), r = R.r(-0.4, 0.4) + u * R.r(-1.5, 1.5);
      ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.shadowColor = 'rgba(60,20,20,0.3)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 7;
      const g = ctx.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#f2766a'); g.addColorStop(1, '#c94338'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(-62, -40, 124, 80, 30); ctx.fill(); ctx.beginPath(); ctx.moveTo(-20, 34); ctx.lineTo(-38, 62); ctx.lineTo(4, 38); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff6ec'; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(k * 28, 0, 9, 0, TAU); ctx.fill(); }
      ctx.restore();
    } else splashClay(x, yW + 20, seg(TT, ts + d, ts + d + 0.6));
  }
}
function pauseBadge(x, y, s) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(40,30,20,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-34, -40, 24, 80, 10); ctx.roundRect(10, -40, 24, 80, 10); ctx.fill(); ctx.restore();
}
// ---- 1 · GANCHO (0-3.5): le llueven avisos; ella respira frente al mar y los avisos se hunden
function s_hook() {
  beachT({ sx: 840, sy: 940 });
  notifRain(-1.0, 22);
  personPop('mujer-estira.png', 560, 1850, 290, -1);
  DEFER.push(() => clayCard([{ t: '¿Necesitas un respiro' }, { t: 'de las redes?', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
// ---- 2 · PAUSA (3.5-7): el mar se calma y la botella que venía se queda quieta
function s_pause() {
  const calm = EZ.io(seg(TT, E0 + 0.6, E0 + 2.4)), amp = lerp(16, 3, calm);
  skyGrad('#bfe3ee', '#fdeccb', 1250); claySun(240, 960, 90); clouds2(640, 2, lerp(14, 4, calm));
  clayWaves(1160, 110, ['#4f9bb0', '#6fb4bd'], { amp, sp: lerp(1.2, 0.3, calm) });
  const x = lerp(120, 620, EZ.o3(seg(TT, E0 - 0.5, E0 + 2.4)));
  sprite('botella.png', x, 1330 + Math.sin(TT * 2.8) * 14 * (1 - calm * 0.8), 300, { rot: -0.12 + Math.sin(TT * 2.1) * 0.08 * (1 - calm * 0.7) });
  seaFront(amp);
  DEFER.push(() => { clayCard([{ t: 'En Seabottles puedes pausar' }, { t: 'la llegada de botellas', hi: true }], CX, 380, 56, { rot: 0.015 }); pauseBadge(CX, 690, popS(E0 + 1.2) * (1 + 0.04 * Math.sin(TT * 4))); });
}
// ---- 3 · EL NOMBRE (7-10.5): atardece en calma; ella mira el mar tranquilo
function s_name() {
  const u = seg(TT, E0, E0 + 3.5);
  skyGrad('#f3b68c', '#fbe0b8', 1250); claySun(800, lerp(930, 1080, u), 95, { col: '#ef9a4a' }); clouds2(600, 2, 6);
  clayWaves(1080, 100, ['#5f9fb0', '#7ab8be', '#98ccc8'], { amp: 4, sp: 0.4 }); clayMound(1420, SANDT, { amp: 50 });
  personPop('mujer-estira.png', 330, 1850, 280, E0 - 0.2);
  floatBottle(780, 1250, 200, { ph: 1 });
  DEFER.push(() => clayCard([{ t: 'Se llama' }, { t: '«El mar me espera»', hi: true }], CX, 400, 66, { rot: -0.015 }));
}
// ---- 4 · NADA SE BORRA (10.5-14): un estante en la arena guarda sus botellas
function s_shelf() {
  beachT({ amp: 4, sx: 820 });
  const sw = 560, img = asset('estante.png'), sh = img ? sw * img.naturalHeight / img.naturalWidth : 550, top = 1720 - sh;
  sprite('estante.png', 540, 1720 - sh / 2, sw);
  const drop = (t, x, y, w, name = 'botella.png', rot = 0) => { if (TT < t) return; const k = springMove(t, 0, 1, SPRING.playful); sprite(name, x, y - (1 - k) * 260, w, { rot }); };
  drop(E0 + 0.3, 540, top - 70, 220, 'botella.png', -0.05);
  drop(E0 + 0.8, 470, top + sh * 0.215, 108);
  drop(E0 + 1.1, 610, top + sh * 0.215, 108);
  drop(E0 + 1.4, 480, top + sh * 0.46, 92); drop(E0 + 1.6, 600, top + sh * 0.46, 92);
  DEFER.push(() => clayCard([{ t: 'No se borra nada:' }, { t: 'todo te espera', hi: true }], CX, 380, 66, { rot: 0.015 }));
}
// ---- 5 · VUELVE (14-17): el mar se mueve otra vez y llega una botella
function s_back() {
  const w = EZ.io(seg(TT, E0, E0 + 1.5));
  beachT({ amp: lerp(4, 16, w), sx: 820 });
  personPop('mujer-estira.png', 700, 1850, 280, E0 + 0.1);
  const x = lerp(-150, 330, EZ.o3(seg(TT, E0, E0 + 2.2)));
  sprite('botella.png', x, 1270 + Math.sin(TT * 2.8) * 14, 220, { rot: -0.12 + Math.sin(TT * 2.1) * 0.08 });
  DEFER.push(() => clayCard([{ t: 'Vuelves con un toque,' }, { t: 'cuando quieras', hi: true }], CX, 380, 64, { rot: -0.015 }));
}
// ---- 6 · CIERRE (17-20)
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
