/*
 * UniLab hero canvas — "heterogeneous-pipeline constellation"
 *
 * Single 2D canvas, manual 3D→2D projection, painter-sorted nodes.
 * Cluster centroids represent the pipeline stages:
 *   CPU workers  →  Runtime/Buffer  →  GPU learner  →  4 platforms
 * Pulses travel along the edges between them. Hovering deflects the
 * camera; clicking spawns a "mini-rollout" — a choreographed trace
 * of pulses through the whole pipeline.
 */

(() => {
  'use strict';

  const canvas = document.getElementById('heroCanvas');
  const hero   = document.getElementById('hero');
  const hud    = document.getElementById('heroHud');
  if (!canvas || !hero) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ctx = canvas.getContext('2d', { alpha: true });
  let W = 0, H = 0, DPR = 1;

  // ---------- camera state ----------
  // The pipeline plane should stay roughly frontal. Yaw and tilt are
  // deflected by mouse only a few degrees so the architecture remains
  // legible — gsplayground's wider swing only works because its content
  // is a "look around 3D scene" rather than a flat diagram.
  let currYaw  = 0.0;
  let currTilt = 0.30;
  let tgtYaw   = 0.0;
  let tgtTilt  = 0.30;
  let mouseNX  = 0, mouseNY = 0;
  let isHover  = false;

  // ---------- clusters (centroids) ----------
  // X spread is wide so the constellation fills ~65–70% of the viewport
  // at any aspect ratio. Y range stays compact (top vs bottom rows).
  const CLUSTERS = {
    cpu:    { x: -9.0, y:  1.40, z:  0.0, hue: 188, label: 'cpu_workers',   text: 'cpu_workers · 192 envs · fps 67.8k' },
    buffer: { x:  0.0, y:  0.10, z:  0.0, hue: 162, label: 'runtime/buffer', text: 'shared_buffer · 256 MB · sync 12 ms' },
    gpu:    { x:  9.0, y:  1.40, z:  0.0, hue: 322, label: 'gpu_learner',   text: 'gpu_learner · 1 step · 12 ms' },
    cuda:   { x: -8.0, y: -1.70, z:  0.4, hue: 120, label: 'CUDA',          text: 'device: NVIDIA · RTX 4090' },
    rocm:   { x: -2.7, y: -1.70, z:  0.4, hue:   2, label: 'ROCm',          text: 'device: AMD · ROCm' },
    xpu:    { x:  2.7, y: -1.70, z:  0.4, hue: 210, label: 'Intel',         text: 'device: Intel · Arc / XPU' },
    mps:    { x:  8.0, y: -1.70, z:  0.4, hue: 268, label: 'Apple',         text: 'device: Apple · MPS / MLX' },
  };
  const CKEYS = Object.keys(CLUSTERS);

  // ---------- dust nodes (decorative satellites) ----------
  const DUST = [];
  function seedDust(key, count, radius, hueJitter = 18) {
    const c = CLUSTERS[key];
    for (let i = 0; i < count; i++) {
      DUST.push({
        cluster: key,
        ox: (Math.random() - 0.5) * radius * 2,
        oy: (Math.random() - 0.5) * radius,
        oz: (Math.random() - 0.5) * radius * 2,
        r:  Math.random() * 1.3 + 0.4,
        ex: Math.random() * 0.45 + 0.78,
        ey: Math.random() * 0.38 + 0.55,
        rot: Math.random() * Math.PI,
        op:  Math.random() * 0.28 + 0.10,
        hue: c.hue + (Math.random() - 0.5) * hueJitter,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }
  seedDust('cpu',    18, 1.05);
  seedDust('buffer',  9, 0.55);
  seedDust('gpu',    12, 0.85);
  seedDust('cuda',    4, 0.30);
  seedDust('rocm',    4, 0.30);
  seedDust('xpu',     4, 0.30);
  seedDust('mps',     4, 0.30);

  // ---------- edges (directed) ----------
  // kind drives pulse color & default rate
  const EDGES = [
    { a: 'cpu',    b: 'buffer', kind: 'transition', hue: 188 },  // CPU → buffer (transitions)
    { a: 'buffer', b: 'gpu',    kind: 'batch',      hue: 162 },  // buffer → GPU (batch)
    { a: 'gpu',    b: 'buffer', kind: 'weight',     hue: 322 },  // GPU → buffer (weights)
    { a: 'buffer', b: 'cpu',    kind: 'weight',     hue: 322 },  // buffer → CPU (sync)
    { a: 'gpu',    b: 'cuda',   kind: 'deploy',     hue: 120 },
    { a: 'gpu',    b: 'rocm',   kind: 'deploy',     hue:   2 },
    { a: 'gpu',    b: 'xpu',    kind: 'deploy',     hue: 210 },
    { a: 'gpu',    b: 'mps',    kind: 'deploy',     hue: 268 },
  ];

  // ---------- pulses ----------
  // each pulse moves along an edge from t=0 to t=1
  const PULSES = [];
  function spawnPulse(edge, opts = {}) {
    PULSES.push({
      edge,
      t: opts.t ?? 0,
      speed: opts.speed ?? (0.006 + Math.random() * 0.008),
      hue:  opts.hue  ?? edge.hue,
      size: opts.size ?? (1.6 + Math.random() * 1.4),
      trail: opts.trail ?? 0.12,
    });
  }

  // ---------- click bursts ----------
  const BURSTS = [];

  // ---------- math: 3D → 2D projection ----------
  // We split the projection unit so horizontal spread is wider than
  // vertical — keeps the constellation filling the wide hero without
  // bloating node radii or causing vertical clipping.
  function uSize() { return Math.min(W, H) * 0.072; }     // node-size unit
  function uX()    { return Math.min(W, H) * 0.105; }     // x-position unit
  function uY()    { return Math.min(W, H) * 0.082; }     // y-position unit

  function project(x, y, z, yaw, tilt) {
    const cy = Math.cos(yaw),  sy = Math.sin(yaw);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const rx =  x * cy + z * sy;
    const rz = -x * sy + z * cy;
    const ry =  y * ct - rz * st;
    const fz =  y * st + rz * ct;
    const FOV = 6.5;
    const pz  = fz + FOV;
    const s   = pz > 0.1 ? FOV / pz : 0;
    return { x: rx * s * uX() + W * 0.5, y: ry * s * uY() + H * 0.50, s, fz };
  }

  // project a cluster centroid
  function projCluster(key, yaw, tilt) {
    const c = CLUSTERS[key];
    return project(c.x, c.y, c.z, yaw, tilt);
  }

  // ---------- drawing ----------
  function clear() {
    ctx.clearRect(0, 0, W, H);
  }

  function drawEdges(yaw, tilt) {
    for (const e of EDGES) {
      const A = projCluster(e.a, yaw, tilt);
      const B = projCluster(e.b, yaw, tilt);
      if (A.s <= 0 || B.s <= 0) continue;

      const grad = ctx.createLinearGradient(A.x, A.y, B.x, B.y);
      grad.addColorStop(0,    `hsla(${e.hue}, 80%, 70%, 0.10)`);
      grad.addColorStop(0.5,  `hsla(${e.hue}, 80%, 70%, 0.22)`);
      grad.addColorStop(1,    `hsla(${e.hue}, 80%, 70%, 0.10)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();
    }
  }

  function drawNodeBlob(px, py, ps, ex, ey, rot, hue, op, isCentroid = false, t = 0) {
    const size = (isCentroid ? 3.4 : 1.0) * ps * uSize() * 0.10;
    const baseSize = Math.max(size, 4);
    const pulse = isCentroid ? 1 + Math.sin(t * 1.4) * 0.08 : 1;

    ctx.save();
    ctx.globalAlpha = op * Math.min(1, ps * 1.9);
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(ex, ey);

    const G = ctx.createRadialGradient(0, 0, 0, 0, 0, baseSize * 5 * pulse);
    G.addColorStop(0,    `hsla(${hue}, 95%, 78%, 0.95)`);
    G.addColorStop(0.35, `hsla(${hue}, 95%, 62%, 0.45)`);
    G.addColorStop(1,    `hsla(${hue}, 95%, 55%, 0)`);
    ctx.fillStyle = G;
    ctx.beginPath();
    ctx.ellipse(0, 0, baseSize * 5 * pulse, baseSize * 5 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isCentroid) {
      // small bright core
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = `hsla(${hue}, 100%, 88%, 0.95)`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.8, baseSize * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawNodes(yaw, tilt, t) {
    const list = [];

    // dust
    for (const d of DUST) {
      const c = CLUSTERS[d.cluster];
      const fy = d.oy + Math.sin(t * 0.65 + d.phase) * 0.10;
      const p  = project(c.x + d.ox, c.y + fy, c.z + d.oz, yaw, tilt);
      if (p.s <= 0) continue;
      list.push({ p, d, isCentroid: false });
    }
    // centroids
    for (const key of CKEYS) {
      const p = projCluster(key, yaw, tilt);
      if (p.s <= 0) continue;
      const c = CLUSTERS[key];
      list.push({ p, d: { hue: c.hue, ex: 1, ey: 1, rot: 0, op: 0.55 }, isCentroid: true });
    }

    // painter sort (far first)
    list.sort((a, b) => a.p.fz - b.p.fz);

    for (const item of list) {
      drawNodeBlob(
        item.p.x, item.p.y, item.p.s,
        item.d.ex, item.d.ey, item.d.rot,
        item.d.hue, item.d.op,
        item.isCentroid, t,
      );
    }
  }

  function drawPulses(yaw, tilt) {
    for (let i = PULSES.length - 1; i >= 0; i--) {
      const p = PULSES[i];
      const A = projCluster(p.edge.a, yaw, tilt);
      const B = projCluster(p.edge.b, yaw, tilt);
      const x = A.x + (B.x - A.x) * p.t;
      const y = A.y + (B.y - A.y) * p.t;

      // trailing tail
      const tx = A.x + (B.x - A.x) * Math.max(0, p.t - p.trail);
      const ty = A.y + (B.y - A.y) * Math.max(0, p.t - p.trail);
      const tg = ctx.createLinearGradient(tx, ty, x, y);
      tg.addColorStop(0, `hsla(${p.hue}, 100%, 72%, 0)`);
      tg.addColorStop(1, `hsla(${p.hue}, 100%, 72%, 0.85)`);
      ctx.strokeStyle = tg;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(x, y);
      ctx.stroke();

      // head glow
      ctx.save();
      const r = p.size * 4;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `hsla(${p.hue}, 100%, 88%, 0.95)`);
      g.addColorStop(1, `hsla(${p.hue}, 100%, 70%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      p.t += p.speed;
      if (p.t >= 1) PULSES.splice(i, 1);
    }
  }

  function drawBursts() {
    for (let i = BURSTS.length - 1; i >= 0; i--) {
      const b = BURSTS[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life) * 0.85;
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 5);
      g.addColorStop(0, `hsla(${b.hue}, 100%, 78%, 1)`);
      g.addColorStop(1, `hsla(${b.hue}, 100%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      b.x += b.vx; b.y += b.vy;
      b.vx *= 0.92; b.vy *= 0.92;
      b.life -= 0.028;
      if (b.life <= 0) BURSTS.splice(i, 1);
    }
  }

  // ---------- random pulse generation ----------
  let lastSpawn = 0;
  function maybeSpawnPulses(now) {
    if (now - lastSpawn < 180) return;
    lastSpawn = now;
    // pick 1–2 random edges
    const n = Math.random() < 0.55 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const e = EDGES[Math.floor(Math.random() * EDGES.length)];
      spawnPulse(e);
    }
  }

  // ---------- mini-rollout choreography (click) ----------
  function fireMiniRollout(originX, originY) {
    // burst particles at click point
    for (let i = 0; i < 14; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp  = Math.random() * 5 + 2;
      BURSTS.push({
        x: originX, y: originY,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        r:  Math.random() * 2.4 + 1,
        life: 1.0,
        hue: [188, 162, 322][Math.floor(Math.random() * 3)],
      });
    }
    // staged pulse trace through the pipeline
    const e = (a, b) => EDGES.find((edge) => edge.a === a && edge.b === b);
    // stage 1: CPU → buffer (4 pulses, fast)
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnPulse(e('cpu', 'buffer'), { speed: 0.018, size: 2.6 }), i * 50);
    }
    // stage 2: buffer → GPU (one fat pulse)
    setTimeout(() => spawnPulse(e('buffer', 'gpu'), { speed: 0.015, size: 3.2 }), 220);
    // stage 3: GPU → buffer (weight push)
    setTimeout(() => spawnPulse(e('gpu', 'buffer'), { speed: 0.015, size: 3.2 }), 480);
    // stage 4: GPU → all platforms (deploy)
    setTimeout(() => {
      spawnPulse(e('gpu', 'cuda'),  { speed: 0.014, size: 2.6 });
      spawnPulse(e('gpu', 'rocm'),  { speed: 0.014, size: 2.6 });
      spawnPulse(e('gpu', 'xpu'),   { speed: 0.014, size: 2.6 });
      spawnPulse(e('gpu', 'mps'),   { speed: 0.014, size: 2.6 });
    }, 540);
    // stage 5: buffer → CPU (weight sync, 3 pulses)
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnPulse(e('buffer', 'cpu'), { speed: 0.016, size: 2.4 }), 700 + i * 70);
    }
  }

  // ---------- HUD logic ----------
  function nearestCluster(sx, sy, yaw, tilt) {
    let bestKey = null, bestD = Infinity;
    for (const key of CKEYS) {
      const p = projCluster(key, yaw, tilt);
      const d = (p.x - sx) * (p.x - sx) + (p.y - sy) * (p.y - sy);
      if (d < bestD) { bestD = d; bestKey = key; }
    }
    const radiusPx = Math.min(W, H) * 0.16;
    return Math.sqrt(bestD) < radiusPx ? bestKey : null;
  }

  let hudJitterSeed = 0;
  function updateHud(sx, sy) {
    if (!hud) return;
    if (sx == null || !isHover) {
      hud.classList.remove('is-visible');
      return;
    }
    const key = nearestCluster(sx, sy, currYaw, currTilt);
    let text;
    if (key) {
      // jitter the fps/sync numbers a little for live feel
      hudJitterSeed = (hudJitterSeed + 1) % 1000;
      const base = CLUSTERS[key].text;
      text = base
        .replace(/fps 67\.8k/, () => 'fps ' + (66 + Math.floor((Math.sin(hudJitterSeed * 0.22) + 1) * 2.5)).toFixed(1) + 'k')
        .replace(/sync 12 ms/, () => 'sync ' + (11 + Math.floor((Math.cos(hudJitterSeed * 0.31) + 1) * 1.5)) + ' ms')
        .replace(/12 ms/,      () => (11 + Math.floor((Math.cos(hudJitterSeed * 0.31) + 1) * 1.5)) + ' ms');
    } else {
      text = 'pipeline · 4 platforms · 14 tasks';
    }
    hud.textContent = text;
    hud.style.transform = `translate(${sx + 16}px, ${sy + 14}px)`;
    hud.classList.add('is-visible');
  }

  // ---------- resize ----------
  function resize() {
    const rect = hero.getBoundingClientRect();
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = rect.width;
    H = rect.height;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
    canvas.width  = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  // ---------- events ----------
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    mouseNX = (sx / rect.width  - 0.5) * 2;
    mouseNY = (sy / rect.height - 0.5) * 2;
    isHover = true;
    updateHud(sx, sy);
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    isHover = false;
    mouseNX = 0; mouseNY = 0;
    updateHud(null);
  });

  hero.addEventListener('click', (e) => {
    // only react to clicks on bare hero, not on links/buttons inside
    if (e.target.closest('a, button')) return;
    const rect = hero.getBoundingClientRect();
    fireMiniRollout(e.clientX - rect.left, e.clientY - rect.top);
  });

  window.addEventListener('resize', resize, { passive: true });

  // ---------- main loop ----------
  let startTs = 0;
  function frame(ts) {
    if (!startTs) startTs = ts;
    const t = (ts - startTs) / 1000;

    // Subtle ambient sway instead of unbounded auto-rotate. Total
    // yaw envelope (sway + mouse) is ~±10°, so the pipeline stays
    // facing the viewer and the HUD nearest-cluster mapping stays
    // intuitive (left = CPU, right = GPU).
    const ambientYaw  = Math.sin(t * 0.30) * 0.10;
    const ambientTilt = Math.sin(t * 0.22) * 0.027;
    tgtYaw  = ambientYaw  + mouseNX * 0.29;
    tgtTilt = 0.30 + ambientTilt + mouseNY * 0.22;

    currYaw  += (tgtYaw  - currYaw)  * 0.05;
    currTilt += (tgtTilt - currTilt) * 0.05;

    clear();
    drawEdges(currYaw, currTilt);
    drawNodes(currYaw, currTilt, t);
    drawPulses(currYaw, currTilt);
    drawBursts();

    maybeSpawnPulses(ts);
    requestAnimationFrame(frame);
  }

  // ---------- boot ----------
  resize();

  if (reducedMotion) {
    // draw a single static frame and stop
    clear();
    drawEdges(currYaw, currTilt);
    drawNodes(currYaw, currTilt, 0);
    return;
  }

  // seed a few pulses so the scene isn't empty on first paint
  for (let i = 0; i < 3; i++) {
    spawnPulse(EDGES[i % EDGES.length], { t: Math.random() });
  }

  requestAnimationFrame(frame);
})();
