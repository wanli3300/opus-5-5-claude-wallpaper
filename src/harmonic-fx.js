// Harmonic FX & Figure-Ground Substitution (图底置换) Layer:
// - Pixel-exact anti-aliased skin overlay for her 4 gripping left fingers
// - 4 strictly parallel full-bleed 53.13° (3:4:5) substitute cello strings (straight / parallel wave / beat shimmer)
// - Dual ruler-straight bow wood stick & white bow hair depth weave (hollow slot between them stays OPEN!)
// - Sandwiched 3D halo (back / front)
// - Bow-hair × string contact rosin starburst + audio-reactive Swiss flat square/bar burst particles
// - 4 Argon-style negative-space paper cutout masks (A/B/C/D) drawn AFTER/ON TOP of character, beams & 4 strings
// - Foreground bottom-left 53.13° kinetic coral typography ribbon + V·V archival corner triangle

const STATIC_SPARKS = [
  { d: -165, o: -16, s: 11, c: 0, kind: "sq" },
  { d: -110, o:  22, s:  7, c: 1, kind: "sq" },
  { d: -230, o:   6, s: 16, c: 2, kind: "bar" },
  { d:   96, o: -20, s: 10, c: 0, kind: "sq" },
  { d:  158, o:  16, s:  8, c: 1, kind: "sq" },
  { d:  218, o:  -8, s: 14, c: 3, kind: "bar" },
];

// Extract pixel-exact anti-aliased skin mask for ONLY her 4 gripping left fingers at full native 3K sprite resolution.
// Uses same-origin base64 data URI -> zero canvas taint in file:// Wallpaper Engine CEF!
function buildFingerOverlay(im) {
  if (!im || !im.naturalWidth || !im.naturalHeight) return null;
  const fb = CFG.fingerBox;
  const scaleX = im.naturalWidth / CFG.refW;
  const scaleY = im.naturalHeight / CFG.refH;
  const sx = Math.floor(fb.x0 * scaleX);
  const sy = Math.floor(fb.y0 * scaleY);
  const sw = Math.ceil((fb.x1 - fb.x0) * scaleX);
  const sh = Math.ceil((fb.y1 - fb.y0) * scaleY);
  const oc = document.createElement("canvas");
  oc.width = sw;
  oc.height = sh;
  const octx = oc.getContext("2d");
  octx.drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
  const id = octx.getImageData(0, 0, sw, sh);
  const d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    const a0 = d[i + 3];
    if (a0 < 8) { d[i + 3] = 0; continue; }
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const lum = 0.40 * r + 0.45 * g + 0.15 * b;
    const tLum = clamp((lum - 74) / (146 - 74), 0, 1);
    const sLum = tLum * tLum * (3 - 2 * tLum);
    const tWarm = clamp(((r - b) - 10) / 14, 0, 1);
    d[i + 3] = Math.round((a0 / 255) * sLum * tWarm * 255);
  }
  octx.putImageData(id, 0, 0);
  return { canvas: oc, sx, sy, sw, sh };
}

function drawHalo(ctx, L, sym, pal, isFront, beat) {
  const { haloX, haloY, sh } = L;
  const rx = CFG.haloRx1080 * sh * (1 + beat * 0.014);
  const ry = CFG.haloRy1080 * sh;
  const tilt = -0.06;
  const a0 = isFront ? 0 : Math.PI;
  const a1 = isFront ? Math.PI : TAU;
  const dashOn = 12 * sh;
  const dashOff = 9 * sh;
  const dashPeriod = dashOn + dashOff;

  ctx.save();
  ctx.translate(haloX, haloY);
  ctx.rotate(tilt);

  ctx.strokeStyle = pal.haloDash;
  ctx.lineWidth = 1.8 * sh;
  ctx.setLineDash([dashOn, dashOff]);
  ctx.lineDashOffset = sym.haloDashPhase * dashPeriod;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx + 20 * sh, ry + 8 * sh, 0, a0, a1);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = pal.haloBackDark;
  ctx.lineWidth = 15 * sh;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();

  const g = ctx.createLinearGradient(-rx, 0, rx, 0);
  g.addColorStop(0.0, pal.gold);
  g.addColorStop(0.30, pal.sparkA);
  g.addColorStop(0.65, pal.sparkB);
  g.addColorStop(1.0, pal.isDark ? pal.anchorBright : pal.anchor);
  ctx.strokeStyle = g;
  ctx.lineWidth = 7.2 * sh;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();
  ctx.restore();
}

