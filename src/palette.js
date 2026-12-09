// Palette lock: 「典藏酒红梅」 (Vintage Wine-Plum Opera — ZERO green/teal/blue/violet)
// Shared constants, geometry solver (native 3440x1440 + seamless 16:9 / 32:9 adaptation),
// strictly periodic symphony state solver, deterministic paper grain tile, and 128-bin stereo audio bridge.

const TAU = Math.PI * 2;
const BASE_H = 1440;
const DEFAULT_W = 3440;
const BASE_S = BASE_H / 1080; // exact 4/3 = 1.333333...
const LOOP_SECONDS = 60.0;    // exact seamless periodic cycle

const FONT = '"Helvetica Neue", "Bahnschrift", "DIN Alternate", "Segoe UI", Arial, sans-serif';
const COND = '"Bahnschrift", "DIN Alternate", "Helvetica Neue", "Segoe UI", Arial, sans-serif';
const SERIF = '"Garamond", "Palatino Linotype", "Book Antiqua", Georgia, serif';

const PALETTES = {
  day: {
    id: "day",
    isDark: false,
    paper: "#F4F1EC",
    paperPure: "#FAF9F6",
    ink: "#21131B",
    beamDark: "#21131B",
    wedgeDark: "#21131B",
    inkSoft: "rgba(33, 19, 27, 0.78)",
    inkRule: "rgba(33, 19, 27, 0.22)",
    inkHair: "rgba(33, 19, 27, 0.11)",
    slate: "#6B5A63",
    grid: "rgba(33, 19, 27, 0.062)",
    gridSub: "rgba(33, 19, 27, 0.028)",
    cross: "rgba(158, 56, 92, 0.34)",
    watermark: "rgba(33, 19, 27, 0.048)",
    whisper: "rgba(158, 56, 92, 0.048)",
    anchor: "#9E385C",
    anchorDeep: "#5E1E36",
    anchorBright: "#9E385C",
    anchorGroove: "rgba(94, 30, 54, 0.44)",
    sparkA: "#FF6B3D",
    sparkB: "#EB5496",
    gold: "#FFB854",
    goldHi: "#FFE099",
    swatches: ["#21131B", "#5E1E36", "#9E385C", "#EB5496", "#FF6B3D", "#FFB854"],
    stringCols: ["#EDA238", "#FF6B3D", "#EB5496", "#C9487A"],
    staffLine: "rgba(33, 19, 27, 0.26)",
    haloBackDark: "#21131B",
    haloDash: "rgba(158, 56, 92, 0.42)",
    astroCore: "rgba(33, 19, 27, 0.18)",
    bowWire: "rgba(158, 56, 92, 0.34)",
    grainLight: 255,
    grainDark: 33,
  },
  noc: {
    id: "noc",
    isDark: true,
    paper: "#160C12",
    paperPure: "#21121B",
    ink: "#F4F1EC",
    beamDark: "#2B1520",
    wedgeDark: "#23101A",
    inkSoft: "rgba(244, 241, 236, 0.84)",
    inkRule: "rgba(244, 241, 236, 0.24)",
    inkHair: "rgba(244, 241, 236, 0.10)",
    slate: "#A8959F",
    grid: "rgba(255, 184, 84, 0.072)",
    gridSub: "rgba(255, 184, 84, 0.030)",
    cross: "rgba(255, 120, 180, 0.34)",
    watermark: "rgba(199, 76, 120, 0.085)",
    whisper: "rgba(255, 201, 115, 0.048)",
    anchor: "#591E35",
    anchorDeep: "#381120",
    anchorBright: "#C74C78",
    anchorGroove: "rgba(20, 10, 16, 0.48)",
    sparkA: "#FF8257",
    sparkB: "#FF78B4",
    gold: "#FFC973",
    goldHi: "#FFE8B3",
    swatches: ["#F4F1EC", "#A8959F", "#C74C78", "#FF78B4", "#FF8257", "#FFC973"],
    stringCols: ["#FFE8B3", "#FFC973", "#FF8257", "#FF78B4"],
    staffLine: "rgba(244, 241, 236, 0.28)",
    haloBackDark: "#0D070B",
    haloDash: "rgba(255, 201, 115, 0.45)",
    astroCore: "rgba(244, 241, 236, 0.20)",
    bowWire: "rgba(255, 201, 115, 0.40)",
    grainLight: 244,
    grainDark: 10,
  },
};

