  const T = TIMELINE, cu = T.cues;
  to = 's';
  // pasos en la arena (gancho), destello al levantar la botella, lápiz en cada línea de la respuesta
  for (let i = 0; i < 4; i++) noiseHit(0.3 + i * 0.55, 0.10, 'bandpass', 900, 3, 0.10, 0);
  noiseHit(cu.lift, 0.18, 'bandpass', 3600, 5, 0.12, 0);
  for (const t of [cu.w1, cu.w2, cu.w3]) noiseHit(t, 0.14, 'bandpass', 2800, 4, 0.08, 0);
  for (let i = 0; i < 4; i++) noiseHit(cu.r1 + i * 1.05, 0.14, 'bandpass', 2600, 4, 0.08, 0);
  for (let i = 0; i < 3; i++) noiseHit(17.0 + 0.25 + i * 0.6, 0.12, 'bandpass', 2400, 4, 0.12, 0);