// 4 STRICTLY PARALLEL full-bleed 53.13° substitute cello strings (NEVER crossing/tangling!)
// stringMode: "straight" (default v20 locked look) | "wave" (continuous parallel wave) | "beat" (transient shimmer)
function drawParallelSubstituteStrings(ctx, L, sym, beat, audio, pal, stringMode) {
  const { cx, cy, cw, ch, bowX, bowY, sRad, sh } = L;
  const ux = Math.cos(sRad);
  const uy = Math.sin(sRad);
  const nx = -uy;
  const ny = ux;
  const px0 = cx + cw * CFG.stringCenterU;
  const py0 = cy + ch * CFG.stringCenterV;
  const sBow = (bowX - px0) * ux + (bowY - py0) * uy;
  const spacing = CFG.stringSpacing1080 * sh;
  const span = 1850 * sh;

  const mix = audio ? audio.activeMix : 0;
  const audioMid = audio ? audio.mid * mix : 0;
  const audioRms = audio ? audio.rms * mix : 0;
  const audioBassP = audio ? audio.bassPulse * mix : 0;
  let waveStrength = 0;
  if (stringMode === "wave") {
    waveStrength = 1.0;
  } else if (stringMode === "beat") {
    // Razor-straight when silent/static; wakes smoothly into strictly-parallel cello resonance when music plays or plucked!
    const musicDrive = mix * clamp(0.28 + audioRms * 0.85 + beat * 0.72 + audioBassP * 0.55, 0, 1.35);
    const manualDrive = mix < 0.08 ? smoothstep(0.45, 0.95, beat) * 0.75 : 0;
    waveStrength = Math.max(musicDrive, manualDrive);
  }
  const useWave = waveStrength > 0.015;
  const phase1 = mix > 0.05 && audio ? sym.stringPhase1 + audio.wavePhase * 1.4 : sym.stringPhase1;
  const phase2 = mix > 0.05 && audio ? sym.stringPhase2 + audio.wavePhase * 2.1 : sym.stringPhase2;

  ctx.save();
  ctx.lineCap = "butt";

  for (let i = 0; i < 4; i++) {
    const nOff = (i - 1.5) * spacing;
    const col = pal.stringCols[i];
    // Per-string frequency mapping: C2 (subBass), G2 (bass), D3 (lowMid), A3 (hiMid/treble)
    const bandVal = audio ? audio.bands5[i] * mix : 0;
    const lw = (2.45 + beat * 0.55 + bandVal * 2.25) * sh;

    if (useWave) {
      ctx.strokeStyle = col;
      ctx.globalAlpha = (pal.isDark ? 0.18 : 0.15) * clamp(waveStrength, 0, 1);
      ctx.lineWidth = 0.85 * sh;
      ctx.beginPath();
      ctx.moveTo(px0 - ux * span + nx * nOff, py0 - uy * span + ny * nOff);
      ctx.lineTo(px0 + ux * span + nx * nOff, py0 + uy * span + ny * nOff);
      ctx.stroke();
    }

    const traceString = (ampScale = 1.0, phaseSign = 1.0) => {
      ctx.beginPath();
      if (!useWave) {
        ctx.moveTo(px0 - ux * span + nx * nOff, py0 - uy * span + ny * nOff);
        ctx.lineTo(px0 + ux * span + nx * nOff, py0 + uy * span + ny * nOff);
      } else {
        const steps = 180;
        const isFullWave = stringMode === "wave";
        // Taut high-tension cello amplitude: crisp standing wave along fingerboard, zero spaghetti drift off tailpiece!
        const baseAmp = isFullWave
          ? (3.2 + beat * 4.8 + audioMid * 4.2 + audioBassP * 3.0)
          : (1.5 + beat * 2.5 + audioMid * 2.2 + audioBassP * 1.8);
        const amp = baseAmp * ampScale * sh * clamp(waveStrength, 0, 1.15);
        const k1 = (isFullWave ? 0.0155 : 0.0195) / sh;
        const k2 = (isFullWave ? 0.0320 : 0.0410) / sh;
        const sNut = sBow - 445 * sh;     // left-hand fingerboard stop
        const sBridge = sBow + 58 * sh;   // orange bridge pinning node
        for (let m = 0; m <= steps; m++) {
          const s = -span + span * 2 * (m / steps);
          let env;
          if (isFullWave) {
            const distBow = Math.abs(s - sBow);
            env = 0.22 + 0.78 * Math.exp(-distBow * (0.0018 / sh));
          } else {
            // Real cello acoustic envelope: full C1-smooth resonance between left hand & bridge, pinned razor-straight across bridge & 4 fine-tuners!
            const bridgeGate = s >= sBridge ? 0 : smoothstep(0, 64 * sh, sBridge - s);
            const nutGate = s <= sNut
              ? 0
              : smoothstep(0, 64 * sh, s - sNut);
            const bowLift = 0.68 + 0.32 * Math.exp(-Math.abs(s - (sBow - 140 * sh)) * (0.0038 / sh));
            env = bridgeGate * nutGate * bowLift;
          }
          // Identical synchronous phase across all 4 lines -> strictly parallel everywhere, ZERO crossing!
          const harmonic =
            Math.sin((s - sBow) * k1 - phase1 * phaseSign) * 0.72 +
            Math.sin((s - sBow) * k2 + phase2 * phaseSign) * 0.28;
          const disp = harmonic * amp * env;
          const gx = px0 + ux * s + nx * (nOff + disp);
          const gy = py0 + uy * s + ny * (nOff + disp);
          if (m === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }
      }
    };

    // Subtle acoustic aura bloom when this specific cello string sings loudly
    if (bandVal > 0.26) {
      ctx.strokeStyle = col;
      ctx.globalAlpha = clamp((bandVal - 0.26) * 0.44, 0, 0.30);
      ctx.lineWidth = lw + (4.2 + bandVal * 5.2) * sh;
      traceString(1.0, 1.0);
      ctx.stroke();
    }

    // Opposite-phase high-tension bowed ghost harmonic shimmer (looks like real vibrating cello steel under studio light!)
    if (useWave && bandVal > 0.18) {
      ctx.strokeStyle = pal.isDark ? pal.goldHi : col;
      ctx.globalAlpha = clamp(bandVal * 0.38, 0, 0.34) * clamp(waveStrength, 0, 1);
      ctx.lineWidth = (1.1 + bandVal * 0.8) * sh;
      traceString(-0.78, -1.0);
      ctx.stroke();
    }

    ctx.strokeStyle = col;
    ctx.globalAlpha = pal.isDark ? 0.97 : 0.96;
    ctx.lineWidth = lw;
    traceString(1.0, 1.0);
    ctx.stroke();
  }
  ctx.restore();
}

// Re-draw ONLY her 4 pale left fingers (pixel-exact anti-aliased skin matte — dark gaps stay OPEN!)
// plus exact ruler-straight bow wood stick & white bow hair (hollow slot between wood & hair stays OPEN!).
function drawHandAndBowOverStrings(ctx, L, heroImg, fingerOverlay) {
  if (!heroImg) return;
  const { cx, cy, cw, ch } = L;

  if (fingerOverlay) {
    const dx = cx + (fingerOverlay.sx / heroImg.naturalWidth) * cw;
    const dy = cy + (fingerOverlay.sy / heroImg.naturalHeight) * ch;
    const dw = (fingerOverlay.sw / heroImg.naturalWidth) * cw;
    const dh = (fingerOverlay.sh / heroImg.naturalHeight) * ch;
    ctx.drawImage(fingerOverlay.canvas, dx, dy, dw, dh);
  }

  const tracePoly = (pts) => {
    for (let k = 0; k < pts.length; k++) {
      const x = cx + (pts[k][0] / CFG.refW) * cw;
      const y = cy + (pts[k][1] / CFG.refH) * ch;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  ctx.save();
  ctx.beginPath();
  tracePoly(CFG.bowStickQuad);
  tracePoly(CFG.bowHairQuad);
  ctx.clip();
  ctx.drawImage(heroImg, cx, cy, cw, ch);
  ctx.restore();
}

function drawBowContactBurst(ctx, L, sym, beat, audio, pal, sparks, deterministicMode) {
  const { bowX, bowY, bowRad, sh } = L;
  const bux = Math.cos(bowRad);
  const buy = Math.sin(bowRad);
  const bnx = -buy;
  const bny = bux;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const mix = audio ? audio.activeMix : 0;
  const treb = audio ? audio.treble * mix : 0;
  const bassP = audio ? audio.bassPulse * mix : 0;
  const energy = clamp(beat + treb * 0.35 + bassP * 0.45, 0, 1.55);

  ctx.save();
  ctx.translate(bowX, bowY);

  const glowR = (86 + energy * 56) * sh;
  const rg = ctx.createRadialGradient(0, 0, 2 * sh, 0, 0, glowR);
  rg.addColorStop(0, `rgba(255,184,84,${(0.34 + bassP * 0.26).toFixed(3)})`);
  rg.addColorStop(0.45, `rgba(255,107,61,${(0.14 + bassP * 0.16).toFixed(3)})`);
  rg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, TAU);
  ctx.fill();

  // Expanding Swiss geometric diamond shockwaves on real bass kicks (Argon torch shockwave feel!)
  if (audio && audio.bowShocks && audio.bowShocks.length > 0 && mix > 0.02) {
    const sCols = [pal.sparkA, pal.gold, pal.sparkB];
    for (let i = 0; i < audio.bowShocks.length; i++) {
      const sk = audio.bowShocks[i];
      const sr = sk.rad * sh;
      ctx.save();
      ctx.rotate(sk.rot);
      ctx.strokeStyle = sCols[sk.colorIdx % 3];
      ctx.globalAlpha = clamp(sk.alpha * mix, 0, 0.92);
      ctx.lineWidth = sk.lw * sh;
      ctx.strokeRect(-sr * 0.72, -sr * 0.72, sr * 1.44, sr * 1.44);
      ctx.restore();
    }
  }

  const ringProg = sym.burstRingPhase;
  const r1 = (44 + ringProg * 52 + energy * 16) * sh;
  ctx.strokeStyle = midTone;
  ctx.globalAlpha = Math.max(0.16, 0.72 - ringProg * 0.56);
  ctx.lineWidth = 2.0 * sh;
  for (let k = 0; k < 3; k++) {
    const a0 = k * (TAU / 3) + sym.burstArcRot;
    ctx.beginPath();
    ctx.arc(0, 0, r1, a0, a0 + 1.22);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.88;
  ctx.strokeStyle = pal.sparkB;
  ctx.lineWidth = 1.9 * sh;
  ctx.setLineDash([9 * sh, 7 * sh]);
  ctx.beginPath();
  ctx.arc(0, 0, (30 + energy * 10) * sh, sym.burstDashRot, TAU + sym.burstDashRot);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = pal.gold;
  ctx.globalAlpha = Math.min(1, 0.58 + energy * 0.34);
  ctx.lineWidth = 1.6 * sh;
  const sl = (156 + energy * 112) * sh;
  ctx.beginPath();
  ctx.moveTo(-bux * sl * 0.85, -buy * sl * 0.85);
  ctx.lineTo(bux * sl, buy * sl);
  ctx.stroke();

  ctx.strokeStyle = pal.sparkA;
  ctx.globalAlpha = Math.min(1, 0.42 + energy * 0.34);
  ctx.lineWidth = 1.1 * sh;
  ctx.beginPath();
  ctx.moveTo(-bux * sl * 0.6 + bnx * 10 * sh, -buy * sl * 0.6 + bny * 10 * sh);
  ctx.lineTo(bux * sl * 0.7 + bnx * 10 * sh, buy * sl * 0.7 + bny * 10 * sh);
  ctx.moveTo(-bux * sl * 0.75 - bnx * 9 * sh, -buy * sl * 0.75 - bny * 9 * sh);
  ctx.lineTo(bux * sl * 0.55 - bnx * 9 * sh, buy * sl * 0.55 - bny * 9 * sh);
  ctx.stroke();

  // Pure Swiss flat square / bar sparks
  const sparkPalette = [pal.gold, pal.sparkA, pal.sparkB, pal.paperPure];
  if (deterministicMode) {
    for (const sp of STATIC_SPARKS) {
      const dist = sp.d * sh * (1 + energy * 0.14);
      const off = sp.o * sh;
      const sx = bux * dist + bnx * off;
      const sy = buy * dist + bny * off;
      const sz = sp.s * sh;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(bowRad);
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = sparkPalette[sp.c];
      if (sp.kind === "bar") {
        ctx.fillRect(-sz, -1.8 * sh, sz * 2, 3.6 * sh);
      } else {
        ctx.rotate(Math.PI * 0.25);
        ctx.fillRect(-sz * 0.42, -sz * 0.42, sz * 0.84, sz * 0.84);
      }
      ctx.restore();
    }
  } else {
    for (let i = 0; i < sparks.length; i++) {
      const sp = sparks[i];
      const prog = sp.age / sp.life;
      const dist = sp.speed * sh * sp.age * (1 - prog * 0.35);
      const ang = bowRad + (sp.side < 0 ? Math.PI : 0) + sp.spread;
      const sc = (1 - prog * 0.7) * sh;
      ctx.save();
      ctx.translate(Math.cos(ang) * dist, Math.sin(ang) * dist);
      ctx.rotate(bowRad);
      ctx.globalAlpha = Math.max(0, 1 - prog);
      ctx.fillStyle = sparkPalette[sp.colIdx];
      if (sp.kind === "bar") {
        ctx.fillRect(-sp.size * sc, -1.8 * sh, sp.size * 2 * sc, 3.6 * sh);
      } else {
        ctx.rotate(Math.PI * 0.25);
        ctx.fillRect(-sp.size * 0.4 * sc, -sp.size * 0.4 * sc, sp.size * 0.8 * sc, sp.size * 0.8 * sc);
      }
      ctx.restore();
    }
  }

  ctx.globalAlpha = 1;
  drawFourStar(ctx, 0, 0, (23 + energy * 11) * sh, 5.2 * sh, sym.burstStarRot, pal.sparkA, pal.paperPure, 1.5 * sh);
  drawStarburst(ctx, 0, 0, (13 + energy * 6) * sh, 8, sym.burstCoreRot, pal.gold, pal.sparkB, 0.28);
  drawFourStar(ctx, 0, 0, (7 + energy * 3) * sh, 2.0 * sh, Math.PI * 0.25, "#FFFFFF");
  ctx.restore();
}

// Subtle Argon-style Negative-Space Paper Cutout Accents (toggleable via project.json `show_masks`)
// Lower-right slanted wedge (A) & isolated pillar (B) removed so the sculpted hollow silver cello rib,
// all 4 full-bleed parallel 53.13° strings, all 4 orange fine-tuners & the sweeping black swallowtail stay 100% unobstructed!
function drawNegativeSpaceMasks(ctx, L, sym, beat, pal) {
  const { sh, hx, hy } = L;
  const mShift = beat * 6 * sh;
  const cutDrift = (sym ? sym.cutDrift : 0) * (L.S / BASE_S);
  ctx.save();

  // (C) Counter-balance slim vertical paper-color pillar dropping from TOP edge across upper dark beam
  const tx = hx(316);
  const tw = 38 * sh;
  const th = 98 * sh + mShift * 0.7 - cutDrift * 0.4;
  ctx.fillStyle = pal.paper;
  ctx.fillRect(tx, -12, tw, th + 12);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(tx, th - 5.5 * sh, tw, 5.5 * sh);

  // (D) Floating horizontal paper-color slice seated cleanly inside mid-left dark sleeve
  const lxB = hx(138 + L.u * 26);
  const lyB = hy(626 - L.u * 18) + cutDrift * 0.3;
  const lwB = (128 - L.u * 30) * sh;
  const lhB = 24 * sh;
  ctx.fillStyle = pal.paper;
  ctx.fillRect(lxB, lyB, lwB, lhB);
  ctx.fillStyle = pal.ink;
  ctx.fillRect(lxB, lyB, lwB, 2.8 * sh);

  ctx.restore();
}

// Foreground bottom-left 53.13° (3:4:5 exact slope!) kinetic Swiss typography ribbon + V·V archival corner triangle
// Over-bleeds left/bottom by 48px so subtle foreground mouse parallax never exposes an edge seam.
function drawBottomLeftKineticRibbon(ctx, L, sym, pal) {
  const { H, S, ribS, sRad } = L;
  const midTone = pal.isDark ? pal.anchorBright : pal.anchor;
  const bleed = 48;

  const drawDiagLeft = (xb1080, wPerp1080, col) => {
    const xb = xb1080 * ribS;
    const dxH = wPerp1080 * ribS * 1.25;
    const x0 = -bleed;
    const yBot = H + bleed;
    const xbBleed = xb + bleed * 0.75;
    const yAtX0 = (xAtH) => H - (xAtH - x0) * (4 / 3);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(xbBleed, yBot);
    ctx.lineTo(x0, yAtX0(xb));
    ctx.lineTo(x0, yAtX0(xb - dxH));
    ctx.lineTo(xbBleed - dxH, yBot);
    ctx.closePath();
    ctx.fill();
  };

  drawDiagLeft(388, 6.0, pal.gold);
  drawDiagLeft(377, 4.8, pal.sparkB);
  const mx1080 = 367;
  const mw1080 = 42;
  drawDiagLeft(mx1080, mw1080, pal.sparkA);

  // Clipped scrolling Swiss ticker inside the coral 53.13° ribbon (exact integer cycle -> seamless loop!)
  ctx.save();
  {
    const mx = mx1080 * ribS;
    const mw = mw1080 * ribS;
    const dxH = mw * 1.25;
    const x0 = -bleed;
    const yBot = H + bleed;
    const xbBleed = mx + bleed * 0.75;
    const yAtX0 = (xAtH) => H - (xAtH - x0) * (4 / 3);

    ctx.beginPath();
    ctx.moveTo(xbBleed, yBot);
    ctx.lineTo(x0, yAtX0(mx));
    ctx.lineTo(x0, yAtX0(mx - dxH));
    ctx.lineTo(xbBleed - dxH, yBot);
    ctx.closePath();
    ctx.clip();

    const midBotX = mx - dxH * 0.5;
    const midTopY = H - midBotX * (4 / 3);
    const n53x = -0.8;
    const n53y = 0.6;

    ctx.strokeStyle = "rgba(250,249,246,0.48)";
    ctx.lineWidth = 1.0 * ribS;
    ctx.beginPath();
    for (const off of [-mw * 0.36, mw * 0.36]) {
      ctx.moveTo(-bleed + n53x * off, midTopY - bleed * (4 / 3) + n53y * off);
      ctx.lineTo(midBotX + bleed * 0.75 + n53x * off, H + bleed + n53y * off);
    }
    ctx.stroke();

    ctx.save();
    ctx.translate(0, midTopY);
    ctx.rotate(sRad);
    const tickerText = "TENSION · RESONANCE · CLARITY   //   EVERY THOUGHT HAS AN OVERTONE   //   FROM STILLNESS TO FORTISSIMO";
    const tickerTrack = 1.4 * ribS;
    ctx.fillStyle = "rgba(250,249,246,0.95)";
    ctx.font = `700 ${11.5 * ribS}px ${COND}`;
    ctx.textBaseline = "middle";
    let textW = 0;
    for (let i = 0; i < tickerText.length; i++) {
      textW += ctx.measureText(tickerText[i]).width + (i < tickerText.length - 1 ? tickerTrack : 0);
    }
    const segLen = textW + 44 * ribS;
    const scroll = sym.tickerPhase * segLen;
    for (let k = -2; k < 4; k++) {
      const sx = k * segLen + scroll;
      ctx.fillRect(sx, -6.5 * ribS, 2.2 * ribS, 13 * ribS);
      drawTracked(ctx, tickerText, sx + 18 * ribS, 0.5 * ribS, tickerTrack, "left");
    }
    ctx.restore();
  }
  ctx.restore();

  drawDiagLeft(mx1080 - mw1080 * 1.25 - 5, 4.0, pal.paperPure);
  drawDiagLeft(302, 34, pal.beamDark);
  if (pal.isDark) drawDiagLeft(302, 2.0, pal.gold);
  drawDiagLeft(254, 16, pal.anchor);

  // Bottom-left archival corner triangle ("V·V")
  const triX = 216 * ribS;
  const triY = triX * (4 / 3);
  ctx.fillStyle = pal.paperPure;
  ctx.beginPath();
  ctx.moveTo(-bleed, H - triY - bleed * (4 / 3));
  ctx.lineTo(triX + bleed * 0.75, H + bleed);
  ctx.lineTo(-bleed, H + bleed);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = midTone;
  ctx.lineWidth = 2.4 * ribS;
  ctx.beginPath();
  ctx.moveTo(-bleed, H - triY - bleed * (4 / 3));
  ctx.lineTo(triX + bleed * 0.75, H + bleed);
  ctx.stroke();

  const tx0 = 28 * S;
  const tyBase = H - 120 * ribS;
  ctx.fillStyle = pal.ink;
  ctx.font = `italic 700 ${30 * ribS}px ${SERIF}`;
  ctx.textBaseline = "middle";
  drawTracked(ctx, "V·V", tx0, tyBase, 1.6 * ribS, "left");
  ctx.fillStyle = pal.sparkA;
  ctx.fillRect(tx0 + 2 * S, tyBase + 24 * ribS, 18 * ribS, 3 * ribS);
  ctx.fillStyle = midTone;
  ctx.fillRect(tx0 + 2 * S + 22 * ribS, tyBase + 24 * ribS, 40 * ribS, 3 * ribS);
  ctx.fillStyle = pal.ink;
  ctx.font = `700 ${13 * ribS}px ${COND}`;
  drawTracked(ctx, "CON · FUOCO", tx0 + 2 * S, tyBase + 49 * ribS, 2.6 * ribS, "left");
  ctx.fillStyle = pal.slate;
  ctx.font = `600 ${8.8 * ribS}px ${COND}`;
  drawTracked(ctx, "CUTOFF · 2026.06", tx0 + 2 * S, tyBase + 74 * ribS, 1.35 * ribS, "left");
}
