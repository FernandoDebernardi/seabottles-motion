  const T = TIMELINE, cu = T.cues;
  to = 's';
  noiseHit(0.0, 0.35, 'bandpass', 900, 0.9, 0.14, 0.3);                      // aleteo del pelícano
  noiseHit(0.2, 0.18, 'bandpass', 1100, 0.9, 0.12, 0.3);
  noiseHit(cu.land, 0.12, 'lowpass', 500, 1, 0.25, 0.3);
  for (const t of [cu.fish1, cu.fish1 + 0.8, cu.fish2, cu.fish2 + 0.8]) noiseHit(t, 0.3, 'lowpass', 1600, 0.8, 0.12, -0.2);
  for (let i = 0; i < 4; i++) noiseHit(cu.write1 + i * 0.17, 0.06, 'bandpass', 4200, 2, 0.12, 0.2);
  for (let i = 0; i < 4; i++) noiseHit(cu.write2 + i * 0.16, 0.06, 'bandpass', 4200, 2, 0.12, 0.2);
  noiseHit(cu.roll, 0.15, 'bandpass', 2600, 3, 0.12, 0);
  noiseHit(cu.inside + 0.05, 0.08, 'bandpass', 700, 3, 0.25, 0);
  noiseHit(cu.splash, 0.45, 'lowpass', 1400, 0.8, 0.22, 0.1);
  sweep(cu.travel, cu.arrive, 0.012, 400, 1800, -0.2);
