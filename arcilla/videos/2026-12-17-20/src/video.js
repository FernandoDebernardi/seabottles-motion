// =====================================================================
//  GUION 20 · «¿De qué país vino esta botella?»
//  La botella recorre el mundo; el matasellos borrado se revela al final (juego de La arena).
// =====================================================================
const PAISES = ['México', 'Chile', 'España', 'Japón'], OKP = 1;
function globeTrip(cx, cy, gw, t0, d) {   // el planeta que gira despacio y la botella que cruza su océano dejando estela
  nightSky('#16203f', '#2c3a68');
  sprite('tierra.png', cx, cy, gw, { rot: Math.sin(TT * 0.8) * 0.04, shadow: false });
  const P = (u) => [cx + gw * (0.10 + 0.20 * u + 0.04 * Math.sin(u * Math.PI)), cy + gw * (0.24 - 0.34 * u)];
  const u = mod((TT - t0) / d, 1);
  for (let i = 1; i < 18; i++) { const v = u - i * 0.03; if (v < 0) break; const p = P(v); dot(p[0], p[1], 7 - i * 0.3, 'rgba(255,255,255,0.85)'); }
  const p = P(u); sprite('botella.png', p[0], p[1], gw * 0.13, { rot: -0.2 + Math.sin(TT * 4) * 0.08 });
}
function smudgedStamp(x, y, s) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(0.2); ctx.scale(s, s); ctx.filter = 'blur(3px)'; ctx.globalAlpha = 0.75;
  ctx.strokeStyle = '#c4542e'; ctx.lineWidth = 7; ctx.setLineDash([12, 7]); ctx.beginPath(); ctx.arc(0, 0, 112, 0.4, TAU - 0.9); ctx.stroke(); ctx.setLineDash([]);
  ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 92, 1.2, TAU - 0.3); ctx.stroke();
  ctx.fillStyle = '#c4542e'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-50 + i * 25, Math.sin(i * 2) * 10, 14, 8, i, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// ---- 1 · GANCHO (0-3.5): la botella cruza el mundo
function s_hook() { globeTrip(540, 1200, 800, -1.2, 5.2); DEFER.push(() => clayCard([{ t: '¿De qué país' }, { t: 'vino esta botella?', hi: true }], CX, 400, 72, { rot: -0.015 })); }
// ---- 2 · EL MATASELLOS (3.5-7): llega a la orilla con el sello borrado por el agua
function s_stamp() {
  beachT({ sx: 240 });
  personPop('chico-rojo.png', 760, 1860, 230, E0 + 0.1);
  const k = EZ.o3(seg(TT, E0 - 0.3, E0 + 1.4)); sprite('botella.png', lerp(120, 380, k), lerp(1200, 1640, k), 300, { rot: -0.25 + (1 - k) * Math.sin(TT * 2.8) * 0.1 });
  DEFER.push(() => { clayCard([{ t: 'El agua borró' }, { t: 'el matasellos', hi: true }], CX, 380, 70, { rot: 0.015 }); smudgedStamp(CX, 700, popS(E0 + 0.8)); });
}
// ---- 3 · LAS OPCIONES (7-10.5)
function s_options() {
  beachT({ sx: 240 });
  personPop('chico-rojo.png', 760, 1860, 230, E0 - 1);
  sprite('botella.png', 380, 1640, 300, { rot: -0.25 });
  const sel = TT > E0 + 0.9 ? [0, 2, 3, 1, 0, 2][Math.floor((TT - E0 - 0.9) / 0.55) % 6] : -1;
  DEFER.push(() => { clayCard([{ t: 'En este juego' }, { t: 'lo adivinas tú', hi: true }], CX, 380, 68, { rot: -0.015 }); optionGrid(PAISES, CX, 640, 62, E0 + 0.2, sel); });
}
// ---- 4 · LA RESPUESTA (10.5-14): el matasellos se dibuja entero
function s_reveal() {
  beachT({ sx: 240 });
  personPop('chico-rojo.png', 760, 1860, 230, E0 - 1);
  sprite('botella.png', 380, 1640, 300, { rot: -0.25 });
  for (let i = 0; i < 5; i++) { const t = (TT * 1.2 + i * 0.2) % 1; sparkle(300 + i * 120, 960 - t * 120, 22 * (1 - t), '#fff3b0'); }
  DEFER.push(() => { clayCard([{ t: 'Venía de' }, { t: 'Chile', hi: true }], CX, 380, 76, { rot: 0.015 }); stamp(CX, 720, 1.5 * popS(E0 + 0.4), 'CHILE', ''); });
}
// ---- 5 · SOLO EL PAÍS (14-17)
function s_country() { globeTrip(540, 1200, 780, 13.6, 4.6); DEFER.push(() => clayCard([{ t: 'Solo ves el país,' }, { t: 'nunca quién la escribió', hi: true }], CX, 400, 62, { rot: -0.015 })); }
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
