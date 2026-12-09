// Optional Periodic 53.13° (3:4:5) Semantic Inversion Mask Choreography (Daylight <-> Nocturne)
// OFF by default in project.json (honoring user's clean-desktop preference — toggle via Wallpaper Engine property or key "I").
// Strictly protects her blank face/head from opaque border slashes using evenodd clipping (withHeadSanctuaryExclusion).

function withHeadSanctuaryExclusion(ctx, L, pxHero, pyHero, drawFn) {
  const { W, H, faceX, faceY, faceRx, faceRy } = L;
  ctx.save();
  ctx.beginPath();
  // Outer canvas rectangle
  ctx.rect(-64, -64, W + 128, H + 128);
  // Inner sanctuary ellipse around her head/blank face (subtracted via evenodd rule!)
  ctx.ellipse(faceX + pxHero, faceY + pyHero, faceRx, faceRy, -0.14, 0, TAU);
  ctx.clip("evenodd");
  drawFn();
  ctx.restore();
}

// Trace a crisp 53.13° (dx/dy = 0.75) diagonal curtain spanning xTopLeft..xTopRight at y=0
function traceDiagonalCurtain(ctx, H, xTop0, xTop1) {
  const shift = H * CFG.stringSlopeDXDY; // exact 3:4:5 slope!
  ctx.beginPath();
  ctx.moveTo(xTop0, -2);
  ctx.lineTo(xTop1, -2);
  ctx.lineTo(xTop1 + shift, H + 2);
  ctx.lineTo(xTop0 + shift, H + 2);
  ctx.closePath();
}

function renderInversionSweepOverlay(ctx, L, sym, altPal, pxHero, pyHero, renderSceneFn) {
  if (!sym.sweepActive || sym.sweepProgress <= 0.001) return;
  const { W, H, S } = L;
  const prog = sym.sweepProgress; // 0 -> 1 -> 0 smoothly

  // Dual balanced Swiss 53.13° diagonal windows sweeping inward cleanly without touching the face edge
  const bandW = (340 + prog * 720) * S;
  const rightCenter = W * 0.74 - (1 - prog) * 380 * S;
  const r0 = rightCenter - bandW * 0.5;
  const r1 = rightCenter + bandW * 0.5;

  const leftBandW = (140 + prog * 280) * S;
  const l0 = -H * 0.75 + prog * 460 * S;
  const l1 = l0 + leftBandW;

  // 1. Render semantic alternate-polarity scene (Day <-> Nocturne) inside the clipped diagonal windows,
  //    excluding the head sanctuary ellipse so her face/star stays 100% pure & un-slashed!
  withHeadSanctuaryExclusion(ctx, L, pxHero, pyHero, () => {
    ctx.save();
    const shift = H * CFG.stringSlopeDXDY;
    ctx.beginPath();
    // Right editorial window
    ctx.moveTo(r0, -2);
    ctx.lineTo(r1, -2);
    ctx.lineTo(r1 + shift, H + 2);
    ctx.lineTo(r0 + shift, H + 2);
    ctx.closePath();
    // Left gallery counterpoint strip
    ctx.moveTo(l0, -2);
    ctx.lineTo(l1, -2);
    ctx.lineTo(l1 + shift, H + 2);
    ctx.lineTo(l0 + shift, H + 2);
    ctx.closePath();
    ctx.clip();
    renderSceneFn(altPal);
    ctx.restore();

    // Crisp Swiss architectural leading/trailing accent rules along the 53.13° sweep edges
    const drawEdgeRule = (xTop, col, lw) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = lw * S;
      ctx.beginPath();
      ctx.moveTo(xTop, -2);
      ctx.lineTo(xTop + shift, H + 2);
      ctx.stroke();
      ctx.restore();
    };
    const a = smoothstep(0, 0.25, prog);
    ctx.save();
    ctx.globalAlpha = a;
    drawEdgeRule(r0, altPal.sparkA, 4.5);
    drawEdgeRule(r0 - 10 * S, altPal.gold, 1.8);
    drawEdgeRule(r1, altPal.anchorBright, 3.0);
    drawEdgeRule(l1, altPal.sparkB, 3.2);
    ctx.restore();
  });
}
