/**
 * Step artwork ported verbatim from the original Google Site's canvas
 * animators (process-stage-canvas and session-care-canvas). Same shapes,
 * colours and captions; only the surrounding state handling was adapted.
 *
 * Each function draws one frame: `step` is the active step index and `t`
 * (0–1) is the progress through that step's loop.
 */

export type StepArt = (ctx: CanvasRenderingContext2D, w: number, h: number, step: number, t: number, reduced: boolean) => void;

/** Dark panel colour the original canvases sat on. */
export const ART_BG = '#0F2229';
export const ART_BORDER = '#223B45';

/** Below this canvas width (phones) drawings switch to their compact layout. */
const NARROW = 560;

/**
 * Draws `text` within `maxW` (respecting the current textAlign/fillStyle):
 * first shrinks the font from `size` down to `min`, then word-wraps. Wrapped
 * lines grow upward from `y` (dir 'up', for bottom captions) or downward
 * (dir 'down', for top captions). On wide canvases the text simply fits at
 * `size`, so the desktop drawing is unchanged.
 */
function fitText(
  ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number,
  { size = 13, min = 10, weight = 600, dir = 'up' }: { size?: number; min?: number; weight?: number; dir?: 'up' | 'down' } = {},
) {
  let s = size;
  const setFont = () => { ctx.font = `${weight} ${s}px Inter, sans-serif`; };
  setFont();
  while (s > min && ctx.measureText(text).width > maxW) { s -= 0.5; setFont(); }
  if (ctx.measureText(text).width <= maxW) { ctx.fillText(text, x, y); return; }

  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxW) { lines.push(line); line = word; } else { line = next; }
  }
  if (line) lines.push(line);
  const lh = s * 1.25;
  const startY = dir === 'up' ? y - (lines.length - 1) * lh : y;
  lines.forEach((l, i) => ctx.fillText(l, x, startY + i * lh));
}

/* ─── Hero: H-Coil magnetic pulse & penetration visualizer ─── */
export interface HeroPulse { born: number; duration: number; deep: boolean }

const HERO_TARGETS = [
  { rx: -0.22, ry: 0.34, label: 'Left DLPFC' },
  { rx: 0.22, ry: 0.34, label: 'Right DLPFC' },
  { rx: 0.0, ry: 0.62, label: 'Anterior Cingulate (4.5 cm)' },
  { rx: -0.11, ry: 0.5, label: '' },
  { rx: 0.11, ry: 0.5, label: '' },
];

