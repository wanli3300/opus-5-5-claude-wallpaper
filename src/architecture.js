// Swiss International x Musica Viva x Constructivist Background Architecture
// Ported verbatim from approved foundation v20 with native 3440x1440 (21:9) full-bleed expansion.

function drawSwissModularGrid(ctx, L, pal) {
  const { W, H, S, gridStepX, gridStepY, gridX0 } = L;

  // Pure archival paper / deep wine-velvet backdrop
  ctx.fillStyle = pal.paper;
  ctx.fillRect(0, 0, W, H);

  // Primary modular Swiss grid spanning full width
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = Math.max(1, 0.85 * S);
  ctx.beginPath();
  for (let x = gridX0; x < W - 36 * S; x += gridStepX) {
    const rx = Math.round(x) + 0.5;
    ctx.moveTo(rx, 0);
    ctx.lineTo(rx, H);
  }
  for (let y = 90 * S; y < H; y += gridStepY) {
    const ry = Math.round(y) + 0.5;
    ctx.moveTo(0, ry);
    ctx.lineTo(W, ry);
  }
  ctx.stroke();

  // Secondary half-grid subdivisions
  ctx.strokeStyle = pal.gridSub;
  ctx.lineWidth = 0.75 * S;
  ctx.beginPath();
  for (let x = gridX0 + gridStepX * 0.5; x < W - 36 * S; x += gridStepX) {
    const rx = Math.round(x) + 0.5;
    ctx.moveTo(rx, 0);
    ctx.lineTo(rx, H);
  }
  for (let y = gridStepY; y < H; y += gridStepY) {
    const ry = Math.round(y) + 0.5;
    ctx.moveTo(0, ry);
    ctx.lineTo(W, ry);
  }
  ctx.stroke();

  // Registration crosses across the entire modular field
  const cr = 6 * S;
  ctx.strokeStyle = pal.cross;
  ctx.lineWidth = 1.15 * S;
  ctx.beginPath();
  for (let x = gridX0 + gridStepX; x < W - 120 * S; x += gridStepX * 2) {
    for (let y = 270 * S; y < H - 120 * S; y += gridStepY * 2) {
      ctx.moveTo(x - cr, y); ctx.lineTo(x + cr, y);
      ctx.moveTo(x, y - cr); ctx.lineTo(x, y + cr);
    }
  }
  ctx.stroke();
}

function drawSwissGridAccents(ctx, L, pal, beat, audio) {
  const { W, S, sh, u, sw, lx, rxEdge, colW, gridStepX, gridX0, hx, hy } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  ctx.save();

  // 1. Crisp grid-column numeral indices along top margin (stop cleanly before top-right header)
  ctx.fillStyle = pal.slate;
  ctx.globalAlpha = 0.52;
  ctx.font = `700 ${9 * S}px ${COND}`;
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  const maxColX = lx - 48 * S;
  let colIdx = 1;
  for (let gx = gridX0; gx < maxColX; gx += gridStepX) {
    const label = colIdx < 10 ? "0" + colIdx : String(colIdx);
    ctx.fillText(label, gx + 6 * S, 14 * S);
    ctx.fillRect(gx, 0, Math.max(1, 0.9 * S), 22 * S);
    colIdx++;
  }
  ctx.globalAlpha = 1;

  // 2. Top-center architectural imprint block (sits in the open gallery above the split wedge)
  const labX = hx(968) + u * 60 * S;
  ctx.fillStyle = pal.inkSoft;
  ctx.font = `700 ${10 * S}px ${FONT}`;
  ctx.textBaseline = "top";
  drawTracked(ctx, "ANTHROPIC  RESEARCH", labX, 44 * S, 1.8 * S);
  ctx.fillStyle = pal.slate;
  ctx.font = `600 ${9 * S}px ${COND}`;
  drawTracked(ctx, "3:4:5  AXIS  ·  53.13°  ·  690 MM SCALE", labX, 60 * S, 1.15 * S);
  ctx.fillStyle = midTone;
  ctx.fillRect(labX, 76 * S, 48 * S, 2.5 * S);
  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(labX + 52 * S, 76 * S, 16 * S, 2.5 * S);

  // 3. Upper-left 5x5 Swiss proportional dot matrix beside the Doric spine
  ctx.fillStyle = midTone;
  ctx.globalAlpha = 0.28;
  const dotX0 = sw + 44 * S;
  const dotY0 = 42 * S;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const rad = (r === 2 && c === 2 ? 2.6 : 1.35) * S;
      ctx.beginPath();
      ctx.arc(dotX0 + c * 14 * S, dotY0 + r * 14 * S, rad, 0, TAU);
      ctx.fill();
    }
  }

  // 4. Crisp registration target dot left of bottom editorial footer
  const regX = lx - 47 * S;
  const regY = 900 * S;
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = pal.sparkA;
  ctx.beginPath();
  ctx.arc(regX, regY, 3.2 * S, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 1.0 * S;
  ctx.beginPath();
  ctx.arc(regX, regY, 9 * S, 0, TAU);
  ctx.stroke();

  ctx.restore();
}