// Exact calibrated sprite anchors from approved foundation v20 (1547x883 logical basis -> exact 2x 3094x1766 PNG)
const CFG = {
  refW: 1547,
  refH: 883,
  charH1080: 948,
  leftMargin1080: 28,
  bottomBleed1080: 28, // ~40px bottom bleed below y=1440 (matches Argon's +44px bleed for full linear parallax=2.0!)
  // Exact 3:4:5 Pythagorean angle (53.1301°, dx/dy = 0.75) shared globally across ALL ↘ diagonals
  stringAngleDeg: 53.13010235415598,
  stringSlopeDXDY: 0.75,
  stringSpacing1080: 8.8,
  bowAngleDeg: -22.85,
  bowU: 0.4059,
  bowV: 0.6938,
  bowTipU: 956 / 1547,
  bowTipV: 456 / 883,
  stringCenterU: 0.3125,
  stringCenterV: 0.4756,
  roseTipU: 0.9948,
  roseTipV: 0.0974,
  faceU: 0.3574,
  faceV: 0.2834,
  diskX1080: 1126,
  diskY1080: 636,
  diskR1080: 152,
  // Ruler-straight dual bow quads (wood stick & white hair, leaving hollow slot between them OPEN!)
  bowStickQuad: [[568, 618.5], [728, 551.0], [729, 559.0], [571, 626.5]],
  bowHairQuad:  [[580, 629.5], [728, 566.5], [730, 575.0], [582, 637.5]],
  // Source crop for pixel-exact anti-aliased skin overlay of her 4 gripping left fingers
  fingerBox: { x0: 242, y0: 133, x1: 334, y1: 230 },
  haloU: 0.3519,
  haloV: -0.008,
  haloRx1080: 174,
  haloRy1080: 22,
  astroU: 0.355,
  astroV: 0.45,
};

const WORDMARK_UNIT_W = 606; // exact internal width of drawOpusWordmark (O+P+U+S+5.5)

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Compute unified responsive geometry anchored at H = 1440.
// At 16:9 (W=2560, u=0): reproduces approved v20 1920x1080 layout scaled by exact 4/3!
// At 21:9 (W=3440, u=1): expands into a balanced native ultrawide poster while locking
// rose hair ribbon <-> O/P/U/S braid, flame tuft <-> CONCERTO, mid blade <-> Grand Staff,
// and wedge A <-> fine-tuners & 4 parallel strings to sub-pixel precision!
function computeLayout(W, H, imgAspect) {
  const aspect = imgAspect || (3094 / 1766);
  const S = H / 1080; // 1.333333 at 1440p
  const baseW = 1920 * S; // 2560 at 1440p
  const extra = Math.max(0, W - baseW);
  const u = clamp(extra / (880 * (S / BASE_S)), 0, 1.35); // 0 at 16:9, 1 at 3440x1440

  const sw = Math.round((152 + u * 16) * S); // 203 at 16:9, 224 at 21:9
  // Absorb extra +22*S into bottomBleed1080=28 so head/halo Y stays identical while giving ~40px bleed below y=1440
  const ch = Math.round((CFG.charH1080 + 22 + u * 36) * S);
  const sh = ch / CFG.charH1080;
  const cw = ch * aspect;
  const bottomBleedPx = CFG.bottomBleed1080 * sh;
  const cy = H - ch + bottomBleedPx;

  // Monumental right editorial column matching argon_gemini_3440's balanced 21:9 proportion (16:9 stays verbatim v20!)
  const wordScale = 0.85 * sh * (1 + u * 0.215); // ~1.16 at 16:9, ~1.46 at 21:9
  const colW = WORDMARK_UNIT_W * wordScale;      // ~703 at 16:9, ~885 at 21:9
  const rightPad = (70 + u * 32) * S;            // 93 at 16:9, 136 at 21:9
  const rxEdge = W - rightPad;                   // 2467 at 16:9, 3304 at 21:9
  const lx = rxEdge - colW;                      // 1764 at 16:9, 2419 at 21:9

  // Left-hero anchoring mirroring argon_gemini_3440 (face at ~30.5% on 21:9, zero huge empty void beside left Doric spine;
  // at u=0 16:9 smoothly matches exact v20 cx=37.3 -> rose ribbon weaves O/P/U/S;
  // at u=1 21:9 hero sits tight against left Doric spine & rose tip sweeps gracefully across "O" with airy gallery between!)
  const cx16 = lx + 406.2 * wordScale - cw * CFG.roseTipU;
  const cx21 = Math.round(154 * S); // ~205 at 3440x1440 -> faceX ≈ 1045 (30.4%, exact mirror of Argon's 69.2%!)
  const cx = u <= 0.001 ? cx16 : cx16 * (1 - clamp(u, 0, 1)) + cx21 * clamp(u, 0, 1);
  // Hero-anchored coordinate transform (matches v20 1920x1080 cx0=28, cy0=138 identically!)
  const hx = (x1080) => cx + (x1080 - CFG.leftMargin1080) * sh;
  const hy = (y1080) => cy + (y1080 - 138) * sh;

  const bowX = cx + cw * CFG.bowU;
  const bowY = cy + ch * CFG.bowV;
  const bowTipX = cx + cw * CFG.bowTipU;
  const bowTipY = cy + ch * CFG.bowTipV;
  const haloX = cx + cw * CFG.haloU;
  const haloY = cy + ch * CFG.haloV;
  const astroX = cx + cw * CFG.astroU;
  const astroY = cy + ch * CFG.astroV;
  const faceX = cx + cw * CFG.faceU;
  const faceY = cy + ch * CFG.faceV;

  // Vertical anchor for OPUS 5.5 tracks the rose hair curve directly
  const opusY = hy(250) - u * 20 * S;
  const opusH = 118 * wordScale;

  // Right column scale factor (smoothly bridges 16:9 -> 21:9 typography density)
  const cs = colW / 515; // 1.3333 at 16:9, 1.5435 at 21:9
  const gridStepX = 160 * S; // 213.33px modular Swiss column
  const gridStepY = 180 * S; // 240px modular Swiss row
  const gridX0 = sw + 16 * S;

  return {
    W, H, S, sh, cs, u, extra, aspect,
    sw, ch, cw, cx, cy, bottomBleedPx,
    hx, hy,
    bowX, bowY, bowTipX, bowTipY,
    haloX, haloY, astroX, astroY,
    faceX, faceY,
    faceRx: 148 * sh,
    faceRy: 168 * sh,
    sRad: (CFG.stringAngleDeg * Math.PI) / 180,
    bowRad: (CFG.bowAngleDeg * Math.PI) / 180,
    diskX: hx(CFG.diskX1080),
    diskY: hy(CFG.diskY1080),
    diskR: CFG.diskR1080 * sh,
    wordScale, colW, rightPad, rxEdge, lx,
    opusY, opusH,
    gridStepX, gridStepY, gridX0,
    // Keep left kinetic ribbon at exact S so it NEVER clips "60 FPS / 2CH" on the Doric spine!
    ribS: S,
  };
}