/** One frame of the hero visualizer. `pulses` are the live (unexpired) waves. */
export function drawHero(
  ctx: CanvasRenderingContext2D, w: number, h: number, now: number,
  deepMode: boolean, pulses: HeroPulse[], reduced: boolean,
) {
  const narrow = w < NARROW;
  // Narrow: shift right and widen a little so the depth scale has room on the left.
  const cx = narrow ? w * 0.56 : w * 0.52;
  const topCorticalY = h * 0.24;
  const brainRx = narrow ? w * 0.33 : Math.min(w * 0.3, 215);
  const brainRy = h * 0.34;
  const brainCy = topCorticalY + brainRy;

  // Depth scale grid lines (0.0 cm to 4.5 cm)
  const depths = [
    { cm: '0.0 cm', y: topCorticalY },
    { cm: '1.5 cm', y: topCorticalY + brainRy * 0.56 },
    { cm: '3.0 cm', y: topCorticalY + brainRy * 1.12 },
    { cm: '4.5 cm', y: topCorticalY + brainRy * 1.68 },
  ];
  ctx.save();
  ctx.strokeStyle = '#223B45';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.font = narrow ? '500 11px Inter, sans-serif' : '500 13px Inter, sans-serif';
  ctx.fillStyle = '#B8C9CE';
  ctx.textAlign = 'left';
  depths.forEach((d) => {
    ctx.beginPath();
    ctx.moveTo(narrow ? 50 : 76, d.y);
    ctx.lineTo(w - (narrow ? 12 : 28), d.y);
    ctx.stroke();
    ctx.fillText(d.cm, narrow ? 10 : 18, d.y + 4);
  });
  ctx.restore();

  // Skull & scalp outer arch
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, brainCy, brainRx + 14, brainRy + 14, 0, Math.PI, 0, false);
  ctx.strokeStyle = '#3B5B66';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Cortical & subcortical cross-section silhouette
  ctx.beginPath();
  ctx.ellipse(cx, brainCy, brainRx, brainRy, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#152E38';
  ctx.fill();
  ctx.strokeStyle = '#33535E';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle cortical gyri fold arcs
  ctx.strokeStyle = '#1E404D';
  ctx.lineWidth = 1.5;
  [-0.55, -0.25, 0.25, 0.55].forEach((offset) => {
    ctx.beginPath();
    ctx.arc(cx + brainRx * offset, topCorticalY + 24, 24, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  });
  ctx.restore();

  // Clip electromagnetic waves inside brain boundary
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, brainCy, brainRx - 1, brainRy - 1, 0, 0, Math.PI * 2);
  ctx.clip();

  // Static baseline envelope
  const baseMaxRx = deepMode ? brainRx * 0.88 : brainRx * 0.34;
  const baseMaxRy = deepMode ? brainRy * 1.48 : brainRy * 0.54;
  const baseGrad = ctx.createRadialGradient(cx, topCorticalY, 8, cx, topCorticalY, Math.max(baseMaxRx, baseMaxRy));
  if (deepMode) {
    baseGrad.addColorStop(0, 'rgba(45, 212, 191, 0.36)');
    baseGrad.addColorStop(0.55, 'rgba(12, 110, 109, 0.20)');
    baseGrad.addColorStop(1, 'rgba(15, 34, 41, 0)');
  } else {
    baseGrad.addColorStop(0, 'rgba(148, 163, 184, 0.35)');
    baseGrad.addColorStop(0.7, 'rgba(100, 116, 139, 0.14)');
    baseGrad.addColorStop(1, 'rgba(15, 34, 41, 0)');
  }
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.ellipse(cx, topCorticalY, baseMaxRx, baseMaxRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expanding concentric magnetic field waves
  let maxActiveProgress = reduced ? 0.72 : 0;
  pulses.forEach((p) => {
    const t = (now - p.born) / p.duration;
    const ease = 1 - Math.pow(1 - t, 2.2);
    if (ease > maxActiveProgress) maxActiveProgress = ease;
    const waveRx = (p.deep ? brainRx * 0.92 : brainRx * 0.35) * ease;
    const waveRy = (p.deep ? brainRy * 1.56 : brainRy * 0.56) * ease;
    const alpha = (1 - t) * 0.75;
    ctx.beginPath();
    ctx.ellipse(cx, topCorticalY, Math.max(4, waveRx), Math.max(4, waveRy), 0, 0, Math.PI);
    ctx.strokeStyle = p.deep ? `rgba(45, 212, 191, ${alpha.toFixed(3)})` : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
    ctx.lineWidth = p.deep ? 2.5 : 2;
    ctx.stroke();
  });
  ctx.restore();

  // Coil / helmet windings on top of skull
  ctx.save();
  if (deepMode) {
    ctx.beginPath();
    ctx.ellipse(cx, brainCy, brainRx + 26, brainRy + 26, 0, Math.PI * 1.04, Math.PI * 1.96, false);
    ctx.strokeStyle = '#0C6E6D';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.stroke();
    [-0.68, -0.36, 0, 0.36, 0.68].forEach((angOffset) => {
      const angle = -Math.PI / 2 + angOffset;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * (brainRx + 26), brainCy + Math.sin(angle) * (brainRy + 26), 5, 0, Math.PI * 2);
      ctx.fillStyle = '#FBBF24';
      ctx.fill();
    });
  } else {
    // Compact Figure-8 twin loop above vertex
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(cx - 26, topCorticalY - 22, 24, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 26, topCorticalY - 22, 24, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Neural pathway nodes & action potential firing
  ctx.save();
  ctx.strokeStyle = deepMode ? 'rgba(94, 234, 212, 0.32)' : 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx + brainRx * -0.22, topCorticalY + brainRy * 0.34);
  ctx.lineTo(cx + brainRx * -0.11, topCorticalY + brainRy * 0.5);
  ctx.lineTo(cx, topCorticalY + brainRy * 0.62);
  ctx.lineTo(cx + brainRx * 0.11, topCorticalY + brainRy * 0.5);
  ctx.lineTo(cx + brainRx * 0.22, topCorticalY + brainRy * 0.34);
  ctx.stroke();

  HERO_TARGETS.forEach((node, idx) => {
    const nx = cx + brainRx * node.rx;
    const ny = topCorticalY + brainRy * node.ry;
    const nodeActive = deepMode && (maxActiveProgress > 0.35 || reduced);

    if (nodeActive) {
      ctx.beginPath();
      ctx.arc(nx, ny, 10, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(nx, ny, node.label ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fillStyle = nodeActive ? '#FBBF24' : '#64748B';
    ctx.fill();

    if (node.label) {
      ctx.fillStyle = nodeActive ? '#F8FAFC' : '#94A3B8';
      if (idx === 2) {
        ctx.textAlign = 'center';
        fitText(ctx, node.label, nx, ny + 20, brainRx * 1.9, { dir: 'down' });
      } else if (narrow) {
        // Left/right DLPFC nodes sit close together: push labels outward so they don't collide.
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = idx === 0 ? 'right' : 'left';
        ctx.fillText(node.label, nx + (idx === 0 ? 6 : -6), ny - 12);
      } else {
        ctx.font = '600 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, nx, ny - 12);
      }
    }
  });

  if (!deepMode) {
    ctx.fillStyle = '#E2E8F0';
    ctx.textAlign = 'center';
    fitText(ctx, 'Superficial focal zone (1.5 cm)', cx, topCorticalY + brainRy * 0.44, brainRx * 1.8, { dir: 'down' });
  }
  ctx.restore();
}

/* ─── How the H-Coil stimulates deep neural pathways (4 stages) ─── */
export const drawProcessStage: StepArt = (ctx, w, h, stage, localT, reduced) => {
  const cx = w * 0.5;
  const cy = h * 0.56;

  if (stage < 3) {
    const headRx = Math.min(w * 0.26, 155);
    const headRy = h * 0.33;

    // Brain silhouette
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, headRx, headRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#152E38';
    ctx.fill();
    ctx.strokeStyle = '#3B5B66';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Skull layer
    ctx.beginPath();
    ctx.ellipse(cx, cy, headRx + 11, headRy + 11, 0, Math.PI * 1.02, Math.PI * 1.98, false);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Acoustic comfort earplug indicators on sides
    [-1, 1].forEach((side) => {
      const ex = cx + side * (headRx + 14);
      const ey = cy + 16;
      ctx.beginPath();
      ctx.roundRect(ex - 6, ey - 10, 12, 20, 5);
      ctx.fillStyle = '#2DD4BF';
      ctx.fill();
    });

    // Stage 1: animated helmet descent & cushion fit
    const helmetLift = stage === 0 ? Math.max(0, 1 - Math.min(1, localT * 2.2)) * 26 : 0;

    ctx.beginPath();
    ctx.ellipse(cx, cy - helmetLift, headRx + 24, headRy + 24, 0, Math.PI * 1.05, Math.PI * 1.95, false);
    ctx.strokeStyle = '#0C6E6D';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Copper H-Coil loops inside helmet
    [-0.62, -0.31, 0, 0.31, 0.62].forEach((offset, idx) => {
      const ang = -Math.PI / 2 + offset;
      const wx = cx + Math.cos(ang) * (headRx + 24);
      const wy = cy - helmetLift + Math.sin(ang) * (headRy + 24);
      const pulseGlow = stage === 1 ? 0.5 + 0.5 * Math.sin(localT * Math.PI * 6 + idx) : 0.2;

      if (stage === 1) {
        ctx.beginPath();
        ctx.arc(wx, wy, 11, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${(pulseGlow * 0.45).toFixed(2)})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(wx, wy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#FBBF24';
      ctx.fill();
    });

    // Stages 2 & 3: magnetic flux waves penetrating skull unimpeded
    if (stage === 1 || stage === 2) {
      const topY = cy - headRy;
      for (let k = 0; k < 3; k++) {
        const phase = (localT * 1.8 + k * 0.33) % 1;
        const rx = headRx * 0.86 * phase;
        const ry = headRy * 1.38 * phase;
        const alpha = (1 - phase) * 0.72;
        ctx.beginPath();
        ctx.ellipse(cx, topY, Math.max(4, rx), Math.max(4, ry), 0, 0, Math.PI);
        ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
    }

    // Stage 3: deep depolarization & cascading action potentials
    const circuitNodes = [
      { x: cx - headRx * 0.35, y: cy - headRy * 0.22 },
      { x: cx - headRx * 0.16, y: cy + headRy * 0.05 },
      { x: cx, y: cy + headRy * 0.24 },
      { x: cx + headRx * 0.16, y: cy + headRy * 0.05 },
      { x: cx + headRx * 0.35, y: cy - headRy * 0.22 },
    ];

    ctx.strokeStyle = stage === 2 ? 'rgba(94, 234, 212, 0.5)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    circuitNodes.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();

    circuitNodes.forEach((pt, i) => {
      const active = stage === 2;
      const spark = active ? 0.5 + 0.5 * Math.sin(localT * Math.PI * 8 - i) : 0;
      if (active) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 9 + spark * 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.24)';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = active ? '#FBBF24' : '#64748B';
      ctx.fill();
    });

    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#E2EFEF';
    ctx.textAlign = 'center';
    const captions = [
      'Cushioned H-Coil helmet and acoustic earplugs in position',
      '1.5 Tesla magnetic pulses pass cleanly through skull bone',
      'Induced micro-currents depolarize deep target neurons (4.5 cm)',
    ];
    fitText(ctx, captions[stage], cx, h - 22, w - 24);
    ctx.restore();
    return;
  }

  // Stage 4: multi-week synaptic plasticity progression (Weeks 1 to 4)
  ctx.save();
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  const progression = reduced ? 1 : Math.min(1, localT * 1.25);
  const padX = w * 0.14;
  const spanW = w - padX * 2;
  const midY = h * 0.48;

  // Timeline axis
  ctx.strokeStyle = '#223B45';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, h - 54);
  ctx.lineTo(w - padX, h - 54);
  ctx.stroke();

  weeks.forEach((wk, idx) => {
    const x = padX + (spanW / 3) * idx;
    const threshold = idx / 3;
    const strength = Math.max(0.25, Math.min(1, (progression - threshold * 0.65) * 1.8));

    // Synaptic cluster growing denser from Week 1 to Week 4
    const branches = 3 + idx * 2;
    for (let b = 0; b < branches; b++) {
      const angle = (b / branches) * Math.PI * 2 + idx * 0.3;
      // Clusters sit closer together on narrow canvases, so shrink their reach there.
      const len = (22 + idx * 9) * strength * Math.max(0.6, Math.min(1, w / NARROW));
      const tx = x + Math.cos(angle) * len;
      const ty = midY + Math.sin(angle) * len;

      ctx.beginPath();
      ctx.moveTo(x, midY);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = strength > 0.65 ? 'rgba(45, 212, 191, 0.75)' : 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.5 + strength * 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(tx, ty, 3, 0, Math.PI * 2);
      ctx.fillStyle = strength > 0.65 ? '#FBBF24' : '#64748B';
      ctx.fill();
    }

    // Central soma node
    ctx.beginPath();
    ctx.arc(x, midY, 8 + idx * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = strength > 0.65 ? '#0C6E6D' : '#1E3A44';
    ctx.fill();
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Week marker & label
    ctx.beginPath();
    ctx.arc(x, h - 54, 5, 0, Math.PI * 2);
    ctx.fillStyle = strength > 0.65 ? '#2DD4BF' : '#475569';
    ctx.fill();

    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#E2EFEF';
    ctx.textAlign = 'center';
    ctx.fillText(wk, x, h - 28);
  });

  ctx.font = '600 13px Inter, sans-serif';
  ctx.fillStyle = '#B8C9CE';
  ctx.textAlign = 'center';
  fitText(ctx, 'Progressive dendritic strengthening and restored network connectivity across sessions', cx, 34, w - 24, { dir: 'down' });
  ctx.restore();
};

/* ─── What to do before, during, and after your session (3 phases) ─── */
export const drawCarePhase: StepArt = (ctx, w, h, phase, localT, reduced) => {
  const cx = w * 0.5;
  const cy = h * 0.48;

  ctx.save();
  // Subtle architectural grid frame
  ctx.strokeStyle = '#1B343E';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < w; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 24);
    ctx.lineTo(gx, h - 52);
    ctx.stroke();
  }

  if (phase === 0) {
    // Before: metal-free head check, glasses/jewellery cleared, earplugs ready
    const narrow = w < NARROW;
    const headR = narrow ? w * 0.13 : Math.min(w * 0.16, 62);
    const badgeR = narrow ? 23 : 28;
    const scanProgress = Math.min(1, localT * 1.45);

    // Head & shoulders silhouette
    ctx.beginPath();
    ctx.arc(cx, cy - 18, headR, 0, Math.PI * 2);
    ctx.fillStyle = '#16303A';
    ctx.fill();
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy + headR + 48, headR * 1.45, Math.PI * 1.12, Math.PI * 1.88, false);
    ctx.strokeStyle = '#3B5B66';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sweeping clearance scan line
    const scanY = cy - 18 - headR - 10 + scanProgress * (headR * 2 + 24);
    ctx.beginPath();
    ctx.moveTo(cx - headR - 36, scanY);
    ctx.lineTo(cx + headR + 36, scanY);
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Narrow: badges hug the head instead of clamping onto it.
    const leftX = narrow ? cx - headR - badgeR - 14 : Math.max(78, cx - headR - 86);
    const rightX = narrow ? cx + headR + badgeR + 14 : Math.min(w - 78, cx + headR + 86);
    const badgeLabelW = badgeR * 2 + 34;

    // Left node: metal-free badge
    ctx.beginPath();
    ctx.arc(leftX, cy - 18, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = '#152E38';
    ctx.fill();
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Eyeglasses icon with diagonal clear slash
    ctx.strokeStyle = '#E2EFEF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(leftX - 8, cy - 18, 6, 0, Math.PI * 2);
    ctx.arc(leftX + 8, cy - 18, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(leftX - 16, cy - 32);
    ctx.lineTo(leftX + 16, cy - 4);
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#E2EFEF';
    ctx.textAlign = 'center';
    fitText(ctx, 'Metal-free', leftX, cy + 28, badgeLabelW, { dir: 'down' });

    // Right node: 15 min arrival clock
    ctx.beginPath();
    ctx.arc(rightX, cy - 18, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = '#152E38';
    ctx.fill();
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightX, cy - 18);
    ctx.lineTo(rightX, cy - 31);
    ctx.moveTo(rightX, cy - 18);
    ctx.lineTo(rightX + 11, cy - 18);
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#E2EFEF';
    fitText(ctx, '15 min early', rightX, cy + 28, badgeLabelW, { dir: 'down' });

    ctx.fillStyle = '#B8C9CE';
    fitText(ctx, 'Glasses, hairpins, and electronics removed; earplugs ready', cx, h - 22, w - 24);
  } else if (phase === 1) {
    // During: awake in cushioned chair, H-Coil helmet, rhythmic tapping waves, 20-min timer
    const headR = Math.min(w * 0.15, 58);

    // Reclined ergonomic chair backrest
    ctx.beginPath();
    ctx.roundRect(cx - headR - 36, cy - headR - 14, headR * 2 + 72, headR * 2 + 68, 18);
    ctx.fillStyle = '#132A33';
    ctx.fill();
    ctx.strokeStyle = '#294854';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Awake patient head
    ctx.beginPath();
    ctx.arc(cx, cy + 4, headR, 0, Math.PI * 2);
    ctx.fillStyle = '#1A3945';
    ctx.fill();
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Acoustic earplugs
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.roundRect(cx + side * (headR + 3) - 4, cy + 2, 8, 16, 4);
      ctx.fillStyle = '#2DD4BF';
      ctx.fill();
    });

    // Cushioned H-Coil helmet arc
    ctx.beginPath();
    ctx.arc(cx, cy + 4, headR + 16, Math.PI * 1.08, Math.PI * 1.92, false);
    ctx.strokeStyle = '#0C6E6D';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Rhythmic magnetic pulse waves
    for (let i = 0; i < 3; i++) {
      const pT = (localT * 2.2 + i * 0.33) % 1;
      const waveR = 14 + pT * (headR * 1.25);
      const alpha = (1 - pT) * 0.78;
      ctx.beginPath();
      ctx.arc(cx, cy - headR + 6, waveR, 0.12 * Math.PI, 0.88 * Math.PI, false);
      ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    const elapsedMins = Math.min(20, Math.max(1, Math.round(localT * 20)));
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#FBBF24';
    ctx.textAlign = 'center';
    fitText(ctx, `Awake outpatient session: ${elapsedMins} / 20 min`, cx, 36, w - 24, { dir: 'down' });

    ctx.fillStyle = '#B8C9CE';
    fitText(ctx, 'No anesthesia; rhythmic scalp tapping with clinician nearby', cx, h - 22, w - 24);
  } else {
    // After: zero downtime & 20–30 session progress curve
    const padX = Math.max(54, w * 0.14);
    const graphW = w - padX * 2;
    const baseLineY = cy + 46;
    const topLineY = cy - 48;
    const drawFrac = reduced ? 1 : Math.min(1, localT * 1.3);

    ctx.strokeStyle = '#294854';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, baseLineY);
    ctx.lineTo(w - padX, baseLineY);
    ctx.stroke();

    // Rising mood, sleep & focus trajectory across 30 sessions
    ctx.beginPath();
    const steps = 36;
    for (let s = 0; s <= steps; s++) {
      const frac = (s / steps) * drawFrac;
      const px = padX + graphW * frac;
      const ease = 1 - Math.pow(1 - frac, 1.8);
      const py = baseLineY - ease * (baseLineY - topLineY);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#2DD4BF';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    [
      { f: 0.0, label: 'Session 1' },
      { f: 0.5, label: 'Session 15' },
      { f: 1.0, label: 'Session 30' },
    ].forEach((m) => {
      const mx = padX + graphW * m.f;
      const mEase = 1 - Math.pow(1 - m.f, 1.8);
      const my = baseLineY - mEase * (baseLineY - topLineY);
      const reached = drawFrac >= m.f - 0.02;

      ctx.beginPath();
      ctx.arc(mx, my, 6, 0, Math.PI * 2);
      ctx.fillStyle = reached ? '#FBBF24' : '#3B5B66';
      ctx.fill();

      ctx.font = '600 13px Inter, sans-serif';
      ctx.fillStyle = '#E2EFEF';
      ctx.textAlign = 'center';
      ctx.fillText(m.label, mx, baseLineY + 24);
    });

    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#5EEAD4';
    ctx.textAlign = 'center';
    fitText(ctx, '0 min recovery downtime: drive, work, or study immediately', cx, 36, w - 24, { dir: 'down' });

    ctx.fillStyle = '#B8C9CE';
    fitText(ctx, 'Track daily mood, sleep, and focus across your Pokhara course', cx, h - 22, w - 24);
  }

  ctx.restore();
};
