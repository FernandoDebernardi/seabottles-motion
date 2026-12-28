// =====================================================================
//  APOYO — ayudas para las piezas del catálogo (arcilla/reutilizables) y del taller, probadas en la muestra del 28/12/2026
//  stand()  persona, animal u objeto apoyado: gira y respira desde los pies, con sombra propia en cada pie
//  tinted() tiñe una pieza con la luz de la hora (atardecer, noche) · glow() luz de farol, ventana o fogata
//  sea(), sand(), sun3d(), cloud3d()  olas, arena, sol y nubes del taller · openedBottle() botella abierta y vacía en la arena
//  manoEscribe()  mano que escribe con la manga hasta salir del cuadro
//  Ver ejemplo-catalogo/video.js: un video entero hecho con esto.
// =====================================================================
const wob = (sp, ph = 0) => Math.sin(TT * sp + ph);
// pieza teñida (luz del ambiente): multiplica un degradado sobre la pieza, sin tocar el fondo
const TINTS = {};
function tinted(name, stops, dir = 'x') {
  const key = name + dir + JSON.stringify(stops); if (TINTS[key]) return TINTS[key];
  const img = asset(name); if (!img) return null;
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const g = c.getContext('2d');
  g.drawImage(img, 0, 0); g.globalCompositeOperation = 'multiply';
  const gr = dir === 'x' ? g.createLinearGradient(0, 0, c.width, 0) : g.createLinearGradient(0, 0, 0, c.height);
  stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0);
  return (TINTS[key] = c);
}
// pieza apoyada: el eje son los pies; respira y se inclina sin despegarse del suelo
function stand(name, x, yFeet, w, o = {}) {
  const img = o.tint ? tinted(name, o.tint, o.dir) : asset(name); if (!img) return;
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, h = w * ih / iw;
  if (o.ground !== false) {
    ctx.save(); ctx.translate(x, yFeet - 6); ctx.scale(1, 0.16);
    const r = w * (o.gw ?? 0.55), g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(60,38,20,${o.ga ?? 0.5})`); g.addColorStop(0.55, `rgba(60,38,20,${(o.ga ?? 0.5) * 0.55})`); g.addColorStop(1, 'rgba(60,38,20,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore();
  }
  // cada pie con su propia sombra: la gente del catálogo está en tres cuartos y un pie queda más arriba (PIES lo escribe «piezas.py traer» en src/pies.js)
  for (const [fx, fy, fw] of o.feet || (typeof PIES !== 'undefined' && PIES[name]) || []) { ctx.save(); ctx.translate(x + fx * w * (o.flip ? -1 : 1), yFeet - fy * h); ctx.scale(1, 0.26); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, fw * w); g.addColorStop(0, 'rgba(50,30,14,0.62)'); g.addColorStop(0.6, 'rgba(50,30,14,0.40)'); g.addColorStop(1, 'rgba(50,30,14,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, fw * w, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(x, yFeet); ctx.rotate(o.rot ?? 0); ctx.scale((o.flip ? -1 : 1) * (o.sx ?? 1), o.sy ?? 1);
  ctx.drawImage(img, -w / 2, -h, w, h); ctx.restore();
}
const breathe = (ph = 0) => 1 + 0.012 * wob(3, ph);
// una hilera de mar del taller: se mece y sube y baja
function sea(name, y, o = {}) {
  const img = o.tint ? tinted(name, [[0, o.tint], [1, o.tint]]) : asset(name); if (!img) return;
  const w = o.w ?? 1500, iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, h = w * ih / iw;
  const x = -(w - W) / 2 + (o.dx ?? 0) + (o.amp ?? 34) * Math.sin(TT * (o.sp ?? 1.5) + (o.ph ?? 0)), yy = y - h * 0.08 + 9 * Math.sin(TT * 1.9 + (o.ph ?? 0) * 2);
  ctx.save(); ctx.shadowColor = 'rgba(20,40,60,0.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = -7; ctx.drawImage(img, x, yy, w, h); ctx.restore();
}
function sand(y, o = {}) {
  const img = o.tint ? tinted('arena.png', [[0, o.tint], [1, o.tint]]) : asset('arena.png'); if (!img) return;
  const w = o.w ?? 1800, h = w * 585 / 1650;
  ctx.save(); ctx.shadowColor = 'rgba(40,30,20,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = -5; ctx.translate(W / 2, y); ctx.rotate(o.rot ?? 0); ctx.scale(o.flip ? -1 : 1, 1); ctx.drawImage(img, -w / 2 + (o.dx ?? 0), -h * 0.08, w, h); ctx.restore();
}
function sky(a, b, y1 = 1200) { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120); }
function sun3d(x, y, r) { sprite('rayos.png', x, y, r * 3.3, { rot: TT * 0.12, shadow: false }); sprite('sol.png', x, y, r * 2.3, { shadow: false }); }
function cloud3d(name, x0, y, w, sp = 16) { sprite(name, x0 + (TT - E0) * sp, y, w); }
function zoom(cx, cy, z) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
// la botella que trajo la carta: abierta, vacía y apoyada en la arena, con su corcho al lado
function openedBottle(x, y, w, o = {}) {
  ctx.save(); ctx.translate(x, y + w * 0.30); ctx.scale(1, 0.18); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.55); g.addColorStop(0, 'rgba(60,38,20,0.5)'); g.addColorStop(1, 'rgba(60,38,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 0.55, 0, TAU); ctx.fill(); ctx.restore();
  const n = o.tint ? tinted('botella-vacia.png', o.tint) : asset('botella-vacia.png'), c = o.tint ? tinted('corcho.png', o.tint) : asset('corcho.png'); if (!n || !c) return;
  const h = w * 406 / 467, cw = w * 96 / 467;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? 0.42) + 0.012 * wob(2.4)); ctx.drawImage(n, -w / 2, -h / 2, w, h); ctx.restore();
  const kx = x + (o.cork ?? 0.78) * w, ky = y + w * 0.27;
  ctx.save(); ctx.translate(kx, ky + cw * 0.4); ctx.scale(1, 0.25); ctx.fillStyle = 'rgba(60,38,20,0.35)'; ctx.beginPath(); ctx.arc(0, 0, cw * 0.55, 0, TAU); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(kx, ky); ctx.rotate(1.35); ctx.drawImage(c, -cw / 2, -cw / 2, cw, cw); ctx.restore();
}
function glow(x, y, r, a, col = '255,190,90') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.4, `rgba(${col},${a * 0.35})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
function puff(x, y, u) { if (u <= 0 || u >= 1) return; const R = RNG('puff', x); for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; ctx.fillStyle = `rgba(233,205,140,${0.9 * (1 - u)})`; ctx.beginPath(); ctx.arc(x + s * (30 + R.r(20, 130) * EZ.o2(u)), y - R.r(5, 60) * u, R.r(8, 18) * (1 - u * 0.4), 0, TAU); ctx.fill(); } }

// mano que escribe: la punta del lápiz cae en (tx, ty) y la manga sigue hasta salir del cuadro (la pieza termina en corte recto)
function manoEscribe(tx, ty, mw = 400) {
  const n = 'mano-escribiendo-punio-azul.png', img = asset(n); if (!img) return;
  const k = mw / img.naturalWidth, mh = img.naturalHeight * k, jx = tx - 0.012 * mw, jy = ty - 0.845 * mh, mx = jx + 0.694 * mw, my = jy + 0.798 * mh;
  ctx.save(); ctx.lineCap = 'butt'; ctx.shadowColor = 'rgba(40,30,20,0.25)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
  const nx = 0.573, ny = -0.819, q = 0.253 * mw, g = ctx.createLinearGradient(mx + nx * q, my + ny * q, mx - nx * q, my - ny * q);
  g.addColorStop(0, '#2f8a98'); g.addColorStop(0.35, '#20707e'); g.addColorStop(0.8, '#17535f'); g.addColorStop(1, '#0f3d47');
  ctx.strokeStyle = g; ctx.lineWidth = 0.506 * mw; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 1500, my + 1050); ctx.stroke(); ctx.restore();
  sprite(n, jx + mw / 2, jy + mh / 2, mw, { shadow: false });
}
