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
