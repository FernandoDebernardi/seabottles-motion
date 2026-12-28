// =====================================================================
//  2027-01-05-31 · «Alguien está leyendo una carta sin nombre»
//  tres orillas (mañana, tarde, noche) -> escribes sin nombre -> el mar -> otro país -> cierre
// =====================================================================
// EJEMPLO: muestra del 28/12/2026 hecha con piezas del catálogo y una casa del taller. No se publicó. Se arma sobre base/src/apoyo.js.
// Para probarla: copiar la base, estos archivos a src/ y poner en piece.json 18 s, 432 cuadros y src/video.js después de src/apoyo.js.
// ---- 1 · MAÑANA (0-3): un pelícano aterriza y se asoma a la carta
function sManana() {
  ctx.save(); zoom(480, 1150, 1.05 - 0.05 * EZ.o2(seg(TT, 0, 0.7)) + 0.012 * seg(TT, 0.7, 3));
  sky('#a9d6e4', '#fdf0d2');
  sun3d(190, 800, 120);
  cloud3d('nube1.png', 830, 640, 380); cloud3d('nube2.png', 120, 590, 280, 12);
  birds(E0 - 3.2, 700, 2);
  sea('ola_fondo.png', 1040, { ph: 0 }); sea('ola_media.png', 1130, { ph: 2 }); sea('ola_adelante.png', 1230, { ph: 4 });
  stand('palmera.png', 945, 1420, 300, { rot: 0.02 * wob(1.6), ground: false });
  sand(1350);
  openedBottle(170, 1640, 225, { cork: 0.62 });
  stand('hombre-bigote-leyendo-remera-rayada.png', 480, 1660, 405, { sy: breathe(), rot: 0.024 * wob(1.57) });
  const u = seg(TT, 0, CU.land), lx = lerp(806, 818, EZ.o2(u)), ly = lerp(1400, 1700, EZ.i2(u)), open = TT < CU.fold;
  const peek = EZ.io(seg(TT, 1.2, 1.6));
  if (open) stand('pelicano-alas-abiertas.png', lx, ly, 372, { rot: lerp(0.22, 0, u) + (u < 1 ? 0.05 * wob(26) : 0), sy: u < 1 ? 1 + 0.05 * wob(26) : 1 - 0.07 * Math.sin(Math.PI * seg(TT, CU.land, CU.fold)), ga: 0.5 * u });
  else stand('pelicano.png', lx - 22 * peek, 1700, 364, { rot: -0.10 * peek + 0.02 * wob(6), sy: breathe(1) });
  puff(818, 1700, seg(TT, CU.land, CU.land + 0.5));
  ctx.restore();
  DEFER.push(() => clayCard([{ t: 'Alguien está leyendo' }, { t: 'una carta sin nombre', hi: true }], CX, 360, 72, { rot: -0.015 }));
}
// ---- 2 · TARDE (3-5,5): otra orilla, el sol enorme se pone detrás del mar
function sTarde() {
  ctx.save(); zoom(400, 1200, 1 + 0.03 * seg(TT, E0, E0 + 2.5));
  sky('#ee9f8e', '#fcdca6');
  sun3d(600, 1010 + 14 * (TT - E0), 320);
  cloud3d('nube2.png', 40, 640, 300); birds(E0 - 2.6, 690, 3);
  const T = '#ffd9c4';
  sea('ola_fondo.png', 1060, { ph: 1, tint: T });
  stand('faro-a-rayas-rojo.png', 890, 1160, 205, { ground: false, tint: [[0, '#ffe6cf'], [1, '#f0b9a8']] });
  stand('roca-oscura-con-musgo.png', 890, 1390, 330, { ground: false, tint: [[0, '#ffe0c8'], [1, '#e8b0a0']] });
  sea('ola_media.png', 1160, { ph: 3, tint: T });
  clayFish(CU.fish1, 0.8, 720, 540, 1230, 270, 130);
  sea('ola_adelante.png', 1250, { ph: 5, tint: T });
  sand(1370, { tint: '#ffdcc0', flip: true });
  openedBottle(620, 1630, 220, { tint: [[0, '#ffe6d2'], [1, '#ffe6d2']], cork: 0.72 });
  stand('joven-mochilero-leyendo-de-pie.png', 330, 1620, 246, { sy: breathe(), rot: 0.026 * wob(1.57), tint: [[0, '#ffe4cc'], [1, '#fff0e2']], gw: 0.7 });
  ctx.restore();
  DEFER.push(() => clayCard([{ t: 'Otra persona,' }, { t: 'en otra orilla', hi: true }], CX, 340, 68, { rot: 0.015 }));
}
// ---- 3 · NOCHE (5,5-8): la casa con luz en la orilla; ella lee al lado del farol
function sNoche() {
  ctx.save(); zoom(560, 1200, 1.03 - 0.03 * seg(TT, E0, E0 + 2.5));
  sky('#131c42', '#31457f');
  stars('nst', 20, 1000, 70);
  { const v = seg(TT, 6.5, 7.0); if (v > 0 && v < 1) { const x = lerp(1040, 640, v), y = lerp(520, 640, v), g = ctx.createLinearGradient(x, y, x + 170, y - 51); g.addColorStop(0, `rgba(255,250,225,${Math.sin(v * Math.PI)})`); g.addColorStop(1, 'rgba(255,250,225,0)'); ctx.strokeStyle = g; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 170, y - 51); ctx.stroke(); } }   // estrella fugaz
  sprite('luna-con-tres-estrellas.png', 215, 700 + 5 * wob(1.2), 200, { shadow: false }); glow(170, 700, 260, 0.20, '255,235,170');
  const N = '#6474b4', NS = '#7280b4', fl = 0.9 + 0.07 * wob(7) + 0.04 * wob(17);
  sea('ola_fondo.png', 1080, { ph: 2, tint: N }); sea('ola_media.png', 1160, { ph: 4, tint: N }); sea('ola_adelante.png', 1250, { ph: 0, tint: N });
  sand(1300, { tint: NS, rot: 0.075, dx: 300 });
  // la casa, apoyada en la loma: la pared queda en sombra y las ventanas no
  const hx = 255, hy = 1428, hw = 440, img = asset('casa_noche.png');
  for (let i = 0; i < 4; i++) { const v = mod((TT - 5.5) * 0.38 + i / 4, 1); ctx.fillStyle = `rgba(190,198,226,${0.5 * (1 - v)})`; ctx.beginPath(); ctx.arc(hx + 82 + 34 * v + 9 * Math.sin(v * 7), 1018 - 150 * v, 11 + 20 * v, 0, TAU); ctx.fill(); }
  stand('casa_noche.png', hx, hy, hw, { ground: false, tint: [[0, '#8f97cc'], [1, '#a3a5d0']] });
  if (img) {
    const iw = img.naturalWidth, ih = img.naturalHeight, k = hw / iw, H0 = hw * ih / iw;
    for (const [a, b] of [[0.225, 0.355], [0.645, 0.775]]) {
      const sx = a * iw, sw = (b - a) * iw, sy = 0.545 * ih, sh = 0.165 * ih;
      ctx.drawImage(img, sx, sy, sw, sh, hx - hw / 2 + sx * k, hy - H0 + sy * k, sw * k, sh * k);
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#ffcf7d'; ctx.fillRect(hx - hw / 2 + sx * k + 4, hy - H0 + sy * k + 4, sw * k - 8, sh * k - 8); ctx.restore();
      glow(hx - hw / 2 + (sx + sw / 2) * k, hy - H0 + (sy + sh / 2) * k, 190, 0.62 * fl);
    }
  }
  sand(1385, { tint: NS });
  ctx.save(); ctx.translate(hx + 40, 1475); ctx.scale(1, 0.22); glow(0, 0, 330, 0.35 * fl); ctx.restore();   // la luz cae en la arena
  openedBottle(185, 1650, 225, { cork: 0.62, tint: [[0, '#8d9ad0'], [1, '#c9b8b0']] });
  ctx.save(); ctx.translate(500, 1665); ctx.scale(1, 0.24); glow(0, 0, 430, 0.5 * fl); ctx.restore();
  stand('abuela-lee-carta.png', 740, 1650, 360, { sy: breathe(), rot: 0.024 * wob(1.57), tint: [[0, '#fff0d0'], [0.45, '#e6d3cf'], [1, '#8c95cf']] });
  stand('farol-encendido.png', 480, 1680, 150, { tint: [[0, '#c9c4d8'], [0.5, '#fff2d6'], [1, '#e8d8d0']] });
  glow(480, 1590, 260, 0.55 * fl);
  ctx.restore();
  DEFER.push(() => clayCard([{ t: 'Y otra más, de noche.' }, { t: 'Les llegó en una botella', hi: true }], CX, 340, 62, { rot: -0.015 }));
}
// ---- 4 · ESCRIBE (8-10,5): sin nombre; el papel se enrolla y entra en la botella
const HT = [0.012, 0.845], BW = 560, BC = [440, 1440], BR = 0.40;
function bPoint(fx, fy) { const h = BW * 406 / 467, lx = (fx - 0.5) * BW, ly = (fy - 0.5) * h, c = Math.cos(BR), s = Math.sin(BR); return [BC[0] + lx * c - ly * s, BC[1] + lx * s + ly * c]; }
function sEscribe() {
  sky('#a9d6e4', '#fdf0d2'); cloud3d('nube2.png', 900, 560, 300); cloud3d('nube1.png', 60, 640, 340, 12);
  sea('ola_fondo.png', 1010, { ph: 1 }); sea('ola_media.png', 1090, { ph: 3 }); sea('ola_adelante.png', 1170, { ph: 5 });
  sand(1300, { flip: true, w: 1960 });
  const cap = seg(TT, CU.inside, CU.inside + 0.25), done = TT >= CU.inside;
  ctx.save(); ctx.translate(BC[0] - 20, BC[1] + BW * 0.31); ctx.scale(1, 0.16); { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, BW * 0.55); g.addColorStop(0, 'rgba(60,38,20,0.55)'); g.addColorStop(1, 'rgba(60,38,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, BW * 0.55, 0, TAU); ctx.fill(); } ctx.restore();
  if (TT >= CU.flyIn && !done) {
    const lip = bPoint(0.84, 0.16), ax = Math.atan2(-0.55, 0.75) + BR, out = [lip[0] + 235 * Math.cos(ax), lip[1] + 235 * Math.sin(ax)], end = [lip[0] - 150 * Math.cos(ax), lip[1] - 150 * Math.sin(ax)];
    const u = EZ.io(seg(TT, CU.flyIn, CU.flyIn + 0.25)), v = EZ.i2(seg(TT, CU.flyIn + 0.25, CU.inside)), S0 = [480, 815];
    const x = v > 0 ? lerp(out[0], end[0], v) : lerp(S0[0], out[0], u), y = v > 0 ? lerp(out[1], end[1], v) : lerp(S0[1], out[1], u) - 60 * Math.sin(u * Math.PI);
    sprite('rollo.png', x, y, BW * 249 / 467 * 0.8, { rot: lerp(0.6, BR, u) });
  }
  sprite(cap >= 1 ? 'botella.png' : done ? 'botella-abierta.png' : 'botella-vacia.png', BC[0], BC[1], BW, { rot: BR, shadow: false });
  const cw = BW * 96 / 467, home = bPoint(0.9035, 0.113), rest = [850, 1690];
  if (cap < 1) { const u = EZ.io(cap); sprite('corcho.png', lerp(rest[0], home[0], u), lerp(rest[1], home[1], u) - 260 * Math.sin(u * Math.PI), cw, { rot: lerp(1.3, BR, u) + u * TAU }); }
  const cx = 480, cy = 815, ru = EZ.io(seg(TT, CU.roll, CU.flyIn));
  if (TT < CU.flyIn) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.03 + ru * 0.5); ctx.scale(1 - ru * 0.62, 1 - ru * 0.82);
    ctx.shadowColor = 'rgba(40,30,20,0.28)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-380, -200, 760, 400, 34); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(76,111,181,0.22)'; ctx.lineWidth = 3; for (const y of [-40, 80]) { ctx.beginPath(); ctx.moveTo(-320, y + 14); ctx.lineTo(320, y + 14); ctx.stroke(); }
    const f1 = ev(CU.write1, 0.65), f2 = ev(CU.write2, 0.55), w1 = writeOn('Hoy, por fin,', -310, -40, 100, f1), w2 = writeOn('me animé a contarlo.', -310, 80, 84, f2);
    ctx.restore();
    if (TT < CU.roll) {
      const second = TT >= CU.write2, tx = cx - 310 + (second ? w2 * f2 : w1 * f1), ty = cy + (second ? 80 : -40) + 4, mw = 400, mh = mw * 865 / 850;
      const away = EZ.i2(seg(TT, CU.write2 + 0.55, CU.roll)), jx = tx - HT[0] * mw + away * 600, jy = ty - HT[1] * mh + (away > 0 ? 0 : wob(24) * 5) + away * 250;
      manoEscribe(jx + HT[0] * mw, jy + HT[1] * mh, mw);
    }
  }
  DEFER.push(() => clayCard([{ t: 'En Seabottles escribes' }, { t: 'sin decir tu nombre', hi: true }], CX, 340, 66, { rot: 0.015 }));
}
// ---- 5 · EL MAR (10,5-12,5): cae al agua, salpica y la corriente se la lleva
function seaBottle(x, y, w, ph = 0) { sprite('botella.png', x, y + 15 * wob(2.8, ph), w, { rot: -0.12 + 0.09 * wob(2.1, ph), shadow: false }); }
function sMar() {
  sky('#a9d6e4', '#fdf0d2'); sun3d(840, 800, 120); cloud3d('nube1.png', 250, 620, 380, 24); birds(E0 - 1.2, 640, 3);
  const d = -150 * (TT - E0);
  sea('ola_fondo.png', 1010, { ph: 0, dx: d * 0.15, w: 1700 });
  stand('velero-de-madera.png', 150 + 40 * (TT - E0), 1185 + 6 * wob(2), 230, { ground: false, rot: 0.03 * wob(1.7) });
  sea('ola_media.png', 1105, { ph: 2, dx: d * 0.4, w: 1800 });
  const u = seg(TT, E0, CU.splash);
  if (u < 1) sprite('botella.png', lerp(330, 420, u), lerp(760, 1330, u * u), 430, { rot: 2.4 + u * 3.6 });
  else seaBottle(420 + 170 * (TT - CU.splash), 1330, 430);
  splashClay(425, 1330, seg(TT, CU.splash, CU.splash + 0.6));
  sea('ola_adelante.png', 1375, { ph: 4, dx: d, w: 1900 });
  sea('ola_media.png', 1590, { ph: 1, dx: d * 1.2 + 60, w: 1900 });
  DEFER.push(() => clayCard([{ t: 'y el mar', }, { t: 'se lo lleva', hi: true }], CX, 340, 72, { rot: -0.015 }));
}
// ---- 6 · EL MUNDO (12,5-14,5): cruza a otro país
function sMundo() {
  sky('#141c44', '#2b3c78', 1920); stars('gst', 20, 1900, 80);
  const u = EZ.io(seg(TT, CU.travel, CU.arrive)), cx = 540, cy = 1240, R = 500;
  glow(cx, cy, 640, 0.28, '120,170,255');
  sprite('planeta-tierra-con-nubes.png', cx, cy, 880, { rot: -0.16 + 0.10 * (TT - E0), shadow: false });
  const pt = (v) => { const a = lerp(Math.PI * 1.17, Math.PI * 1.76, v); return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; };
  for (let k = 0; k <= 34; k++) { const v = k / 34 * u, [x, y] = pt(v); dot(x, y, 7, 'rgba(255,255,255,0.9)'); }
  const [bx, by] = pt(u);
  if (TT > CU.arrive) sparkle(bx + 10, by + 90, 46 * popS(CU.arrive), '#fff8dc');
  sprite('botella.png', bx, by - 20 + 6 * wob(5), 250, { rot: lerp(-0.7, 0.6, u) });
  DEFER.push(() => clayCard([{ t: 'a un desconocido' }, { t: 'de otro país', hi: true }], CX, 340, 72, { rot: 0.015 }));
}
// ---- 7 · CIERRE (14,5-18)
function sCierre() {
  sky('#f3bdb0', '#fde3c2'); sun3d(540, 1050, 340);
  cloud3d('nube1.png', 90, 560, 360, 10); cloud3d('nube2.png', 930, 640, 300, 10); birds(E0 - 1.4, 760, 3);
  sea('ola_fondo.png', 1090, { ph: 0 }); sea('ola_media.png', 1190, { ph: 2 });
  clayFish(CU.fish2, 0.8, 800, 960, 1300, 250, 150);
  seaBottle(470 + 20 * wob(0.9), 1400, 470);
  sea('ola_adelante.png', 1450, { ph: 4 }); sea('ola_media.png', 1640, { ph: 1 });
  DEFER.push(() => {
    clayCard([{ t: 'Súmate y lanza' }, { t: 'tu primera botella' }], CX, 380, 74, { rot: -0.02, s: popS(CU.cta) });
    clayCard([{ t: 'seabottles.org', hi: true }], CX, 640, 80, { rot: 0.02, s: popS(CU.url) });
  });
}
