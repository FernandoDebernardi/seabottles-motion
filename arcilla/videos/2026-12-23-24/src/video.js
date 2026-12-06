// =====================================================================
//  GUION 24 · «Una playa a oscuras. Enciende el fuego»
//  La orilla: cada vez que avivas el fuego aparece algo más, hasta que el mar deja una botella.
//  Sin puntos, sin racha y sin forma de perder.
// =====================================================================
const FX = 560, FY = 1560;   // la fogata, sobre la arena
function nightBeach(starsA = 1) {
  skyGrad('#141b36', '#2c3a68', 1250); if (starsA > 0) { ctx.save(); ctx.globalAlpha = starsA; stars('or', 80, 1000, 46); ctx.restore(); }
  moon(220, 820, 52);
  clayWaves(1220, 95, ['#2b5670', '#356a84', '#43809a'], { amp: 14, sp: 1.0 });
  clayMound(1480, '#c4aa72', { amp: 36 });
}
function campfire(fl, wood = 1) {
  if (wood) sprite('madero.png', 330, 1790, 460, { rot: -0.05 });
  glow(FX, FY - 60, 520 * fl, '255,170,80', 0.55 * fl);
  sprite('fogata.png', FX, FY, 540);
  flames(FX, FY - 45, 1.05 * fl); embers(FX, FY - 170, fl);
}
// ---- 1 · GANCHO (0-3.5): casi todo a oscuras; brasas que suben
function s_hook() {
  nightBeach(0.2);
  campfire(0.35, 0);
  darkness(FX, FY - 100, 380 + 20 * Math.sin(TT * 5), 0.95);
  DEFER.push(() => clayCard([{ t: 'Una playa a oscuras.' }, { t: 'Enciende el fuego', hi: true }], CX, 400, 72, { rot: -0.015 }));
}
// ---- 2 · CADA VEZ QUE LO AVIVAS (3.5-7): el fuego crece, aparece el agua
function s_grow() {
  const k = EZ.o3(seg(TT, E0 + 0.3, E0 + 2.4));
  nightBeach(0.3);
  campfire(0.35 + 0.65 * k, 0);
  darkness(FX, FY - 80, lerp(380, 820, k), 0.94);
  DEFER.push(() => clayCard([{ t: 'Cada vez que lo avivas,' }, { t: 'aparece algo más', hi: true }], CX, 400, 64, { rot: 0.015 }));
}
// ---- 3 · EL AGUA, UN MADERO, LAS ESTRELLAS (7-10.5)
function s_more() {
  const k = EZ.o3(seg(TT, E0, E0 + 2.6));
  nightBeach(k);
  campfire(1, 1);
  darkness(FX, FY - 80, lerp(760, 1500, k), 0.92 * (1 - 0.6 * k));
  DEFER.push(() => clayCard([{ t: 'El agua, un madero,' }, { t: 'el cielo con estrellas', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
// ---- 4 · EL MAR DEJA UNA BOTELLA (10.5-14)
function s_bottle() {
  nightBeach(1); campfire(1, 1);
  const k = EZ.o3(seg(TT, E0 + 0.2, E0 + 2.4));
  sprite('botella.png', lerp(1000, 900, k), lerp(1330, 1640, k) + (1 - k) * Math.sin(TT * 2.8) * 14, 300, { rot: lerp(-0.4, -0.15, k) });
  darkness(FX, FY - 80, 1500, 0.35);
  DEFER.push(() => clayCard([{ t: 'Hasta que el mar' }, { t: 'deja una botella', hi: true }], CX, 400, 70, { rot: 0.015 }));
}
// ---- 5 · SIN PUNTOS NI FORMA DE PERDER (14-17)
function s_calm() {
  nightBeach(1); campfire(1, 1);
  sprite('botella.png', 900, 1640, 300, { rot: -0.15 });
  for (let i = 0; i < 5; i++) { const t = (TT * 1.1 + i * 0.2) % 1; sparkle(850 + i * 30, 1540 - t * 140, 20 * (1 - t), '#fff3b0'); }
  darkness(FX, FY - 80, 1500, 0.35);
  DEFER.push(() => clayCard([{ t: 'Sin puntos y sin' }, { t: 'forma de perder', hi: true }], CX, 400, 72, { rot: -0.015 }));
}
function s_close() {
  nightBeach(1); campfire(1, 1);
  sprite('botella.png', 900, 1640, 320, { rot: -0.12 + Math.sin(TT * 2) * 0.03 });
  darkness(FX, FY - 80, 1500, 0.3);
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