// Strictly periodic state solver: computeSymphonyState(0) === computeSymphonyState(1) (diff <= 1e-12)
function computeSymphonyState(rawP) {
  const p = ((rawP % 1) + 1) % 1; // maps 1.0 -> 0.0 cleanly; trig terms also exact integer multiples of TAU
  const angle = p * TAU;
  // Optional 53.13° diagonal polarity inversion sweep parked strictly at 0 on p=0 and p=1, peaking at p=0.675
  let sweepProgress = 0;
  let sweepActive = false;
  if (p > 0.56 && p < 0.79) {
    sweepActive = true;
    const local = (p - 0.56) / 0.23; // 0..1
    if (local < 0.44) {
      sweepProgress = smoothstep(0, 1, local / 0.44);
    } else if (local < 0.58) {
      sweepProgress = 1.0;
    } else {
      sweepProgress = 1.0 - smoothstep(0, 1, (local - 0.58) / 0.42);
    }
  }

  return {
    p,
    // Exact integer cycles over LOOP_SECONDS = 60s
    slowRot: -angle,                    // 1 full majestic revolution per 60s
    starOuterRot: -0.2 - angle * 2,
    starInnerRot: angle * 3,
    haloDashPhase: (p * 72) % 1,        // multiply by dash period (12+9)*sh
    burstRingPhase: (p * 42) % 1,       // expanding concentric bow pulse
    burstArcRot: -angle * 7,
    burstDashRot: angle * 11,
    burstStarRot: 0.08 - angle * 5,
    burstCoreRot: angle * 9,
    stringPhase1: angle * 120,          // fast harmonic cello resonance
    stringPhase2: angle * 198,
    staffPhaseA: angle * 48,
    staffPhaseB: angle * 68,
    staffPhaseC: angle * 36,
    rowBreathPhase: angle * 20,
    tickerPhase: (p * 4) % 1,           // exact 4 seamless ticker cycles per 60s (matches calm ~53px/s gallery speed)
    autoHum: 0.02 + 0.015 * Math.sin(angle * 4), // calm 15s gallery breath (zero silent twitching!)
    // Calm Argon-style ambient float & drift (exact 0 at p=0 & p=1 -> seamless loop!)
    floatX: Math.sin(angle * 2) * 4,
    floatY: Math.sin(angle * 3) * 6,
    wmDriftX: Math.sin(angle * 2) * 28,
    drift1: Math.sin(angle * 2) * 14,
    drift2: Math.sin(angle * 3) * 10,
    cutDrift: Math.sin(angle * 2) * 10,
    sweepProgress,
    sweepActive,
  };
}

