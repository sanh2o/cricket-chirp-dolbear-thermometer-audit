# Dolbear’s Cricket Thermometer Audit

**Question:** Does counting cricket chirps for 8 seconds and adding 5 really give the outdoor temperature?

> Compares Dolbear’s 1897 linear rule T_C = 5 + (N_8s) against the nonlinear Arrhenius enzyme-kinetics curve across 10–35 °C.

Part of the open-calculation Tier 3 series (`#378`, `Ancient tech, sky & deep time`). Parent scaffold: `ANS`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/cricket-chirp-dolbear-thermometer-audit/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Only applies to specific cricket species within ~12–30 °C active singing bands.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
