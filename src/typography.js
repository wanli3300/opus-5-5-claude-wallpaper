// Right Open Swiss Editorial Column:
// - Custom vector OPUS 5.5 wordmark split into "back" (O, U behind hair) & "front" (P, S, 5.5, diamond over hair)
// - Sharp uppercase geometric sans subtitle: CONCERTO FOR STRINGS · OP. V NO. 5 (NOT italic!)
// - Open curly-brace { Grand Staff split into "grid" (behind hair) & "wave" (live stereo L/R FFT curves over hair!)
//   with bow-tip acoustic hairline trigger, crisp Garamond italic fff/sfz + bottom-right dim. pp
// - Unboxed 5-row cello frequency Programme Ledger (I–V: 65.4 / 98.0 / 146.8 / 220.0 / 440.0 HZ, A4 = 440 HZ)
// - 3-column model specifications (1,000,000 TOKENS / 128,000 TOKENS MAX OUTPUT / 2026.09.22 RELEASE)
// - Top-right bar with optional live clock + real SPL dB telemetry + 6 palette swatches

function drawVectorFive(ctx, x, y, w, h, lw, mainCol, accentCol) {
  const midY = y + h * 0.44;
  const r = (h - h * 0.44) * 0.5;
  const bcx = x + w - r;
  const bcy = y + h - r;
  ctx.fillStyle = accentCol;
  ctx.fillRect(x, y, w, lw);
  ctx.fillStyle = mainCol;
  ctx.fillRect(x, y + lw + 3, lw, (midY - y) - lw - 1);
  ctx.fillRect(x, midY - lw * 0.45, w - r + 1, lw);
  ctx.save();
  ctx.strokeStyle = mainCol;
  ctx.lineWidth = lw;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.arc(bcx, bcy, r - lw * 0.5, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = mainCol;
  ctx.fillRect(x, y + h - lw, w - r + 1, lw);
}

// pass: "all" | "back" (O & U woven BEHIND rose hair ribbon) | "front" (P, S, 5.5 & diamond OVER hair)
function drawOpusWordmark(ctx, x, y, scale, pal, beat, pass = "all", audio = null) {
  const h = 118, lw = 16, gap = 26;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const drawBack = pass === "all" || pass === "back";
  const drawFront = pass === "all" || pass === "front";

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineCap = "butt";

  if (drawFront) {
    ctx.save();
    ctx.translate(-22, -18);
    ctx.rotate(-0.42 - beat * 0.14);
    ctx.fillStyle = pal.ink;
    ctx.beginPath();
    ctx.moveTo(-12, -12); ctx.lineTo(12, -12); ctx.lineTo(12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.sparkA;
    ctx.beginPath();
    ctx.moveTo(-12, -12); ctx.lineTo(12, 12); ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let cx = 0;
  // O (behind rose ribbon)
  if (drawBack) {
    const r = (h - lw) * 0.5, ox = cx + h * 0.5, oy = h * 0.5;
    ctx.lineWidth = lw;
    ctx.strokeStyle = midTone;
    ctx.beginPath();
    ctx.arc(ox, oy, r, Math.PI * 0.80, Math.PI * 1.72);
    ctx.stroke();
    ctx.strokeStyle = pal.ink;
    ctx.beginPath();
    ctx.arc(ox, oy, r, -Math.PI * 0.21, Math.PI * 0.73);
    ctx.stroke();
    ctx.strokeStyle = pal.sparkA;
    ctx.lineWidth = 5.5 + beat * 1.5;
    ctx.beginPath();
    ctx.arc(ox, oy, r - lw * 0.92, Math.PI * 1.02, Math.PI * 1.56);
    ctx.stroke();
  }
  cx += h + gap;

  // P (over rose ribbon)
  {
    const w = 88, br = 31, bcy = br + lw * 0.5, bcx = cx + w - br - lw * 0.5;
    if (drawFront) {
      ctx.fillStyle = pal.ink;
      ctx.fillRect(cx, 0, lw, h);
      ctx.fillStyle = midTone;
      ctx.fillRect(cx + lw, 0, bcx - (cx + lw) + 1, lw);
      ctx.strokeStyle = midTone;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(bcx, bcy, br, -Math.PI * 0.5, Math.PI * 0.44);
      ctx.stroke();
      ctx.fillStyle = pal.sparkA;
      ctx.fillRect(cx + lw + 6, bcy + br - lw * 0.5, bcx - (cx + lw) - 2, lw);
    }
    cx += w + gap;
  }

  // U (behind rose ribbon)
  {
    const w = 96, r = (w - lw) * 0.5, ucx = cx + w * 0.5, ucy = h - r - lw * 0.5;
    if (drawBack) {
      ctx.fillStyle = pal.ink;
      ctx.fillRect(cx, 0, lw, ucy + 1);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(ucx, ucy, r, 0, Math.PI);
      ctx.stroke();
      ctx.fillStyle = midTone;
      ctx.fillRect(cx + w - lw, 0, lw, ucy * 0.46);
      ctx.fillStyle = pal.sparkB;
      ctx.fillRect(cx + w - lw, ucy * 0.46 + 7, lw, ucy * 0.54 - 6);
    }
    cx += w + gap;
  }

  // S (over rose ribbon)
  {
    const w = 86, rS = (h - lw * 1.45) * 0.25;
    const topCy = lw * 0.5 + rS, botCy = h - lw * 0.5 - rS;
    const scx = cx + w * 0.5, rx = (w - lw) * 0.5, off = Math.max(0, rx - rS);
    const lcx = scx - off, rcx = scx + off;
    if (drawFront) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = pal.ink;
      ctx.beginPath();
      ctx.arc(lcx, topCy, rS, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      ctx.fillStyle = pal.ink;
      ctx.fillRect(lcx - 1, 0, (cx + w) - lcx, lw);
      ctx.strokeStyle = midTone;
      ctx.beginPath();
      ctx.arc(rcx, botCy, rS, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
      ctx.fillStyle = midTone;
      ctx.fillRect(cx, h - lw, rcx - cx + 1, lw);
      ctx.fillStyle = pal.sparkA;
      ctx.fillRect(lcx - 1, (h - lw) * 0.5, (rcx - lcx) + 2, lw);
    }
    cx += w + 28;
  }

  // 5.5 + release bar
  if (drawFront) {
    const fw = 44, fh = 82, flw = 10.5, fy = 2;
    drawVectorFive(ctx, cx, fy, fw, fh, flw, pal.sparkA, pal.ink);
    ctx.save();
    ctx.translate(cx + fw + 12, fy + fh - flw * 0.5);
    ctx.rotate(Math.PI * 0.25);
    ctx.fillStyle = pal.sparkB;
    ctx.fillRect(-5.2, -5.2, 10.4, 10.4);
    ctx.restore();
    drawVectorFive(ctx, cx + fw + 24, fy, fw, fh, flw, pal.ink, midTone);

    const barTotal = fw * 2 + 24;
    const mix = audio ? audio.activeMix : 0;
    const energy = audio ? clamp(audio.rms * 0.65 + audio.bassPulse * 0.45 + beat * 0.35, 0, 1) * mix : 0;
    // Live Opus 5.5 Adaptive Effort gauge (default MEDIUM when calm -> LOW / MEDIUM / HIGH / XHIGH / MAX on live music!)
    let effortLbl = "MEDIUM";
    let effortRatio = 0.44;
    if (mix > 0.12) {
      if (energy > 0.72) { effortLbl = "MAX"; effortRatio = 0.98; }
      else if (energy > 0.56) { effortLbl = "XHIGH"; effortRatio = 0.80; }
      else if (energy > 0.38) { effortLbl = "HIGH"; effortRatio = 0.62; }
      else if (energy > 0.20) { effortLbl = "MEDIUM"; effortRatio = 0.44; }
      else { effortLbl = "LOW"; effortRatio = 0.24; }
    }
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cx, fy + fh + 11, barTotal, 3);
    const goldLen = Math.min(barTotal, mix > 0.12 ? barTotal * effortRatio : 38 + beat * 20);
    ctx.fillStyle = (effortLbl === "MAX" || effortLbl === "XHIGH") ? pal.sparkA : pal.gold;
    ctx.fillRect(cx + barTotal - goldLen, fy + fh + 11, goldLen, 3);
    ctx.fillStyle = (effortLbl === "MAX" || effortLbl === "XHIGH") ? pal.sparkA : pal.slate;
    ctx.font = `700 10.5px ${COND}`;
    ctx.textBaseline = "top";
    drawTracked(ctx, `EFFORT · ${effortLbl}`, cx + barTotal, fy + fh + 19, 1.35, "right");
  }
  ctx.restore();
}

// Smooth linear interpolation across 64 FFT bins for fluid musical curves
function sampleBins(bins, u) {
  if (!bins) return 0;
  // Map u in [0,1] slightly logarithmically across 0..54 so musical fundamentals span cleanly
  const f = Math.pow(clamp(u, 0, 1), 1.18) * 52;
  const i0 = Math.floor(f);
  const i1 = Math.min(63, i0 + 1);
  const frac = f - i0;
  return bins[i0] * (1 - frac) + bins[i1] * frac;
}

// SOLE musical staff on the poster: split into "grid" (behind hair) and "wave" (over hair)
// Optional bowTipOffX/Y keeps the acoustic hairline physically attached to the floating hero's bow tip!
function drawOpenGrandStaff(ctx, L, sym, beat, audio, pal, pass = "all", bowTipOffX = 0, bowTipOffY = 0) {
  const { lx, colW, sh, S, bowTipX, bowTipY, hy } = L;
  const liveBowTipX = bowTipX + bowTipOffX;
  const liveBowTipY = bowTipY + bowTipOffY;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const yTop = hy(548);
  const gap = 8.2 * sh;
  const stH = gap * 4;
  const split = 24 * sh;
  const tTop = yTop;
  const bTop = yTop + stH + split;
  const totalH = stH * 2 + split;
  const bx = lx + 14 * sh;
  const midY = tTop + totalH * 0.5;
  const drawGrid = pass === "all" || pass === "grid";
  const drawWave = pass === "all" || pass === "wave";

  ctx.save();

  if (drawGrid) {
    ctx.strokeStyle = pal.staffLine;
    ctx.lineWidth = Math.max(1, 0.95 * sh);
    ctx.beginPath();
    for (const sy of [tTop, bTop]) {
      for (let l = 0; l < 5; l++) {
        const ly = Math.round(sy + l * gap) + 0.5;
        ctx.moveTo(bx + 5 * sh, ly);
        ctx.lineTo(lx + colW - 9 * sh, ly);
      }
    }
    const bar32 = bx + 5 * sh + (colW - 14 * sh) * 0.60;
    ctx.moveTo(bar32, tTop); ctx.lineTo(bar32, tTop + stH);
    ctx.moveTo(bar32, bTop); ctx.lineTo(bar32, bTop + stH);
    ctx.stroke();

    // Single crisp hairline connecting live bow tip straight into the Grand Staff { brace
    // (Subtly vibrates as a taut acoustic string when real music plays!)
    if (liveBowTipX < lx - 10 * S) {
      const wMix = audio ? audio.activeMix : 0;
      const wireAmp = wMix * (2.5 + (audio ? audio.mid * 9.0 + audio.bassPulse * 7.5 : 0)) * sh;
      ctx.strokeStyle = wMix > 0.15 ? pal.sparkA : pal.bowWire;
      ctx.globalAlpha = wMix > 0.15 ? clamp(0.38 + (audio ? audio.rms * 0.55 : 0), 0.35, 0.88) : 1;
      ctx.lineWidth = (1.15 + wMix * (audio ? audio.rms * 1.2 : 0)) * sh;
      ctx.beginPath();
      const endX = lx - 32 * sh;
      if (wireAmp > 0.35) {
        const steps = 36;
        const wPh = audio ? audio.wavePhase * 1.6 : 0;
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const x = liveBowTipX + (endX - liveBowTipX) * u;
          const baseY = liveBowTipY + (midY - liveBowTipY) * u;
          const y = baseY + Math.sin(u * Math.PI) * Math.sin(u * TAU * 3.0 - wPh) * wireAmp;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      } else {
        ctx.moveTo(liveBowTipX, liveBowTipY);
        ctx.lineTo(endX, midY);
      }
      ctx.lineTo(lx - 4 * sh, midY);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.sparkA;
      ctx.beginPath();
      ctx.arc(lx - 4 * sh, midY, (2.8 + wMix * (audio ? audio.bassPulse * 2.8 + audio.rms * 1.4 : 0)) * sh, 0, TAU);
      ctx.fill();
    }
  }

  if (drawWave) {
    const mix = audio ? audio.activeMix : 0;
    const rmsLive = audio ? audio.rms * mix : 0;
    const bassPulse = audio ? audio.bassPulse * mix : 0;

    // Real dynamic musical engraving mark (responds live to loudness & transient kicks!)
    let dynMark = beat > 0.45 ? "fff" : "sfz";
    if (mix > 0.12) {
      if (bassPulse > 0.36 || beat > 0.72) dynMark = "fff";
      else if (rmsLive > 0.50) dynMark = "ff";
      else if (rmsLive > 0.34) dynMark = "f";
      else if (rmsLive > 0.20) dynMark = "mf";
      else if (rmsLive > 0.10) dynMark = "mp";
      else dynMark = "pp";
    }
    const markScale = 1 + (mix > 0.12 ? bassPulse * 0.22 : 0);
    ctx.textBaseline = "bottom";
    ctx.fillStyle = (dynMark === "fff" || dynMark === "sfz" || dynMark === "ff") ? pal.sparkA : midTone;
    ctx.font = `italic 700 ${(22 * markScale) * S}px ${SERIF}`;
    drawTracked(ctx, dynMark, lx + 17 * sh, tTop - 6 * sh, 0.3 * S, "left", pal.paper, 2.2 * S);

    ctx.fillStyle = midTone;
    ctx.font = `700 ${9.5 * S}px ${COND}`;
    const staffMeta = audio && mix > 0.10
      ? `AUDIO  LOCK  ·  ${audio.splDb.toFixed(1)} DB`
      : "STANDBY  ·  20 HZ – 20 KHZ";
    drawTracked(ctx, staffMeta, lx + colW, tTop - 10 * sh, 1.8 * S, "right", pal.paper, 1.6 * S);

    ctx.textBaseline = "top";
    ctx.fillStyle = pal.slate;
    ctx.font = `italic 400 ${13.5 * S}px ${SERIF}`;
    drawTracked(ctx, mix > 0.15 && rmsLive > 0.38 ? "cresc.  molto" : "dim.  pp", lx + colW - 12 * sh, bTop + stH + 6 * sh, 0.4 * S, "right");

    // Classical curly brace { + closing double barline
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.5 * sh;
    ctx.beginPath();
    ctx.moveTo(bx, tTop);
    ctx.bezierCurveTo(bx - 14 * sh, tTop + 8 * sh, bx - 2 * sh, midY - 12 * sh, bx - 14 * sh, midY);
    ctx.bezierCurveTo(bx - 2 * sh, midY + 12 * sh, bx - 14 * sh, tTop + totalH - 8 * sh, bx, tTop + totalH);
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.fillRect(bx + 3 * sh, tTop, 2.0 * sh, totalH);
    ctx.fillRect(lx + colW - 9 * sh, tTop, 1.5 * sh, totalH);
    ctx.fillRect(lx + colW - 4.0 * sh, tTop, 4.0 * sh, totalH);

    // Live stereo L/R visualizer on the Grand Staff!
    // Silent/static (mix === 0): pure classic v8 3-voice engraved wave.
    // Live music (mix > 0): 48 engraved harmonic stems + bipolar real 64-bin L/R FFT ribbons + soft tinted fill + riding diamond noteheads!
    const wx0 = bx + 16 * sh;
    const wspan = colW - 34 * sh;
    const tMid = tTop + stH * 0.5;
    const bMid = bTop + stH * 0.5;

    if (audio && mix > 0.015) {
      // 1. 48 delicate vertical Swiss harmonic stems + peak dots right on each 5-line staff (L = Treble, R = Bass)
      const stems = 48;
      const stemMax = stH * 0.86;
      const stepX = wspan / (stems - 1);
      for (let s = 0; s < stems; s++) {
        const u = s / (stems - 1);
        const taper = 0.25 + 0.75 * Math.sin(u * Math.PI);
        const sx = wx0 + s * stepX;
        const lv = sampleBins(audio.left64, u) * mix;
        const rv = sampleBins(audio.right64, u) * mix;
        const lh = lv * stemMax * taper;
        const rh = rv * stemMax * taper;

        if (lh > 0.6) {
          ctx.fillStyle = s % 4 === 0 ? pal.gold : (s % 2 === 0 ? pal.sparkA : pal.sparkB);
          ctx.globalAlpha = (0.24 + lv * 0.48) * mix;
          ctx.fillRect(sx - 1.15 * sh, tMid - lh, 2.3 * sh, lh * 2);
          if (lv > 0.22) {
            ctx.globalAlpha = clamp(lv * 0.95, 0, 0.92) * mix;
            ctx.fillRect(sx - 1.5 * sh, tMid - lh - 2.4 * sh, 3.0 * sh, 2.0 * sh);
          }
        }
        if (rh > 0.6) {
          ctx.fillStyle = s % 4 === 0 ? pal.sparkB : midTone;
          ctx.globalAlpha = (0.24 + rv * 0.48) * mix;
          ctx.fillRect(sx - 1.15 * sh, bMid - rh, 2.3 * sh, rh * 2);
          if (rv > 0.22) {
            ctx.globalAlpha = clamp(rv * 0.95, 0, 0.92) * mix;
            ctx.fillRect(sx - 1.5 * sh, bMid + rh + 0.4 * sh, 3.0 * sh, 2.0 * sh);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    const wPh = audio && mix > 0.02 ? audio.wavePhase : 0;
    const drawVoice = (cy, col, amp1080, freq, phaseShift, phaseOff, lw1080, bins, polarity, fillAlpha) => {
      const amp = amp1080 * sh;
      const segs = 112;
      const ptsX = new Float32Array(segs + 1);
      const ptsY = new Float32Array(segs + 1);
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const env = Math.sin(u * Math.PI);
        const idleCarrier =
          Math.sin(u * TAU * freq - phaseShift + phaseOff) * 0.72 +
          Math.sin(u * TAU * freq * 1.9 + phaseShift * 1.25) * 0.28;
        const idleY = idleCarrier * amp * (1 + beat * 0.65) * env;

        let liveY = idleY;
        if (bins && mix > 0.005) {
          const spec = sampleBins(bins, u);
          // Multi-harmonic standing wave directly shaped by local FFT bin amplitude -> left jumps on bass, mid sings on cello/vocals, right shimmers on highs!
          const osc =
            Math.sin(u * TAU * (freq + 3.2) - wPh * (1.25 * polarity) + phaseOff) * 0.64 +
            Math.cos(u * TAU * (freq * 2.4 + 4.5) + wPh * 1.75) * 0.36;
          const activeAmp = (4.0 + spec * 33.0) * sh;
          const envelopePush = polarity * spec * 14.0 * sh * Math.sin(u * TAU * 1.5 - wPh * 0.35 + phaseOff);
          liveY = (osc * activeAmp + envelopePush) * (0.18 + 0.82 * env);
        }
        ptsX[i] = wx0 + u * wspan;
        ptsY[i] = cy + idleY * (1 - mix) + liveY * mix;
      }

      if (fillAlpha > 0 && mix > 0.02) {
        ctx.save();
        ctx.fillStyle = col;
        ctx.globalAlpha = fillAlpha * mix;
        ctx.beginPath();
        ctx.moveTo(ptsX[0], cy);
        for (let i = 0; i <= segs; i++) ctx.lineTo(ptsX[i], ptsY[i]);
        ctx.lineTo(ptsX[segs], cy);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = col;
      ctx.lineWidth = (lw1080 + mix * rmsLive * 1.1) * sh;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        if (i === 0) ctx.moveTo(ptsX[i], ptsY[i]);
        else ctx.lineTo(ptsX[i], ptsY[i]);
      }
      ctx.stroke();
    };

    drawVoice(tMid, pal.sparkA, 10.5, 2.5, sym.staffPhaseA,  0.2, 2.35, audio ? audio.left64 : null,   1, 0.16);
    drawVoice(tMid, pal.sparkB,  7.0, 4.0, sym.staffPhaseB,  1.4, 1.75, audio ? audio.right64 : null, -1, 0.0);
    drawVoice(bMid, midTone,    10.5, 1.8, sym.staffPhaseC, -0.5, 2.20, audio ? audio.right64 : null,  1, 0.16);

    // Crisp Swiss diamond harmonic noteheads (3 calm in idle, expanding to 5 lively spectrum-riders when music plays!)
    const nodeCount = mix > 0.12 ? 5 : 3;
    for (let n = 0; n < nodeCount; n++) {
      const u = nodeCount === 3 ? (0.22 + n * 0.28) : (0.12 + n * 0.19);
      const nx = wx0 + u * wspan;
      const isBass = n % 2 === 1;
      const bins = audio ? (isBass ? audio.right64 : audio.left64) : null;
      const spec = bins ? sampleBins(bins, u) * mix : 0;
      const baseC = isBass ? bMid : tMid;
      const idleOff = Math.sin(u * TAU * 2.5 - sym.staffPhaseA + n) * (9.5 * sh) * (1 + beat);
      const liveOff = (isBass ? 1 : -1) * spec * stH * 0.72 * Math.sin(u * Math.PI);
      const ny = baseC + idleOff * (1 - mix) + liveOff * mix;
      const d = (3.4 + spec * 3.8 + bassPulse * 1.2) * sh;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.rotate(Math.PI * 0.25);
      ctx.fillStyle = n === 0 ? pal.gold : isBass ? midTone : (n === 4 ? pal.sparkB : pal.sparkA);
      ctx.fillRect(-d, -d, d * 2, d * 2);
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawSwissProgramTable(ctx, L, sym, beat, audio, pal) {
  const { lx, rxEdge, colW, S, cs, hy } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const yTop = hy(718);

  const rows = [
    ["I",   "ALLEGRO MAESTOSO", "65.4 HZ",  "C2 · OPEN",  midTone,    0.78],
    ["II",  "ADAGIO SOSTENUTO", "98.0 HZ",  "G2 · FIFTH", pal.ink,    0.46],
    ["III", "SCHERZO ARCO",     "146.8 HZ", "D3 · BOWED", pal.sparkB, 0.64],
    ["IV",  "PASSACAGLIA",      "220.0 HZ", "A3 · SOLO",  pal.gold,   0.54],
    ["V",   "PRESTO FURIOSO",   "440.0 HZ", "A4 · PITCH", pal.sparkA, 0.94],
  ];

  ctx.save();
  ctx.fillStyle = pal.ink;
  ctx.fillRect(lx, yTop, colW, 2.0 * S);
  ctx.fillStyle = pal.slate;
  ctx.font = `700 ${8.5 * S}px ${COND}`;
  ctx.textBaseline = "bottom";

  const cNum = lx;
  const cTitle = lx + 46 * cs;
  const cMeter = lx + 278 * cs;
  const cBarX = lx + 350 * cs;
  const cBarW = 64 * cs;

  drawTracked(ctx, "MOV.", cNum, yTop - 6 * S, 1.4 * S, "left", pal.paper, 1.8 * S);
  drawTracked(ctx, "MOVEMENT  /  TEMPO", cTitle, yTop - 6 * S, 1.6 * S, "left", pal.paper, 1.8 * S);
  drawTracked(ctx, "FUND. FREQ.", cMeter, yTop - 6 * S, 1.1 * S, "left", pal.paper, 1.8 * S);
  drawTracked(ctx, "STRING  /  REF.", rxEdge, yTop - 6 * S, 1.3 * S, "right", pal.paper, 1.8 * S);

  const rowH = 29 * S;
  const mix = audio ? audio.activeMix : 0;

  for (let i = 0; i < 5; i++) {
    const [rom, title, meter, keyTxt, swatch, ratio] = rows[i];
    const ry = yTop + 4 * S + i * rowH;
    const cy = ry + rowH * 0.5;
    const isActive = mix > 0.15 ? (audio && audio.dominantBand === i) : (i === 4);
    const isLast = i === 4;

    ctx.fillStyle = isLast ? pal.ink : pal.inkRule;
    ctx.fillRect(lx, ry + rowH, colW, (isLast ? 1.5 : 0.75) * S);

    ctx.fillStyle = swatch;
    const sqS = (isActive && mix > 0.15 ? 9.5 : 8) * S;
    ctx.fillRect(cNum, cy - sqS * 0.5, sqS, sqS);
    ctx.fillStyle = isActive ? pal.sparkA : pal.ink;
    ctx.font = `700 ${10.5 * S}px ${COND}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    drawTracked(ctx, rom, cNum + 15 * S, cy + 0.5 * S, 0, "left", pal.paper, 2.4 * S);

    ctx.fillStyle = pal.ink;
    ctx.font = `${isActive ? 800 : 700} ${11 * S}px ${FONT}`;
    drawTracked(ctx, title, cTitle, cy + 0.5 * S, 1.4 * S, "left", pal.paper, 2.8 * S);

    ctx.fillStyle = pal.inkSoft;
    ctx.font = `700 ${10 * S}px ${COND}`;
    drawTracked(ctx, meter, cMeter, cy + 0.5 * S, 1.0 * S, "left", pal.paper, 2.8 * S);

    const idleDyn = isLast
      ? clamp(ratio * (0.76 + beat * 0.34), 0.15, 1)
      : ratio * (0.85 + 0.15 * Math.sin(sym.rowBreathPhase + i * 1.4));
    const liveDyn = audio ? clamp(0.08 + audio.bands5[i] * 0.96, 0.08, 1) : idleDyn;
    const dyn = idleDyn * (1 - mix) + liveDyn * mix;

    const bh = (3.2 + mix * 1.4) * S;
    ctx.fillStyle = pal.inkHair;
    ctx.fillRect(cBarX, cy - bh * 0.5, cBarW, bh);
    ctx.fillStyle = swatch;
    ctx.fillRect(cBarX, cy - bh * 0.5, cBarW * dyn, bh);
    if (audio && mix > 0.10) {
      const pk = clamp(audio.bandPeaks5[i], dyn, 1);
      ctx.fillStyle = pal.ink;
      ctx.fillRect(cBarX + cBarW * pk - 1.5 * S, cy - bh * 0.9, 2.2 * S, bh * 1.8);
    }

    ctx.fillStyle = isActive ? pal.sparkA : pal.slate;
    ctx.font = `700 ${9.5 * S}px ${COND}`;
    drawTracked(ctx, keyTxt, rxEdge, cy + 0.5 * S, 1.3 * S, "right");
  }

  // 3-column unboxed archival specifications
  const fy = yTop + 4 * S + 5 * rowH + 22 * S;
  const cols3 = [
    ["CONTEXT",    "1,000,000",  "TOKENS"],
    ["MAX OUTPUT", "128,000",    "TOKENS · 300K BATCH"],
    ["RELEASE",    "2026.09.22", "CLAUDE-OPUS-5-5"],
  ];
  const colSpan = colW / 3;
  for (let c = 0; c < 3; c++) {
    const cx0 = lx + c * colSpan;
    const [lbl, val, unit] = cols3[c];
    if (c > 0) {
      ctx.fillStyle = pal.inkRule;
      ctx.fillRect(cx0 - 12 * S, fy - 2 * S, Math.max(1, S), 44 * S);
    }
    ctx.fillStyle = pal.slate;
    ctx.font = `700 ${8.5 * S}px ${COND}`;
    ctx.textBaseline = "top";
    drawTracked(ctx, lbl, cx0, fy, 1.6 * S, "left", pal.paper, 2.6 * S);
    ctx.fillStyle = c === 2 ? pal.sparkA : pal.ink;
    ctx.font = `800 ${17 * S}px ${COND}`;
    drawTracked(ctx, val, cx0, fy + 13 * S, 0.8 * S, "left", pal.paper, 2.8 * S);
    ctx.fillStyle = pal.slate;
    ctx.font = `600 ${8 * S}px ${COND}`;
    drawTracked(ctx, unit, cx0, fy + 34 * S, 1.4 * S, "left", pal.paper, 2.6 * S);
  }

  ctx.restore();
}

function drawRightColumnBackWeave(ctx, L, sym, beat, audio, pal, bowTipOffX = 0, bowTipOffY = 0) {
  drawOpusWordmark(ctx, L.lx, L.opusY, L.wordScale, pal, beat, "back");
  drawOpenGrandStaff(ctx, L, sym, beat, audio, pal, "grid", bowTipOffX, bowTipOffY);
}

function drawRightColumnFrontWeave(ctx, L, sym, beat, audio, pal, clockText) {
  const { lx, rxEdge, colW, S, sh, hy, opusY, wordScale } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;

  // Top-right crosshair + vertical drop rule
  ctx.save();
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 1.6 * S;
  ctx.beginPath();
  ctx.moveTo(rxEdge, 44 * S); ctx.lineTo(rxEdge, 58 * S);
  ctx.moveTo(rxEdge - 7 * S, 51 * S); ctx.lineTo(rxEdge + 7 * S, 51 * S);
  ctx.moveTo(rxEdge, 68 * S); ctx.lineTo(rxEdge, 104 * S);
  ctx.stroke();

  // Top-right live telemetry strip (Argon ARC kV style -> real 4/4 cello total string tension in Newtons + live resolution!)
  const hMix = audio ? audio.activeMix : 0;
  const tensionN = (570.0 + (audio ? (audio.rms * 44.5 + audio.bass * 18.0 + audio.bassPulse * 14.5) * hMix : 0)).toFixed(1);
  const resTag = `${L.W}×${L.H}`;
  const headerStr = clockText
    ? `${clockText}   ·   TENSION ${tensionN} N   ·   A4 = 440 HZ   ·   ${resTag}`
    : `TENSION ${tensionN} N   ·   A4 = 440 HZ   ·   ${resTag}`;
  ctx.fillStyle = pal.inkSoft;
  ctx.font = `700 ${11.5 * S}px ${COND}`;
  ctx.textBaseline = "middle";
  drawTracked(ctx, headerStr, rxEdge - 24 * S, 51 * S, 1.65 * S, "right");

  const swSz = 15 * S;
  const swStep = 24 * S;
  for (let i = 0; i < pal.swatches.length; i++) {
    ctx.fillStyle = pal.swatches[i];
    ctx.fillRect(rxEdge - 24 * S - swSz - (5 - i) * swStep, 78 * S, swSz, swSz);
  }

  // Eyebrow above OPUS 5.5
  const eyeY = opusY - 26 * S;
  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(rxEdge + 10 * S, eyeY - 14 * S, 8 * S, 13 * S);
  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${(18.5 + L.u * 2.2) * S}px ${COND}`;
  ctx.textBaseline = "alphabetic";
  drawTracked(ctx, "ANTHROPIC  ·  CLAUDE  FRONTIER", rxEdge - 2 * S, eyeY, (3.6 + L.u * 0.4) * S, "right");

  // Front weave of OPUS 5.5 (P, S, 5.5, live adaptive effort gauge & rotating diamond OVER rose ribbon!)
  drawOpusWordmark(ctx, lx, opusY, wordScale, pal, beat, "front", audio);

  // Sharp uppercase Swiss geometric sans subtitle (NEVER italic!)
  const subY = hy(397) + L.u * 12 * S;
  ctx.fillStyle = midTone;
  ctx.font = `800 ${(19.6 + L.u * 3.0) * S}px ${COND}`;
  ctx.textBaseline = "middle";
  drawTracked(ctx, "CONCERTO  FOR  STRINGS  ·  OP. V  NO. 5", rxEdge - S, subY, (2.2 + L.u * 0.45) * S, "right", pal.paper, 2.2 * S);

  // Horizontal tension rule strip (snappy live bass + RMS indicator!)
  const ruleY = hy(434) + L.u * 10 * S;
  ctx.fillStyle = pal.sparkB;
  ctx.fillRect(lx, ruleY, colW, 4.2 * S);
  const audioBass = audio ? audio.bass * audio.activeMix : 0;
  const audioRmsR = audio ? audio.rms * audio.activeMix : 0;
  const barW = Math.min(colW * 0.92, (142 + beat * 64 + audioBass * 165 + audioRmsR * 95) * L.cs);
  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(rxEdge - barW, ruleY - 2 * S, barW, 8.2 * S);
  if (audio && audio.activeMix > 0.1) {
    ctx.fillStyle = pal.gold;
    ctx.fillRect(rxEdge - barW - 6 * S, ruleY - 2.5 * S, 4 * S, 9.2 * S);
  }
  ctx.fillStyle = pal.ink;
  ctx.fillRect(rxEdge - 210 * L.cs, ruleY + 10 * S, 210 * L.cs, 2 * S);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(lx, ruleY + 10 * S, (48 + audioRmsR * 120) * L.cs, 2 * S);

  // Technical cue line
  const cueY = hy(469) + L.u * 5 * S;
  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${(12.4 + L.u * 0.8) * S}px ${COND}`;
  drawTracked(ctx, "ADAPTIVE  THINKING   ·   ALWAYS-ON  REASONING   ·   128-BIN  FFT", rxEdge - S, cueY, (1.35 + L.u * 0.25) * S, "right", pal.paper, 2.2 * S);

  // Front weave of Grand Staff (brace, dynamic marks, live L/R FFT curves OVER mid hair!)
  drawOpenGrandStaff(ctx, L, sym, beat, audio, pal, "wave");

  // Unboxed 5-row cello Programme Ledger + 3-column specs
  drawSwissProgramTable(ctx, L, sym, beat, audio, pal);

  // Karl Gerstner 24-band Overtone Spectrum + gravity peak-hold caps + PL. 05 folio
  // Calm sculptural stepped heights when silent; crisp live 24-bin FFT equalizer when music plays!
  const my0 = 974 * S;
  const barBaseY = my0 + 26 * S;
  const numBars = 24;
  const stripW = colW * 0.56;
  const barPitch = stripW / numBars;
  const ovBarW = Math.max(4 * S, barPitch * 0.64);
  const idleShape = [6, 9, 13, 18, 11, 7, 15, 21, 14, 9, 12, 17, 10, 8, 16, 20, 13, 9, 11, 15, 8, 10, 7, 5];
  const pCols = [pal.ink, midTone, pal.sparkB, pal.sparkA, pal.gold];
  const mix = audio ? audio.activeMix : 0;
  const maxLiveH = 46 * S;
  for (let i = 0; i < numBars; i++) {
    const bx = lx + i * barPitch;
    const idlePulse = (i % 5 === 0 || i % 5 === 3) ? beat * 4.0 : 0;
    const idleH = (idleShape[i % idleShape.length] + idlePulse) * S;
    const liveVal = audio ? audio.bars24[i] : 0;
    const liveH = Math.max(4 * S, liveVal * maxLiveH);
    const h = idleH * (1 - mix) + liveH * mix;
    const col = pCols[i % 5];
    ctx.fillStyle = col;
    ctx.globalAlpha = (i % 4 === 3 || liveVal > 0.55) ? 0.95 : 0.78;
    ctx.fillRect(bx, barBaseY - h, ovBarW, h);

    // Falling Swiss peak-hold cap when live audio is active
    if (audio && mix > 0.08) {
      const pkH = Math.max(h, audio.peaks24[i] * maxLiveH);
      ctx.fillStyle = pal.isDark ? pal.goldHi : pal.ink;
      ctx.globalAlpha = 0.86 * mix;
      ctx.fillRect(bx, barBaseY - pkH - 3.2 * S, ovBarW, 2.0 * S);
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = pal.slate;
  ctx.font = `700 ${8.5 * S}px ${COND}`;
  ctx.textBaseline = "bottom";
  drawTracked(ctx, "OVERTONE  SERIES  ·  24-BAND  LOG  FFT", rxEdge, barBaseY, 1.35 * S, "right", pal.paper, 2.0 * S);

  ctx.fillStyle = pal.inkRule;
  ctx.fillRect(lx, 1024 * S, colW, 1.0 * S);
  ctx.fillStyle = pal.slate;
  ctx.font = `700 ${8.5 * S}px ${COND}`;
  ctx.textBaseline = "top";
  drawTracked(ctx, "PL. 05  //  SILENCE · TENSION · OVERTONE", lx, 1032 * S, 1.6 * S, "left", pal.paper, 2.6 * S);
  drawTracked(ctx, "ANTHROPIC  ·  2026", rxEdge, 1032 * S, 1.6 * S, "right", pal.paper, 2.0 * S);

  ctx.restore();
}