// Deterministic tileable archival fine-art paper grain (generated once at startup, zero per-frame alloc)
function createPaperGrainPattern(ctx, isDark) {
  const size = 256;
  const oc = document.createElement("canvas");
  oc.width = size;
  oc.height = size;
  const octx = oc.getContext("2d");
  const img = octx.createImageData(size, size);
  const d = img.data;
  // Deterministic Mulberry32 PRNG so p=0 and p=1 are bit-identical
  let seed = isDark ? 0x51a7c913 : 0x20260922;
  const nextRand = () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < d.length; i += 4) {
    const r = (nextRand() + nextRand()) * 0.5; // soft triangular paper tooth
    const bright = r > 0.5;
    if (isDark) {
      d[i]     = bright ? 244 : 10;
      d[i + 1] = bright ? 225 : 4;
      d[i + 2] = bright ? 210 : 8;
    } else {
      d[i]     = bright ? 255 : 48;
      d[i + 1] = bright ? 252 : 34;
      d[i + 2] = bright ? 246 : 40;
    }
    d[i + 3] = Math.round(Math.abs(r - 0.5) * 2 * 255);
  }
  octx.putImageData(img, 0, 0);
  return ctx.createPattern(oc, "repeat");
}

// 128-bin Stereo Wallpaper Engine Audio Spectrum Bridge (Argon-grade perceptual punch + low-volume AGC)
// Tuned for gothic symphonic rock / Artcore AND quiet desktop listening (power-law lift, fast attack, peak-hold caps, shockwaves)
class AudioSpectrumBridge {
  constructor() {
    this.left64 = new Float32Array(64);
    this.right64 = new Float32Array(64);
    this.bins64 = new Float32Array(64);
    this.rawL = new Float32Array(64);
    this.rawR = new Float32Array(64);
    this.prevMono = new Float32Array(64);
    this.bands5 = new Float32Array(5);
    this.bandPeaks5 = new Float32Array(5);
    this.bars10 = new Float32Array(10);
    this.bars24 = new Float32Array(24);
    this.peaks24 = new Float32Array(24);
    this.peakVel24 = new Float32Array(24);

    this.bowShocks = [];
    this.diskRipples = [];

    this.subBass = 0;
    this.bass = 0;
    this.prevBass = 0;
    this.bassPulse = 0;
    this.mid = 0;
    this.treble = 0;
    this.highPulse = 0;
    this.leftVU = 0;
    this.rightVU = 0;
    this.rms = 0;
    this.beat = 0;
    this.dominantBand = 4;
    this.splDb = 52.0;
    this.activeMix = 0;
    this.isLive = false;
    this.lastFeedAge = 999;
    this.agcEnv = 0.14;
    this.beatTriggerCooldown = 0;
    this.shockCooldown = 0;
    this.justHitBeat = false;
    this.justHitStrength = 0;
    this.sparkAccum = 0;
    this.wavePhase = 0;
  }

  sanitizeSample(v) {
    if (typeof v !== "number" || !Number.isFinite(v) || v <= 0) return 0;
    const capped = v > 4.0 ? 4.0 : v;
    return capped <= 1.0 ? capped : 1.0 + Math.tanh((capped - 1.0) * 0.7) * 0.55;
  }

  feed(audioArray) {
    if (!audioArray || typeof audioArray.length !== "number" || audioArray.length === 0) {
      return;
    }
    const len = audioArray.length;
    let sum = 0;
    if (len >= 128) {
      for (let i = 0; i < 64; i++) {
        const lv = this.sanitizeSample(audioArray[i]);
        const rv = this.sanitizeSample(audioArray[i + 64]);
        this.rawL[i] = lv;
        this.rawR[i] = rv;
        sum += lv + rv;
      }
    } else if (len >= 64) {
      for (let i = 0; i < 64; i++) {
        const mv = this.sanitizeSample(audioArray[i]);
        this.rawL[i] = mv;
        this.rawR[i] = mv;
        sum += mv * 2;
      }
    } else {
      for (let i = 0; i < 64; i++) {
        const idx = Math.min(len - 1, Math.floor((i / 64) * len));
        const mv = this.sanitizeSample(audioArray[idx]);
        this.rawL[i] = mv;
        this.rawR[i] = mv;
        sum += mv * 2;
      }
    }
    if (sum > 0.020) {
      this.lastFeedAge = 0;
      this.isLive = true;
    }
  }

