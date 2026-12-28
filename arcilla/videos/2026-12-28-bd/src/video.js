// =====================================================================
//  LA BOTELLA DEL DÍA EN ARCILLA · 28/12/2026
//  Botella real: «Cuando fue la última vez que hiciste algo por primera vez!?» (Argentina, mar de los
//  recuerdos, noche despejada). Respuesta ilustrativa escrita por Claude, presentada como posible, desde Chile.
//  Piezas: taller 3D (ana_*, tomas_*, bot_*), luna y estrella del catálogo del taller. Nada de Recraft.
// =====================================================================
const NIGHT_SAND = '#9c8c68', NIGHT_SAND_CL = '#8a7f6a';
const BOTTLE_TXT = ['Cuando fue la última vez', 'que hiciste algo por', 'primera vez!?'];
const REPLY_TXT = ['El mes pasado me metí al mar', 'de noche por primera vez.', 'El agua estaba helada y', 'no podía parar de reír.'];

// ---- escenario: playa de noche, de frente (Argentina)
function nightBeach(o = {}) {
  skyGrad(o.a ?? '#101737', o.b ?? '#2b3c6a', 1250);
  stars('nbs', 60, 980, 46);
  // luna del taller, con halo; el reflejo tiembla sobre el agua
  glow(o.mx ?? 830, o.my ?? 400, 260, '255,240,200', 0.22);
  sprite('luna.png', o.mx ?? 830, o.my ?? 400, 190, { rot: -0.1, shadow: false });
  clayWaves(o.wy ?? 1080, 100, ['#223a60', '#2c4d7c', '#3c6291'], { amp: o.amp ?? 16, sp: 1.1 });
  ctx.save(); ctx.globalAlpha = 0.18 + 0.05 * Math.sin(TT * 3);
  for (let i = 0; i < 6; i++) { const y = (o.wy ?? 1080) + 120 + i * 38; ctx.fillStyle = '#fff3c8'; ctx.beginPath(); ctx.ellipse((o.mx ?? 830) + Math.sin(TT * 1.6 + i) * 18, y, 70 - i * 6, 7, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  clayMound(o.my2 ?? 1420, o.sand ?? NIGHT_SAND, { amp: 50 });
}
// la botella del taller tumbada en la arena, a la orilla
function bottleOnSand(x = 300, y = 1600, w = 380) { sprite('bot_arena.png', x, y, w, { rot: 0.08 }); }
// farol: luz cálida en la mano derecha (de la imagen) de Ana
function lanternGlow(x, yFeet, w) { const img = asset('ana_farol.png'); if (!img) return; const h = w * img.naturalHeight / img.naturalWidth; glow(x + w * 0.30, yFeet - h * 0.40, 170 * (0.95 + 0.05 * Math.sin(TT * 7)), '255,214,120', 0.5); }

// ---- 1 · GANCHO (0-3): Ana camina por la orilla con un farol; la botella espera en la arena
function s_hook() {
  nightBeach();
  shootingStar(CU.star, 160, 300, 520, 520, 0.8);
  bottleOnSand();
  const u = EZ.io(seg(TT, CU.walk, CU.walk + 2.4)), x = lerp(900, 660, u), bob = Math.abs(Math.sin(TT * 7)) * 14 * (1 - u);
  lanternGlow(x, 1800 - bob, 380);
  personPop('ana_farol.png', x, 1800 - bob, 380, -1);
  sandFront(1738, NIGHT_SAND);
  DEFER.push(() => clayCard([{ t: '¿Cuándo fue la última vez' }, { t: 'que hiciste algo' }, { t: 'por primera vez?', hi: true }], CX, 420, 60, { rot: -0.015 }));
}
// ---- 2 · LA LEVANTA (3-5.5): la botella ya no está en la arena, Ana la tiene en alto
function s_find() {
  nightBeach();
  personPop('ana_botella.png', 600, 1800, 400, E0 - 1);
  // destellos alrededor de la botella en alto
  const img = asset('ana_botella.png'); if (img) { const h = 400 * img.naturalHeight / img.naturalWidth; const bx = 600 - 400 * 0.03, by = 1800 - h * 0.86; for (let i = 0; i < 5; i++) { const t = (TT * 0.7 + i / 5) % 1; sparkle(bx - 90 + i * 45, by - 40 - t * 160, 18 * (1 - t) * Math.min(1, popS(CU.lift)), '#fff3b0'); } }
  sandFront(1738, NIGHT_SAND);
  DEFER.push(() => clayCard([{ t: 'Mensaje anónimo', hi: true }, { t: 'lanzado desde Argentina' }], CX, 400, 62, { rot: 0.015 }));
}
// papel grande en la mitad de arriba, con el texto escribiéndose letra a letra (≤ 20 letras por segundo)
function bigPaper(cx, cy, lines, times, size, o = {}) {
  const lh = size * 1.45, w = o.w ?? 800, h = lines.length * lh + size * 1.4;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot ?? -0.02);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16;
  ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 34); ctx.fill(); ctx.shadowColor = 'transparent';
  const gg = ctx.createLinearGradient(0, -h / 2, 0, h / 2); gg.addColorStop(0, 'rgba(255,255,255,0.55)'); gg.addColorStop(1, 'rgba(180,160,120,0.15)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 34); ctx.fill();
  ctx.strokeStyle = 'rgba(76,111,181,0.2)'; ctx.lineWidth = 3;
  lines.forEach((l, i) => { const y = -h / 2 + size * 0.9 + lh * i + size * 0.35; ctx.beginPath(); ctx.moveTo(-w / 2 + 50, y + 12); ctx.lineTo(w / 2 - 50, y + 12); ctx.stroke(); });
  lines.forEach((l, i) => { const y = -h / 2 + size * 0.9 + lh * i + size * 0.35; const [t0, t1] = times[i]; writeOn(l, -w / 2 + 54, y, size, seg(TT, t0, t1)); });
  if (o.after) o.after(w, h);
  ctx.restore();
}
// ---- 3 · LEE (5.5-10): Ana con el papel; el texto real se escribe en el papel grande
function s_read() {
  nightBeach({ mx: 170, my: 290 });
  const smiling = TT >= CU.smile;
  personPop(smiling ? 'ana_lee2.png' : 'ana_lee.png', 540, 1800, 400, E0 - 1);
  sandFront(1738, NIGHT_SAND);
  DEFER.push(() => {
    const k = popS(E0 + 0.05); if (k <= 0) return;
    ctx.save(); ctx.translate(CX, 640); ctx.scale(k, k); ctx.translate(-CX, -640);
    bigPaper(CX, 640, BOTTLE_TXT, [[CU.w1, CU.w1 + 1.2], [CU.w2, CU.w2 + 1.0], [CU.w3, CU.w3 + 0.65]], 64, { after: (w, h) => stamp(w / 2 - 130, h / 2 - 70, 0.62, 'ARGENTINA', 'hace 3 semanas', 0.2) });
    ctx.restore();
  });
}
// ---- 4 · ASÍ PODRÍA RESPONDERLE ALGUIEN DESDE CHILE (10-17): otra orilla, la misma noche
function s_reply() {
  nightBeach({ a: '#0f1a30', b: '#28405c', mx: 930, my: 300, sand: NIGHT_SAND_CL });
  rockHill(140, 1450, 520, 260);
  const waving = TT >= CU.wave;
  personPop(waving ? 'tomas_saluda.png' : 'tomas_papel.png', 560, 1800, 400, E0 - 1);
  sandFront(1738, NIGHT_SAND_CL);
  DEFER.push(() => {
    clayCard([{ t: 'Así podría responderle' }, { t: 'alguien desde Chile', hi: true }], CX, 330, 50, { rot: -0.012, s: popS(E0) });
    const k = popS(CU.r1 - 0.3); if (k <= 0) return;
    const T = [[CU.r1, CU.r1 + 1.15], [CU.r1 + 1.15, CU.r1 + 2.2], [CU.r1 + 2.2, CU.r1 + 3.15], [CU.r1 + 3.15, CU.r1 + 4.1]];
    ctx.save(); ctx.translate(CX, 720); ctx.scale(k, k); ctx.translate(-CX, -720);
    bigPaper(CX, 720, REPLY_TXT, T, 56, { rot: 0.015, after: (w, h) => stamp(w / 2 - 130, h / 2 - 70, 0.62, 'CHILE', 'sin firma', -0.18) });
    ctx.restore();
  });
}
// ---- 5 · CIERRE (17-20): la orilla del principio; Ana con el farol y la botella de pie en la arena
function s_close() {
  nightBeach();
  sprite('bot_parada.png', 300, 1620, 200, { rot: 0.02 });
  lanternGlow(660, 1800, 380);
  personPop('ana_farol.png', 660, 1800, 380, E0 - 1);
  sandFront(1738, NIGHT_SAND);
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
