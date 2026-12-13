// =====================================================================
//  TANDA 11-17/12/2026 — ayudas compartidas (además de comun.js)
// =====================================================================
const SANDT = '#e7c97a';
function beachT(o = {}) {
  skyGrad(o.a ?? '#bfe3ee', o.b ?? '#fdeccb', 1250); if (o.sun !== false) claySun(o.sx ?? 820, o.sy ?? 960, 95, { col: '#f0b44a' }); clouds2(o.cy ?? 620, 2, 14);
  clayWaves(o.wy ?? 1080, 100, ['#5f9fb0', '#7ab8be', '#98ccc8'], { amp: o.amp ?? 16, sp: 1.2 });
  clayMound(o.my ?? 1420, SANDT, { amp: 50 });
}
function seaT(o = {}) {   // mar abierto de frente
  skyGrad(o.a ?? '#bfe3ee', o.b ?? '#fdeccb', 1250); if (o.sun !== false) claySun(o.sx ?? 240, o.sy ?? 960, 90); clouds2(o.cy ?? 640, 2, 14);
  clayWaves(1160, 110, ['#4f9bb0', '#6fb4bd'], { amp: o.amp ?? 16, sp: 1.2 });
}
function seaFront(amp = 16) { clayWaves(1420, 110, ['#8fcac6', '#5aa5b5', '#4f9bb0'], { amp, sp: 1.2 }); }
function nightSky(a = '#1d2a4f', b = '#3b4a7a') { skyGrad(a, b, 1250); stars('ns', 80, 1000, 40); }
function moon(x, y, r) { ctx.save(); ctx.shadowColor = 'rgba(255,240,200,0.6)'; ctx.shadowBlur = 40; ctx.fillStyle = '#f6ecd0'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
// opciones de un juego en grilla 2x2 (tarjetas de arcilla); sel = índice resaltado, ok = índice correcto revelado (0..1)
function optionGrid(opts, cx, cy, size, t0, sel, ok = -1, okU = 0) {
  opts.forEach((t, i) => {
    const x = cx + (i % 2 ? 1 : -1) * 215, y = cy + Math.floor(i / 2) * 170, s = popS(t0 + i * 0.15);
    if (ok >= 0 && i !== ok && okU > 0) { ctx.save(); ctx.globalAlpha = 1 - 0.6 * okU; clayCard([{ t }], x, y, size, { s, rot: (i % 2 ? 0.02 : -0.02) }); ctx.restore(); return; }
    const hi = (i === sel) || (i === ok && okU > 0);
    const bump = hi ? 1 + 0.06 * Math.max(0, Math.sin((TT - t0) * 9)) * (ok >= 0 ? 0 : 1) + (i === ok ? 0.12 * okU : 0) : 1;
    clayCard([{ t, hi }], x, y, size, { s: s * bump, rot: (i % 2 ? 0.02 : -0.02) });
  });
}
// =====================================================================
//  TANDA 18-24/12/2026 — ayudas nuevas
// =====================================================================
function glow(x, y, r, col = '255,226,150', a = 0.8) {
  if (a <= 0.01) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.35, `rgba(${col},${a * 0.45})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
// haz de luz del faro (cuña suave que barre)
function beam(x, y, ang, len, a = 0.5, half = 0.13) {
  if (a <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(255,236,170,${a})`); g.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(len, -len * half); ctx.lineTo(len, len * half); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.restore();
}
// loma de rocas grises de arcilla (de frente), base en y0
function rockHill(cx, y0, w, hgt) {
  const R = RNG('rk', cx);
  ctx.save(); ctx.shadowColor = 'rgba(30,30,40,0.3)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = -6;
  const g = ctx.createLinearGradient(0, y0 - hgt, 0, y0 + 60); g.addColorStop(0, '#a7a49c'); g.addColorStop(1, '#6f6c66'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(cx - w / 2, y0 + 80);
  for (let i = 0; i <= 24; i++) { const u = i / 24, x = cx - w / 2 + u * w; ctx.lineTo(x, y0 - hgt * Math.pow(Math.sin(u * Math.PI), 0.7) + R.n(10)); }
  ctx.lineTo(cx + w / 2, y0 + 80); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let i = 0; i < 7; i++) {   // piedras sueltas encima
    const x = cx + R.n(w * 0.38), y = y0 - hgt * 0.35 + R.r(0, hgt * 0.5), rx = R.r(28, 55);
    ctx.save(); ctx.shadowColor = 'rgba(30,30,40,0.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
    const gg = ctx.createLinearGradient(0, y - rx, 0, y + rx); gg.addColorStop(0, '#b9b6ae'); gg.addColorStop(1, '#85827b'); ctx.fillStyle = gg;
    ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.62, R.n(0.3), 0, TAU); ctx.fill(); ctx.restore();
  }
}
// lluvia en diagonal suave
function rain(a = 1, y1 = 1500) {
  if (a <= 0.01) return; const R = RNG('rain');
  ctx.save(); ctx.strokeStyle = `rgba(225,238,248,${0.75 * a})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i < 90; i++) { const x0 = R.r(-100, W + 100), sp = R.r(900, 1300), y = mod(R.r(0, 2000) + TT * sp, y1 + 200) - 100, x = x0 - (y * 0.12); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 46); }
  ctx.stroke(); ctx.restore();
}
function rainCloud(x, y, s, col = '#9aa7b8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(40,50,60,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  const g = ctx.createLinearGradient(0, -70, 0, 40); g.addColorStop(0, mixHex(col, '#ffffff', 0.3)); g.addColorStop(1, col); ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(-60, 0, 42, 0, TAU); ctx.arc(0, -28, 58, 0, TAU); ctx.arc(62, -4, 44, 0, TAU); ctx.roundRect(-100, -10, 200, 50, 25); ctx.fill(); ctx.restore(); }
// nota de papel con una línea escrita a mano y un matasellos chico (ciudad y país)
function lineNote(txt, x, y, s, rot, l1, l2, frac = 1) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.font = `46px "Patrick Hand", cursive`; const tw = ctx.measureText(txt).width, w = tw + (l1 ? 220 : 90), h = l1 ? 160 : 120;
  ctx.shadowColor = 'rgba(40,30,20,0.28)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(76,111,181,0.22)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2 + 30, 26); ctx.lineTo(w / 2 - (l1 ? 180 : 30), 26); ctx.stroke();
  writeOn(txt, -w / 2 + 34, 16, 46, frac);
  if (l1) stamp(w / 2 - 92, 0, 0.66, l1, l2, 0.18);
  ctx.restore();
}
// fuego de arcilla en código: lenguas que titilan
function flames(x, y, s) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const L = [['#e8572e', 1.0, 0], ['#f39a2e', 0.72, 1.3], ['#ffd65a', 0.42, 2.1]];
  for (const [c, k, ph] of L) for (let i = -1; i <= 1; i++) {
    const hh = 190 * k * (1 + 0.12 * Math.sin(TT * 11 + i * 2 + ph)) * (i === 0 ? 1 : 0.7), ww = 70 * k, ox = i * 48 * k + Math.sin(TT * 7 + i) * 6;
    ctx.save(); ctx.shadowColor = 'rgba(255,160,60,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(ox - ww / 2, 0);
    ctx.quadraticCurveTo(ox - ww * 0.6, -hh * 0.5, ox + Math.sin(TT * 9 + i) * 10, -hh); ctx.quadraticCurveTo(ox + ww * 0.6, -hh * 0.5, ox + ww / 2, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function embers(x, y, a = 1) { const R = RNG('emb'); for (let i = 0; i < 10; i++) { const u = mod(TT * 0.6 + R.f(), 1); dot(x + R.n(60) + Math.sin(TT * 3 + i) * 14, y - u * 420, 7 * (1 - u) * a, `rgba(255,190,90,${(1 - u) * a})`); } }
// oscuridad con un agujero de luz (radio r) alrededor de (x, y)
function darkness(x, y, r, a = 0.93) {
  const g = ctx.createRadialGradient(x, y, Math.max(1, r * 0.35), x, y, Math.max(2, r));
  g.addColorStop(0, 'rgba(10,12,28,0)'); g.addColorStop(1, `rgba(10,12,28,${a})`); ctx.save(); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80); ctx.restore();
}
// luna con fase (k: 0 llena .. 1 fina)
function moonPhase(x, y, r, k, bg) { moon(x, y, r); if (k > 0.02) { ctx.save(); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x + r * 2 * (1 - k) * 0.9 + r * 0.25, y - r * 0.1, r * 1.02, 0, TAU); ctx.fill(); ctx.restore(); } }
function shootingStar(t0, x0, y0, x1, y1, d = 0.7) { const u = seg(TT, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let i = 0; i < 14; i++) { const v = Math.max(0, u - i * 0.02); dot(lerp(x0, x1, v), lerp(y0, y1, v), 7 - i * 0.45, `rgba(255,245,210,${1 - i / 14})`); } }
// pie en la arena: dibuja la arena de adelante para tapar la base de los pies
function sandFront(y, col = SANDT) { clayMound(y, col, { amp: 18 }); }
// =====================================================================
//  TANDA 25-31/12/2026 — ayudas nuevas
// =====================================================================
// fondo del mar de frente: degradé, rayos de luz que se mecen, arena al pie
function underwater(o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.a ?? '#7cc3cf'); g.addColorStop(0.55, o.b ?? '#3f8ea6'); g.addColorStop(1, o.c ?? '#26607e');
  ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const x = 120 + i * 210 + Math.sin(TT * 0.7 + i) * 40; const gg = ctx.createLinearGradient(0, 0, 0, 1500); gg.addColorStop(0, 'rgba(255,255,230,0.16)'); gg.addColorStop(1, 'rgba(255,255,230,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x - 40, -20); ctx.lineTo(x + 40, -20); ctx.lineTo(x + 170, 1500); ctx.lineTo(x - 10, 1500); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (o.floor !== false) clayMound(o.fy ?? 1640, '#d9b968', { amp: 34 });
}
function bubbles(seed, x, y, n = 8, a = 1) { const R = RNG('bb', seed); for (let i = 0; i < n; i++) { const u = mod(TT * R.r(0.25, 0.45) + R.f(), 1); const bx = x + R.n(50) + Math.sin(TT * 3 + i) * 12, by = y - u * 700; ctx.save(); ctx.globalAlpha = a * (1 - u) * 0.9; ctx.strokeStyle = 'rgba(235,250,255,0.95)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(bx, by, R.r(7, 16), 0, TAU); ctx.stroke(); ctx.restore(); } }
// cuaderno abierto en código (de frente): tapa roja, dos páginas crema
function notebook(cx, cy, w, s = 1) {
  if (s <= 0.01) return; const h = w * 0.66; ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(40,30,20,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16; ctx.fillStyle = '#b84a3c'; ctx.beginPath(); ctx.roundRect(-w / 2 - 22, -h / 2 - 18, w + 44, h + 40, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  for (const sd of [-1, 1]) { const gg = ctx.createLinearGradient(sd * w / 2, 0, 0, 0); gg.addColorStop(0, '#fbf6e8'); gg.addColorStop(1, '#e9dfc6'); ctx.fillStyle = gg; ctx.beginPath(); ctx.roundRect(sd < 0 ? -w / 2 : 4, -h / 2, w / 2 - 4, h, 20); ctx.fill(); }
  ctx.strokeStyle = 'rgba(120,90,60,0.25)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -h / 2 + 6); ctx.lineTo(0, h / 2 - 6); ctx.stroke(); ctx.restore();
}
// tarjeta chica con letra a mano (para fechas, sellos, etc.)
function tagNote(txt, x, y, s, rot = 0, size = 46) { if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.font = `${size}px "Patrick Hand", cursive`; const w = ctx.measureText(txt).width + 60, h = size * 1.8; ctx.shadowColor = 'rgba(40,30,20,0.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8; ctx.fillStyle = PAPER; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 20); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#2b4a8a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); }
function goldLine(x0, y, len, u) { if (u <= 0) return; ctx.save(); ctx.shadowColor = 'rgba(255,200,80,0.8)'; ctx.shadowBlur = 18; ctx.strokeStyle = '#e3b23c'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + len * u, y + Math.sin(u * 6) * 3); ctx.stroke(); ctx.restore(); }