  // Deterministic strictly-periodic symphonic cello + orchestral rock stereo demo (?demo=1)
  fillDemoSpectrum(p, sensitivity) {
    const sens = clamp(sensitivity || 1.25, 0.2, 3.0);
    const a = p * TAU;
    const barPos = (p * 30) % 5;
    const kick = Math.exp(-Math.pow((barPos % 1) * 5.2, 2)) * (barPos < 1 ? 1.0 : barPos >= 3 && barPos < 4 ? 0.84 : 0.44);
    const swell = 0.58 + 0.42 * Math.sin(a * 6 - 0.5);
    const gain = 0.86 * clamp(sens * 0.85, 0.35, 1.45);
    for (let i = 0; i < 64; i++) {
      const u = i / 63;
      const sub = Math.exp(-Math.pow(u * 10.5, 2)) * (0.48 + 0.62 * kick);
      const cello = Math.exp(-Math.pow((u - 0.22) * 5.8, 2)) * (0.42 + 0.36 * (0.5 + 0.5 * Math.sin(a * 12 + i * 0.52)));
      const lead = Math.exp(-Math.pow((u - 0.48) * 5.4, 2)) * (0.28 + 0.38 * swell * (0.5 + 0.5 * Math.cos(a * 18 - i * 0.44)));
      const violin = Math.exp(-Math.pow((u - 0.72) * 6.0, 2)) * (0.20 + 0.30 * (0.5 + 0.5 * Math.sin(a * 24 + i * 0.68)));
      const air = Math.exp(-Math.pow((u - 0.90) * 8.0, 2)) * (0.14 + 0.24 * kick);
      const stereoTilt = 0.20 * Math.sin(a * 12 + u * 9.5);
      this.left64[i] = clamp((sub + cello + lead + violin + air + stereoTilt) * gain, 0, 1);
      this.right64[i] = clamp((sub + cello + lead + violin + air - stereoTilt) * gain, 0, 1);
    }
    this._smoothMonoBins();
    this.wavePhase = a * 24;
    this.bassPulse = clamp(kick * 0.9, 0, 1);
    this.highPulse = clamp(0.35 + kick * 0.45, 0, 1);
    this.activeMix = 1.0;
    this.isLive = true;
    this._recomputeAggregates(0.016, 1.0, clamp(0.28 + kick * 0.72, 0, 1), true);
    // Deterministic periodic shockwaves & disk ripples for demo inspection
    const ph1 = (p * 15) % 1;
    const ph2 = (p * 15 + 0.5) % 1;
    this.bowShocks.length = 0;
    this.bowShocks.push(
      { rad: 28 + ph1 * 185, alpha: (1 - ph1) * 0.85, rot: Math.PI * 0.25, colorIdx: 0, lw: 2.8 },
      { rad: 28 + ph2 * 185, alpha: (1 - ph2) * 0.65, rot: Math.PI * 0.25 + 0.34, colorIdx: 1, lw: 2.2 }
    );
    this.diskRipples.length = 0;
    this.diskRipples.push(
      { r: 158 + ph1 * 155, alpha: (1 - ph1) * 0.68, colorIdx: 0 },
      { r: 158 + ph2 * 155, alpha: (1 - ph2) * 0.48, colorIdx: 1 }
    );
  }

  _smoothMonoBins() {
    for (let i = 0; i < 64; i++) {
      this.bins64[i] = (this.left64[i] + this.right64[i]) * 0.5;
    }
    // 3-tap Argon spatial smoothing for silky polar wave & spectrum envelopes
    let prev = this.bins64[0];
    for (let i = 1; i < 63; i++) {
      const cur = this.bins64[i];
      const next = this.bins64[i + 1];
      this.bins64[i] = prev * 0.20 + cur * 0.60 + next * 0.20;
      prev = cur;
    }
  }

