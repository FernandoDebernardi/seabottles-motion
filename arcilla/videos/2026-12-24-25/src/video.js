// =====================================================================
//  GUION 25 · «¿Y si un desconocido te dijera "esto me llegó"?»
//  Resonar: quien escribió la botella se entera de que sus palabras llegaron a alguien,
//  sin saber en quién ni cuántas personas.
// =====================================================================
function shoreA() { beachT({ sx: 840 }); }
function shoreB() { beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000 }); }
function warmDot(x, y, r) { glow(x, y, r * 3.2, '255,214,120', 0.9); dot(x, y, r, '#fff1c2'); }
// ---- 1 · GANCHO (0-3.5): alguien lee una botella en la orilla
function s_hook() {
  shoreA();
  sprite('botella-vacia.png', 790, 1700, 280, { rot: -0.3 });
  personPop('lector.png', 440, 1870, 330, -1);
  for (let i = 0; i < 5; i++) { const t = (TT * 1.2 + i * 0.2) % 1; sparkle(400 + i * 40, 1300 - t * 160, 20 * (1 - t), '#fff3b0'); }
  DEFER.push(() => clayCard([{ t: '¿Y si un desconocido' }, { t: 'te dijera «esto me llegó»?', hi: true }], CX, 400, 58, { rot: -0.015 }));
}
// ---- 2 · ESO SE LLAMA RESONAR (3.5-7): de la nota sale una luz cálida
function s_res() {
  shoreA();
  sprite('botella-vacia.png', 790, 1700, 280, { rot: -0.3 });
  personPop('lector.png', 440, 1870, 330, -1);
  const u = EZ.o2(seg(TT, E0 + 1.0, E0 + 3.4));
  if (TT > E0 + 0.8) warmDot(lerp(440, 700, u), lerp(1330, 1050, u) - Math.sin(u * Math.PI) * 120, 26 + 6 * Math.sin(TT * 8));
  DEFER.push(() => clayCard([{ t: 'En Seabottles,' }, { t: 'eso se llama resonar', hi: true }], CX, 400, 68, { rot: 0.015 }));
}
// ---- 3 · CRUZA EL MAR (7-10.5)
function s_cross() {
  seaT({ sx: 240 });
  const u = seg(TT, E0, E0 + 3.5), x = lerp(-60, 1140, u), y = 1050 - Math.sin(u * Math.PI) * 180;
  for (let i = 1; i < 16; i++) { const v = u - i * 0.012; if (v < 0) break; dot(lerp(-60, 1140, v), 1050 - Math.sin(v * Math.PI) * 180, 16 - i * 0.9, `rgba(255,236,170,${1 - i / 16})`); }
  warmDot(x, y, 30);
  birds(E0 + 0.2, 1500 - 700, 3);
  DEFER.push(() => clayCard([{ t: 'Una luz cruza el mar' }, { t: 'hasta quien la escribió', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 4 · LE LLEGA EL AVISO (10.5-14): en otra orilla, la autora se entera
function s_arrive() {
  shoreB();
  personPop('abuela-gafas.png', 560, 1870, 280, E0 - 1);
  const u = EZ.o2(seg(TT, E0, E0 + 0.9));
  if (u < 1) warmDot(lerp(1100, 560, u), lerp(900, 1250, u), 28);
  else glow(560, 1250, 260 * (0.9 + 0.1 * Math.sin(TT * 5)), '255,214,120', 0.5);
  DEFER.push(() => { clayCard([{ t: 'Le llega un aviso' }, { t: 'sin nombre ni número', hi: true }], CX, 380, 62, { rot: 0.015 }); lineNote('Tu botella hizo eco en alguien', CX, 760, 1.4 * popS(E0 + 1.0), -0.02); });
}
// ---- 5 · NUNCA SABRÁ EN QUIÉN (14-17)
function s_never() {
  shoreB();
  personPop('abuela-gafas.png', 560, 1870, 280, E0 - 1);
  glow(560, 1250, 240, '255,214,120', 0.35);
  for (let i = 0; i < 6; i++) { const t = (TT * 0.9 + i / 6) % 1; sparkle(420 + i * 55, 1200 - t * 200, 22 * (1 - t), '#fff3b0'); }
  DEFER.push(() => clayCard([{ t: 'Nunca sabrá en quién' }, { t: 'ni en cuántas personas', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
