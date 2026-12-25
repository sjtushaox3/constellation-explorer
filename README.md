# Constellation & Tradeoff Lab

An interactive, **100% client-side** browser laboratory for exploring classical constellation families, probabilistic/geometric shaping, and communication–sensing tradeoffs under complex AWGN channels.

No backend, no CDN dependencies, and **zero data upload**—open `index.html` directly or host on GitHub Pages.

- **Live Demo**: https://sjtushaox3.github.io/constellation-lab/
- **Author Homepage**: https://sjtushaox3.github.io/tools/

## Features

- **Constellation Families**:
  - `M-PSK` (constant modulus, `M = 4…256`)
  - `M-QAM` (square `4, 16, 64, 256` & cross/rectangular `8, 32, 128`)
  - `Ring-APSK` (symmetric concentric rings with adjustable radial exponent `γ`, ring layout, alternating phase twist, and optional probability shaping)
  - **`ITW'26 APSK`** — semi-analytical parametric family from [Shao et al., IEEE ITW 2026 (`arXiv:2605.25047`)](https://arxiv.org/abs/2605.25047), with tunable `α_m` and radial profile `f(k) = k − c√k + b` (includes one-click 16-APSK preset matching the talk slides!)
  - `PCS-QAM` (Maxwell–Boltzmann probabilistic amplitude shaping with parameter `ν`)
  - `Gaussian (Ref)` (unconstrained circularly symmetric complex Gaussian reference achieving Shannon capacity $\log_2(1+\mathrm{SNR})$ with $\mathrm{Var}(|X|^2)=1$, $\kappa=2$)
  - **Custom CSV upload / drag-and-drop** (`re, im` or `re, im, prob`, processed strictly locally)
- **Visualizations**:
  - HiDPI complex constellation plane (marker area $\propto p_i$, hover tooltips, optional **Voronoi** decision regions, **AWGN noise cloud**, **$d_{\min}$ pair** highlight, unit-power circle)
  - Normalized energy distribution $|X|^2 / \mathbb{E}[|X|^2]$ with optional $\mathrm{Exp}(1)$ reference envelope
  - Real-time rate & energy tradeoff curves (`I(X;Y)` vs. `Var(|X|²)`, `PAPR (dB)`, `κ = E[|X|⁴]`, or `SNR (dB)`)
  - **Pin up to 6 operating points** (`A–F`) for side-by-side comparison
- **Publication-Ready Exports**:
  - Standalone vector **SVG**
  - Copy-paste **LaTeX / TikZ**
  - Runnable **IEEE Matplotlib `.py`** (`Times New Roman` + `STIX`, `pdf.fonttype = 42`, Type-3-free)
  - **CSV** point list (`re,im,prob`) & **shareable URL hash**
- **Bilingual UI**: English by default with a one-click **EN / 中文** toggle.

## Numerical Method

- Complex AWGN channel: $Y = X + Z$, $Z \sim \mathcal{CN}(0, N_0)$ with $N_0 = \mathbb{E}[|X|^2] / \mathrm{SNR}$.
- Mutual information $I(X;Y)$ uses **2D tensor-product Gauss–Hermite quadrature** ($11\times 11$ nodes for single-point readout, $7\times 7$ for sweep curves) when $M \le 64$, and deterministic fixed-seed Monte Carlo when $M > 64$.
- All geometry and energy metrics ($H(X)$, $d_{\min}$, $\mathrm{Var}(|X|^2)$, $\kappa$, $\mathrm{PAPR}$) are exact closed-form expressions over the discrete distribution.

## Citation

If you find this tool or the `ITW'26 APSK` preset useful in your research or teaching, please cite:

```bibtex
@inproceedings{Shao2026ITW_APSK,
  author    = {Y. Shao and M. Qiu and M.-C. Lee and Y.-C. Huang and J. Yuan},
  title     = {Design of {APSK} Constellations Approaching the Communication-Sensing {Pareto} Boundary for {ISAC}},
  booktitle = {Proc. {IEEE} Inf. Theory Workshop ({ITW})},
  year      = {2026},
  eprint    = {2605.25047},
  archivePrefix = {arXiv},
  primaryClass  = {cs.IT},
  url       = {https://arxiv.org/abs/2605.25047}
}
```

## License

MIT License — see [LICENSE](LICENSE).
