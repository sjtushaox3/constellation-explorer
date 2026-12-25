/* Constellation & Tradeoff Lab — Pure client-side math engine (zero external deps).
 * Contains only classical / textbook constellation families:
 *   M-PSK, M-QAM (square & cross), Ring-APSK, Maxwell-Boltzmann PCS-QAM,
 *   Circular Complex Gaussian reference, and user-uploaded custom CSV points.
 */
(function (global) {
  "use strict";

  const LN2 = Math.LN2;
  const SQRT2 = Math.SQRT2;
  const INV_SQRT_PI = 1.0 / Math.sqrt(Math.PI);

  // Verified physicists' Gauss-Hermite nodes & weights: ∫ e^{-x^2} f(x) dx ≈ Σ w_i f(x_i)
  const GH_7_X = [-2.6519613568352, -1.6735516287675, -0.816287882859, 0.0, 0.816287882859, 1.6735516287675, 2.6519613568352];
  const GH_7_W = [0.0009717812451, 0.0545155828191, 0.4256072526101, 0.8102646175568, 0.4256072526101, 0.0545155828191, 0.0009717812451];

  const GH_11_X = [-3.6684708465596, -2.7832900997817, -2.0259480158258, -1.3265570844949, -0.6568095668821, 0.0, 0.6568095668821, 1.3265570844949, 2.0259480158258, 2.7832900997817, 3.6684708465596];
  const GH_11_W = [1.4395604e-06, 0.0003468194663, 0.0119113954449, 0.1172278751677, 0.4293597523561, 0.6547592869146, 0.4293597523561, 0.1172278751677, 0.0119113954449, 0.0003468194663, 1.4395604e-06];

  function build2DGH(xs, ws) {
    const n = xs.length;
    const u1 = new Float64Array(n * n);
    const u2 = new Float64Array(n * n);
    const w = new Float64Array(n * n);
    let idx = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        u1[idx] = SQRT2 * xs[i];
        u2[idx] = SQRT2 * xs[j];
        w[idx] = ws[i] * ws[j] * INV_SQRT_PI * INV_SQRT_PI;
        idx++;
      }
    }
    return { u1, u2, w, len: n * n };
  }

  const GH2D_FAST = build2DGH(GH_7_X, GH_7_W);   // 49 nodes
  const GH2D_FINE = build2DGH(GH_11_X, GH_11_W); // 121 nodes

  // Deterministic PRNG (Mulberry32) for reproducible MC & noise clouds
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussianSamples(count, seed) {
    const rng = mulberry32(seed);
    const u1 = new Float64Array(count);
    const u2 = new Float64Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.max(1e-12, rng());
      const b = rng();
      const r = Math.sqrt(-2.0 * Math.log(a));
      const th = 2.0 * Math.PI * b;
      u1[i] = r * Math.cos(th);
      u2[i] = r * Math.sin(th);
    }
    return { u1, u2, len: count };
  }

  // Precomputed reproducible Gaussian clouds
  const GAUSS_CLOUD = gaussianSamples(420, 20261225);
  const GAUSS_REF_PTS = gaussianSamples(260, 19480701);

  // Classic symmetric concentric ring layouts for M-APSK (all textbook / DVB-style)
  const APSK_LAYOUTS = {
    4: [[4]],
    8: [[4, 4], [1, 7]],
    16: [[4, 12], [8, 8], [1, 5, 10]],
    32: [[4, 12, 16], [8, 24], [4, 8, 20]],
    64: [[4, 12, 20, 28], [4, 12, 16, 32], [8, 16, 40]],
    128: [[4, 12, 20, 28, 32, 32], [8, 16, 24, 32, 48]],
    256: [[4, 12, 20, 28, 36, 44, 52, 60], [8, 16, 24, 32, 40, 48, 88]],
  };

  function generatePSK(M, phaseDeg = 0) {
    const pts = [];
    const phi0 = (phaseDeg * Math.PI) / 180;
    const p = 1.0 / M;
    for (let k = 0; k < M; k++) {
      const th = (2 * Math.PI * k) / M + phi0;
      pts.push({ re: Math.cos(th), im: Math.sin(th), p, ring: 0 });
    }
    return pts;
  }

  function generateQAMGrid(M) {
    const pts = [];
    if (M === 8) {
      // Classic rectangular 8-QAM: {±1, ±3} × {±1}
      const xs = [-3, -1, 1, 3];
      const ys = [-1, 1];
      for (const y of ys) for (const x of xs) pts.push({ re: x, im: y, p: 1 / M, ring: 0 });
      return pts;
    }
    if (M === 32) {
      // Classic 32-cross QAM (6×6 minus 4 corners)
      for (let x = -5; x <= 5; x += 2) {
        for (let y = -5; y <= 5; y += 2) {
          if (Math.abs(x) === 5 && Math.abs(y) === 5) continue;
          pts.push({ re: x, im: y, p: 1 / M, ring: 0 });
        }
      }
      return pts;
    }
    if (M === 128) {
      // Classic 128-cross QAM (12×12 minus four 2×2 corners)
      for (let x = -11; x <= 11; x += 2) {
        for (let y = -11; y <= 11; y += 2) {
          if (Math.abs(x) >= 9 && Math.abs(y) >= 9) continue;
          pts.push({ re: x, im: y, p: 1 / M, ring: 0 });
        }
      }
      return pts;
    }
    // Square M-QAM (4, 16, 64, 256)
    const side = Math.round(Math.sqrt(M));
    for (let i = 0; i < side; i++) {
      for (let j = 0; j < side; j++) {
        pts.push({
          re: 2 * i - (side - 1),
          im: 2 * j - (side - 1),
          p: 1 / M,
          ring: 0,
        });
      }
    }
    return pts;
  }

  function applyMaxwellBoltzmann(pts, nu) {
    // Shift energies by min for numerical stability
    let minE = Infinity;
    for (const pt of pts) {
      const e = pt.re * pt.re + pt.im * pt.im;
      if (e < minE) minE = e;
    }
    let avgE = 0;
    for (const pt of pts) avgE += pt.re * pt.re + pt.im * pt.im;
    avgE = Math.max(1e-12, avgE / pts.length);

    // Scale nu relative to unnormalized average energy so slider [0, 3] behaves identically across M
    const nuEff = nu / avgE;
    let sumW = 0;
    const ws = new Float64Array(pts.length);
    for (let i = 0; i < pts.length; i++) {
      const e = pts[i].re * pts[i].re + pts[i].im * pts[i].im;
      const w = Math.exp(-nuEff * (e - minE));
      ws[i] = w;
      sumW += w;
    }
    return pts.map((pt, i) => ({
      re: pt.re,
      im: pt.im,
      p: ws[i] / sumW,
      ring: pt.ring || 0,
    }));
  }

  function generateRingAPSK(M, layoutIdx = 0, gamma = 0.85, twist = true, nu = 0) {
    const options = APSK_LAYOUTS[M] || APSK_LAYOUTS[64];
    const counts = options[Math.min(layoutIdx, options.length - 1)];
    const K = counts.length;
    const pts = [];
    for (let k = 0; k < K; k++) {
      const nk = counts[k];
      // Classic power-law concentric ring radius r_k = ((k + 1) / K)^gamma
      // If inner ring has only 1 point, place at origin.
      const rk = nk === 1 ? 0.0 : Math.pow((k + 1) / K, gamma);
      const offset = twist && nk > 1 && k % 2 === 1 ? Math.PI / nk : 0.0;
      for (let j = 0; j < nk; j++) {
        const th = (2 * Math.PI * j) / nk + offset;
        pts.push({ re: rk * Math.cos(th), im: rk * Math.sin(th), p: 1.0 / M, ring: k });
      }
    }
    return nu > 1e-6 ? applyMaxwellBoltzmann(pts, nu) : pts;
  }

  function normalizePower(pts, enabled = true) {
    if (!pts.length) return pts;
    let sumP = 0;
    for (const pt of pts) sumP += pt.p;
    if (sumP <= 0) sumP = 1;
    const out = pts.map((pt) => ({ re: pt.re, im: pt.im, p: pt.p / sumP, ring: pt.ring || 0 }));
    if (!enabled) return out;
    let avgE = 0;
    for (const pt of out) avgE += pt.p * (pt.re * pt.re + pt.im * pt.im);
    if (avgE <= 1e-15) return out;
    const s = 1.0 / Math.sqrt(avgE);
    for (const pt of out) {
      pt.re *= s;
      pt.im *= s;
    }
    return out;
  }

  // Public ITW 2026 construction (Shao et al., arXiv:2605.25047):
  //   K_m = floor(sqrt(2M / alpha)), N_k = alpha*k (1<=k<K_m), N_{K_m} = M - sum_{i<K_m} alpha*i
  //   r_tilde_k = f(k) / sqrt(M), f(k) = k - c*sqrt(k) + b, phi_k = 0
  function getValidITWAlphas(M) {
    const out = [];
    for (let a = 2; a <= Math.max(2, Math.floor(M / 2)); a++) {
      let K = Math.floor(Math.sqrt((2 * M) / a));
      while (K > 1 && (a * (K - 1) * K) / 2 >= M) K--;
      const rem = M - (a * (K - 1) * K) / 2;
      if (K >= 2 && rem >= 2) out.push(a);
    }
    return out.length ? out : [2];
  }

  function getITWRings(M, alpha) {
    const a = Math.max(2, Math.round(alpha));
    let K = Math.floor(Math.sqrt((2 * M) / a));
    while (K > 1 && (a * (K - 1) * K) / 2 >= M) K--;
    const counts = [];
    let used = 0;
    for (let k = 1; k < K; k++) {
      const nk = a * k;
      counts.push(nk);
      used += nk;
    }
    counts.push(M - used);
    return { K: counts.length, counts };
  }

  function generateITWAPSK(M, alpha = 4, b = 0, c = 0) {
    const { K, counts } = getITWRings(M, alpha);
    const cSafe = Math.max(0, Math.min(2.35, c));
    const bMin = cSafe > 0.99 ? cSafe - 0.95 : 0;
    const bSafe = Math.max(bMin, b);
    const pts = [];
    for (let k = 1; k <= K; k++) {
      const nk = counts[k - 1];
      const rk = (k - cSafe * Math.sqrt(k) + bSafe) / Math.sqrt(M);
      for (let n = 0; n < nk; n++) {
        const th = (2 * Math.PI * n) / nk; // phi_k = 0
        pts.push({ re: rk * Math.cos(th), im: rk * Math.sin(th), p: 1.0 / M, ring: k - 1 });
      }
    }
    return pts;
  }

  function buildConstellation(state) {
    const { family, M, snrDb, nu, gamma, apskLayoutIdx, twist, phaseDeg, normalize, customPts, itwAlpha, itwB, itwC } = state;
    let pts;
    if (family === "psk") {
      pts = generatePSK(M, phaseDeg);
    } else if (family === "qam") {
      pts = generateQAMGrid(M);
    } else if (family === "pcs") {
      pts = applyMaxwellBoltzmann(generateQAMGrid(M), nu);
    } else if (family === "apsk") {
      pts = generateRingAPSK(M, apskLayoutIdx, gamma, twist, nu);
    } else if (family === "itw") {
      pts = generateITWAPSK(M, itwAlpha || 4, itwB || 0, itwC || 0);
    } else if (family === "custom" && customPts && customPts.length >= 2) {
      pts = customPts.map((pt) => ({ ...pt }));
    } else if (family === "gaussian") {
      return {
        isGaussian: true,
        pts: Array.from({ length: GAUSS_REF_PTS.len }, (_, i) => ({
          re: GAUSS_REF_PTS.u1[i] / SQRT2,
          im: GAUSS_REF_PTS.u2[i] / SQRT2,
          p: 1 / GAUSS_REF_PTS.len,
          ring: 0,
        })),
        snrDb,
      };
    } else {
      pts = generateQAMGrid(M);
    }
    return {
      isGaussian: false,
      pts: normalizePower(pts, normalize),
      snrDb,
    };
  }

  function computeGeometricMetrics(pts) {
    const M = pts.length;
    let avgE = 0;
    let e4 = 0;
    let maxE = 0;
    let entropy = 0;
    for (let i = 0; i < M; i++) {
      const p = pts[i].p;
      if (p <= 1e-18) continue;
      const e = pts[i].re * pts[i].re + pts[i].im * pts[i].im;
      avgE += p * e;
      e4 += p * e * e;
      if (e > maxE) maxE = e;
      entropy -= p * Math.log2(p);
    }
    const varE = Math.max(0, e4 - avgE * avgE);
    const normVar = avgE > 1e-15 ? varE / (avgE * avgE) : 0;
    const kurtosis = avgE > 1e-15 ? e4 / (avgE * avgE) : 1;
    const paprLin = avgE > 1e-15 ? maxE / avgE : 1;
    const paprDb = 10 * Math.log10(Math.max(1, paprLin));

    // Minimum distance (among points with non-negligible probability > 1e-9, else all)
    let dmin2 = Infinity;
    let pair = [0, 1];
    const nnDist = new Float64Array(M);
    nnDist.fill(Infinity);
    for (let i = 0; i < M; i++) {
      for (let j = i + 1; j < M; j++) {
        const dx = pts[i].re - pts[j].re;
        const dy = pts[i].im - pts[j].im;
        const d2 = dx * dx + dy * dy;
        if (d2 < nnDist[i]) nnDist[i] = d2;
        if (d2 < nnDist[j]) nnDist[j] = d2;
        if (d2 < dmin2 && pts[i].p > 1e-12 && pts[j].p > 1e-12) {
          dmin2 = d2;
          pair = [i, j];
        }
      }
    }
    if (!Number.isFinite(dmin2)) dmin2 = 0;
    for (let i = 0; i < M; i++) nnDist[i] = Number.isFinite(nnDist[i]) ? Math.sqrt(nnDist[i]) : 0;

    return {
      avgE,
      varE: normVar,
      kurtosis,
      paprDb,
      entropy,
      dmin: Math.sqrt(dmin2),
      dminPair: pair,
      nnDist,
    };
  }

  /**
   * Compute discrete-input AWGN mutual information I(X; Y) in bits/symbol.
   * Model: Y = X + Z, Z ~ CN(0, N0), where N0 = avgE / SNR.
   * Uses 2D Gauss-Hermite quadrature for M <= 64 and deterministic MC for M > 64.
   */
  function computeMutualInfo(pts, snrDb, mode = "fine", avgEHint = null) {
    const M = pts.length;
    if (M <= 1) return 0;
    let avgE = avgEHint;
    if (avgE === null) {
      avgE = 0;
      for (let i = 0; i < M; i++) avgE += pts[i].p * (pts[i].re * pts[i].re + pts[i].im * pts[i].im);
    }
    if (avgE <= 1e-15) return 0;

    const snrLin = Math.pow(10, snrDb / 10);
    const N0 = avgE / snrLin;
    const invN0 = 1.0 / N0;
    const sigma = Math.sqrt(N0 * 0.5);

    // Filter active points with positive probability
    const idx = [];
    for (let i = 0; i < M; i++) {
      if (pts[i].p > 1e-12) idx.push(i);
    }
    const Ma = idx.length;
    if (Ma <= 1) return 0;

    const xs = new Float64Array(Ma);
    const ys = new Float64Array(Ma);
    const ps = new Float64Array(Ma);
    const logPs = new Float64Array(Ma);
    let pSum = 0;
    for (let k = 0; k < Ma; k++) {
      const pt = pts[idx[k]];
      xs[k] = pt.re;
      ys[k] = pt.im;
      ps[k] = pt.p;
      pSum += pt.p;
    }
    for (let k = 0; k < Ma; k++) {
      ps[k] /= pSum;
      logPs[k] = Math.log(ps[k]);
    }

    // Fast path: 2D Gauss-Hermite quadrature for M <= 64
    if (Ma <= 64 && mode !== "mc") {
      const gh = mode === "fast" ? GH2D_FAST : GH2D_FINE;
      const Q = gh.len;
      const u1 = gh.u1;
      const u2 = gh.u2;
      const w = gh.w;

      let miNats = 0;
      for (let i = 0; i < Ma; i++) {
        const xi = xs[i];
        const yi = ys[i];
        let acc = 0;
        for (let q = 0; q < Q; q++) {
          const zre = sigma * u1[q];
          const zim = sigma * u2[q];
          const yre = xi + zre;
          const yim = yi + zim;
          const z2 = zre * zre + zim * zim;

          // Log-sum-exp over j with common exp(-z2/N0) cancelled
          let maxExp = -Infinity;
          const exps = new Float64Array(Ma);
          for (let j = 0; j < Ma; j++) {
            const dx = yre - xs[j];
            const dy = yim - ys[j];
            const val = logPs[j] - (dx * dx + dy * dy - z2) * invN0;
            exps[j] = val;
            if (val > maxExp) maxExp = val;
          }
          let s = 0;
          for (let j = 0; j < Ma; j++) {
            const diff = exps[j] - maxExp;
            if (diff > -38) s += Math.exp(diff);
          }
          acc += w[q] * (maxExp + Math.log(s));
        }
        miNats -= ps[i] * acc;
      }
      const mi = miNats / LN2;
      return Math.max(0, mi);
    }

    // Deterministic Monte Carlo for large constellations (M = 128, 256, or large CSV)
    const S = mode === "fast" ? 320 : 1200;
    const rng = mulberry32(421337 + Ma * 31);
    // Build CDF for sampling transmitted symbol index i
    const cdf = new Float64Array(Ma);
    let c = 0;
    for (let k = 0; k < Ma; k++) {
      c += ps[k];
      cdf[k] = c;
    }
    cdf[Ma - 1] = 1.0;

    let sumLog = 0;
    for (let sIdx = 0; sIdx < S; sIdx++) {
      const r = rng();
      let lo = 0;
      let hi = Ma - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cdf[mid] < r) lo = mid + 1;
        else hi = mid;
      }
      const xi = xs[lo];
      const yi = ys[lo];
      const a = Math.max(1e-12, rng());
      const b = rng();
      const rad = Math.sqrt(-2.0 * Math.log(a)) * sigma;
      const th = 2.0 * Math.PI * b;
      const zre = rad * Math.cos(th);
      const zim = rad * Math.sin(th);
      const yre = xi + zre;
      const yim = yi + zim;
      const z2 = zre * zre + zim * zim;

      let maxExp = -Infinity;
      const exps = new Float64Array(Ma);
      for (let j = 0; j < Ma; j++) {
        const dx = yre - xs[j];
        const dy = yim - ys[j];
        const val = logPs[j] - (dx * dx + dy * dy - z2) * invN0;
        exps[j] = val;
        if (val > maxExp) maxExp = val;
      }
      let sumE = 0;
      for (let j = 0; j < Ma; j++) {
        const diff = exps[j] - maxExp;
        if (diff > -38) sumE += Math.exp(diff);
      }
      sumLog += maxExp + Math.log(sumE);
    }
    return Math.max(0, -sumLog / (S * LN2));
  }

  function gaussianCapacity(snrDb) {
    return Math.log2(1.0 + Math.pow(10, snrDb / 10));
  }

  function evaluateState(state, miMode = "fine") {
    const c = buildConstellation(state);
    const cap = gaussianCapacity(state.snrDb);
    if (c.isGaussian) {
      return {
        isGaussian: true,
        pts: c.pts,
        avgE: 1.0,
        varE: 1.0,
        kurtosis: 2.0,
        paprDb: NaN,
        entropy: Infinity,
        dmin: 0,
        dminPair: [0, 0],
        nnDist: new Float64Array(c.pts.length),
        mi: cap,
        cap,
        rateGap: 0,
        snrGapDb: 0,
      };
    }
    const g = computeGeometricMetrics(c.pts);
    const miRaw = computeMutualInfo(c.pts, state.snrDb, miMode, g.avgE);
    const mi = Math.min(miRaw, g.entropy, cap + 1e-4);
    const rateGap = Math.max(0, cap - mi);
    const snrLin = Math.pow(10, state.snrDb / 10);
    const reqSnr = Math.pow(2, mi) - 1;
    const snrGapDb = mi > 1e-4 && reqSnr > 1e-9 ? Math.max(0, 10 * Math.log10(snrLin / reqSnr)) : NaN;
    return {
      isGaussian: false,
      pts: c.pts,
      ...g,
      mi,
      cap,
      rateGap,
      snrGapDb,
    };
  }

  function computeAnchorsAndSweeps(state, xAxis) {
    const { M, snrDb, apskLayoutIdx, twist, normalize } = state;
    const cap = gaussianCapacity(snrDb);
    const fast = M >= 64 ? "fast" : "fine";

    if (xAxis === "snr") {
      const snrs = [];
      for (let s = 0; s <= 25; s += 2.5) snrs.push(s);
      const gaussCurve = snrs.map((s) => ({ x: s, y: gaussianCapacity(s) }));
      const pskPts = normalizePower(generatePSK(M, 0), true);
      const qamPts = normalizePower(generateQAMGrid(M), true);
      const pskCurve = snrs.map((s) => ({ x: s, y: computeMutualInfo(pskPts, s, fast, 1.0) }));
      const qamCurve = snrs.map((s) => ({ x: s, y: computeMutualInfo(qamPts, s, fast, 1.0) }));
      let activeCurve = null;
      if (state.family === "pcs" || state.family === "apsk" || state.family === "itw" || state.family === "custom") {
        const cur = buildConstellation(state);
        if (!cur.isGaussian) {
          const g = computeGeometricMetrics(cur.pts);
          activeCurve = snrs.map((s) => ({ x: s, y: Math.min(g.entropy, computeMutualInfo(cur.pts, s, fast, g.avgE)) }));
        }
      }
      return { xAxis, cap, gaussCurve, pskCurve, qamCurve, activeCurve };
    }

    const pickX = (m) => (xAxis === "var" ? m.varE : xAxis === "papr" ? m.paprDb : m.kurtosis);

    const pskRes = evaluateState({ ...state, family: "psk", phaseDeg: 0, normalize: true }, fast);
    const qamRes = evaluateState({ ...state, family: "qam", normalize: true }, fast);

    const sweepPts = [];
    if (M >= 4) {
      // PCS-QAM curve over Maxwell-Boltzmann nu
      const nus = [0, 0.15, 0.3, 0.5, 0.75, 1.0, 1.3, 1.65, 2.0, 2.4];
      const pcsCurve = [];
      for (const nuVal of nus) {
        const r = evaluateState({ ...state, family: "pcs", nu: nuVal, normalize: true }, fast);
        pcsCurve.push({ x: pickX(r), y: r.mi, param: `ν=${nuVal.toFixed(2)}` });
      }
      // Classic Ring-APSK curve over radial exponent gamma
      const gammas = [0.08, 0.25, 0.45, 0.65, 0.85, 1.1, 1.4, 1.75, 2.1];
      const apskCurve = [];
      for (const gVal of gammas) {
        const r = evaluateState({ ...state, family: "apsk", gamma: gVal, nu: 0, apskLayoutIdx, twist, normalize }, fast);
        apskCurve.push({ x: pickX(r), y: r.mi, param: `γ=${gVal.toFixed(2)}` });
      }
      sweepPts.push({ id: "pcs", curve: pcsCurve });
      sweepPts.push({ id: "apsk", curve: apskCurve });

      // ITW 2026 semi-analytical APSK sweep over b (for current alpha_m, c)
      const cSafe = Math.max(0, Math.min(2.35, state.itwC || 0));
      const bMin = cSafe > 0.99 ? cSafe - 0.95 : 0;
      const bOffsets = [0, 0.4, 0.9, 1.5, 2.3, 3.5, 5.2, 8.0, 14.0];
      const itwCurve = [];
      for (const bo of bOffsets) {
        const bVal = bMin + bo;
        const r = evaluateState({ ...state, family: "itw", itwB: bVal, itwC: cSafe, normalize: true }, fast);
        itwCurve.push({ x: pickX(r), y: r.mi, param: `α=${state.itwAlpha}, b=${bVal.toFixed(2)}, c=${cSafe.toFixed(2)}` });
      }
      itwCurve.sort((p1, p2) => p1.x - p2.x);
      sweepPts.push({ id: "itw", curve: itwCurve });
    }

    return {
      xAxis,
      cap,
      gaussX: xAxis === "var" ? 1.0 : xAxis === "kurtosis" ? 2.0 : null,
      pskAnchor: { x: pickX(pskRes), y: pskRes.mi, label: `${M}-PSK` },
      qamAnchor: { x: pickX(qamRes), y: qamRes.mi, label: `${M}-QAM` },
      sweeps: sweepPts,
    };
  }

  function parseCSV(text) {
    const lines = text.split(/\r?\n/);
    const pts = [];
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith("#") || line.startsWith("//")) continue;
      const parts = line.split(/[,\s;]+/).filter(Boolean);
      if (parts.length < 2) continue;
      const re = Number(parts[0]);
      const im = Number(parts[1]);
      if (!Number.isFinite(re) || !Number.isFinite(im)) {
        // Likely header row
        continue;
      }
      let p = 1.0;
      if (parts.length >= 3) {
        const pv = Number(parts[2]);
        if (Number.isFinite(pv) && pv >= 0) p = pv;
        else return { error: "bad_prob" };
      }
      pts.push({ re, im, p, ring: 0 });
    }
    if (pts.length < 2) return { error: "too_few" };
    if (pts.length > 512) return { error: "too_many" };
    const sumP = pts.reduce((a, b) => a + b.p, 0);
    if (sumP <= 0) return { error: "zero_prob" };
    return { pts: pts.map((pt) => ({ ...pt, p: pt.p / sumP })) };
  }

  // Exporters: SVG, TikZ, IEEE Matplotlib (.py), CSV
  function exportCSV(pts) {
    const rows = ["re,im,prob"];
    for (const pt of pts) {
      rows.push(`${pt.re.toFixed(8)},${pt.im.toFixed(8)},${pt.p.toFixed(8)}`);
    }
    return rows.join("\n") + "\n";
  }

  function exportTikZ(pts, title) {
    let maxR = 1.0;
    for (const pt of pts) maxR = Math.max(maxR, Math.hypot(pt.re, pt.im));
    let maxP = 1e-12;
    for (const pt of pts) maxP = Math.max(maxP, pt.p);
    const scale = (2.6 / maxR).toFixed(3);
    const lim = (maxR * 1.18).toFixed(2);
    const lines = [
      `% ${title} — generated by Constellation & Tradeoff Lab`,
      `% Requires: \\usepackage{tikz}`,
      `\\begin{tikzpicture}[scale=${scale}]`,
      `  \\draw[->, thin, gray!70] (-${lim},0) -- (${lim},0) node[right, black] {\\scriptsize $I$};`,
      `  \\draw[->, thin, gray!70] (0,-${lim}) -- (0,${lim}) node[above, black] {\\scriptsize $Q$};`,
      `  \\draw[dashed, thin, gray!60] (0,0) circle (1.0);`,
    ];
    for (const pt of pts) {
      const rPt = (0.028 + 0.048 * Math.sqrt(pt.p / maxP)).toFixed(3);
      lines.push(`  \\fill[blue!75!black, opacity=0.88] (${pt.re.toFixed(4)},${pt.im.toFixed(4)}) circle (${rPt});`);
    }
    lines.push(`\\end{tikzpicture}`);
    return lines.join("\n") + "\n";
  }

  function exportMatplotlibPy(state, res, sweepData) {
    const reArr = res.pts.map((p) => p.re.toFixed(6));
    const imArr = res.pts.map((p) => p.im.toFixed(6));
    const pArr = res.pts.map((p) => p.p.toFixed(6));
    const chunks = (arr, n = 6) => {
      const out = [];
      for (let i = 0; i < arr.length; i += n) out.push("    " + arr.slice(i, i + n).join(", "));
      return out.join(",\n");
    };
    const isSnr = sweepData && sweepData.xAxis === "snr";
    const xLbl =
      sweepData?.xAxis === "var"
        ? `r"$\\mathrm{Var}(|X|^2)$"`
        : sweepData?.xAxis === "papr"
        ? `r"$\\mathrm{PAPR}$ [dB]"`
        : sweepData?.xAxis === "kurtosis"
        ? `r"$\\kappa = \\mathbb{E}[|X|^4]$"`
        : `r"$\\mathrm{SNR}$ [dB]"`;

    let extraCurve = "";
    if (sweepData && !isSnr && sweepData.sweeps) {
      const pcs = sweepData.sweeps.find((s) => s.id === "pcs");
      if (pcs) {
        extraCurve += `\npcs_x = np.array([${pcs.curve.map((d) => d.x.toFixed(5)).join(", ")}])\n`;
        extraCurve += `pcs_y = np.array([${pcs.curve.map((d) => d.y.toFixed(5)).join(", ")}])\n`;
      }
      const apsk = sweepData.sweeps.find((s) => s.id === "apsk");
      if (apsk) {
        extraCurve += `apsk_x = np.array([${apsk.curve.map((d) => d.x.toFixed(5)).join(", ")}])\n`;
        extraCurve += `apsk_y = np.array([${apsk.curve.map((d) => d.y.toFixed(5)).join(", ")}])\n`;
      }
      const itw = sweepData.sweeps.find((s) => s.id === "itw");
      if (itw) {
        extraCurve += `itw_x = np.array([${itw.curve.map((d) => d.x.toFixed(5)).join(", ")}])\n`;
        extraCurve += `itw_y = np.array([${itw.curve.map((d) => d.y.toFixed(5)).join(", ")}])\n`;
      }
    }

    return `import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# IEEE single-column style (Type-42 PDF, IEEE PDF eXpress safe)
plt.rcParams.update({
    "text.usetex": False,
    "font.family": "serif",
    "font.serif": ["Times New Roman", "Times", "DejaVu Serif"],
    "mathtext.fontset": "stix",
    "font.size": 10,
    "axes.labelsize": 11,
    "axes.titlesize": 11,
    "xtick.labelsize": 9,
    "ytick.labelsize": 9,
    "legend.fontsize": 9,
    "pdf.fonttype": 42,
    "ps.fonttype": 42,
    "axes.unicode_minus": False,
})

# Active constellation (${state.family.toUpperCase()}, M=${res.pts.length}, SNR=${state.snrDb.toFixed(1)} dB)
re = np.array([
${chunks(reArr)}
])
im = np.array([
${chunks(imArr)}
])
prob = np.array([
${chunks(pArr)}
])

# 1) Constellation plot
fig, ax = plt.subplots(figsize=(3.45, 3.2))
theta = np.linspace(0, 2 * np.pi, 256)
ax.plot(np.cos(theta), np.sin(theta), "--", color="#7f7f7f", linewidth=0.9, label=r"$|x|=1$")
sizes = 18.0 + 180.0 * prob / np.max(prob)
ax.scatter(re, im, s=sizes, color="#1f77b4", edgecolors="white", linewidths=0.4, zorder=3)
ax.set_aspect("equal", "box")
ax.set_xlabel(r"In-phase ($I$)")
ax.set_ylabel(r"Quadrature ($Q$)")
ax.grid(True, linestyle=":", linewidth=0.7, alpha=0.8)
fig.tight_layout(pad=0.2)
fig.savefig("constellation_${state.family}_M${res.pts.length}.pdf", bbox_inches="tight")
fig.savefig("constellation_${state.family}_M${res.pts.length}.png", dpi=600, bbox_inches="tight")
plt.close(fig)
${
  sweepData && !isSnr
    ? `${extraCurve}
# 2) Tradeoff plot (${state.snrDb.toFixed(1)} dB)
fig, ax = plt.subplots(figsize=(3.45, 2.65))
ax.plot(pcs_x, pcs_y, "s--", color="#ff7f0e", linewidth=1.4, markersize=4.0, label="PCS-QAM")
ax.plot(apsk_x, apsk_y, "o-", color="#9467bd", linewidth=1.4, markersize=4.0, label="Ring-APSK")
ax.plot(itw_x, itw_y, "^-.", color="#0d9488", linewidth=1.4, markersize=4.2, label="ITW'26 APSK")
ax.scatter([${sweepData.qamAnchor.x.toFixed(5)}], [${sweepData.qamAnchor.y.toFixed(5)}], marker="*", s=75, color="#d62728", linewidths=0.6, zorder=5, label="${sweepData.qamAnchor.label}")
ax.scatter([${sweepData.pskAnchor.x.toFixed(5)}], [${sweepData.pskAnchor.y.toFixed(5)}], marker="D", s=45, color="#2ca02c", linewidths=0.6, zorder=5, label="${sweepData.pskAnchor.label}")
ax.axhline(${sweepData.cap.toFixed(5)}, color="#8c564b", linestyle=":", linewidth=1.1, label="Gaussian Cap.")
ax.set_xlabel(${xLbl})
ax.set_ylabel(r"$I(\\mathsf{X};\\mathsf{Y})$ [bits/symbol]")
ax.grid(True, linestyle=":", linewidth=0.7, alpha=0.8)
ax.legend(frameon=True, fancybox=False, edgecolor="black")
fig.tight_layout(pad=0.2)
fig.savefig("tradeoff_M${res.pts.length}_${state.snrDb.toFixed(0)}dB.pdf", bbox_inches="tight")
fig.savefig("tradeoff_M${res.pts.length}_${state.snrDb.toFixed(0)}dB.png", dpi=600, bbox_inches="tight")
plt.close(fig)
`
    : ""
}`;
  }

  function exportConstellationSVG(pts, title) {
    const W = 420;
    const H = 420;
    const pad = 44;
    const span = W - 2 * pad;
    let maxR = 1.15;
    for (const pt of pts) maxR = Math.max(maxR, Math.hypot(pt.re, pt.im) * 1.14);
    let maxP = 1e-12;
    for (const pt of pts) maxP = Math.max(maxP, pt.p);
    const sx = (x) => pad + ((x + maxR) / (2 * maxR)) * span;
    const sy = (y) => H - pad - ((y + maxR) / (2 * maxR)) * span;
    const rUnit = (1.0 / (2 * maxR)) * span;

    const elems = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
      `<rect width="${W}" height="${H}" fill="#ffffff"/>`,
      `<rect x="${pad}" y="${pad}" width="${span}" height="${span}" fill="none" stroke="#334155" stroke-width="1"/>`,
      `<line x1="${pad}" y1="${sy(0).toFixed(1)}" x2="${W - pad}" y2="${sy(0).toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`,
      `<line x1="${sx(0).toFixed(1)}" y1="${pad}" x2="${sx(0).toFixed(1)}" y2="${H - pad}" stroke="#cbd5e1" stroke-width="1"/>`,
      `<circle cx="${sx(0).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="${rUnit.toFixed(1)}" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>`,
    ];
    for (const pt of pts) {
      const rp = 3.2 + 7.5 * Math.sqrt(pt.p / maxP);
      elems.push(
        `<circle cx="${sx(pt.re).toFixed(2)}" cy="${sy(pt.im).toFixed(2)}" r="${rp.toFixed(2)}" fill="#1f77b4" fill-opacity="0.88" stroke="#ffffff" stroke-width="0.7"/>`
      );
    }
    elems.push(
      `<text x="${W / 2}" y="${H - 12}" font-family="Times New Roman, serif" font-size="14" text-anchor="middle" fill="#0f172a">In-phase (I)</text>`,
      `<text x="16" y="${H / 2}" font-family="Times New Roman, serif" font-size="14" text-anchor="middle" fill="#0f172a" transform="rotate(-90 16 ${H / 2})">Quadrature (Q)</text>`,
      `<!-- ${title} -->`,
      `</svg>`
    );
    return elems.join("\n") + "\n";
  }

  global.ConstellationMath = {
    APSK_LAYOUTS,
    GAUSS_CLOUD,
    getValidITWAlphas,
    getITWRings,
    generateITWAPSK,
    buildConstellation,
    computeGeometricMetrics,
    computeMutualInfo,
    gaussianCapacity,
    evaluateState,
    computeAnchorsAndSweeps,
    parseCSV,
    exportCSV,
    exportTikZ,
    exportMatplotlibPy,
    exportConstellationSVG,
  };
})(window);
