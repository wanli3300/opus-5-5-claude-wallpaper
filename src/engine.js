// Main Wallpaper Engine 60fps Runtime:
// - Native 3440x1440 (21:9 WQHD) with seamless adaptive framing for 16:9 / 21:9 / 32:9 monitors
// - Full DPR scaling, visibilityState pause, zero per-frame allocations
// - Locked hero+strings+fingerOverlay+bowQuads+burst parallax invariant (zero drift!)
// - Wallpaper Engine 128-bin stereo audio listener + property listener
// - Deterministic URL verification hooks (?theme=day|noc&wave=0|1&string=straight|wave|beat&mask=0|1&sweep=0|1&demo=1&p=0..1&t=...&clock=0|1&grain=0..1.5&w=3440&h=1440)
// - Quiet desktop keyboard shortcuts (T theme, L string mode, M masks, I inversion sweep, Space bow pluck)

function formatClock(dateObj) {
  const pad = (n) => (n < 10 ? "0" + n : String(n));
  return `${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;
}

function bootOpusWallpaper(charDataUri) {
  const canvas = document.getElementById("wp");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const params = new URLSearchParams(window.location.search);
  const fixedP = params.has("p") ? parseFloat(params.get("p")) : null;
  const fixedT = params.has("t") ? parseFloat(params.get("t")) : null;
  const fixedBeat = params.has("beat") ? parseFloat(params.get("beat")) : null;
  const fixedMx = params.has("mx") ? parseFloat(params.get("mx")) : null;
  const fixedMy = params.has("my") ? parseFloat(params.get("my")) : null;
  const forceW = params.has("w") ? parseInt(params.get("w"), 10) : null;
  const forceH = params.has("h") ? parseInt(params.get("h"), 10) : null;
  const demoMode = params.get("demo") === "1";
  const deterministic = (fixedP !== null && Number.isFinite(fixedP)) || (fixedT !== null && Number.isFinite(fixedT));

  const parseStringMode = () => {
    const sm = params.get("string");
    if (sm === "wave" || sm === "beat" || sm === "straight") return sm;
    if (params.get("wave") === "1") return "wave";
    if (params.get("wave") === "0") return "straight";
    return "beat"; // Razor-straight when silent; ripples in parallel cello resonance when music plays!
  };

  const settings = {
    theme: params.get("theme") === "noc" ? "noc" : "day",
    stringMode: parseStringMode(),
    audioSensitivity: 1.25,
    animationSpeed: 1.0,
    parallaxStrength: params.has("par") ? clamp(parseFloat(params.get("par")) || 0, 0, 2.0) : 1.0,
    paperGrain: params.has("grain") ? clamp(parseFloat(params.get("grain")) || 0, 0, 1.5) : 0.65,
    showMasks: params.get("mask") !== "0",
    inversionSweep: params.get("sweep") === "1", // OFF by default!
    showClock: params.get("clock") !== "0",
  };

  const audio = new AudioSpectrumBridge();
  const sparks = [];
  let heroImg = null;
  let fingerOverlay = null;
  let grainDay = null;
  let grainNoc = null;

  let logicalW = DEFAULT_W;
  let logicalH = BASE_H;
  let layout = computeLayout(logicalW, logicalH, 3094 / 1766);

  // Smooth spring-damped mouse parallax (-1 .. +1)
  let mouseTargetX = 0;
  let mouseTargetY = 0;
  let mouseX = 0;
  let mouseY = 0;

  let elapsed = fixedT !== null && Number.isFinite(fixedT)
    ? fixedT
    : (fixedP !== null && Number.isFinite(fixedP) ? fixedP * LOOP_SECONDS : 0);
  let manualPulse = 0;
  let lastBeatSlot = -1;
  let lastTs = performance.now();
  let isWallpaperEngine = typeof window.wallpaperRegisterAudioListener === "function" || params.get("we") === "1";
  let weAudioRegistered = false;
  let wePaused = false;
  let docHidden = Boolean(document.hidden);
  let rafId = 0;

  function tryRegisterWEAudio() {
    if (weAudioRegistered) return;
    if (typeof window.wallpaperRegisterAudioListener === "function") {
      isWallpaperEngine = true;
      try {
        window.wallpaperRegisterAudioListener((audioArray) => {
          audio.feed(audioArray);
        });
        weAudioRegistered = true;
      } catch (_) {
        // Ignore registration error outside WE host
      }
    }
  }

  function isEffectivelyPaused() {
    if (wePaused) return true;
    if (!isWallpaperEngine && docHidden) return true;
    return false;
  }

  function resumeLoopIfReady() {
    if (!isEffectivelyPaused() && !deterministic) {
      lastTs = performance.now();
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function spawnBurst(count, strength = 1.0) {
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const spread = (Math.random() - 0.5) * 0.65;
      const speed = (170 + Math.random() * 380) * strength;
      sparks.push({
        age: 0,
        life: 0.48 + Math.random() * 0.46,
        side,
        spread,
        speed,
        size: 5 + Math.random() * 10,
        colIdx: i % 4,
        kind: i % 3 === 0 ? "bar" : "sq",
      });
    }
    if (sparks.length > 64) {
      sparks.splice(0, sparks.length - 64);
    }
  }

  function resizeCanvas() {
    const vw = forceW && forceW > 0 ? forceW : Math.max(320, window.innerWidth || DEFAULT_W);
    const vh = forceH && forceH > 0 ? forceH : Math.max(240, window.innerHeight || BASE_H);
    const viewAspect = vw / vh;

    // Anchor vertical logical resolution at 1440px (exact native 3440x1440 at 21:9, 2560x1440 at 16:9!)
    logicalH = BASE_H;
    logicalW = clamp(Math.round(BASE_H * viewAspect), 2280, 4200);
    // Snap near-standard 21:9 (3440/1440 = 2.38889) to exact 3440
    if (Math.abs(logicalW - 3440) <= 12) logicalW = 3440;
    // Snap near-standard 16:9 (2560/1440 = 1.77778) to exact 2560
    if (Math.abs(logicalW - 2560) <= 12) logicalW = 2560;

    // Always guarantee full native 1440p render buffer (e.g. exact 3440x1440) even under Windows 125%/150% DPI scaling in WE CEF
    const bufW = forceW && forceW > 0 ? forceW : logicalW;
    const bufH = forceH && forceH > 0 ? forceH : logicalH;

    if (canvas.width !== bufW || canvas.height !== bufH) {
      canvas.width = bufW;
      canvas.height = bufH;
    }
    const imgAspect = heroImg && heroImg.naturalHeight ? heroImg.naturalWidth / heroImg.naturalHeight : 3094 / 1766;
    layout = computeLayout(logicalW, logicalH, imgAspect);
  }

  // 1:1 mirror of argon_gemini_3440 parallax architecture:
  // - Poster frame (grid, indices 01..11, left Doric spine, bottom-left V·V ribbon, ALL 4 white negative-space masks A/B/C/D,
  //   upper split wedge, right editorial column, 10-bar strip, PL. 05) stays ROCK-SOLID at (0, 0) mouse offset!
  // - Watermarks: horizontal opposite drift only (wmDriftX - mx * 16, 0 Y shift — Argon L533-535).
  // - Diagonal beams: (-mx * 11, -my * 8 — Argon L540).
  // - Astrolabe: stays softly seated behind hero (charCenter - mx * 16 = floatX + mx * 4, floatY + my * 1 — Argon L613-614).
  // - Resonator disk: (drift1 * 0.6 - mx * 12, -drift2 * 0.4 - my * 9 — Argon L739-740).
  // - Hero + halo + 4 parallel strings + left fingers + bow + burst: (floatX + mx * 20, floatY + my * 12 — Argon L1884-1885),
  //   gliding smoothly BEHIND the stationary white paper cutout masks (A/B/C/D) and through braided OPUS 5.5!
  function renderSinglePolarity(pal, sym, beat, clockText, mx, my) {
    const L = layout;
    const sc = L.S / BASE_S; // 1.0 at native 1440p

    const floatX = sym.floatX * sc;
    const floatY = sym.floatY * sc;
    // Calibrated Argon-style linear 2.5D window parallax:
    // Full smooth travel up to parallax=2.0 while keeping 4 parallel strings inside their clean paper corridor
    // and keeping rose ribbon tip braided inside letter "S" at every corner!
    const heroX = floatX + mx * 16 * sc;
    const heroY = Math.max(-(L.bottomBleedPx - 1), floatY + my * 10 * sc);

    const wmX = (sym.wmDriftX - mx * 16) * sc;
    const vaultX = -mx * 6 * sc;
    const vaultY = -my * 4 * sc;
    const astroOffX = floatX + mx * 4 * sc;  // Argon L613: softly anchored behind hero head
    const astroOffY = floatY + my * 1 * sc;  // Argon L614
    const beamX = -mx * 8 * sc;              // Calm recessed 53.13° highway (zero collision with 4 parallel strings!)
    const beamY = -my * 6 * sc;
    const diskOffX = (sym.drift1 * 0.6 - mx * 12) * sc;  // Argon L739
    const diskOffY = (-sym.drift2 * 0.4 - my * 9) * sc;  // Argon L740
    const splitDriftY = sym.drift2 * 0.5 * sc;           // Argon L768 (0 mouse offset!)

    // 1. Fixed poster surface: modular Swiss grid + grid-locked indices (01..11), imprints, 10-bar overtone strip & PL. 05 folio
    drawSwissModularGrid(ctx, L, pal);
    drawSwissGridAccents(ctx, L, pal, beat, audio);

    // 2. Monumental hollow watermarks (pure horizontal drift, zero Y shift)
    drawWatermarks(ctx, L, pal, wmX);

    // 3. Concert-hall concentric vault arch ribs
    ctx.save();
    ctx.translate(vaultX, vaultY);
    drawVaultArches(ctx, L, pal, beat);
    ctx.restore();

    // 4. Musica Viva concentric arc astrolabe (anchored gently behind hero center, -16/-11 relative to hero!)
    ctx.save();
    ctx.translate(astroOffX, astroOffY);
    drawSwissAstrolabe(ctx, L, sym, beat, audio, pal);
    ctx.restore();

    // 5. Recessed 53.13° Constructivist diagonal beams & bow guide hairlines (-11, -8)
    ctx.save();
    ctx.translate(beamX, beamY);
    drawConstructivistBeams(ctx, L, pal);
    ctx.restore();

    // 6. Recessed sound-hole resonator disk (-12, -9)
    ctx.save();
    ctx.translate(diskOffX, diskOffY);
    drawResonatorDisk(ctx, L, beat, audio, pal);
    ctx.restore();

    // 7. Upper-center open split wine-plum triangle (0 mouse parallax, subtle Y breath)
    drawUpperSplitWedge(ctx, L, pal, splitDriftY);

    // 8. Fixed Left Fluted Doric Spine (flush to x = 0, with subtle live stereo L/R VU bars!)
    drawLeftDoricSpine(ctx, L, sym, pal, audio, beat);

    // 9. Fixed Right editorial column BACK weave (O & U + Grand Staff 5-line grid BEHIND invading hair!)
    //    Bow-tip acoustic trigger hairline tracks live hero bow tip seamlessly.
    drawRightColumnBackWeave(ctx, L, sym, beat, audio, pal, heroX, heroY);

    // 10. Floating HERO layer (+20, +12 — locked 1:1 with halo, 4 parallel strings, fingers, bow & rosin burst!)
    ctx.save();
    ctx.translate(heroX, heroY);
    drawHalo(ctx, L, sym, pal, false, beat);
    if (heroImg) {
      ctx.drawImage(heroImg, L.cx, L.cy, L.cw, L.ch);
    }
    drawHalo(ctx, L, sym, pal, true, beat);
    drawParallelSubstituteStrings(ctx, L, sym, beat, audio, pal, settings.stringMode);
    drawHandAndBowOverStrings(ctx, L, heroImg, fingerOverlay);
    drawBowContactBurst(ctx, L, sym, beat, audio, pal, sparks, deterministic);
    ctx.restore();

    // 11. Fixed Foreground Negative-Space Paper Cutouts (ALL 4: A, B, C, D — exact Argon L1218-1238!)
    //     Hero, cello, 4 parallel strings & dark sleeve glide smoothly BEHIND these stationary white paper windows!
    if (settings.showMasks) {
      drawNegativeSpaceMasks(ctx, L, sym, beat, pal);
    }

    // 12. Fixed Foreground bottom-left 53.13° kinetic coral typography ribbon + V·V triangle
    drawBottomLeftKineticRibbon(ctx, L, sym, pal);

    // 13. Fixed Right editorial column FRONT weave (P, S, 5.5, CONCERTO, curly brace {, live stereo L/R waves, I–V ledger!)
    drawRightColumnFrontWeave(ctx, L, sym, beat, audio, pal, clockText);

    // 14. Matte gallery paper grain unify pass (matches Argon multiply feel on Daylight!)
    if (settings.paperGrain > 0.01) {
      const pat = pal.isDark ? grainNoc : grainDay;
      if (pat) {
        ctx.save();
        ctx.globalAlpha = clamp(settings.paperGrain, 0, 1.5) * (pal.isDark ? 0.032 : 0.036);
        if (!pal.isDark) ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, L.W, L.H);
        ctx.restore();
      }
    }

    return { heroX, heroY };
  }

  function renderFrame() {
    const p = fixedP !== null && Number.isFinite(fixedP)
      ? fixedP
      : (elapsed / LOOP_SECONDS);
    const sym = computeSymphonyState(p);

    if (demoMode) {
      audio.fillDemoSpectrum(sym.p, settings.audioSensitivity);
    }

    const baseBeat = demoMode
      ? audio.beat
      : Math.max(audio.beat * audio.activeMix, manualPulse + sym.autoHum * (1 - audio.activeMix * 0.65));
    const beat = fixedBeat !== null && Number.isFinite(fixedBeat) ? clamp(fixedBeat, 0, 1.2) : clamp(baseBeat, 0, 1.15);

    const pal = PALETTES[settings.theme] || PALETTES.day;
    const altPal = pal.isDark ? PALETTES.day : PALETTES.noc;

    document.documentElement.style.background = pal.paper;
    document.body.style.background = pal.paper;

    const hasForcedPointer = (fixedMx !== null && Number.isFinite(fixedMx)) || (fixedMy !== null && Number.isFinite(fixedMy));
    const effX = hasForcedPointer ? clamp(fixedMx || 0, -1, 1) : (deterministic ? 0 : mouseX);
    const effY = hasForcedPointer ? clamp(fixedMy || 0, -1, 1) : (deterministic ? 0 : mouseY);
    // Exact linear Argon scaling (full 2x range when user sets parallax_strength = 2.0!)
    const mx = effX * settings.parallaxStrength;
    const my = effY * settings.parallaxStrength;

    // Deterministic frozen clock label when ?p= or ?t= is set so p=0.00 === p=1.00 bit-for-bit!
    const clockText = settings.showClock
      ? (deterministic ? "09:22:00" : formatClock(new Date()))
      : null;

    ctx.save();
    ctx.setTransform(canvas.width / layout.W, 0, 0, canvas.height / layout.H, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const { heroX, heroY } = renderSinglePolarity(pal, sym, beat, clockText, mx, my);

    if (settings.inversionSweep && sym.sweepActive) {
      renderInversionSweepOverlay(ctx, layout, sym, altPal, heroX, heroY, (targetPal) => {
        renderSinglePolarity(targetPal, sym, beat, clockText, mx, my);
      });
    }

    ctx.restore();
  }

  function tick(now) {
    if (!weAudioRegistered) tryRegisterWEAudio();
    if (isEffectivelyPaused() || deterministic) return;
    const rawDt = (now - lastTs) * 0.001;
    lastTs = now;
    const dt = clamp(rawDt, 0.001, 0.05);

    elapsed = (elapsed + dt * settings.animationSpeed) % LOOP_SECONDS;

    if (!demoMode) {
      audio.update(dt, settings.audioSensitivity);
      if (audio.justHitBeat) {
        spawnBurst(Math.round(7 + audio.justHitStrength * 9), audio.justHitStrength);
      } else if (audio.activeMix > 0.12) {
        // Continuous music-coupled rosin spark cadence (faster during energetic string/rock passages!)
        audio.sparkAccum += dt * (4.0 + audio.rms * 18.0 + audio.highPulse * 14.0);
        if (audio.sparkAccum >= 1.0) {
          const emit = Math.min(4, Math.floor(audio.sparkAccum));
          audio.sparkAccum -= emit;
          spawnBurst(emit, 0.72 + audio.rms * 0.65);
        }
      } else if (audio.activeMix < 0.08) {
        // Silent idle: ZERO fake beat/manualPulse twitches! Keep only ultra-subtle floating rosin dust near bow.
        const slot = Math.floor(elapsed * 0.6);
        if (slot !== lastBeatSlot) {
          lastBeatSlot = slot;
          if (slot % 2 === 0) spawnBurst(2, 0.35);
        }
      }
    } else {
      const slot = Math.floor(elapsed * 2.5);
      if (slot !== lastBeatSlot) {
        lastBeatSlot = slot;
        const m5 = ((slot % 5) + 5) % 5;
        if (m5 === 0) spawnBurst(10, 1.0);
        else if (m5 === 3) spawnBurst(6, 0.78);
      }
    }

    manualPulse *= Math.pow(0.08, dt);

    for (let i = sparks.length - 1; i >= 0; i--) {
      sparks[i].age += dt;
      if (sparks[i].age >= sparks[i].life) {
        sparks.splice(i, 1);
      }
    }

    const kMouse = 1 - Math.exp(-dt * 4.5);
    mouseX += (mouseTargetX - mouseX) * kMouse;
    mouseY += (mouseTargetY - mouseY) * kMouse;

    renderFrame();
    rafId = window.requestAnimationFrame(tick);
  }

  // Wallpaper Engine 128-bin stereo audio hook (with late-injection retries matching Argon)
  tryRegisterWEAudio();
  window.addEventListener("DOMContentLoaded", tryRegisterWEAudio);
  window.addEventListener("load", tryRegisterWEAudio);

  // Wallpaper Engine user property hook
  window.wallpaperPropertyListener = {
    applyUserProperties(props) {
      isWallpaperEngine = true;
      tryRegisterWEAudio();
      if (!props) return;
      if (props.theme_mode && props.theme_mode.value !== undefined) {
        settings.theme = props.theme_mode.value === "noc" ? "noc" : "day";
      }
      if (props.string_mode && props.string_mode.value !== undefined) {
        const v = String(props.string_mode.value);
        if (v === "straight" || v === "wave" || v === "beat") settings.stringMode = v;
      }
      if (props.audio_sensitivity && props.audio_sensitivity.value !== undefined) {
        const v = Number(props.audio_sensitivity.value);
        if (Number.isFinite(v)) settings.audioSensitivity = clamp(v, 0.2, 3.0);
      }
      if (props.animation_speed && props.animation_speed.value !== undefined) {
        const v = Number(props.animation_speed.value);
        if (Number.isFinite(v)) settings.animationSpeed = clamp(v, 0.2, 2.5);
      }
      if (props.parallax_strength && props.parallax_strength.value !== undefined) {
        const v = Number(props.parallax_strength.value);
        if (Number.isFinite(v)) settings.parallaxStrength = clamp(v, 0, 2.0);
      }
      if (props.paper_grain && props.paper_grain.value !== undefined) {
        const v = Number(props.paper_grain.value);
        if (Number.isFinite(v)) settings.paperGrain = clamp(v, 0, 1.5);
      }
      if (props.show_masks && props.show_masks.value !== undefined) {
        settings.showMasks = Boolean(props.show_masks.value);
      }
      if (props.inversion_sweep && props.inversion_sweep.value !== undefined) {
        settings.inversionSweep = Boolean(props.inversion_sweep.value);
      }
      if (props.show_clock && props.show_clock.value !== undefined) {
        settings.showClock = Boolean(props.show_clock.value);
      }
      renderFrame();
    },
    setPaused(isPaused) {
      wePaused = Boolean(isPaused);
      if (wePaused) {
        window.cancelAnimationFrame(rafId);
      } else {
        resumeLoopIfReady();
      }
    },
  };

  const onPointerMove = (e) => {
    const w = Math.max(1, window.innerWidth || DEFAULT_W);
    const h = Math.max(1, window.innerHeight || BASE_H);
    mouseTargetX = clamp((e.clientX / w - 0.5) * 2, -1, 1);
    mouseTargetY = clamp((e.clientY / h - 0.5) * 2, -1, 1);
  };
  const onPointerLeave = () => {
    mouseTargetX = 0;
    mouseTargetY = 0;
  };
  if (window.PointerEvent) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
  } else {
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave, { passive: true });
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    if (deterministic || isEffectivelyPaused()) renderFrame();
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    docHidden = Boolean(document.hidden);
    if (isEffectivelyPaused()) {
      window.cancelAnimationFrame(rafId);
    } else {
      resumeLoopIfReady();
    }
  });

  // Subtle hotkeys for browser / desktop testing
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      manualPulse = 1.0;
      spawnBurst(14, 1.15);
    } else if (e.key === "t" || e.key === "T") {
      settings.theme = settings.theme === "day" ? "noc" : "day";
      if (deterministic) renderFrame();
    } else if (e.key === "l" || e.key === "L") {
      settings.stringMode = settings.stringMode === "straight" ? "wave" : settings.stringMode === "wave" ? "beat" : "straight";
      if (deterministic) renderFrame();
    } else if (e.key === "m" || e.key === "M") {
      settings.showMasks = !settings.showMasks;
      if (deterministic) renderFrame();
    } else if (e.key === "i" || e.key === "I") {
      settings.inversionSweep = !settings.inversionSweep;
      if (deterministic) renderFrame();
    }
  });

  // Expose lightweight read-only diagnostic hook for automated testing
  window.__OPUS_WP__ = {
    getLayout: () => layout,
    getSettings: () => ({ ...settings }),
    computeSymphonyState,
    AudioSpectrumBridge,
    renderAt(pVal) {
      elapsed = (((pVal % 1) + 1) % 1) * LOOP_SECONDS;
      renderFrame();
    },
  };

  grainDay = createPaperGrainPattern(ctx, false);
  grainNoc = createPaperGrainPattern(ctx, true);

  const img = new Image();
  img.decoding = "sync";
  const start = () => {
    if (img.naturalWidth > 0) {
      heroImg = img;
      try {
        fingerOverlay = buildFingerOverlay(img);
      } catch (_) {
        fingerOverlay = null;
      }
    }
    resizeCanvas();
    renderFrame();
    resumeLoopIfReady();
  };
  img.onload = start;
  img.onerror = start;
  img.src = charDataUri;
}
