// =====================================================================
//  GUION 19 · «¿A qué mar crees que fue esta botella?»
//  Una nota y cuatro mares; la respuesta se revela al final (juego de La arena).
// =====================================================================
const NOTA = ['Anoche soñé que volaba', 'sobre el mar.'];
const MARES = ['Vida', 'Amor', 'Recuerdos', 'Sueños'], OK = 3;
function notePlain(cx, cy, s, rot) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(40,30,20,0.28)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-380, -150, 760, 300, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(76,111,181,0.22)'; ctx.lineWidth = 3; for (const y of [-10, 90]) { ctx.beginPath(); ctx.moveTo(-320, y + 14); ctx.lineTo(320, y + 14); ctx.stroke(); }
  writeOn(NOTA[0], -320, -10, 70, 1); writeOn(NOTA[1], -320, 90, 70, 1); ctx.restore();
}
function seaWorld(o = {}) { if (o.night) { nightSky(); clayWaves(1160, 110, ['#3c6f8f', '#4f88a0'], { amp: 16, sp: 1.2 }); } else seaT({ sx: o.sx ?? 820, sy: 960 }); floatBottle(o.bx ?? 540, 1330, 300, { name: o.open ? 'botella-vacia.png' : 'botella.png' }); seaFront(); }
const hopSel = (t0) => [0, 2, 1, 3, 0, 2][Math.floor(Math.max(0, TT - t0) / 0.55) % 6];
// ---- 1 · GANCHO (0-3.5): la nota que traía la botella
function s_hook() {
  seaWorld({ open: true, sx: 200 });
  DEFER.push(() => { clayCard([{ t: '¿A qué mar crees' }, { t: 'que fue esta botella?', hi: true }], CX, 380, 64, { rot: -0.015 }); notePlain(CX, 760 + Math.sin(TT * 2) * 10, 0.95, 0.02 * Math.sin(TT * 1.6)); });
}
// ---- 2 · EL JUEGO (3.5-7): ella lee la nota en la orilla
function s_game() {
  beachT({ sx: 240 });
  personPop('abuela-lee.png', 560, 1860, 300, E0 + 0.1);
  sprite('botella-vacia.png', 820, 1720, 230, { rot: -0.3 });
  DEFER.push(() => clayCard([{ t: 'En Seabottles hay un juego:' }, { t: 'adivinar el mar', hi: true }], CX, 400, 58, { rot: 0.015 }));
}
// ---- 3 · LAS OPCIONES (7-10.5): cuatro mares; la elección salta entre ellos
function s_options() {
  seaWorld({ open: true, sx: 240 });
  DEFER.push(() => { notePlain(CX, 400, 0.78, -0.015); optionGrid(MARES, CX, 680, 60, E0 + 0.2, TT > E0 + 0.9 ? hopSel(E0 + 0.9) : -1); });
}
// ---- 4 · LA RESPUESTA (10.5-14): era el mar de los sueños
function s_reveal() {
  seaWorld({ open: true, night: true });
  const k = springMove(E0 + 0.5, 0, 1, SPRING.playful);
  if (TT > E0 + 0.5) { sprite('luna.png', 540, 1010 + (1 - k) * 200, 250 * Math.max(0.01, k), { rot: Math.sin(TT * 1.5) * 0.05 }); for (let i = 0; i < 5; i++) { const t = (TT * 1.2 + i * 0.2) % 1; sparkle(380 + i * 80, 1000 - t * 120, 22 * (1 - t), '#fff3b0'); } }
  DEFER.push(() => { clayCard([{ t: 'Era el mar' }, { t: 'de los sueños', hi: true }], CX, 380, 70, { rot: -0.015 }); optionGrid(MARES, CX, 640, 60, -9, -1, OK, EZ.o2(seg(TT, E0 + 0.2, E0 + 0.6))); });
}
// ---- 5 · SIN PUNTOS (14-17): ella sonríe con la nota
function s_nopoints() {
  beachT({ sx: 820 });
  personPop('abuela-lee.png', 380, 1860, 300, E0 - 1);
  floatBottle(780, 1180, 200, { name: 'botella-vacia.png' });
  DEFER.push(() => clayCard([{ t: 'Sin puntos ni' }, { t: 'intentos contados', hi: true }], CX, 400, 70, { rot: 0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
