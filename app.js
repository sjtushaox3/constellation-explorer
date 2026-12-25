/* Constellation & Tradeoff Lab — Interactive UI, HiDPI Canvas & EN/ZH i18n */
(function () {
  "use strict";

  const CM = window.ConstellationMath;

  const I18N = {
    en: {
      title: "Constellation & Tradeoff Lab",
      subtitle: "Interactive AWGN & constant-modulus / shaping explorer · 100% local in browser",
      privacyBadge: "Zero Upload · Local JS",
      btnShare: "Share URL",
      btnReset: "Reset",
      lblFamily: "Family",
      famGaussian: "Gaussian (Ref)",
      btnUpload: "Upload CSV",
      lblOrder: "Order M",
      lblSnr: "SNR (dB)",
      lblNu: "Shaping ν (MB)",
      lblGamma: "Ring exponent γ",
      lblRings: "Rings",
      lblTwist: "Phase twist",
      lblPhase: "Rotation φ₀",
      lblNorm: "Normalize E[|X|²] = 1",
      panelConst: "Constellation Plane (I / Q)",
      ovVoronoi: "Voronoi",
      ovNoise: "AWGN cloud",
      ovDmin: "d_min pair",
      ovRings: "Unit circle",
      dropHint: "Drop CSV file (re, im [, prob]) here",
      histTitle: "Normalized Energy Distribution |X|² / E[|X|²]",
      ovExp: "Exp(1) Gaussian ref",
      panelTradeoff: "Rate & Energy Tradeoff",
      pinsTitle: "Pinned Operating Points (click Pin to compare)",
      btnPin: "Pin Current",
      btnClearPins: "Clear",
      pinsEmpty: "No pinned points yet. Pin M-PSK, M-QAM, PCS-QAM, or Ring-APSK configurations to compare side by side.",
      kpiMI: "Mutual Info I(X;Y)",
      kpiGap: "Gap to Gaussian",
      kpiH: "Source Entropy H(X)",
      kpiDmin: "Min Distance d_min",
      kpiVar: "Energy Var(|X|²)",
      kpiKappa: "Kurtosis κ = E[|X|⁴]",
      kpiPAPR: "PAPR",
      kpiPower: "Avg. Power E[|X|²]",
      unitBitsSym: "bits/symbol",
      unitNorm: "norm. Euclidean",
      unitVarNote: "0 = const. modulus",
      unitKappaNote: "2 = complex Gauss.",
      unitPower: "linear",
      exportLabel: "Export Current Figure & Code",
      btnExpSVG: "Constellation SVG",
      btnExpTikZ: "LaTeX / TikZ",
      btnExpPy: "Matplotlib (.py)",
      btnExpCSV: "Download CSV",
      notesSummary: "Model, Formulas & Numerical Method",
      noteModelTitle: "Channel & Mutual Information",
      noteModelBody:
        'Complex AWGN channel: <span class="formula-inline">Y = X + Z</span>, with <span class="formula-inline">Z ~ CN(0, N₀)</span> and <span class="formula-inline">N₀ = E[|X|²] / SNR</span>. For <i>M</i> ≤ 64, <span class="formula-inline">I(X;Y)</span> uses 2D tensor-product Gauss–Hermite quadrature (11×11 fine / 7×7 sweep). For <i>M</i> &gt; 64, deterministic fixed-seed Monte Carlo is used.',
      noteShapingTitle: "Shaping & Energy Metrics",
      noteShapingBody:
        '<b>ITW\'26 APSK</b> (Shao et al., arXiv:2605.25047) sets <span class="formula-inline">Kₘ = ⌊√(2M/αₘ)⌋</span>, <span class="formula-inline">Nₖ = αₘk</span> (<span class="formula-inline">k&lt;Kₘ</span>), and <span class="formula-inline">r̃ₖ ∝ k − c√k + b</span> with <span class="formula-inline">φₖ = 0</span>. <b>PCS-QAM</b> uses <span class="formula-inline">pᵢ ∝ exp(−ν|xᵢ|²/E₀)</span>. <b>Gaussian (Ref)</b> is the unconstrained continuous <span class="formula-inline">CN(0,1)</span> limit achieving Shannon capacity <span class="formula-inline">log₂(1 + SNR)</span> with <span class="formula-inline">Var(|X|²) = 1, κ = 2</span>.',
      citeHeading: "Reference Design (ITW'26 APSK):",
      citeSlides: "Slides",
      btnPresetITW: "Try Slide 16 (16-APSK)",
      btnCopyBib: "Copy BibTeX",
      toastBib: "BibTeX copied to clipboard",
      toastItwPreset: "Loaded ITW'26 Slide 16 preset (Var ≈ 0.107)",
      notePrivacyTitle: "Privacy & CSV Format",
      notePrivacyBody:
        "All computations run strictly inside your browser—uploaded CSV files never leave your machine. Accepted format: <code>re, im</code> or <code>re, im, prob</code> per line (optional header, up to 512 points).",
      footerLeft: "Open-source educational & research tool · MIT License · Classical textbook families only",
      btnClose: "Close",
      btnDownload: "Download",
      btnCopy: "Copy",
      toastCopied: "Copied to clipboard",
      toastUrl: "Share link copied to clipboard",
      toastPinned: "Pinned operating point",
      toastMaxPins: "Maximum 6 pinned points reached",
      toastCsvOk: "Loaded custom CSV constellation",
      errBadProb: "Invalid probability value in CSV.",
      errTooFew: "CSV must contain at least 2 valid (re, im) points.",
      errTooMany: "CSV exceeds 512 points limit.",
      errZeroProb: "Sum of probabilities in CSV must be positive.",
      legGaussCap: "Gaussian Cap.",
      legGaussPt: "Gaussian",
      legCurrent: "Current",
      colPin: "Point",
      colFamily: "Config",
      colMI: "I(X;Y)",
      colVar: "Var(|X|²)",
      colPapr: "PAPR",
      colDmin: "d_min",
      axisVar: "Var(|X|²)",
      axisPapr: "PAPR [dB]",
      axisKappa: "Kurtosis κ = E[|X|⁴]",
      axisSnr: "SNR [dB]",
      axisY: "I(X;Y) [bits/symbol]",
      constX: "In-phase (I)",
      constY: "Quadrature (Q)",
      activeCurve: "Active",
      computeTagGH: "2D Gauss–Hermite (11×11)",
      computeTagMC: "Deterministic MC (1200)",
      computeTagExact: "Exact log₂(1 + SNR)",
    },
    zh: {
      title: "星座整形与权衡实验室",
      subtitle: "交互式 AWGN 与常模/整形探索工具 · 100% 浏览器本地运行",
      privacyBadge: "零上传 · 纯前端计算",
      btnShare: "分享链接",
      btnReset: "重置",
      lblFamily: "星座家族",
      famGaussian: "高斯分布 (参考)",
      btnUpload: "导入 CSV",
      lblOrder: "阶数 M",
      lblSnr: "信噪比 SNR",
      lblNu: "概率整形 ν (MB)",
      lblGamma: "环间距指数 γ",
      lblRings: "环分布",
      lblTwist: "相位错开",
      lblPhase: "旋转角 φ₀",
      lblNorm: "归一化 E[|X|²] = 1",
      panelConst: "复平面星座图 (I / Q)",
      ovVoronoi: "Voronoi 边界",
      ovNoise: "AWGN 噪声云",
      ovDmin: "d_min 最短对",
      ovRings: "单位功率圆",
      dropHint: "松手导入 CSV 文件（re, im [, prob]）",
      histTitle: "归一化能量分布 |X|² / E[|X|²]",
      ovExp: "Exp(1) 高斯包络",
      panelTradeoff: "速率与能量特性权衡图",
      pinsTitle: "已钉住的对比点（点击“钉住当前点”同框比较）",
      btnPin: "钉住当前点",
      btnClearPins: "清空",
      pinsEmpty: "暂无对比点。可依次切换 M-PSK、M-QAM、PCS-QAM、Ring-APSK 并点击“钉住当前点”进行对比。",
      kpiMI: "互信息 I(X;Y)",
      kpiGap: "距高斯容量间隙",
      kpiH: "信源熵 H(X)",
      kpiDmin: "最小距离 d_min",
      kpiVar: "能量方差 Var(|X|²)",
      kpiKappa: "峰度 κ = E[|X|⁴]",
      kpiPAPR: "峰均比 PAPR",
      kpiPower: "平均功率 E[|X|²]",
      unitBitsSym: "bits/symbol",
      unitNorm: "归一化欧氏距离",
      unitVarNote: "0 = 常模信号",
      unitKappaNote: "2 = 复高斯极限",
      unitPower: "线性值",
      exportLabel: "导出当前图表与代码",
      btnExpSVG: "星座图 SVG",
      btnExpTikZ: "LaTeX / TikZ",
      btnExpPy: "Matplotlib (.py)",
      btnExpCSV: "下载 CSV",
      notesSummary: "信道模型、公式说明与数值计算方法",
      noteModelTitle: "信道与互信息",
      noteModelBody:
        '复 AWGN 信道：<span class="formula-inline">Y = X + Z</span>，其中 <span class="formula-inline">Z ~ CN(0, N₀)</span> 且 <span class="formula-inline">N₀ = E[|X|²] / SNR</span>。当 <i>M</i> ≤ 64 时采用二维 Gauss–Hermite 正交求积（单点 11×11，扫描曲线 7×7）；当 <i>M</i> &gt; 64 时采用固定种子蒙特卡洛保证流畅交互。',
      noteShapingTitle: "整形家族与能量指标",
      noteShapingBody:
        '<b>ITW\'26 APSK</b>（Shao 等，arXiv:2605.25047）设 <span class="formula-inline">Kₘ = ⌊√(2M/αₘ)⌋</span>、<span class="formula-inline">Nₖ = αₘk</span>（<span class="formula-inline">k&lt;Kₘ</span>）及 <span class="formula-inline">r̃ₖ ∝ k − c√k + b</span>（<span class="formula-inline">φₖ = 0</span>）。<b>PCS-QAM</b> 采用 <span class="formula-inline">pᵢ ∝ exp(−ν|xᵢ|²/E₀)</span>。<b>高斯分布 (参考)</b> 即无约束连续复高斯输入 <span class="formula-inline">CN(0,1)</span>，对应香农容量上限 <span class="formula-inline">log₂(1 + SNR)</span>，<span class="formula-inline">Var(|X|²) = 1, κ = 2</span>。',
      citeHeading: "参考论文设计（ITW'26 APSK）：",
      citeSlides: "汇报 Slides",
      btnPresetITW: "体验第 16 页 16-APSK",
      btnCopyBib: "复制 BibTeX",
      toastBib: "BibTeX 引用已复制",
      toastItwPreset: "已载入 ITW'26 第 16 页三环 16-APSK（Var ≈ 0.107）",
      notePrivacyTitle: "隐私说明与 CSV 格式",
      notePrivacyBody:
        "所有计算均在你的浏览器本地完成，上传的 CSV 文件绝不会离开你的设备。支持每行 <code>re, im</code> 或 <code>re, im, prob</code>（可含表头，最多 512 点）。",
      footerLeft: "开源科研与教学小工具 · MIT 协议 · 仅含经典公开星座家族",
      btnClose: "关闭",
      btnDownload: "下载文件",
      btnCopy: "复制代码",
      toastCopied: "已复制到剪贴板",
      toastUrl: "分享链接已复制",
      toastPinned: "已钉住当前工作点",
      toastMaxPins: "最多同时钉住 6 个对比点",
      toastCsvOk: "已成功导入自定义 CSV 星座",
      errBadProb: "CSV 中存在无效的概率值。",
      errTooFew: "CSV 至少需要 2 个有效的 (re, im) 星座点。",
      errTooMany: "CSV 点数超过 512 上限。",
      errZeroProb: "CSV 中概率总和必须大于 0。",
      legGaussCap: "高斯容量上限",
      legGaussPt: "高斯参考",
      legCurrent: "当前配置",
      colPin: "标记",
      colFamily: "配置",
      colMI: "I(X;Y)",
      colVar: "Var(|X|²)",
      colPapr: "PAPR",
      colDmin: "d_min",
      axisVar: "Var(|X|²)",
      axisPapr: "PAPR [dB]",
      axisKappa: "峰度 κ = E[|X|⁴]",
      axisSnr: "SNR [dB]",
      axisY: "I(X;Y) [bits/symbol]",
      constX: "同相分量 (I)",
      constY: "正交分量 (Q)",
      activeCurve: "当前星座",
      computeTagGH: "二维 Gauss–Hermite (11×11)",
      computeTagMC: "固定种子 MC (1200)",
      computeTagExact: "闭式 log₂(1 + SNR)",
    },
  };

  const DEFAULT_STATE = {
    lang: "en",
    family: "pcs",
    M: 64,
    snrDb: 15.0,
    nu: 0.40,
    gamma: 0.85,
    apskLayoutIdx: 0,
    twist: true,
    phaseDeg: 0,
    itwAlpha: 4,
    itwB: 0,
    itwC: 0,
    normalize: true,
    xAxis: "var",
    showVoronoi: false,
    showNoise: false,
    showDmin: true,
    showRings: true,
    showExpEnv: true,
    customPts: null,
    customName: "custom",
  };

  const PIN_COLORS = ["#0ea5e9", "#f43f5e", "#8b5cf6", "#14b8a6", "#eab308", "#ec4899"];
  const PIN_LABELS = ["A", "B", "C", "D", "E", "F"];

  let state = { ...DEFAULT_STATE };
  let pins = [];
  let lastEval = null;
  let lastSweep = null;
  let sweepCacheKey = "";
  let constScreenPts = [];
  let tradeHoverTargets = [];
  let toastTimer = null;
  let modalDownloadName = "export.txt";
  let modalDownloadMime = "text/plain;charset=utf-8";
  let fineTimer = null;

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2200);
  }

  function setStatus(msg) {
    const el = $("statusMsg");
    if (!msg) {
      el.textContent = "";
      el.classList.add("hidden");
    } else {
      el.textContent = msg;
      el.classList.remove("hidden");
    }
  }

  function loadStateFromHash() {
    const h = window.location.hash.replace(/^#/, "");
    if (!h) return;
    const p = new URLSearchParams(h);
    if (p.get("lang") === "zh" || p.get("lang") === "en") state.lang = p.get("lang");
    const fam = p.get("family");
    if (["psk", "qam", "apsk", "itw", "pcs", "gaussian"].includes(fam)) state.family = fam;
    const m = Number(p.get("m"));
    if ([4, 8, 16, 32, 64, 128, 256].includes(m)) state.M = m;
    const snr = Number(p.get("snr"));
    if (Number.isFinite(snr) && snr >= 0 && snr <= 25) state.snrDb = Math.round(snr * 5) / 5;
    const nu = Number(p.get("nu"));
    if (Number.isFinite(nu) && nu >= 0 && nu <= 2.5) state.nu = nu;
    const gamma = Number(p.get("gamma"));
    if (Number.isFinite(gamma) && gamma >= 0.08 && gamma <= 2.1) state.gamma = gamma;
    const layout = Number(p.get("layout"));
    if (Number.isInteger(layout) && layout >= 0) state.apskLayoutIdx = layout;
    const ax = p.get("axis");
    if (["var", "papr", "kurtosis", "snr"].includes(ax)) state.xAxis = ax;
    if (p.has("twist")) state.twist = p.get("twist") === "1";
    const ia = Number(p.get("alpha"));
    if (Number.isInteger(ia) && ia >= 2) state.itwAlpha = ia;
    const ib = Number(p.get("b"));
    if (Number.isFinite(ib) && ib >= 0 && ib <= 8) state.itwB = ib;
    const ic = Number(p.get("c"));
    if (Number.isFinite(ic) && ic >= 0 && ic <= 2.35) state.itwC = ic;
    if (p.has("norm")) state.normalize = p.get("norm") === "1";
  }

  function encodeStateHash() {
    const p = new URLSearchParams();
    p.set("lang", state.lang);
    p.set("family", state.family === "custom" ? "pcs" : state.family);
    p.set("m", String(state.M));
    p.set("snr", state.snrDb.toFixed(1));
    if (state.family === "pcs" || state.family === "apsk") p.set("nu", state.nu.toFixed(2));
    if (state.family === "apsk") {
      p.set("gamma", state.gamma.toFixed(2));
      p.set("layout", String(state.apskLayoutIdx));
      p.set("twist", state.twist ? "1" : "0");
    }
    if (state.family === "itw") {
      p.set("alpha", String(state.itwAlpha));
      p.set("b", state.itwB.toFixed(2));
      p.set("c", state.itwC.toFixed(2));
    }
    p.set("axis", state.xAxis);
    p.set("norm", state.normalize ? "1" : "0");
    return "#" + p.toString();
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "noteModelBody" || k === "noteShapingBody" || k === "notePrivacyBody") {
        el.innerHTML = t(k);
      } else {
        el.textContent = t(k);
      }
    });
    $("btnLang").textContent = state.lang === "en" ? "中文" : "EN";
    document.title = t("title");
    renderPins();
  }

  function populateLayoutOptions() {
    const sel = $("selectLayout");
    const opts = CM.APSK_LAYOUTS[state.M] || CM.APSK_LAYOUTS[64];
    sel.innerHTML = "";
    opts.forEach((counts, idx) => {
      const o = document.createElement("option");
      o.value = String(idx);
      o.textContent = counts.join("+");
      sel.appendChild(o);
    });
    if (state.apskLayoutIdx >= opts.length) state.apskLayoutIdx = 0;
    sel.value = String(state.apskLayoutIdx);
  }

  function populateITWAlphaOptions() {
    const sel = $("selectItwAlpha");
    const valid = CM.getValidITWAlphas(state.M);
    sel.innerHTML = "";
    valid.forEach((a) => {
      const o = document.createElement("option");
      o.value = String(a);
      o.textContent = String(a);
      sel.appendChild(o);
    });
    if (!valid.includes(state.itwAlpha)) {
      state.itwAlpha = valid.includes(4) ? 4 : valid[Math.min(1, valid.length - 1)] || valid[0];
    }
    sel.value = String(state.itwAlpha);
    const info = CM.getITWRings(state.M, state.itwAlpha);
    $("itwRingBadge").textContent = `K=${info.K} · [${info.counts.join(",")}]`;
  }

  function syncControlsFromState() {
    document.querySelectorAll("#familyGroup .pill[data-family]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.family === state.family);
    });
    $("selectM").value = String(state.M);
    $("selectM").disabled = state.family === "gaussian" || state.family === "custom";
    $("sliderSnr").value = String(state.snrDb);
    $("valSnr").textContent = `${state.snrDb.toFixed(1)} dB`;
    $("sliderNu").value = String(state.nu);
    $("valNu").textContent = state.nu.toFixed(2);
    $("sliderGamma").value = String(state.gamma);
    $("valGamma").textContent = state.gamma.toFixed(2);
    $("sliderPhase").value = String(state.phaseDeg);
    $("valPhase").textContent = `${state.phaseDeg}°`;
    $("chkTwist").checked = state.twist;
    $("chkNorm").checked = state.normalize;
    $("chkVoronoi").checked = state.showVoronoi;
    $("chkNoise").checked = state.showNoise;
    $("chkDmin").checked = state.showDmin;
    $("chkRings").checked = state.showRings;
    $("chkExpEnv").checked = state.showExpEnv;

    document.querySelectorAll("#xAxisGroup .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.axis === state.xAxis);
    });

    const f = state.family;
    $("blockNu").classList.toggle("hidden", !(f === "pcs" || f === "apsk"));
    $("blockGamma").classList.toggle("hidden", f !== "apsk");
    $("blockLayout").classList.toggle("hidden", f !== "apsk");
    $("blockTwist").classList.toggle("hidden", f !== "apsk");
    $("blockPhase").classList.toggle("hidden", f !== "psk");
    $("blockItwAlpha").classList.toggle("hidden", f !== "itw");
    $("blockItwB").classList.toggle("hidden", f !== "itw");
    $("blockItwC").classList.toggle("hidden", f !== "itw");
    $("itwRingBadge").classList.toggle("hidden", f !== "itw");
    $("blockNorm").classList.toggle("hidden", f === "gaussian");

    const bMin = state.itwC > 0.99 ? Number((state.itwC - 0.95).toFixed(2)) : 0;
    if (state.itwB < bMin) state.itwB = bMin;
    $("sliderItwB").min = String(bMin);
    $("sliderItwB").value = String(state.itwB);
    $("valItwB").textContent = state.itwB.toFixed(2);
    $("sliderItwC").value = String(state.itwC);
    $("valItwC").textContent = state.itwC.toFixed(2);
    populateLayoutOptions();
    populateITWAlphaOptions();
  }

  function setupHiDPICanvas(canvas, forceSquare = false) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(120, Math.round(rect.width));
    const h = Math.max(90, Math.round(forceSquare ? rect.width : rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  // Smooth color ramp from blue (low p / inner) to amber/crimson (high p)
  function pointColor(pt, maxP, minP, isApsk) {
    if (isApsk) {
      const palette = ["#1f77b4", "#0d9488", "#e67e00", "#7c3aed", "#dc2626", "#2563eb", "#16a34a", "#db2777"];
      return palette[(pt.ring || 0) % palette.length];
    }
    if (maxP - minP < 1e-6) return "#1f77b4";
    const frac = Math.max(0, Math.min(1, (pt.p - minP) / (maxP - minP)));
    // Blend #2563eb -> #0ea5e9 -> #f59e0b -> #dc2626
    const stops = [
      [37, 99, 235],
      [14, 165, 233],
      [245, 158, 11],
      [220, 38, 38],
    ];
    const s = frac * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(s));
    const f = s - i;
    const r = Math.round(stops[i][0] + f * (stops[i + 1][0] - stops[i][0]));
    const g = Math.round(stops[i][1] + f * (stops[i + 1][1] - stops[i][1]));
    const b = Math.round(stops[i][2] + f * (stops[i + 1][2] - stops[i][2]));
    return `rgb(${r},${g},${b})`;
  }

  function drawConstellation(res) {
    const canvas = $("constellationCanvas");
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    const pad = 38;
    const size = Math.min(w, h) - 2 * pad;
    const cx = w / 2;
    const cy = h / 2;

    let maxR = 1.25;
    for (const pt of res.pts) maxR = Math.max(maxR, Math.hypot(pt.re, pt.im) * 1.15);
    if (res.isGaussian) maxR = 2.6;
    maxR = Math.max(1.2, Math.min(maxR, 6.0));
    const scale = (size / 2) / maxR;
    const toX = (x) => cx + x * scale;
    const toY = (y) => cy - y * scale;

    // Optional Voronoi decision regions (offscreen pixel buffer for robustness)
    if (state.showVoronoi && !res.isGaussian && res.pts.length <= 128) {
      const N = 168;
      const off = document.createElement("canvas");
      off.width = N;
      off.height = N;
      const octx = off.getContext("2d");
      const img = octx.createImageData(N, N);
      const data = img.data;
      const ids = new Int16Array(N * N);
      const pts = res.pts;
      const M = pts.length;
      const tints = [
        [219, 234, 254], [224, 242, 254], [220, 252, 231], [254, 249, 195],
        [254, 226, 226], [243, 232, 255], [204, 251, 241], [255, 237, 213],
      ];
      for (let py = 0; py < N; py++) {
        const q = maxR - ((py + 0.5) / N) * (2 * maxR);
        for (let px = 0; px < N; px++) {
          const iVal = -maxR + ((px + 0.5) / N) * (2 * maxR);
          let best = 0;
          let bestD = Infinity;
          for (let k = 0; k < M; k++) {
            const dx = iVal - pts[k].re;
            const dy = q - pts[k].im;
            const d = dx * dx + dy * dy;
            if (d < bestD) {
              bestD = d;
              best = k;
            }
          }
          ids[py * N + px] = best;
        }
      }
      for (let py = 0; py < N; py++) {
        for (let px = 0; px < N; px++) {
          const idx = py * N + px;
          const id = ids[idx];
          const isEdge =
            (px > 0 && ids[idx - 1] !== id) ||
            (py > 0 && ids[idx - N] !== id);
          const p4 = idx * 4;
          if (isEdge) {
            data[p4] = 100;
            data[p4 + 1] = 116;
            data[p4 + 2] = 139;
            data[p4 + 3] = 155;
          } else {
            const col = tints[id % tints.length];
            data[p4] = col[0];
            data[p4 + 1] = col[1];
            data[p4 + 2] = col[2];
            data[p4 + 3] = 120;
          }
        }
      }
      octx.putImageData(img, 0, 0);
      ctx.drawImage(off, cx - size / 2, cy - size / 2, size, size);
    }

    // Subtle grid & frame
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    const step = maxR <= 1.6 ? 0.5 : maxR <= 3.5 ? 1.0 : 2.0;
    for (let v = -Math.floor(maxR / step) * step; v <= maxR + 1e-6; v += step) {
      const gx = toX(v);
      const gy = toY(v);
      if (gx >= cx - size / 2 - 1 && gx <= cx + size / 2 + 1) {
        ctx.beginPath();
        ctx.moveTo(gx, cy - size / 2);
        ctx.lineTo(gx, cy + size / 2);
        ctx.stroke();
      }
      if (gy >= cy - size / 2 - 1 && gy <= cy + size / 2 + 1) {
        ctx.beginPath();
        ctx.moveTo(cx - size / 2, gy);
        ctx.lineTo(cx + size / 2, gy);
        ctx.stroke();
      }
    }

    // Axes lines
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - size / 2, cy);
    ctx.lineTo(cx + size / 2, cy);
    ctx.moveTo(cx, cy - size / 2);
    ctx.lineTo(cx, cy + size / 2);
    ctx.stroke();

    // Unit power circle & APSK ring guides
    if (state.showRings) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, 1.0 * scale, 0, Math.PI * 2);
      ctx.stroke();
      if (state.family === "apsk" || state.family === "itw") {
        const seenR = new Set();
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = "#cbd5e1";
        for (const pt of res.pts) {
          const r = Math.hypot(pt.re, pt.im);
          const rk = r.toFixed(3);
          if (r > 0.05 && !seenR.has(rk)) {
            seenR.add(rk);
            ctx.beginPath();
            ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // Optional AWGN noise cloud around transmitted symbols
    if (state.showNoise) {
      const avgE = res.isGaussian ? 1.0 : Math.max(1e-9, res.avgE);
      const snrLin = Math.pow(10, state.snrDb / 10);
      const sigma = Math.sqrt(avgE / (2 * snrLin));
      const cloud = CM.GAUSS_CLOUD;
      ctx.fillStyle = "rgba(15, 23, 42, 0.19)";
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - size / 2, cy - size / 2, size, size);
      ctx.clip();
      const M = res.pts.length;
      const cdf = [];
      let acc = 0;
      for (let k = 0; k < M; k++) {
        acc += res.pts[k].p;
        cdf.push(acc);
      }
      for (let i = 0; i < cloud.len; i++) {
        const u = ((i * 0.6180339887) % 1);
        let idx = 0;
        while (idx < M - 1 && cdf[idx] < u) idx++;
        const px = toX(res.pts[idx].re + sigma * cloud.u1[i]);
        const py = toY(res.pts[idx].im + sigma * cloud.u2[i]);
        ctx.fillRect(px - 1.1, py - 1.1, 2.2, 2.2);
      }
      ctx.restore();
    }

    // Constellation points (area proportional to probability p_i)
    let maxP = 0;
    let minP = Infinity;
    for (const pt of res.pts) {
      if (pt.p > maxP) maxP = pt.p;
      if (pt.p < minP) minP = pt.p;
    }
    const baseR = res.pts.length <= 16 ? 7.5 : res.pts.length <= 64 ? 5.6 : res.pts.length <= 128 ? 4.4 : 3.4;
    constScreenPts = [];
    for (let i = 0; i < res.pts.length; i++) {
      const pt = res.pts[i];
      const px = toX(pt.re);
      const py = toY(pt.im);
      const r = res.isGaussian
        ? 3.0
        : Math.max(1.8, baseR * (0.38 + 0.92 * Math.sqrt(pt.p / Math.max(1e-12, maxP))));
      const col = res.isGaussian ? "rgba(140, 86, 75, 0.52)" : pointColor(pt, maxP, minP, state.family === "apsk" || state.family === "itw");
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.globalAlpha = res.isGaussian ? 0.65 : pt.p < 1e-6 ? 0.25 : 0.92;
      ctx.fill();
      ctx.globalAlpha = 1;
      if (!res.isGaussian) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      constScreenPts.push({ i, px, py, r: Math.max(r, 6), pt, nn: res.nnDist[i] });
    }

    // d_min highlight segment & top-left badge (drawn AFTER dots so never obscured)
    if (state.showDmin && !res.isGaussian && res.pts.length >= 2 && res.dmin > 0) {
      const pA = res.pts[res.dminPair[0]];
      const pB = res.pts[res.dminPair[1]];
      ctx.save();
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(toX(pA.re), toY(pA.im));
      ctx.lineTo(toX(pB.re), toY(pB.im));
      ctx.stroke();
      for (const p of [pA, pB]) {
        ctx.beginPath();
        ctx.arc(toX(p.re), toY(p.im), Math.max(4.5, baseR + 1.5), 0, Math.PI * 2);
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      // Corner pill badge guarantees zero overlap with dense points
      ctx.font = 'bold 11px "Times New Roman", serif';
      const lbl = `d_min = ${res.dmin.toFixed(4)}`;
      const tw = ctx.measureText(lbl).width + 12;
      const bx = cx - size / 2 + 8;
      const by = cy - size / 2 + 8;
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 0.9;
      ctx.fillRect(bx, by, tw, 18);
      ctx.strokeRect(bx, by, tw, 18);
      ctx.fillStyle = "#b91c1c";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(lbl, bx + 6, by + 9.5);
      ctx.restore();
    }

    // Frame & labels
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.0;
    ctx.strokeRect(cx - size / 2, cy - size / 2, size, size);

    ctx.fillStyle = "#475569";
    ctx.font = '10px "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let v = -Math.floor(maxR / step) * step; v <= maxR + 1e-6; v += step) {
      const gx = toX(v);
      if (gx >= cx - size / 2 - 1 && gx <= cx + size / 2 + 1) {
        ctx.fillText(Math.abs(v) < 1e-9 ? "0" : v.toFixed(step < 1 ? 1 : 0), gx, cy + size / 2 + 4);
      }
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let v = -Math.floor(maxR / step) * step; v <= maxR + 1e-6; v += step) {
      const gy = toY(v);
      if (gy >= cy - size / 2 - 1 && gy <= cy + size / 2 + 1) {
        ctx.fillText(Math.abs(v) < 1e-9 ? "0" : v.toFixed(step < 1 ? 1 : 0), cx - size / 2 - 5, gy);
      }
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = 'italic 12px "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(t("constX"), cx, h - 4);
    ctx.save();
    ctx.translate(12, cy);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = "top";
    ctx.fillText(t("constY"), 0, -2);
    ctx.restore();
  }

  function drawEnergyHist(res) {
    const canvas = $("histCanvas");
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    const padL = 28, padR = 12, padT = 8, padB = 22;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const avgE = Math.max(1e-9, res.avgE);

    // Group discrete normalized energies into bins or stems
    const xMax = res.isGaussian ? 4.0 : Math.max(2.2, Math.min(5.0, Math.pow(10, (res.paprDb || 0) / 10) * 1.15));
    const bins = new Map();
    if (!res.isGaussian) {
      for (const pt of res.pts) {
        const e = (pt.re * pt.re + pt.im * pt.im) / avgE;
        const key = Math.round(e * 40) / 40;
        bins.set(key, (bins.get(key) || 0) + pt.p);
      }
    }
    let maxP = 0.25;
    for (const v of bins.values()) maxP = Math.max(maxP, v);
    const sx = (x) => padL + (x / xMax) * pw;
    const sy = (y) => padT + ph - (y / (maxP * 1.15)) * ph;

    // Axes
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(padL + pw, padT + ph);
    ctx.stroke();

    // Optional Exp(1) envelope scaled visually to peak height
    if (state.showExpEnv) {
      ctx.save();
      ctx.strokeStyle = "#8c564b";
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      const envScale = res.isGaussian ? maxP : maxP * 0.9;
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * xMax;
        const y = envScale * Math.exp(-x);
        if (i === 0) ctx.moveTo(sx(x), sy(y));
        else ctx.lineTo(sx(x), sy(y));
      }
      ctx.stroke();
      ctx.restore();
    }

    // Stems / bars
    if (!res.isGaussian) {
      for (const [e, p] of bins.entries()) {
        if (e > xMax + 0.01) continue;
        const x = sx(e);
        const y = sy(p);
        ctx.strokeStyle = "#1f77b4";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x, padT + ph);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = "#1f77b4";
        ctx.beginPath();
        ctx.arc(x, y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Ticks
    ctx.fillStyle = "#64748b";
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const tStep = xMax <= 2.6 ? 0.5 : 1.0;
    for (let v = 0; v <= xMax + 1e-6; v += tStep) {
      ctx.fillText(v.toFixed(tStep < 1 ? 1 : 0), sx(v), padT + ph + 4);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("p", padL - 6, padT + 8);
    ctx.fillText("0", padL - 6, padT + ph);
  }

  function drawStar(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const x = cx + rad * Math.cos(ang);
      const y = cy + rad * Math.sin(ang);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  function drawDiamond(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.85, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 0.85, cy);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  function drawPlus(ctx, cx, cy, r, color) {
    const w = r * 0.42;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - w, cy - r); ctx.lineTo(cx + w, cy - r);
    ctx.lineTo(cx + w, cy - w); ctx.lineTo(cx + r, cy - w);
    ctx.lineTo(cx + r, cy + w); ctx.lineTo(cx + w, cy + w);
    ctx.lineTo(cx + w, cy + r); ctx.lineTo(cx - w, cy + r);
    ctx.lineTo(cx - w, cy + w); ctx.lineTo(cx - r, cy + w);
    ctx.lineTo(cx - r, cy - w); ctx.lineTo(cx - w, cy - w);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  function drawTradeoff(res, sweep) {
    const canvas = $("tradeoffCanvas");
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    tradeHoverTargets = [];
    const padL = 54, padR = 18, padT = 18, padB = 42;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const isSnr = sweep.xAxis === "snr";

    // Gather bounds cleanly
    let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    const touch = (x, y) => {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    };

    if (isSnr) {
      xMin = 0; xMax = 25; yMin = 0;
      yMax = Math.max(sweep.gaussCurve[sweep.gaussCurve.length - 1].y, Math.log2(state.M)) * 1.06;
    } else {
      touch(sweep.pskAnchor.x, sweep.pskAnchor.y);
      touch(sweep.qamAnchor.x, sweep.qamAnchor.y);
      if (sweep.gaussX !== null) touch(sweep.gaussX, sweep.cap);
      touch(sweep.pskAnchor.x, sweep.cap);
      for (const sw of sweep.sweeps || []) {
        for (const d of sw.curve) touch(d.x, d.y);
      }
      const curX = sweep.xAxis === "var" ? res.varE : sweep.xAxis === "papr" ? res.paprDb : res.kurtosis;
      touch(curX, res.mi);
      for (const pn of pins) {
        const px = sweep.xAxis === "var" ? pn.varE : sweep.xAxis === "papr" ? pn.paprDb : pn.kurtosis;
        touch(px, pn.mi);
      }
      if (!Number.isFinite(xMin)) { xMin = 0; xMax = 2; }
      if (!Number.isFinite(yMin)) { yMin = 0; yMax = 6; }
      if (sweep.xAxis === "var") xMin = 0;
      if (sweep.xAxis === "papr") xMin = 0;
      if (sweep.xAxis === "kurtosis") xMin = Math.min(1.0, xMin);
      const xSpan = Math.max(0.2, xMax - xMin);
      const ySpan = Math.max(0.5, yMax - yMin);
      xMax += xSpan * 0.08;
      // Small left padding so x=0 (PSK diamond) is never clipped by the Y-axis spine
      xMin -= xSpan * 0.055;
      yMin = Math.max(0, yMin - ySpan * 0.14);
      yMax += ySpan * 0.1;
    }

    const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * pw;
    const sy = (y) => padT + ph - ((y - yMin) / (yMax - yMin)) * ph;

    function niceTicks(lo, hi, targetCount = 6) {
      const span = Math.max(1e-9, hi - lo);
      const rawStep = span / targetCount;
      const pow10 = Math.pow(10, Math.floor(Math.log10(rawStep)));
      const err = rawStep / pow10;
      const mult = err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1;
      const step = mult * pow10;
      const start = Math.ceil(lo / step) * step;
      const out = [];
      for (let v = start; v <= hi + step * 1e-6; v += step) {
        out.push(Math.abs(v) < step * 1e-6 ? 0 : v);
      }
      return { ticks: out, step };
    }

    // Dotted IEEE grid
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 0.8;
    ctx.setLineDash([2, 3]);
    const xNice = isSnr ? { ticks: [0, 5, 10, 15, 20, 25], step: 5 } : niceTicks(sweep.xAxis === "var" || sweep.xAxis === "papr" ? 0 : xMin, xMax, 6);
    const yNice = niceTicks(yMin, yMax, 6);
    const xTicks = xNice.ticks;
    const yTicks = yNice.ticks;
    for (const val of xTicks) {
      const gx = sx(val);
      if (gx < padL || gx > padL + pw) continue;
      ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + ph); ctx.stroke();
    }
    for (const val of yTicks) {
      const gy = sy(val);
      if (gy < padT || gy > padT + ph) continue;
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
    }
    ctx.restore();

    // Clip plot area
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, pw, ph);
    ctx.clip();

    if (isSnr) {
      const drawLine = (curve, color, dash, lw, label) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.setLineDash(dash);
        ctx.beginPath();
        curve.forEach((d, idx) => {
          if (idx === 0) ctx.moveTo(sx(d.x), sy(d.y));
          else ctx.lineTo(sx(d.x), sy(d.y));
          tradeHoverTargets.push({ px: sx(d.x), py: sy(d.y), text: `${label}\nSNR = ${d.x.toFixed(1)} dB\nI = ${d.y.toFixed(4)} bits/sym` });
        });
        ctx.stroke();
        ctx.restore();
      };
      drawLine(sweep.gaussCurve, "#8c564b", [5, 3], 1.7, t("legGaussCap"));
      drawLine(sweep.qamCurve, "#d62728", [4, 3], 1.6, `${state.M}-QAM`);
      drawLine(sweep.pskCurve, "#2ca02c", [2, 2], 1.6, `${state.M}-PSK`);
      if (sweep.activeCurve) drawLine(sweep.activeCurve, "#1f77b4", [], 2.0, t("activeCurve"));

      // Current marker
      const px = sx(state.snrDb);
      const py = sy(res.mi);
      ctx.strokeStyle = "rgba(29,78,216,0.28)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + ph); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(px, py, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = "#1d4ed8"; ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
      tradeHoverTargets.push({ px, py, text: `${t("legCurrent")}\nSNR = ${state.snrDb.toFixed(1)} dB\nI = ${res.mi.toFixed(4)} bits/sym` });
    } else {
      // Horizontal Gaussian capacity line
      ctx.save();
      ctx.strokeStyle = "#8c564b";
      ctx.setLineDash([5, 3]);
      ctx.lineWidth = 1.4;
      const capY = sy(sweep.cap);
      ctx.beginPath(); ctx.moveTo(padL, capY); ctx.lineTo(padL + pw, capY); ctx.stroke();
      ctx.restore();

      // Sweep curves
      for (const sw of sweep.sweeps || []) {
        const isPcs = sw.id === "pcs";
        const isItw = sw.id === "itw";
        const color = isPcs ? "#e67e00" : isItw ? "#0d9488" : "#7c3aed";
        const label = isPcs ? `PCS-QAM (${state.M})` : isItw ? `ITW'26 APSK (${state.M})` : `Ring-APSK (${state.M})`;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = isItw ? 2.0 : 1.7;
        ctx.setLineDash(isPcs ? [6, 3] : isItw ? [8, 3, 2, 3] : []);
        ctx.beginPath();
        sw.curve.forEach((d, idx) => {
          if (!Number.isFinite(d.x)) return;
          if (idx === 0) ctx.moveTo(sx(d.x), sy(d.y));
          else ctx.lineTo(sx(d.x), sy(d.y));
        });
        ctx.stroke();
        ctx.setLineDash([]);
        for (const d of sw.curve) {
          if (!Number.isFinite(d.x)) continue;
          const cx = sx(d.x);
          const cy = sy(d.y);
          ctx.fillStyle = color;
          if (isPcs) ctx.fillRect(cx - 2.6, cy - 2.6, 5.2, 5.2);
          else if (isItw) {
            ctx.beginPath();
            ctx.moveTo(cx, cy - 3.6);
            ctx.lineTo(cx + 3.4, cy + 2.8);
            ctx.lineTo(cx - 3.4, cy + 2.8);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath(); ctx.arc(cx, cy, 2.8, 0, Math.PI * 2); ctx.fill();
          }
          tradeHoverTargets.push({
            px: cx,
            py: cy,
            text: `${label} (${d.param})\n${sweep.xAxis === "var" ? "Var" : sweep.xAxis === "papr" ? "PAPR" : "κ"} = ${d.x.toFixed(4)}\nI = ${d.y.toFixed(4)} bits/sym`,
          });
        }
        ctx.restore();
      }

      // Reference anchors
      const pskX = sx(sweep.pskAnchor.x), pskY = sy(sweep.pskAnchor.y);
      drawDiamond(ctx, pskX, pskY, 6.8, "#2ca02c");
      tradeHoverTargets.push({ px: pskX, py: pskY, text: `${sweep.pskAnchor.label}\nX = ${sweep.pskAnchor.x.toFixed(4)}\nI = ${sweep.pskAnchor.y.toFixed(4)} bits/sym` });

      const qamX = sx(sweep.qamAnchor.x), qamY = sy(sweep.qamAnchor.y);
      drawStar(ctx, qamX, qamY, 8.2, "#d62728");
      tradeHoverTargets.push({ px: qamX, py: qamY, text: `${sweep.qamAnchor.label}\nX = ${sweep.qamAnchor.x.toFixed(4)}\nI = ${sweep.qamAnchor.y.toFixed(4)} bits/sym` });

      if (sweep.gaussX !== null) {
        const gx = sx(sweep.gaussX), gy = sy(sweep.cap);
        drawPlus(ctx, gx, gy, 7.0, "#8c564b");
        tradeHoverTargets.push({ px: gx, py: gy, text: `${t("legGaussPt")}\nX = ${sweep.gaussX.toFixed(2)}\nC = ${sweep.cap.toFixed(4)} bits/sym` });
      }

      // Active point halo drawn FIRST (under pin badges so letters A/B/C stay crisp!)
      const curX = sweep.xAxis === "var" ? res.varE : sweep.xAxis === "papr" ? res.paprDb : res.kurtosis;
      let overlapsPin = false;
      if (Number.isFinite(curX)) {
        const cx = sx(curX), cy = sy(res.mi);
        overlapsPin = pins.some((pn) => {
          const pxv = sweep.xAxis === "var" ? pn.varE : sweep.xAxis === "papr" ? pn.paprDb : pn.kurtosis;
          return Number.isFinite(pxv) && Math.hypot(sx(pxv) - cx, sy(pn.mi) - cy) < 12;
        });
        ctx.beginPath(); ctx.arc(cx, cy, overlapsPin ? 14.2 : 11.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(29, 78, 216, 0.16)"; ctx.fill();
        if (overlapsPin) {
          ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 2.0; ctx.stroke();
        }
      }

      // Pinned markers (drawn above halo so tags remain readable)
      pins.forEach((pn) => {
        const xv = sweep.xAxis === "var" ? pn.varE : sweep.xAxis === "papr" ? pn.paprDb : pn.kurtosis;
        if (!Number.isFinite(xv)) return;
        const px = sx(xv), py = sy(pn.mi);
        ctx.beginPath(); ctx.arc(px, py, 9.2, 0, Math.PI * 2);
        ctx.fillStyle = pn.color; ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pn.tag, px, py + 0.5);
        tradeHoverTargets.push({ px, py, text: `[${pn.tag}] ${pn.label}\nX = ${xv.toFixed(4)}\nI = ${pn.mi.toFixed(4)} bits/sym` });
      });

      // Solid active dot only when not coinciding with a pin badge
      if (Number.isFinite(curX)) {
        const cx = sx(curX), cy = sy(res.mi);
        if (!overlapsPin) {
          ctx.beginPath(); ctx.arc(cx, cy, 5.8, 0, Math.PI * 2);
          ctx.fillStyle = "#1d4ed8"; ctx.fill();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.9; ctx.stroke();
        }
        tradeHoverTargets.push({ px: cx, py: cy, text: `${t("legCurrent")}\nX = ${curX.toFixed(4)}\nI = ${res.mi.toFixed(4)} bits/sym` });
      }
    }
    ctx.restore();

    // Axes frame
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.0;
    ctx.strokeRect(padL, padT, pw, ph);

    // Tick labels
    ctx.fillStyle = "#334155";
    ctx.font = '11px "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const xDec = xNice.step >= 1 ? 0 : xNice.step >= 0.1 ? 1 : 2;
    const yDec = yNice.step >= 1 ? 0 : yNice.step >= 0.1 ? 1 : 2;
    for (const v of xTicks) {
      const gx = sx(v);
      if (gx < padL - 2 || gx > padL + pw + 2) continue;
      ctx.fillText(v.toFixed(xDec), gx, padT + ph + 5);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const v of yTicks) {
      const gy = sy(v);
      if (gy < padT - 2 || gy > padT + ph + 2) continue;
      ctx.fillText(v.toFixed(yDec), padL - 6, gy);
    }

    // Axis titles
    ctx.fillStyle = "#0f172a";
    ctx.font = '12.5px "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    const xTitle =
      sweep.xAxis === "var" ? t("axisVar")
        : sweep.xAxis === "papr" ? t("axisPapr")
        : sweep.xAxis === "kurtosis" ? t("axisKappa")
        : t("axisSnr");
    ctx.fillText(xTitle, padL + pw / 2, h - 5);
    ctx.save();
    ctx.translate(14, padT + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = "top";
    ctx.fillText(t("axisY"), 0, 0);
    ctx.restore();

    // Compact straight-corner IEEE legend
    const legItems = isSnr
      ? [
          { color: "#8c564b", shape: "dash", text: t("legGaussCap") },
          { color: "#d62728", shape: "dash", text: `${state.M}-QAM` },
          { color: "#2ca02c", shape: "dash", text: `${state.M}-PSK` },
          ...(sweep.activeCurve ? [{ color: "#1f77b4", shape: "line", text: t("activeCurve") }] : []),
        ]
      : [
          { color: "#0d9488", shape: "tri", text: "ITW'26 APSK" },
          { color: "#e67e00", shape: "sq", text: "PCS-QAM" },
          { color: "#7c3aed", shape: "dot", text: "Ring-APSK" },
          { color: "#d62728", shape: "star", text: `${state.M}-QAM` },
          { color: "#2ca02c", shape: "diamond", text: `${state.M}-PSK` },
          { color: "#8c564b", shape: "plus", text: t("legGaussCap") },
        ];
    ctx.font = '10.5px "Times New Roman", serif';
    const legW = 112;
    const legRowH = 15;
    const legH = legItems.length * legRowH + 10;
    const lx = isSnr ? padL + 8 : padL + pw - legW - 8;
    const ly = isSnr ? padT + 8 : padT + ph - legH - 8;
    ctx.fillStyle = "rgba(255,255,255,0.93)";
    ctx.fillRect(lx, ly, legW, legH);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 0.85;
    ctx.strokeRect(lx, ly, legW, legH);
    legItems.forEach((it, idx) => {
      const iy = ly + 12 + idx * legRowH;
      const ix = lx + 14;
      if (it.shape === "star") drawStar(ctx, ix, iy, 5.2, it.color);
      else if (it.shape === "diamond") drawDiamond(ctx, ix, iy, 4.6, it.color);
      else if (it.shape === "plus") drawPlus(ctx, ix, iy, 4.6, it.color);
      else if (it.shape === "sq") {
        ctx.strokeStyle = it.color; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ix - 8, iy); ctx.lineTo(ix + 8, iy); ctx.stroke();
        ctx.fillStyle = it.color; ctx.fillRect(ix - 2.3, iy - 2.3, 4.6, 4.6);
      } else if (it.shape === "tri") {
        ctx.strokeStyle = it.color; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ix - 8, iy); ctx.lineTo(ix + 8, iy); ctx.stroke();
        ctx.fillStyle = it.color;
        ctx.beginPath(); ctx.moveTo(ix, iy - 3.3); ctx.lineTo(ix + 3.2, iy + 2.6); ctx.lineTo(ix - 3.2, iy + 2.6); ctx.closePath(); ctx.fill();
      } else if (it.shape === "dot") {
        ctx.strokeStyle = it.color; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ix - 8, iy); ctx.lineTo(ix + 8, iy); ctx.stroke();
        ctx.fillStyle = it.color; ctx.beginPath(); ctx.arc(ix, iy, 2.5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.save();
        ctx.strokeStyle = it.color; ctx.lineWidth = 1.6;
        if (it.shape === "dash") ctx.setLineDash([4, 2.5]);
        ctx.beginPath(); ctx.moveTo(ix - 8, iy); ctx.lineTo(ix + 8, iy); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(it.text, ix + 13, iy + 0.5);
    });
  }

  function updateKPIs(res) {
    $("kpiMI").textContent = res.mi.toFixed(4);
    $("kpiGap").textContent = res.isGaussian ? "0.0000" : res.rateGap.toFixed(4);
    $("kpiGapSub").textContent =
      !res.isGaussian && Number.isFinite(res.snrGapDb)
        ? `bits/sym (${res.snrGapDb.toFixed(2)} dB)`
        : "bits/symbol";
    $("kpiH").textContent = res.isGaussian ? "∞" : res.entropy.toFixed(4);
    $("kpiDmin").textContent = res.isGaussian ? "—" : res.dmin.toFixed(4);
    $("kpiVar").textContent = res.varE.toFixed(4);
    $("kpiKappa").textContent = res.kurtosis.toFixed(4);
    $("kpiPAPR").textContent = Number.isFinite(res.paprDb) ? res.paprDb.toFixed(2) : "∞";
    $("kpiPower").textContent = res.avgE.toFixed(4);

    const method = res.isGaussian
      ? t("computeTagExact")
      : res.pts.length <= 64
      ? t("computeTagGH")
      : t("computeTagMC");
    $("computeMeta").textContent = `${state.family.toUpperCase()} · M=${res.isGaussian ? "∞" : res.pts.length} · ${method}`;
  }

  function currentConfigLabel() {
    if (state.family === "psk") return `${state.M}-PSK`;
    if (state.family === "qam") return `${state.M}-QAM`;
    if (state.family === "pcs") return `PCS-${state.M} (ν=${state.nu.toFixed(2)})`;
    if (state.family === "apsk") {
      const opts = CM.APSK_LAYOUTS[state.M] || CM.APSK_LAYOUTS[64];
      const lay = (opts[state.apskLayoutIdx] || opts[0]).join("+");
      return `APSK[${lay}] γ=${state.gamma.toFixed(2)}${state.nu > 0 ? ` ν=${state.nu.toFixed(2)}` : ""}`;
    }
    if (state.family === "itw") {
      const info = CM.getITWRings(state.M, state.itwAlpha);
      return `ITW'26[${info.counts.join("+")}] b=${state.itwB.toFixed(2)} c=${state.itwC.toFixed(2)}`;
    }
    if (state.family === "gaussian") return `Gaussian (unconstrained)`;
    return `CSV (${state.customPts?.length || 0} pts)`;
  }

  function renderPins() {
    const box = $("pinsContainer");
    if (!pins.length) {
      box.innerHTML = t("pinsEmpty");
      return;
    }
    const rows = pins
      .map(
        (pn) => `<tr>
          <td><span class="pin-dot" style="background:${pn.color}"></span><b>${pn.tag}</b></td>
          <td>${pn.label}</td>
          <td>${pn.snrDb.toFixed(1)}</td>
          <td>${pn.mi.toFixed(4)}</td>
          <td>${pn.varE.toFixed(4)}</td>
          <td>${Number.isFinite(pn.paprDb) ? pn.paprDb.toFixed(2) : "∞"}</td>
          <td>${pn.dmin > 0 ? pn.dmin.toFixed(3) : "—"}</td>
        </tr>`
      )
      .join("");
    box.innerHTML = `<div class="table-scroll"><table class="pins-table">
      <thead><tr><th>${t("colPin")}</th><th>${t("colFamily")}</th><th>SNR</th><th>${t("colMI")}</th><th>${t("colVar")}</th><th>${t("colPapr")}</th><th>${t("colDmin")}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>`;
  }

  function updateAll(fastMode = false) {
    const mode = fastMode ? "fast" : "fine";
    lastEval = CM.evaluateState(state, mode);
    const key = [
      state.xAxis, state.M, state.snrDb.toFixed(1),
      state.apskLayoutIdx, state.twist ? 1 : 0, state.normalize ? 1 : 0,
      state.itwAlpha, state.itwC.toFixed(2),
      state.xAxis === "snr" ? `${state.family}:${state.nu.toFixed(2)}:${state.gamma.toFixed(2)}:${state.itwB.toFixed(2)}:${state.customPts?.length || 0}` : "",
    ].join("|");
    if (key !== sweepCacheKey || !lastSweep) {
      lastSweep = CM.computeAnchorsAndSweeps(state, state.xAxis);
      sweepCacheKey = key;
    }
    updateKPIs(lastEval);
    drawConstellation(lastEval);
    drawEnergyHist(lastEval);
    drawTradeoff(lastEval, lastSweep);

    // If dragging in fast mode, schedule refined evaluation once user pauses
    clearTimeout(fineTimer);
    if (fastMode && state.M <= 64) {
      fineTimer = setTimeout(() => updateAll(false), 110);
    }
  }

  function openExportModal(title, content, filename, mime) {
    $("modalTitle").textContent = title;
    $("modalCode").textContent = content;
    modalDownloadName = filename;
    modalDownloadMime = mime || "text/plain;charset=utf-8";
    $("exportModal").classList.remove("hidden");
  }

  function triggerDownload(name, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function handleCSVFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = CM.parseCSV(String(reader.result || ""));
      if (parsed.error) {
        const map = {
          bad_prob: "errBadProb",
          too_few: "errTooFew",
          too_many: "errTooMany",
          zero_prob: "errZeroProb",
        };
        setStatus(t(map[parsed.error] || "errTooFew"));
        return;
      }
      setStatus("");
      state.customPts = parsed.pts;
      state.customName = file.name.replace(/\.[^.]+$/, "");
      state.family = "custom";
      sweepCacheKey = "";
      syncControlsFromState();
      updateAll(false);
      showToast(`${t("toastCsvOk")} (${parsed.pts.length})`);
    };
    reader.readAsText(file);
  }

  // Hover tooltips
  function setupTooltips() {
    const tt = $("tooltip");
    const cCanvas = $("constellationCanvas");
    cCanvas.addEventListener("mousemove", (e) => {
      const r = cCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let hit = null, best = 14;
      for (const s of constScreenPts) {
        const d = Math.hypot(mx - s.px, my - s.py);
        if (d < Math.max(s.r + 3, 10) && d < best) {
          best = d; hit = s;
        }
      }
      if (!hit) { tt.classList.remove("visible"); return; }
      const p = hit.pt;
      const amp = Math.hypot(p.re, p.im);
      tt.textContent =
        `#${hit.i}  (${p.re >= 0 ? "+" : ""}${p.re.toFixed(4)}, ${p.im >= 0 ? "+" : ""}${p.im.toFixed(4)}j)\n` +
        `|x| = ${amp.toFixed(4)}   |x|² = ${(amp * amp).toFixed(4)}\n` +
        `p = ${p.p.toFixed(5)}   nn = ${hit.nn.toFixed(4)}`;
      tt.style.left = `${Math.min(window.innerWidth - 230, e.clientX + 14)}px`;
      tt.style.top = `${Math.max(10, e.clientY - 14)}px`;
      tt.classList.add("visible");
    });
    cCanvas.addEventListener("mouseleave", () => tt.classList.remove("visible"));

    const tCanvas = $("tradeoffCanvas");
    tCanvas.addEventListener("mousemove", (e) => {
      const r = tCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let hit = null, best = 16;
      for (const h of tradeHoverTargets) {
        const d = Math.hypot(mx - h.px, my - h.py);
        if (d < best) { best = d; hit = h; }
      }
      if (!hit) { tt.classList.remove("visible"); return; }
      tt.textContent = hit.text;
      tt.style.left = `${Math.min(window.innerWidth - 230, e.clientX + 14)}px`;
      tt.style.top = `${Math.max(10, e.clientY - 14)}px`;
      tt.classList.add("visible");
    });
    tCanvas.addEventListener("mouseleave", () => tt.classList.remove("visible"));
  }

  function bindEvents() {
    $("btnLang").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      applyI18n();
      updateAll(false);
    });

    $("btnShare").addEventListener("click", () => {
      const hash = encodeStateHash();
      history.replaceState(null, "", hash);
      const url = window.location.href;
      navigator.clipboard?.writeText(url).catch(() => {});
      showToast(t("toastUrl"));
    });

    $("btnReset").addEventListener("click", () => {
      const keepLang = state.lang;
      state = { ...DEFAULT_STATE, lang: keepLang };
      pins = [];
      sweepCacheKey = "";
      setStatus("");
      history.replaceState(null, "", window.location.pathname + window.location.search);
      syncControlsFromState();
      renderPins();
      updateAll(false);
    });

    document.querySelectorAll("#familyGroup .pill[data-family]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.family = btn.dataset.family;
        if (state.family === "apsk" && state.nu === 0.4) state.nu = 0;
        if (state.family === "pcs" && state.nu === 0) state.nu = 0.4;
        setStatus("");
        sweepCacheKey = "";
        syncControlsFromState();
        updateAll(false);
      });
    });

    $("btnUploadTrigger").addEventListener("click", () => $("csvFileInput").click());
    $("csvFileInput").addEventListener("change", (e) => {
      handleCSVFile(e.target.files?.[0]);
      e.target.value = "";
    });

    const dz = $("constDropZone");
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("drag-over"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("drag-over"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("drag-over");
      handleCSVFile(e.dataTransfer?.files?.[0]);
    });

    $("selectM").addEventListener("change", (e) => {
      state.M = Number(e.target.value);
      state.apskLayoutIdx = 0;
      sweepCacheKey = "";
      syncControlsFromState();
      updateAll(false);
    });

    $("sliderSnr").addEventListener("input", (e) => {
      state.snrDb = Number(e.target.value);
      $("valSnr").textContent = `${state.snrDb.toFixed(1)} dB`;
      updateAll(true);
    });
    $("sliderNu").addEventListener("input", (e) => {
      state.nu = Number(e.target.value);
      $("valNu").textContent = state.nu.toFixed(2);
      updateAll(true);
    });
    $("sliderGamma").addEventListener("input", (e) => {
      state.gamma = Number(e.target.value);
      $("valGamma").textContent = state.gamma.toFixed(2);
      updateAll(true);
    });
    $("sliderPhase").addEventListener("input", (e) => {
      state.phaseDeg = Number(e.target.value);
      $("valPhase").textContent = `${state.phaseDeg}°`;
      drawConstellation(CM.evaluateState(state, "fast"));
    });
    $("selectItwAlpha").addEventListener("change", (e) => {
      state.itwAlpha = Number(e.target.value);
      const info = CM.getITWRings(state.M, state.itwAlpha);
      $("itwRingBadge").textContent = `K=${info.K} · [${info.counts.join(",")}]`;
      sweepCacheKey = "";
      updateAll(false);
    });
    $("sliderItwB").addEventListener("input", (e) => {
      state.itwB = Number(e.target.value);
      $("valItwB").textContent = state.itwB.toFixed(2);
      updateAll(true);
    });
    $("sliderItwC").addEventListener("input", (e) => {
      state.itwC = Number(e.target.value);
      $("valItwC").textContent = state.itwC.toFixed(2);
      const bMin = state.itwC > 0.99 ? Number((state.itwC - 0.95).toFixed(2)) : 0;
      $("sliderItwB").min = String(bMin);
      if (state.itwB < bMin) {
        state.itwB = bMin;
        $("sliderItwB").value = String(state.itwB);
        $("valItwB").textContent = state.itwB.toFixed(2);
      }
      sweepCacheKey = "";
      updateAll(true);
    });
    $("btnPresetITW").addEventListener("click", () => {
      state.family = "itw";
      state.M = 16;
      state.snrDb = 5.0;
      state.itwAlpha = 3;
      state.itwB = 2.0;
      state.itwC = 2.0;
      state.normalize = true;
      state.xAxis = "var";
      sweepCacheKey = "";
      syncControlsFromState();
      updateAll(false);
      showToast(t("toastItwPreset"));
    });
    $("btnCopyBib").addEventListener("click", () => {
      const bib = `@inproceedings{Shao2026ITW_APSK,
  author    = {Y. Shao and M. Qiu and M.-C. Lee and Y.-C. Huang and J. Yuan},
  title     = {Design of {APSK} Constellations Approaching the Communication-Sensing {Pareto} Boundary for {ISAC}},
  booktitle = {Proc. {IEEE} Inf. Theory Workshop ({ITW})},
  year      = {2026},
  eprint    = {2605.25047},
  archivePrefix = {arXiv},
  primaryClass  = {cs.IT},
  url       = {https://arxiv.org/abs/2605.25047}
}`;
      navigator.clipboard?.writeText(bib).then(() => showToast(t("toastBib"))).catch(() => {
        openExportModal("BibTeX Citation (ITW'26)", bib, "Shao2026ITW_APSK.bib", "text/plain;charset=utf-8");
      });
    });
    $("selectLayout").addEventListener("change", (e) => {
      state.apskLayoutIdx = Number(e.target.value);
      sweepCacheKey = "";
      updateAll(false);
    });
    $("chkTwist").addEventListener("change", (e) => {
      state.twist = e.target.checked;
      sweepCacheKey = "";
      updateAll(false);
    });
    $("chkNorm").addEventListener("change", (e) => {
      state.normalize = e.target.checked;
      sweepCacheKey = "";
      updateAll(false);
    });

    ["chkVoronoi", "chkNoise", "chkDmin", "chkRings", "chkExpEnv"].forEach((id) => {
      $(id).addEventListener("change", () => {
        state.showVoronoi = $("chkVoronoi").checked;
        state.showNoise = $("chkNoise").checked;
        state.showDmin = $("chkDmin").checked;
        state.showRings = $("chkRings").checked;
        state.showExpEnv = $("chkExpEnv").checked;
        if (lastEval) {
          drawConstellation(lastEval);
          drawEnergyHist(lastEval);
        }
      });
    });

    document.querySelectorAll("#xAxisGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.xAxis = btn.dataset.axis;
        document.querySelectorAll("#xAxisGroup .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        sweepCacheKey = "";
        updateAll(false);
      });
    });

    $("btnPin").addEventListener("click", () => {
      if (!lastEval) return;
      if (pins.length >= 6) { showToast(t("toastMaxPins")); return; }
      const idx = pins.length;
      pins.push({
        tag: PIN_LABELS[idx],
        color: PIN_COLORS[idx],
        label: currentConfigLabel(),
        snrDb: state.snrDb,
        mi: lastEval.mi,
        varE: lastEval.varE,
        kurtosis: lastEval.kurtosis,
        paprDb: lastEval.paprDb,
        dmin: lastEval.dmin,
      });
      renderPins();
      drawTradeoff(lastEval, lastSweep);
      showToast(`${t("toastPinned")} [${PIN_LABELS[idx]}]`);
    });

    $("btnClearPins").addEventListener("click", () => {
      pins = [];
      renderPins();
      if (lastEval && lastSweep) drawTradeoff(lastEval, lastSweep);
    });

    // Exports
    $("btnExpSVG").addEventListener("click", () => {
      if (!lastEval) return;
      const svg = CM.exportConstellationSVG(lastEval.pts, currentConfigLabel());
      openExportModal("Constellation SVG", svg, `constellation_${state.family}_M${lastEval.pts.length}.svg`, "image/svg+xml;charset=utf-8");
    });
    $("btnExpTikZ").addEventListener("click", () => {
      if (!lastEval) return;
      const tikz = CM.exportTikZ(lastEval.pts, currentConfigLabel());
      openExportModal("LaTeX / TikZ", tikz, `constellation_${state.family}_M${lastEval.pts.length}.tex`, "text/plain;charset=utf-8");
    });
    $("btnExpPy").addEventListener("click", () => {
      if (!lastEval) return;
      const py = CM.exportMatplotlibPy(state, lastEval, lastSweep);
      openExportModal("IEEE Matplotlib Script (.py)", py, `plot_${state.family}_M${lastEval.pts.length}.py`, "text/x-python;charset=utf-8");
    });
    $("btnExpCSV").addEventListener("click", () => {
      if (!lastEval) return;
      const csv = CM.exportCSV(lastEval.pts);
      triggerDownload(`constellation_${state.family}_M${lastEval.pts.length}.csv`, csv, "text/csv;charset=utf-8");
      showToast(t("btnExpCSV"));
    });

    $("btnModalClose").addEventListener("click", () => $("exportModal").classList.add("hidden"));
    $("exportModal").addEventListener("click", (e) => {
      if (e.target === $("exportModal")) $("exportModal").classList.add("hidden");
    });
    $("btnModalCopy").addEventListener("click", () => {
      navigator.clipboard?.writeText($("modalCode").textContent).then(() => showToast(t("toastCopied")));
    });
    $("btnModalDownload").addEventListener("click", () => {
      triggerDownload(modalDownloadName, $("modalCode").textContent, modalDownloadMime);
    });

    window.addEventListener("resize", () => {
      if (lastEval && lastSweep) {
        drawConstellation(lastEval);
        drawEnergyHist(lastEval);
        drawTradeoff(lastEval, lastSweep);
      }
    });

    setupTooltips();
  }

  // Boot
  loadStateFromHash();
  applyI18n();
  syncControlsFromState();
  bindEvents();
  updateAll(false);
})();
