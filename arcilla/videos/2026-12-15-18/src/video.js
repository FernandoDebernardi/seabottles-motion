// =====================================================================
//  GUION 18 · «Un juego donde no se puede perder»
//  Una botella deshecha se vuelve a armar pieza por pieza (juego de La arena).
// =====================================================================
const SH_C = 4, SH_R = 3, BX = 540, BY = 1580, BW = 540;
const SH_P = (() => {   // vértices de la grilla, movidos al azar (fracciones de la imagen)
  const R = RNG('shard18'), P = [];
  for (let j = 0; j <= SH_R; j++) { P.push([]); for (let i = 0; i <= SH_C; i++) { const edge = i === 0 || j === 0 || i === SH_C || j === SH_R; P[j].push([i / SH_C + (edge ? 0 : R.r(-0.07, 0.07)), j / SH_R + (edge ? 0 : R.r(-0.09, 0.09))]); } }
  return P;
})();
const SHARDS = (() => { const R = RNG('shard18b'), L = []; for (let j = 0; j < SH_R; j++) for (let i = 0; i < SH_C; i++) {
  const q = [SH_P[j][i], SH_P[j][i + 1], SH_P[j + 1][i + 1], SH_P[j + 1][i]], c = [q.reduce((s, p) => s + p[0], 0) / 4, q.reduce((s, p) => s + p[1], 0) / 4];
  L.push({ q, c, ax: 150 + ((i + j * SH_C) * 0.618 % 1) * 780, ay: 1470 + R.r(0, 330), rot: R.r(-2.2, 2.2), ph: R.r(0, 6) }); }
  // orden de armado: del centro hacia afuera
  return L.map((s, k) => ({ ...s, k })).sort((a, b) => Math.hypot(a.c[0] - 0.5, a.c[1] - 0.5) - Math.hypot(b.c[0] - 0.5, b.c[1] - 0.5));
})();
// k(i) = 0 desarmada, 1 en su lugar
function shardBottle(kOf, o = {}) {
  const img = asset('botella.png'); if (!img) return; const bh = BW * img.naturalHeight / img.naturalWidth;
  const done = SHARDS.every((s, i) => kOf(i) >= 0.999);
  if (done) { sprite('botella.png', BX, BY, BW, { rot: o.rot ?? 0 }); return; }
  SHARDS.forEach((s, i) => {
    const k = kOf(i), cx = BX + (s.c[0] - 0.5) * BW, cy = BY + (s.c[1] - 0.5) * bh;
    const wob = (1 - k) * Math.sin(TT * 3 + s.ph) * 0.12, hop = (1 - k) * Math.abs(Math.sin(TT * 2.2 + s.ph)) * -40;
    ctx.save(); ctx.translate(lerp(s.ax, cx, k), lerp(s.ay, cy, k) + hop); ctx.rotate(s.rot * (1 - k) + wob);
    ctx.shadowColor = 'rgba(40,30,20,0.22)'; ctx.shadowBlur = 14 * (1 - k); ctx.shadowOffsetY = 8 * (1 - k);
    ctx.beginPath(); s.q.forEach((p, n) => { const x = (p[0] - s.c[0]) * BW, y = (p[1] - s.c[1]) * bh; n ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.clip();
    ctx.drawImage(img, -s.c[0] * BW, -s.c[1] * bh, BW, bh); ctx.restore();
  });
}
const kIn = (i, t0, step = 0.2) => springMove(t0 + i * step, 0, 1, SPRING.smooth);
function sandScene(o = {}) { beachT({ sx: o.sx ?? 820, my: 1380 }); }
// ---- 1 · GANCHO (0-3.5): los pedazos de una botella saltan sobre la arena
function s_hook() {
  sandScene();
  shardBottle(() => 0);
  DEFER.push(() => clayCard([{ t: 'Un juego donde' }, { t: 'no se puede perder', hi: true }], CX, 400, 70, { rot: -0.015 }));
}
// ---- 2 · ARMAR (3.5-7): las piezas vuelan a su lugar una por una
function s_build() {
  sandScene();
  shardBottle((i) => kIn(i, E0 + 0.2));
  SHARDS.forEach((s, i) => { const t = E0 + 0.2 + i * 0.2 + 0.35; if (TT > t && TT < t + 0.4) sparkle(BX + (s.c[0] - 0.5) * BW, BY + (s.c[1] - 0.5) * BW * 0.87, 26 * (1 - (TT - t) / 0.4), '#fff3b0'); });
  DEFER.push(() => clayCard([{ t: 'En Seabottles armas' }, { t: 'una botella deshecha', hi: true }], CX, 380, 62, { rot: 0.015 }));
}
// ---- 3 · SIN PUNTAJE (7-10.5): la botella entera brilla y ella aplaude
function s_noscore() {
  sandScene();
  sprite('botella.png', 400, 1480, 480, { rot: Math.sin(TT * 2) * 0.03 });
  for (let i = 0; i < 4; i++) { const t = (TT * 1.3 + i * 0.25) % 1; sparkle(250 + i * 100, 1300 - t * 160, 22 * (1 - t), '#fff3b0'); }
  personPop('nina.png', 800, 1840, 250, E0 + 0.2);
  DEFER.push(() => clayCard([{ t: 'Sin puntaje, sin rachas' }, { t: 'y sin forma de perder', hi: true }], CX, 380, 60, { rot: -0.015 }));
}
// ---- 4 · LA ARENA (10.5-14): el castillo de arena, la botella y ella
function s_arena() {
  sandScene({ sx: 240 });
  sprite('castillo.png', 300, 1500 - 2, 380);
  personPop('nina.png', 790, 1860, 250, E0 - 1);
  const k = springMove(E0 + 0.4, 0, 1, SPRING.playful); sprite('botella.png', 560, 1720 - (1 - k) * 300, 300, { rot: -0.2 });
  DEFER.push(() => clayCard([{ t: 'Son los juegos' }, { t: 'de «La arena»', hi: true }], CX, 400, 70, { rot: 0.015 }));
}
// ---- 5 · A TU RITMO (14-17): otra botella deshecha se arma despacio
function s_calm() {
  sandScene();
  shardBottle((i) => kIn(i, E0 + 0.1, 0.17));
  DEFER.push(() => clayCard([{ t: 'Juegas a tu ritmo,' }, { t: 'sin avisos ni apuro', hi: true }], CX, 380, 64, { rot: -0.015 }));
}
function s_close() {
  beachT({ sx: 820 });
  sprite('botella.png', 520, 1560, 460, { rot: -0.08 + Math.sin(TT * 2) * 0.03 });
  DEFER.push(() => closeCards(CU.cta, CU.url));
}