  _recomputeAggregates(dt, smoothOverride, forcedBeat, isDemo) {
    const rangeAvg = (i0, i1) => {
      let s = 0;
      const n = Math.max(1, i1 - i0 + 1);
      for (let i = i0; i <= i1; i++) s += (this.left64[i] + this.right64[i]) * 0.5;
      return clamp(s / n, 0, 1);
    };
    const sub = rangeAvg(0, 3);
    const bas = rangeAvg(2, 9);
    const lmid = rangeAvg(10, 20);
    const hmid = rangeAvg(21, 35);
    const treb = rangeAvg(36, 59);

    let sqL = 0, sqR = 0;
    for (let i = 0; i < 64; i++) {
      sqL += this.left64[i] * this.left64[i];
      sqR += this.right64[i] * this.right64[i];
    }
    const rmsL = Math.sqrt(sqL / 64);
    const rmsR = Math.sqrt(sqR / 64);

    const kUp = smoothOverride ?? (1 - Math.exp(-dt * 24));
    const kDn = smoothOverride ?? (1 - Math.exp(-dt * 6.8));
    const follow = (cur, tgt) => cur + (tgt - cur) * (tgt > cur ? kUp : kDn);

    this.subBass = follow(this.subBass, sub);
    this.bass = follow(this.bass, bas);
    this.mid = follow(this.mid, (lmid + hmid) * 0.5);
    this.treble = follow(this.treble, treb);
    this.rms = clamp((rmsL + rmsR) * 0.5, 0, 1);

    const vuAtk = smoothOverride ?? (1 - Math.exp(-dt * 16));
    const vuRel = smoothOverride ?? (1 - Math.exp(-dt * 5.2));
    const tVuL = clamp(Math.pow(rmsL * 1.20, 0.85), 0, 1);
    const tVuR = clamp(Math.pow(rmsR * 1.20, 0.85), 0, 1);
    this.leftVU += (tVuL - this.leftVU) * (tVuL > this.leftVU ? vuAtk : vuRel);
    this.rightVU += (tVuR - this.rightVU) * (tVuR > this.rightVU ? vuAtk : vuRel);

    const rawBands = [sub, bas, lmid, hmid, treb];
    let bestIdx = 4, bestVal = -1;
    for (let b = 0; b < 5; b++) {
      const nv = follow(this.bands5[b], rawBands[b]);
      this.bands5[b] = nv;
      if (isDemo) {
        this.bandPeaks5[b] = clamp(nv + 0.08, 0, 1);
      } else if (nv >= this.bandPeaks5[b]) {
        this.bandPeaks5[b] = nv;
      } else {
        this.bandPeaks5[b] = Math.max(nv, this.bandPeaks5[b] - dt * 0.42);
      }
      if (nv > bestVal) { bestVal = nv; bestIdx = b; }
    }
    this.dominantBand = this.activeMix > 0.15 ? bestIdx : 4;

    // 10-band compatibility slice
    const edges = [0, 1, 3, 5, 8, 12, 18, 26, 36, 48, 63];
    for (let b = 0; b < 10; b++) {
      this.bars10[b] = follow(this.bars10[b], rangeAvg(edges[b], edges[b + 1]));
    }

    // 24 logarithmic perceptual spectrum bars + gravity peak-hold caps (Karl Gerstner overtone strip!)
    for (let i = 0; i < 24; i++) {
      const u = i / 23;
      const bp = Math.pow(u, 1.16) * 60;
      const bi = Math.floor(bp);
      const fr = bp - bi;
      const v = clamp(this.bins64[bi] * (1 - fr) + this.bins64[Math.min(63, bi + 1)] * fr, 0, 1);
      this.bars24[i] = v;
      if (isDemo) {
        this.peaks24[i] = clamp(v + 0.09, 0, 1);
        this.peakVel24[i] = 0;
      } else if (v >= this.peaks24[i]) {
        this.peaks24[i] = v;
        this.peakVel24[i] = 0;
      } else {
        this.peakVel24[i] += dt * 0.78;
        this.peaks24[i] = Math.max(v, this.peaks24[i] - this.peakVel24[i] * dt);
      }
    }

    if (typeof forcedBeat === "number") {
      this.beat = clamp(forcedBeat, 0, 1);
      this.splDb = clamp(52.0 + Math.pow(this.rms, 0.68) * 38.0 + this.beat * 9.5, 52.0, 99.9);
    } else {
      const targetDb = clamp(52.0 + this.activeMix * (Math.pow(this.rms, 0.64) * 39.0 + this.beat * 8.9), 52.0, 99.9);
      this.splDb += (targetDb - this.splDb) * (1 - Math.exp(-dt * 8.0));
    }
  }