function drawWatermarks(ctx, L, pal, wmX = 0) {
  const { W, S, u, hx } = L;

  // Monumental hollow watermark spanning airy upper center-right gallery + whisper italic serif "opus"
  // Pure horizontal opposite drift (zero vertical shift — exact Argon L533-535!)
  ctx.save();
  ctx.lineWidth = 2.2 * S;
  ctx.strokeStyle = pal.watermark;
  ctx.font = `900 ${(280 + u * 45) * S}px ${COND}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "right";
  ctx.strokeText("CLAUDE", W - 52 * S + wmX, 196 * S);

  if (u > 0.35) {
    // Whisper lower counterweight in the open center-right breathing corridor (opposite horizontal drift, matches Argon L535!)
    ctx.globalAlpha = 0.65 * smoothstep(0.35, 0.9, u);
    ctx.textAlign = "left";
    ctx.font = `900 ${210 * S}px ${COND}`;
    ctx.strokeText("CONCERTO", hx(1120) - wmX, 905 * S);
    ctx.globalAlpha = 1;
  }

  ctx.font = `italic 400 ${(132 + u * 24) * S}px ${SERIF}`;
  ctx.textAlign = "left";
  ctx.fillStyle = pal.whisper;
  ctx.fillText("arco", hx(1196) + wmX * 0.45, 132 * S);
  ctx.restore();
}

function drawVaultArches(ctx, L, pal, beat) {
  const { H, S, sh, u, hx } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;

  // Concert-hall concentric vault arch ribs (span gracefully into 21:9 left gallery!)
  ctx.save();
  const vcx = hx(690);
  const vcy = H + 16 * S;
  const radii = u > 0.25 ? [680, 825, 970, 1140] : [680, 825, 970];
  radii.forEach((r0, idx) => {
    const r = r0 * sh + beat * (idx === 1 ? 6 : 2) * S;
    ctx.strokeStyle = idx === 1 ? midTone : pal.ink;
    ctx.globalAlpha = idx === 1
      ? (pal.isDark ? 0.25 : 0.16)
      : idx === 3
        ? (pal.isDark ? 0.08 : 0.045)
        : (pal.isDark ? 0.12 : 0.075);
    ctx.lineWidth = (idx === 1 ? 2.4 : 1.15) * S;
    ctx.beginPath();
    ctx.arc(vcx, vcy, r, Math.PI * 1.04, Math.PI * 1.98);
    ctx.stroke();
  });
  ctx.strokeStyle = midTone;
  ctx.globalAlpha = pal.isDark ? 0.22 : 0.15;
  ctx.lineWidth = 1.3 * S;
  const ticks = 28;
  for (let i = 0; i <= ticks; i++) {
    const a = Math.PI * (1.08 + (i / ticks) * 0.88);
    ctx.beginPath();
    ctx.moveTo(vcx + Math.cos(a) * 812 * sh, vcy + Math.sin(a) * 812 * sh);
    ctx.lineTo(vcx + Math.cos(a) * 838 * sh, vcy + Math.sin(a) * 838 * sh);
    ctx.stroke();
  }
  ctx.restore();
}

// Authentic Josef Müller-Brockmann "Musica Viva" stepped concentric arc astrolabe
function drawSwissAstrolabe(ctx, L, sym, beat, audio, pal) {
  const { astroX, astroY, sh, u } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const slowRot = sym.slowRot;
  const mix = audio ? audio.activeMix : 0;
  const sub = audio ? audio.subBass * mix : 0;
  const bas = audio ? audio.bass * mix : 0;
  const mid = audio ? audio.mid * mix : 0;
  const treb = audio ? audio.treble * mix : 0;
  const audioPush = bas * 26 + (audio ? audio.bassPulse * mix * 14 : 0);
  const bShift = beat * 0.065 + sub * 0.14;

  ctx.save();
  ctx.translate(astroX, astroY);
  ctx.scale(sh, sh);

  // LIVE POLAR HARMONIC CROWN (Argon-inspired 72-ray radial spectrum + polar wave envelope around r=404!)
  // Smoothly blooms from 0 when music wakes -> silent/static poster stays 100% pure classic v8!
  if (audio && mix > 0.015) {
    const crownBase = 404 + audioPush * 0.25;
    const rays = 72;
    const crownCols = [pal.sparkA, pal.sparkB, pal.gold, midTone];
    ctx.save();
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * TAU - Math.PI * 0.5;
      const mirror = i < rays * 0.5 ? i : rays - 1 - i;
      const binIdx = Math.min(60, Math.floor((mirror / (rays * 0.5)) * 56));
      const val = audio.bins64[binIdx];
      const len = (5 + val * 118) * mix;
      ctx.strokeStyle = crownCols[i % 4];
      ctx.globalAlpha = (0.24 + clamp(val * 1.45, 0, 1) * 0.68) * mix;
      ctx.lineWidth = i % 3 === 0 ? 3.2 : 1.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * crownBase, Math.sin(a) * crownBase);
      ctx.lineTo(Math.cos(a) * (crownBase + len), Math.sin(a) * (crownBase + len));
      ctx.stroke();
    }

    // Continuous smooth polar harmonic envelope ring
    ctx.strokeStyle = pal.sparkA;
    ctx.globalAlpha = (0.58 + bas * 0.34) * mix;
    ctx.lineWidth = 1.9 + bas * 2.4;
    ctx.beginPath();
    const pts = 128;
    for (let i = 0; i <= pts; i++) {
      const k = i % pts;
      const mirrorBin = k < 64 ? k : 127 - k;
      const bi = Math.min(60, Math.floor((mirrorBin / 63) * 56));
      const a = (k / pts) * TAU - Math.PI * 0.5;
      const ripple = Math.sin(a * 6 + audio.wavePhase * 0.6) * 3.5 * mix;
      const rr = crownBase + 8 + audio.bins64[bi] * 124 * mix + ripple;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  // Fibonacci outer ratio circles (+ extra outer faint ring on 21:9 ultrawide)
  ctx.strokeStyle = pal.inkHair;
  ctx.lineWidth = 1.0;
  const circles = u > 0.25 ? [236, 290, 356, 468, 536, 618] : [236, 290, 356, 468, 536];
  for (const r of circles) {
    ctx.beginPath();
    ctx.arc(0, 0, r + audioPush * 0.16, 0, TAU);
    ctx.stroke();
  }

  // Subtle ultrawide outer left counterpoint arc cluster (r = 536..548)
  if (u > 0.25) {
    const rU = slowRot;
    const f = smoothstep(0.25, 0.85, u);
    drawArcBlock(ctx, 0, 0, 536, 548 + sub * 18, 2.52 + rU, 2.86 + rU + bShift * 0.5, midTone, 0.42 * f);
    drawArcBlock(ctx, 0, 0, 536, 544 + mid * 14, 2.91 + rU, 3.06 + rU, pal.sparkA, 0.56 * f);
    drawArcBlock(ctx, 0, 0, 536, 542 + treb * 12, 3.11 + rU, 3.20 + rU, pal.gold, 0.64 * f);
  }

  // Ring A (r = 468..490, exact integer rotation for seamless loop)
  const rA = slowRot;
  drawArcBlock(ctx, 0, 0, 468, 488 + treb * 24, -1.24 + rA, -0.96 + rA + bShift, midTone, 0.85);
  drawArcBlock(ctx, 0, 0, 468, 482 + treb * 20, -0.90 + rA, -0.74 + rA,          pal.sparkA, 0.90);
  drawArcBlock(ctx, 0, 0, 468, 476 + treb * 16, -0.68 + rA, -0.58 + rA,          pal.gold, 0.92);
  drawArcBlock(ctx, 0, 0, 468, 484 + sub * 22,   1.66 + rA,  1.98 + rA + bShift, pal.ink, pal.isDark ? 0.45 : 0.22);
  drawArcBlock(ctx, 0, 0, 468, 478 + mid * 18,   2.04 + rA,  2.18 + rA,          pal.sparkB, 0.72);

  // Ring B (r = 434..452)
  const rB = -slowRot;
  drawArcBlock(ctx, 0, 0, 434, 452 + mid * 22, -0.78 + rB, -0.34 + rB + bShift, pal.ink, pal.isDark ? 0.55 : 0.86);
  drawArcBlock(ctx, 0, 0, 434, 446 + mid * 18, -0.27 + rB, -0.06 + rB,          pal.sparkB, 0.88);
  drawArcBlock(ctx, 0, 0, 434, 442 + mid * 14,  0.00 + rB,  0.10 + rB,          pal.sparkA, 0.92);
  drawArcBlock(ctx, 0, 0, 434, 448 + sub * 20,  2.42 + rB,  2.88 + rB,          midTone, 0.52);
  drawArcBlock(ctx, 0, 0, 434, 442 + sub * 16,  2.95 + rB,  3.12 + rB,          pal.gold, 0.82);

  // Ring C (r = 356..374, 5/4 triplet + duplet progression)
  const rC = slowRot * 2;
  const deg = Math.PI / 180;
  const segsC = [
    [-64, -46, pal.sparkA, 16, 0.92],
    [-41, -28, pal.gold,   12, 0.88],
    [-23, -15, midTone,     9, 0.82],
    [  8,  34, midTone,    14, 0.74],
    [ 39,  52, pal.sparkB, 10, 0.86],
    [102, 134, midTone,    15, 0.65],
    [139, 154, pal.sparkA, 10, 0.82],
    [192, 218, pal.ink,    12, pal.isDark ? 0.42 : 0.25],
  ];
  for (let i = 0; i < segsC.length; i++) {
    const [a0, a1, col, th, al] = segsC[i];
    const extraTh = beat * 6.0 + (audio ? audio.bands5[i % 5] * mix * 24.0 : 0);
    drawArcBlock(ctx, 0, 0, 356, 356 + th + extraTh, a0 * deg + rC, a1 * deg + rC, col, al);
  }

  // Ring D (r = 258..272, calm inner counterpoint)
  const rD = -slowRot * 2;
  drawArcBlock(ctx, 0, 0, 258, 270, -1.05 + rD, -0.35 + rD, midTone, 0.26);
  drawArcBlock(ctx, 0, 0, 258, 265, -0.25 + rD,  0.18 + rD, pal.sparkB, 0.30);
  drawArcBlock(ctx, 0, 0, 258, 270,  1.80 + rD,  2.55 + rD, midTone, 0.24);
  drawArcBlock(ctx, 0, 0, 258, 265,  2.65 + rD,  3.02 + rD, pal.gold, 0.32);

  // Subtle orthogonal Swiss construction axes
  const axisR = u > 0.25 ? 618 : 536;
  ctx.strokeStyle = pal.inkHair;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-axisR, 0); ctx.lineTo(axisR, 0);
  ctx.moveTo(0, -axisR); ctx.lineTo(0, axisR);
  ctx.stroke();

  // Circle of Fifths core ring
  ctx.strokeStyle = pal.astroCore;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 404, 0, TAU);
  ctx.stroke();

  const fifths = ["C", "G", "D", "A", "E", "B", "F♯", "D♭", "A♭", "E♭", "B♭", "F"];
  ctx.font = `700 12px ${COND}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI * 0.5 + slowRot;
    ctx.strokeStyle = i % 3 === 0 ? pal.sparkA : midTone;
    ctx.lineWidth = i % 3 === 0 ? 2.8 : 1.6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 384, Math.sin(a) * 384);
    ctx.lineTo(Math.cos(a) * 404, Math.sin(a) * 404);
    ctx.stroke();
    ctx.fillStyle = i % 3 === 0 ? pal.sparkA : pal.slate;
    ctx.fillText(fifths[i], Math.cos(a) * 420, Math.sin(a) * 420);
  }

  // Dashed mid-ring (integer 2x rotation for exact seamless loop)
  ctx.strokeStyle = midTone;
  ctx.lineWidth = 11;
  ctx.setLineDash([74, 44, 22, 42]);
  ctx.beginPath();
  ctx.arc(0, 0, 322, -slowRot * 2, TAU - slowRot * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

function drawConstructivistBeams(ctx, L, pal) {
  const { bowX, bowY, bowRad, sRad, sh } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;

  // Counter-diagonal ↗ bow-axis guide hairlines sweeping into the right editorial column
  drawAlignedBeam(ctx, bowX, bowY, bowRad, -14 * sh, 2.0 * sh, 1200 * sh, 1800 * sh, midTone, pal.isDark ? 0.36 : 0.24);
  drawAlignedBeam(ctx, bowX, bowY, bowRad,  20 * sh, 1.2 * sh, 1000 * sh, 1720 * sh, pal.sparkA, pal.isDark ? 0.36 : 0.26);

  // Exact locked 53.13° (3:4:5) ↘ Constructivist beams
  // Extra clean inner corridor around the 4 parallel cello strings (left beams +16 offset on 21:9)
  // so 4 parallel strings stay in crisp open paper and NEVER collide with colored beams even at parallax=2.0!
  const bLen = 1520 * sh;
  const padL = L.u * 18;
  const padR = L.u * 8;
  drawAlignedBeam(ctx, bowX, bowY, sRad, (-112 - padR) * sh, 54 * sh, bLen, bLen, pal.beamDark, 0.94);
  if (pal.isDark) {
    drawAlignedBeam(ctx, bowX, bowY, sRad, (-112 - padR) * sh, 2.2 * sh, bLen, bLen, pal.anchorBright, 0.52);
    drawAlignedBeam(ctx, bowX, bowY, sRad, ( -60 - padR) * sh, 2.2 * sh, bLen, bLen, pal.gold, 0.48);
  }
  drawAlignedBeam(ctx, bowX, bowY, sRad, (-140 - padR) * sh, 18 * sh, bLen, bLen, pal.sparkB, 0.88);
  drawAlignedBeam(ctx, bowX, bowY, sRad, (  58 + padL) * sh, 34 * sh, bLen, bLen, pal.anchor, 0.86);
  drawAlignedBeam(ctx, bowX, bowY, sRad, (  44 + padL) * sh,  8 * sh, bLen, bLen, pal.sparkA, 0.90);

  // Crisp Swiss parallel optical rhythm hairlines
  drawAlignedBeam(ctx, bowX, bowY, sRad, (-158 - padR) * sh, 2.5 * sh, bLen, bLen, pal.gold, 0.88);
  drawAlignedBeam(ctx, bowX, bowY, sRad, (-172 - padR) * sh, 1.0 * sh, bLen, bLen, pal.ink, pal.isDark ? 0.28 : 0.22);
  drawAlignedBeam(ctx, bowX, bowY, sRad, ( 102 + padL) * sh, 2.0 * sh, bLen, bLen, pal.ink, pal.isDark ? 0.26 : 0.20);
  drawAlignedBeam(ctx, bowX, bowY, sRad, ( 112 + padL) * sh, 1.0 * sh, bLen, bLen, midTone, 0.42);
}

function drawResonatorDisk(ctx, L, beat, audio, pal) {
  const { sRad, sh, diskX, diskY, diskR } = L;
  const mix = audio ? audio.activeMix : 0;
  const bassBoost = audio ? audio.bass * mix : 0;
  const midBoost = audio ? audio.mid * mix : 0;
  const trebBoost = audio ? audio.treble * mix : 0;
  const pulseBoost = audio ? audio.bassPulse * mix : 0;

  // Expanding concentric bass shockwave ripples (Argon L743-753!)
  if (audio && audio.diskRipples && audio.diskRipples.length > 0 && mix > 0.02) {
    const rCols = [pal.sparkA, pal.sparkB, pal.gold];
    ctx.save();
    for (let i = 0; i < audio.diskRipples.length; i++) {
      const rp = audio.diskRipples[i];
      ctx.strokeStyle = rCols[rp.colorIdx % 3];
      ctx.globalAlpha = clamp(rp.alpha * mix, 0, 0.85);
      ctx.lineWidth = (2.6 * clamp(rp.alpha + 0.25, 0.3, 1.1)) * sh;
      ctx.beginPath();
      ctx.arc(diskX, diskY, rp.r * sh, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Sliced sound-hole resonator disk — dead-calm in silence; kicks smoothly only on real music or user pluck!
  const diskBeat = mix > 0.01 ? beat * mix : Math.max(0, beat - 0.08);
  const dr = diskR + (diskBeat * 10 + bassBoost * 24 + pulseBoost * 12) * sh;
  ctx.fillStyle = pal.anchor;
  ctx.beginPath();
  ctx.arc(diskX, diskY, dr, 0, TAU);
  ctx.fill();

  ctx.fillStyle = pal.anchorDeep;
  ctx.beginPath();
  ctx.moveTo(diskX, diskY);
  ctx.arc(diskX, diskY, dr, sRad + 0.1, sRad + Math.PI * 0.85);
  ctx.closePath();
  ctx.fill();

  drawArcBlock(ctx, diskX, diskY, dr + 8 * sh, dr + (15 + midBoost * 10) * sh, sRad + Math.PI * 0.22, sRad + Math.PI * 0.72 + midBoost * 0.28, pal.ink, pal.isDark ? 0.55 : 0.82);
  ctx.strokeStyle = pal.paper;
  ctx.globalAlpha = 0.26 + pulseBoost * 0.28;
  ctx.lineWidth = (1.2 + pulseBoost * 1.4) * sh;
  ctx.beginPath();
  ctx.arc(diskX, diskY, dr * 0.48, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.translate(diskX, diskY);
  ctx.rotate(sRad);
  ctx.fillStyle = pal.paper;
  ctx.fillRect(-dr * 0.62, -2.2 * sh, dr * 1.24, 4.4 * sh);
  ctx.beginPath();
  ctx.arc(-dr * 0.62, 0, 7 * sh, 0, TAU);
  ctx.arc(dr * 0.62, 0, 7 * sh, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = (3 + trebBoost * 2.5) * sh;
  ctx.beginPath();
  ctx.arc(diskX, diskY, dr * 0.76, -Math.PI * 0.48, Math.PI * 0.15 + trebBoost * 0.35);
  ctx.stroke();

  ctx.strokeStyle = pal.sparkB;
  ctx.lineWidth = (4.8 + midBoost * 3.0) * sh;
  ctx.beginPath();
  ctx.arc(diskX + 10 * sh, diskY - 6 * sh, dr + (18 + diskBeat * 10 + bassBoost * 18) * sh, -Math.PI * 0.44, Math.PI * 0.32 + midBoost * 0.38);
  ctx.stroke();

  ctx.strokeStyle = pal.sparkA;
  ctx.lineWidth = (3.8 + trebBoost * 2.8) * sh;
  ctx.beginPath();
  ctx.arc(diskX - 8 * sh, diskY + 6 * sh, dr + (34 + diskBeat * 14 + bassBoost * 26) * sh, -Math.PI * 0.38, -Math.PI * 0.02 + trebBoost * 0.45);
  ctx.stroke();
}

function drawUpperSplitWedge(ctx, L, pal, driftY = 0) {
  const { sh, hx, hy } = L;
  // Upper-center TRUE open split Constructivist wedge (2 separate polygon shards, exact 53.13° slope!)
  // Zero mouse parallax (matches Argon L767-768) — subtle vertical breathing only!
  const wx = hx(1148) + L.u * 130 * L.S;
  const wy = Math.max(112 * L.S, hy(118)) + driftY;
  const xL = wx - 144 * sh;
  const xR = wx + 36 * sh;
  const gapL = wx - 68 * sh;
  const gapR = wx - 36 * sh;
  const hypY = (x) => wy + (x - xL) * (4 / 3);

  ctx.fillStyle = pal.anchor;
  ctx.beginPath();
  ctx.moveTo(xL, wy);
  ctx.lineTo(gapL, wy);
  ctx.lineTo(gapL, hypY(gapL));
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(gapR, wy);
  ctx.lineTo(xR, wy);
  ctx.lineTo(xR, hypY(xR) - 24 * sh);
  ctx.lineTo(gapR, hypY(gapR));
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(xL - 36 * sh, wy + 44 * sh, gapL - (xL - 36 * sh), 3.0 * sh);
  ctx.fillRect(gapR, wy + 44 * sh, (wx + 148 * sh) - gapR, 3.0 * sh);

  ctx.beginPath();
  ctx.moveTo(xR + 20 * sh, wy + 158 * sh);
  ctx.lineTo(xR + 20 * sh, wy + 230 * sh);
  ctx.lineTo(xR - 34 * sh, wy + 230 * sh);
  ctx.closePath();
  ctx.fill();
}

// Left-wing Fluted Doric Spine pinned flush to x = 0 (exact 53.13° top chamfer & lower dark wedge)
function drawLeftDoricSpine(ctx, L, sym, pal, audio, beat = 0) {
  const { H, S, sw } = L;
  const mix = audio ? audio.activeMix : 0;
  const chY = 128 * S;
  const chTopX = sw - chY * CFG.stringSlopeDXDY;
  const midY = 456 * S;
  const botY = 596 * S;

  ctx.fillStyle = pal.anchor;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(chTopX, 0);
  ctx.lineTo(sw, chY);
  ctx.lineTo(sw, botY);
  ctx.lineTo(0, botY);
  ctx.closePath();
  ctx.fill();

  // Vertical Doric fluting grooves
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(chTopX, 0);
  ctx.lineTo(sw, chY);
  ctx.lineTo(sw, midY);
  ctx.lineTo(0, midY);
  ctx.closePath();
  ctx.clip();
  const step = 25 * S;
  for (let gx = 10 * S; gx < sw - 12 * S; gx += step) {
    ctx.fillStyle = pal.anchorGroove;
    ctx.fillRect(gx, 0, 8 * S, midY);
    ctx.fillStyle = "rgba(250,249,246,0.13)";
    ctx.fillRect(gx + 8 * S, 0, 1.5 * S, midY);
  }
  ctx.restore();

  ctx.fillStyle = pal.anchorDeep;
  ctx.fillRect(0, midY, sw, botY - midY);
  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(0, midY - 6 * S, sw, 5 * S);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(0, midY - 12 * S, sw, 2 * S);

  // Spine folio block — live acoustic telemetry beside twin L/R VU meters (Schelleng cello bow force + peak spectral Hz)
  ctx.fillStyle = "rgba(250,249,246,0.90)";
  ctx.font = `800 ${22 * S}px ${COND}`;
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText("05", 24 * S, 466 * S);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(24 * S, 493 * S, 26 * S, 2.5 * S);
  const rmsLive = audio ? audio.rms * mix : 0;
  const bpLive = audio ? audio.bassPulse * mix : 0;
  const bowForceN = mix > 0.06 ? (0.48 + rmsLive * 1.52 + bpLive * 0.85).toFixed(2) : "0.00";
  let domLabel = "65.4–220 HZ";
  if (audio && mix > 0.08) {
    let bestI = 0, bestV = -1;
    for (let i = 0; i < 64; i++) {
      if (audio.bins64[i] > bestV) { bestV = audio.bins64[i]; bestI = i; }
    }
    const hz = Math.round(55 * Math.pow(240, bestI / 63));
    domLabel = hz >= 1000 ? `PEAK ${(hz / 1000).toFixed(1)} KHZ` : `PEAK ${hz} HZ`;
  }
  ctx.fillStyle = mix > 0.08 ? "rgba(250,249,246,0.86)" : "rgba(250,249,246,0.68)";
  ctx.font = `700 ${8.2 * S}px ${COND}`;
  drawTracked(ctx, `BOW ${bowForceN} N`, 24 * S, 503 * S, 1.15 * S);
  ctx.fillStyle = "rgba(250,249,246,0.68)";
  drawTracked(ctx, domLabel, 24 * S, 516 * S, 1.05 * S);
  drawTracked(ctx, "60 FPS / 2CH", 24 * S, 529 * S, 1.05 * S);

  // Subtle twin stereo L/R vertical VU bars tucked cleanly on the right side of the deep plum folio box
  if (audio && mix > 0.02) {
    const vuH = 92 * S;
    const vuBot = botY - 22 * S;
    const vuW = 6.5 * S;
    const vxL = sw - 34 * S;
    const vxR = sw - 21 * S;
    const lH = Math.max(3 * S, audio.leftVU * mix * vuH);
    const rH = Math.max(3 * S, audio.rightVU * mix * vuH);
    ctx.save();
    ctx.globalAlpha = clamp(mix * 1.1, 0, 1);
    ctx.fillStyle = "rgba(250,249,246,0.14)";
    ctx.fillRect(vxL, vuBot - vuH, vuW, vuH);
    ctx.fillRect(vxR, vuBot - vuH, vuW, vuH);
    ctx.fillStyle = pal.sparkA;
    ctx.fillRect(vxL, vuBot - lH, vuW, lH);
    ctx.fillStyle = pal.gold;
    ctx.fillRect(vxR, vuBot - rH, vuW, rH);
    ctx.fillStyle = "rgba(250,249,246,0.92)";
    ctx.fillRect(vxL, vuBot - lH - 2 * S, vuW, 2 * S);
    ctx.fillRect(vxR, vuBot - rH - 2 * S, vuW, 2 * S);
    ctx.font = `700 ${6.8 * S}px ${COND}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(250,249,246,0.62)";
    ctx.fillText("L", vxL + vuW * 0.5, vuBot + 4 * S);
    ctx.fillText("R", vxR + vuW * 0.5, vuBot + 4 * S);
    ctx.restore();
  }

  // Crisp margin rule right beside spine
  ctx.fillStyle = pal.inkRule;
  ctx.fillRect(Math.round(sw + 15.5 * S), 0, Math.max(1, 0.9 * S), H);

  // Dual rotating starburst emblem (subtly pulses with bass kicks!)
  const starPulse = mix * (audio ? audio.bassPulse * 6.5 + beat * 3.5 : 0);
  drawStarburst(ctx, sw * 0.48, 148 * S, (32 + starPulse) * S, 10, sym.starOuterRot, pal.paperPure, "#EFE9E0", 0.25);
  drawStarburst(ctx, sw * 0.48, 148 * S, (13.5 + starPulse * 0.55) * S, 8, sym.starInnerRot, pal.sparkA, pal.gold, 0.30);

  // Vertical spine label
  ctx.save();
  ctx.translate(sw * 0.48, 316 * S);
  ctx.rotate(-Math.PI * 0.5);
  ctx.fillStyle = "rgba(250,249,246,0.92)";
  ctx.font = `700 ${12.5 * S}px ${COND}`;
  ctx.textBaseline = "middle";
  drawTracked(ctx, "—  PACE  THE  FRONTIER  —", 0, 0, 3.8 * S, "center");
  ctx.restore();

  // Lower dark spine wedge (exact 53.13° hypotenuse!)
  const lowWedgeBotX = sw + (H - botY) * CFG.stringSlopeDXDY;
  ctx.fillStyle = pal.wedgeDark;
  ctx.beginPath();
  ctx.moveTo(0, botY);
  ctx.lineTo(sw, botY);
  ctx.lineTo(lowWedgeBotX, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  if (pal.isDark) {
    ctx.strokeStyle = "rgba(199,76,120,0.46)";
    ctx.lineWidth = 2 * S;
    ctx.beginPath();
    ctx.moveTo(sw, botY);
    ctx.lineTo(lowWedgeBotX, H);
    ctx.stroke();
  }
}
