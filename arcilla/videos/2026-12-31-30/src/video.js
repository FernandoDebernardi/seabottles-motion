// =====================================================================
//  GUION 30 · «¿Cabe lo que sientes en una nota corta?»
//  Una mano escribe un papel larguísimo; una tijera lo recorta hasta quedar del tamaño
//  de una nota. Las botellas son notas breves (de 15 a 800 caracteres): lecturas calmas.
// =====================================================================
const LONG30 = ['Hoy quería contarte', 'que el mar estaba', 'quieto y que pensé', 'en todo lo que no', 'le digo a nadie,', 'y en lo raro que', 'es tener tantas', 'cosas para decir...'];
// papel largo de frente (x centro, yTop arriba), con líneas escritas a mano; len = alto
function longPaper(cx, yTop, w, len, frac = 1, rot = 0) {
  ctx.save(); ctx.translate(cx, yTop); ctx.rotate(rot);
  ctx.shadowColor = 'rgba(40,30,20,0.28)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, len, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(76,111,181,0.22)'; ctx.lineWidth = 3;
  for (let i = 0; i < LONG30.length; i++) { const y = 110 + i * 120; if (y > len - 40) break; ctx.beginPath(); ctx.moveTo(-w / 2 + 40, y + 14); ctx.lineTo(w / 2 - 40, y + 14); ctx.stroke(); if (frac > 0 && yTop + y < 1470) writeOn(LONG30[i], -w / 2 + 50, y, 64, clamp(frac * LONG30.length - i)); }
  ctx.restore();
}
function deskBg() { fillBg('#f0d3b4'); for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(190,140,95,${0.12 + 0.04 * (i % 2)})`; ctx.fillRect(0, 300 * i + 40, W, 120); } }
// ---- 1 · GANCHO (0-3.5): la mano escribe y el papel no termina más
function s_hook() {
  deskBg();
  const scroll = TT * 55;
  const frac = 0.35 + TT / 3.5 * 0.45;
  longPaper(540, 720 - scroll, 820, 1500, frac);
  const i = Math.min(LONG30.length - 1, Math.floor(frac * LONG30.length)), y = 720 - scroll + 110 + i * 120;
  const mn = asset('mano-verde.png'), mw = 380, mh = mn ? mw * mn.naturalHeight / mn.naturalWidth : 400;
  ctx.save(); ctx.font = '64px "Patrick Hand", cursive'; const tw = ctx.measureText(LONG30[i]).width * clamp(frac * LONG30.length - i); ctx.restore();
  sprite('mano-verde.png', 540 - 410 + 50 + tw + mw * (0.5 - MANO2_TIP[0]), y + 4 + mh * (0.5 - MANO2_TIP[1]) + Math.sin(TT * 20) * 4, mw);
  DEFER.push(() => clayCard([{ t: '¿Cabe lo que sientes' }, { t: 'en una nota corta?', hi: true }], CX, 400, 64, { rot: -0.015 }));
}
// ---- 2 · LA TIJERA (3.5-7): recorta el papel hasta dejar una nota
function s_res() {
  deskBg();
  const cut = EZ.io(seg(TT, E0 + 0.5, E0 + 2.0)), fall = EZ.i2(seg(TT, E0 + 2.0, E0 + 3.3));
  // parte de arriba (la nota) queda; la de abajo cae
  longPaper(540, 700, 820, 400, 1);
  ctx.save(); ctx.globalAlpha = 1 - fall * 0.4; ctx.beginPath(); ctx.rect(0, 1100 + fall * 900, W, H); ctx.clip(); longPaper(540, 700 + fall * 900, 820, 1300, fall > 0 ? 0 : 1, fall * 0.3); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(80,60,40,0.5)'; ctx.setLineDash([16, 12]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(120, 1100); ctx.lineTo(960, 1100); ctx.stroke(); ctx.restore();
  const snip = 0.12 * Math.sin(TT * 18);
  if (fall < 0.2) sprite('tijera.png', lerp(1000, 100, cut), 1090, 440, { rot: Math.PI + 0.35 + snip });
  DEFER.push(() => clayCard([{ t: 'En Seabottles, cada botella' }, { t: 'es una nota breve', hi: true }], CX, 400, 58, { rot: 0.015 }));
}
// ---- 3 · DE 15 A 800 CARACTERES (7-10.5)
function s_cross() {
  deskBg();
  longPaper(540, 820 + Math.sin(TT * 2) * 6, 820, 400, 1, -0.02);
  const s = popS(E0 + 0.3);
  DEFER.push(() => { clayCard([{ t: 'De 15 a 800' }, { t: 'caracteres', hi: true }], CX, 400, 76, { rot: -0.015, s: Math.max(0.0001, 1) }); tagNote('lo justo para decirlo', 640, 1340, 1.2 * s, 0.03, 54); });
}
// ---- 4 · SE ENROLLA Y SE LANZA (10.5-14)
function s_arrive() {
  beachT({ sx: 840 });
  const ru = EZ.io(seg(TT, E0, E0 + 0.9));
  if (TT < E0 + 0.9) { sprite('botella-abierta.png', 540, 1560, 380, { rot: -0.2 }); sprite('rollo.png', lerp(560, 540, ru), lerp(900, 1520, ru), lerp(260, 160, ru), { rot: lerp(0.4, -0.2, ru) }); }
  else if (TT < E0 + 1.4) sprite('botella.png', 540, 1560, 380, { rot: -0.2 });
  bottleArc(E0 + 1.4, E0 + 2.5, [540, 1560], [800, 1250], 380, 380, 250);
  if (TT >= E0 + 2.5) floatBottle(lerp(800, 1000, seg(TT, E0 + 2.5, E0 + 3.5)), 1250, 250);
  DEFER.push(() => clayCard([{ t: 'Se enrolla, se lanza' }, { t: 'y navega sola', hi: true }], CX, 400, 64, { rot: 0.015 }));
}
// ---- 5 · LECTURAS CALMAS (14-17)
function s_never() {
  beachT({ a: '#f3c0b5', b: '#fbe1c4', sx: 230, sy: 1000, amp: 10 });
  personPop('lectora.png', 540, 1800, 330, E0 - 1);
  sandFront(1760);
  sprite('botella-vacia.png', 820, 1690, 220, { rot: -0.3 });
  DEFER.push(() => clayCard([{ t: 'Del otro lado, alguien' }, { t: 'la lee con calma', hi: true }], CX, 400, 62, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
