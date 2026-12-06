// =====================================================================
//  GUION 23 · «¿Cómo estará el mar donde va tu botella?»
//  Mientras tu botella flota puedes asomarte a su mar: el cielo a esa hora, la luna de esa noche;
//  cruza algún barco, cae una estrella fugaz. No dice dónde está: el mar no da direcciones.
// =====================================================================
function nightSea(a = '#16203f', b = '#34457a') { nightSky(a, b); clayWaves(1200, 105, ['#2e5f7c', '#3c7590', '#4f8ea3'], { amp: 16, sp: 1.1 }); }
function bottleMid(x = 540, w = 330, ph = 0) { floatBottle(x, 1420, w, { ph }); }
// ---- 1 · GANCHO (0-3.5): la botella de noche, una estrella fugaz
function s_hook() {
  nightSea(); moonPhase(820, 820, 70, 0.35, '#2a3868');
  shootingStar(0.0, 900, 560, 380, 900, 1.1);
  bottleMid(540, 360);
  DEFER.push(() => clayCard([{ t: '¿Cómo estará el mar' }, { t: 'donde va tu botella?', hi: true }], CX, 400, 66, { rot: -0.015 }));
}
// ---- 2 · PUEDES ASOMARTE (3.5-7): alguien mira el mar desde la orilla
function s_peek() {
  nightSea('#1a2547', '#3b4d82'); moonPhase(820, 820, 70, 0.35, '#2f3e72');
  bottleMid(720, 220, 1);
  clayMound(1600, '#c9b27a', { amp: 40 });
  personPop('abuelo-barba.png', 330, 1860, 260, E0 + 0.1);
  DEFER.push(() => clayCard([{ t: 'Mientras navega,' }, { t: 'puedes asomarte a su mar', hi: true }], CX, 400, 60, { rot: 0.015 }));
}
// ---- 3 · EL CIELO A ESA HORA, LA LUNA DE ESA NOCHE (7-10.5): el cielo cambia, la luna sube
function s_sky() {
  const u = seg(TT, E0, E0 + 3.5);
  skyGrad(mixH('#f3b8a8', '#16203f', EZ.io(u)), mixH('#fbe1c4', '#34457a', EZ.io(u)), 1250);
  if (u > 0.4) stars('ns2', 80, 1000, 40);
  if (u < 0.5) claySun(240, lerp(1100, 1300, u * 2), 88);
  moonPhase(800, lerp(1150, 760, EZ.o2(seg(TT, E0 + 0.8, E0 + 3.2))), 70, 0.0, '#2f3e72');
  clayWaves(1200, 105, ['#2e5f7c', '#3c7590', '#4f8ea3'], { amp: 16, sp: 1.1 });
  bottleMid(540, 330, 2);
  DEFER.push(() => clayCard([{ t: 'El cielo a esa hora' }, { t: 'y la luna de esa noche', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
// ---- 4 · PASA UN BARCO, CAE UNA ESTRELLA (10.5-14)
function s_ship() {
  nightSea(); moonPhase(800, 760, 70, 0, '#2f3e72');
  const sx = lerp(-180, 1240, seg(TT, E0 - 0.6, E0 + 4.2));
  sprite('velero.png', sx, 1150 + Math.sin(TT * 2.2) * 6, 190, { rot: Math.sin(TT * 1.8) * 0.04 });
  clayWaves(1200, 105, ['#2e5f7c', '#3c7590', '#4f8ea3'], { amp: 16, sp: 1.1 });
  shootingStar(E0 + 1.6, 950, 600, 520, 880, 0.9);
  bottleMid(470, 330, 3);
  DEFER.push(() => clayCard([{ t: 'Pasa algún barco,' }, { t: 'cae una estrella fugaz', hi: true }], CX, 400, 62, { rot: 0.015 }));
}
// ---- 5 · NO DICE DÓNDE ESTÁ (14-17)
function s_where() {
  nightSea(); moonPhase(800, 760, 70, 0, '#2f3e72');
  bottleMid(lerp(420, 640, seg(TT, E0, E0 + 3)), 330, 4);
  DEFER.push(() => clayCard([{ t: 'Pero no dice dónde está:' }, { t: 'el mar no da direcciones', hi: true }], CX, 400, 58, { rot: -0.015 }));
}
function s_close() {
  nightSea(); moonPhase(800, 760, 70, 0, '#2f3e72');
  bottleMid(540, 420, 0.5);
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