  update(dt, sensitivity) {
    const safeDt = clamp(dt || 0.016, 0.001, 0.05);
    const sens = clamp(sensitivity || 1.25, 0.2, 3.0);
    this.lastFeedAge += safeDt;
    this.beatTriggerCooldown = Math.max(0, this.beatTriggerCooldown - safeDt);
    this.shockCooldown = Math.max(0, this.shockCooldown - safeDt);
    this.justHitBeat = false;
    this.justHitStrength = 0;

    const silent = this.lastFeedAge > 1.2;
    if (silent) {
      this.isLive = false;
      this.rawL.fill(0);
      this.rawR.fill(0);
    }

    // Track slow AGC envelope all the way down to 0.06 so quiet desktop volume still pops vividly!
    let rawPeak = 0;
    for (let i = 0; i < 52; i++) {
      const m = (this.rawL[i] + this.rawR[i]) * 0.5;
      if (m > rawPeak) rawPeak = m;
    }
    const kAgc = 1 - Math.exp(-safeDt / (rawPeak > this.agcEnv ? 0.28 : 2.6));
    this.agcEnv = clamp(this.agcEnv + (Math.max(0.06, rawPeak) - this.agcEnv) * kAgc, 0.06, 1.35);
    // Gentle perceptual AGC lift (boosts quiet tracks cleanly without squashing loud rock dynamics)
    const agcLift = clamp(Math.pow(0.32 / this.agcEnv, 0.42), 0.72, 2.05);

    // Argon-style snappy attack & musical release
    const atk = 1 - Math.exp(-safeDt * 28.0);
    const rel = 1 - Math.exp(-safeDt * 7.8);
    let lowFlux = 0;
    let hiFlux = 0;
    for (let i = 0; i < 64; i++) {
      const eqTilt = 0.96 + (i / 63) * 0.78;
      // Power-law perceptual curve lifts subtle desktop audio right into expressive visual range (Argon L351!)
      const rL = this.rawL[i];
      const rR = this.rawR[i];
      const compL = rL > 0.0045 ? Math.pow(rL - 0.0035, 0.66) * 1.46 : 0;
      const compR = rR > 0.0045 ? Math.pow(rR - 0.0035, 0.66) * 1.46 : 0;
      const tL = silent ? 0 : clamp(compL * sens * agcLift * eqTilt, 0, 1);
      const tR = silent ? 0 : clamp(compR * sens * agcLift * eqTilt, 0, 1);

      this.left64[i] += (tL - this.left64[i]) * (tL > this.left64[i] ? atk : rel);
      this.right64[i] += (tR - this.right64[i]) * (tR > this.right64[i] ? atk : rel);

      const mono = (this.left64[i] + this.right64[i]) * 0.5;
      const diff = mono - this.prevMono[i];
      if (diff > 0) {
        if (i < 16) lowFlux += diff * (i < 6 ? 2.2 : 1.1);
        else if (i < 48) hiFlux += diff * 0.9;
      }
      this.prevMono[i] = mono;
    }

    this._smoothMonoBins();

    // Instant liveMix flywheel gate (Argon L378-380)
    let rawRmsSq = 0;
    for (let i = 0; i < 64; i++) rawRmsSq += this.bins64[i] * this.bins64[i];
    const instRms = Math.sqrt(rawRmsSq / 64);
    const targetLive = (!silent && rawPeak > 0.006 && instRms > 0.020) ? clamp((instRms - 0.016) / 0.065, 0, 1) : 0;
    const liveRate = targetLive > this.activeMix ? 5.2 : 1.05;
    this.activeMix += (targetLive - this.activeMix) * (1 - Math.exp(-safeDt * liveRate));

    // Advance music-coupled continuous wave phase (faster energy during chorus, calm in verse!)
    this.wavePhase += safeDt * (1.8 + this.activeMix * (6.5 + instRms * 10.5));

    // Real bass kick & snare/violin transient detector
    let bNow = 0;
    for (let i = 0; i < 7; i++) bNow += this.bins64[i];
    bNow /= 7;
    const bassRise = Math.max(0, bNow - this.prevBass);
    this.prevBass = bNow;
    this.bassPulse = Math.max(this.bassPulse * Math.exp(-safeDt * 7.4), clamp(bassRise * 4.4, 0, 1));
    this.highPulse = Math.max(this.highPulse * Math.exp(-safeDt * 9.5), clamp(hiFlux * 0.55, 0, 1));

    const fluxNorm = clamp(lowFlux * 0.52 + hiFlux * 0.18, 0, 1);
    const punch = clamp(this.bassPulse * 0.62 + fluxNorm * 0.52 + bNow * 0.42, 0, 1);
    const kBeatUp = 1 - Math.exp(-safeDt * 34);
    const kBeatDn = 1 - Math.exp(-safeDt * 6.2);
    this.beat += (punch - this.beat) * (punch > this.beat ? kBeatUp : kBeatDn);

    // Trigger bow spark bursts on crisp drum / string attacks
    if (!silent && this.activeMix > 0.12 && (fluxNorm > 0.22 || this.bassPulse > 0.16) && this.beatTriggerCooldown <= 0) {
      this.justHitBeat = true;
      this.justHitStrength = clamp(0.75 + Math.max(fluxNorm, this.bassPulse) * 0.75, 0.75, 1.50);
      this.beatTriggerCooldown = 0.14;
    }

    // Spawn expanding 4-point diamond shockwaves from bow contact & concentric ripples from resonator disk (Argon L412!)
    if (!silent && this.activeMix > 0.12 && (this.bassPulse > 0.13 || (bNow > 0.36 && fluxNorm > 0.26)) && this.shockCooldown <= 0) {
      const idx = this.bowShocks.length;
      this.bowShocks.push({
        rad: 22,
        alpha: Math.min(0.95, 0.46 + this.bassPulse * 0.65),
        speed: 195 + bNow * 230,
        rot: Math.PI * 0.25 + (idx % 2) * 0.34,
        colorIdx: idx % 3,
        lw: 2.0 + bNow * 2.4,
      });
      if (this.bowShocks.length > 6) this.bowShocks.shift();

      this.diskRipples.push({
        r: CFG.diskR1080 + 4,
        alpha: Math.min(0.76, 0.42 + bNow * 0.45),
        speed: 155 + bNow * 175,
        colorIdx: this.diskRipples.length % 3,
      });
      if (this.diskRipples.length > 5) this.diskRipples.shift();

      this.shockCooldown = 0.145;
    }

    // Advance & prune shockwaves and ripples
    for (let i = this.bowShocks.length - 1; i >= 0; i--) {
      const s = this.bowShocks[i];
      s.rad += s.speed * safeDt;
      s.alpha -= safeDt * 0.92;
      if (s.alpha <= 0.01 || s.rad > 290) this.bowShocks.splice(i, 1);
    }
    for (let i = this.diskRipples.length - 1; i >= 0; i--) {
      const r = this.diskRipples[i];
      r.r += r.speed * safeDt;
      r.alpha -= safeDt * 0.62;
      if (r.alpha <= 0.01 || r.r > 390) this.diskRipples.splice(i, 1);
    }

    this._recomputeAggregates(safeDt, null, null, false);
  }
}

