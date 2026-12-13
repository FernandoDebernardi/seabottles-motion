// =====================================================================
//  GUION 28 · «¿Cuál de estas dos botellas es más antigua?»
//  Juego «¿Cuál es más antigua?»: dos botellas llegan juntas a la arena, se elige una
//  y aparece la fecha en que zarpó cada una. Sin puntaje ni racha.
// =====================================================================
const BA = [300, 1560], BB = [780, 1580];
function twoBottles(t0 = -1, hiA = 0) {
  const u = EZ.o2(seg(TT, t0, t0 + 1.4));
  const ax = lerp(BA[0] + 60, BA[0], u), ay = lerp(1250, BA[1], u), bx = lerp(BB[0] - 60, BB[0], u), by = lerp(1240, BB[1], u);
  if (hiA > 0) glow(ax, ay, 260, '255,226,150', 0.6 * hiA);
  sprite('botella.png', ax, ay + Math.sin(TT * 2.4) * 4, 300 * (1 + 0.08 * hiA), { rot: -0.35 });
  sprite('botella.png', bx, by + Math.sin(TT * 2.4 + 1) * 4, 300, { rot: 0.3 });
  return [[ax, ay], [bx, by]];
}
function abTags(s = 1) { clayCard([{ t: 'A', hi: true }], BA[0], BA[1] - 230, 54, { s, rot: -0.04 }); clayCard([{ t: 'B', hi: true }], BB[0], BB[1] - 230, 54, { s, rot: 0.04 }); }
function crab(x, y, w, o = {}) { const hop = Math.abs(Math.sin(TT * (o.sp ?? 7))) * (o.hop ?? 14); sprite('cangrejo.png', x, y - hop, w, { rot: Math.sin(TT * (o.sp ?? 7)) * 0.06 }); }
// ---- 1 · GANCHO (0-3.5): la ola deja dos botellas en la arena
function s_hook() {
  beachT({ sx: 840 });
  twoBottles(-0.6);
  for (let i = 0; i < 3; i++) { const u = mod(TT * 0.7 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(540, 1420 + u * 40, 300 + u * 200, 24, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  DEFER.push(() => { clayCard([{ t: '¿Cuál de estas dos botellas' }, { t: 'es más antigua?', hi: true }], CX, 400, 60, { rot: -0.015 }); abTags(1); });
}
// ---- 2 · EL JUEGO (3.5-7): un cangrejo duda entre las dos
function s_res() {
  beachT({ sx: 840 });
  twoBottles(-9);
  const x = 540 + Math.sin((TT - E0) * 2.2) * 150; crab(x, 1640, 190);
  DEFER.push(() => { clayCard([{ t: 'Es un juego de Seabottles:' }, { t: 'dos botellas llegan juntas', hi: true }], CX, 400, 56, { rot: 0.015 }); abTags(1); });
}
// ---- 3 · ELIGE (7-10.5): el cangrejo va hacia la B
function s_cross() {
  beachT({ sx: 840 });
  const hi = EZ.o2(seg(TT, E0 + 1.6, E0 + 2.2));
  twoBottles(-9, hi);
  const u = EZ.io(seg(TT, E0 + 0.2, E0 + 1.6)); crab(lerp(620, 470, u), 1650, 190, { sp: u > 0 && u < 1 ? 12 : 4, hop: u > 0 && u < 1 ? 16 : 5 });
  DEFER.push(() => { clayCard([{ t: 'Eliges la que lleva' }, { t: 'más tiempo en el mar', hi: true }], CX, 400, 60, { rot: -0.015 }); abTags(1); });
}
// ---- 4 · LAS FECHAS (10.5-14)
function s_arrive() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 });
  twoBottles(-9, 1); DEFER.push(() => abTags(1));
  crab(470, 1650, 190, { sp: 4, hop: 5 });
  DEFER.push(() => {
    clayCard([{ t: 'Si aciertas, aparece' }, { t: 'la fecha en que zarpó', hi: true }], CX, 400, 62, { rot: 0.015 });
    tagNote('Zarpó el 2 de marzo', 400, 1000, 1.2 * popS(E0 + 0.6), -0.04, 52);
  });
}
// ---- 5 · SIN PUNTOS (14-17): el cangrejo baila igual
function s_never() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 });
  twoBottles(-9, 0);
  crab(540, 1650, 220, { sp: 10, hop: 26 });
  for (let i = 0; i < 6; i++) { const t = (TT * 0.9 + i / 6) % 1; sparkle(400 + i * 55, 1500 - t * 200, 22 * (1 - t), '#fff3b0'); }
  DEFER.push(() => clayCard([{ t: 'Y si no, te muestra cuál era.' }, { t: 'Sin puntos ni rachas', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  crab(860, 1700, 150, { sp: 6, hop: 8 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