// Export helper primitives for shared canvas drawing
function drawTracked(ctx, text, x, y, track = 0, align = "left", knockoutCol = null, knockoutW = 3.2) {
  let total = 0;
  for (let i = 0; i < text.length; i++) {
    total += ctx.measureText(text[i]).width + (i < text.length - 1 ? track : 0);
  }
  let cx = align === "center" ? x - total * 0.5 : align === "right" ? x - total : x;
  const prev = ctx.textAlign;
  ctx.textAlign = "left";
  if (knockoutCol) {
    ctx.save();
    ctx.strokeStyle = knockoutCol;
    ctx.lineWidth = knockoutW;
    ctx.lineJoin = "round";
    let kx = cx;
    for (let i = 0; i < text.length; i++) {
      ctx.strokeText(text[i], kx, y);
      kx += ctx.measureText(text[i]).width + track;
    }
    ctx.restore();
  }
  for (let i = 0; i < text.length; i++) {
    ctx.fillText(text[i], cx, y);
    cx += ctx.measureText(text[i]).width + track;
  }
  ctx.textAlign = prev;
}

function drawStarburst(ctx, x, y, rOut, rays, rot, fill, altFill, coreR = 0.24) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const step = TAU / rays;
  for (let i = 0; i < rays; i++) {
    const a = i * step;
    const tip = rOut * (i % 2 === 0 ? 1 : 0.78);
    const base = rOut * coreR * 0.65;
    const hw = step * (i % 2 === 0 ? 0.20 : 0.15);
    ctx.fillStyle = altFill && i % 2 === 1 ? altFill : fill;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a - hw) * base, Math.sin(a - hw) * base);
    ctx.lineTo(Math.cos(a - hw * 0.4) * tip * 0.72, Math.sin(a - hw * 0.4) * tip * 0.72);
    ctx.lineTo(Math.cos(a) * tip, Math.sin(a) * tip);
    ctx.lineTo(Math.cos(a + hw * 0.4) * tip * 0.72, Math.sin(a + hw * 0.4) * tip * 0.72);
    ctx.lineTo(Math.cos(a + hw) * base, Math.sin(a + hw) * base);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(0, 0, rOut * coreR * 0.8, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawFourStar(ctx, x, y, rOut, rIn, rot, fill, stroke = null, lw = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke && lw) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

function drawAlignedBeam(ctx, px, py, rad, nOff, th, lenBack, lenFwd, col, alpha = 1) {
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const nx = -uy;
  const ny = ux;
  const ox = px + nx * nOff;
  const oy = py + ny * nOff;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(ox - ux * lenBack, oy - uy * lenBack);
  ctx.lineTo(ox + ux * lenFwd, oy + uy * lenFwd);
  ctx.lineTo(ox + ux * lenFwd + nx * th, oy + uy * lenFwd + ny * th);
  ctx.lineTo(ox - ux * lenBack + nx * th, oy - uy * lenBack + ny * th);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawArcBlock(ctx, cx, cy, rIn, rOut, a0, a1, col, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(cx, cy, rOut, a0, a1);
  ctx.arc(cx, cy, rIn, a1, a0, true);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
