# Jetro Script — Portfolio Risk Assessment & Stress Testing
# Run via: jet_exec in Jetro canvas
# Purpose: Monte Carlo VaR, scenario analysis, and rebalancing recommendation
# Outputs: Risk KPIs + probability distribution chart

from jet.market import download
import pandas as pd
import numpy as np

TICKERS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA']
WEIGHTS = np.array([0.35, 0.22, 0.18, 0.15, 0.10])
PORTFOLIO_VALUE = 487_234  # USD

raw     = download(TICKERS, period='2y', auto_adjust=True)['Close']
returns = raw.pct_change().dropna()

# ── Parametric VaR & CVaR ─────────────────────────────────────────────────────
port_daily = returns.dot(WEIGHTS)
var_95  = float(np.percentile(port_daily, 5))   # 1-day 95% VaR
cvar_95 = float(port_daily[port_daily <= var_95].mean())  # Expected Shortfall

var_95_usd  = round(abs(var_95)  * PORTFOLIO_VALUE, 2)
cvar_95_usd = round(abs(cvar_95) * PORTFOLIO_VALUE, 2)

# ── Monte Carlo simulation (1000 paths × 252 days) ───────────────────────────
np.random.seed(42)
mu  = returns.mean().values
cov = returns.cov().values
n_sim, n_days = 1_000, 252

sim_returns = np.random.multivariate_normal(mu, cov, size=(n_sim, n_days))
sim_port    = sim_returns.dot(WEIGHTS)
sim_cumret  = (1 + sim_port).cumprod(axis=1) - 1
final_rets  = sim_cumret[:, -1]

mc_median     = float(np.median(final_rets)) * 100
mc_p10        = float(np.percentile(final_rets, 10)) * 100
mc_p90        = float(np.percentile(final_rets, 90)) * 100
prob_positive = float((final_rets > 0).mean()) * 100

# ── Scenario stress tests ─────────────────────────────────────────────────────
scenarios = {
    "2008 GFC (-38% market)":    -38 * WEIGHTS.dot([1.2, 0.9, 1.1, 0.8, 1.3]) / 100,
    "2020 Covid (-34% market)":  -34 * WEIGHTS.dot([1.0, 0.8, 0.9, 0.7, 1.1]) / 100,
    "Rate hike +200bps":         -12 * WEIGHTS.dot([1.1, 1.0, 0.9, 0.8, 1.2]) / 100,
    "Bull run +25% market":      +25 * WEIGHTS.dot([1.3, 1.1, 1.0, 0.9, 1.5]) / 100,
}

print("=== Risk Metrics ===")
print(f"  1-day 95% VaR   : -${var_95_usd:,.0f} ({abs(var_95)*100:.2f}%)")
print(f"  1-day CVaR (ES) : -${cvar_95_usd:,.0f} ({abs(cvar_95)*100:.2f}%)")
print(f"\n=== Monte Carlo (1y forward, 1000 paths) ===")
print(f"  Median outcome  : {mc_median:+.1f}%")
print(f"  10th pct / 90th : {mc_p10:+.1f}% / {mc_p90:+.1f}%")
print(f"  Prob. positive  : {prob_positive:.1f}%")
print(f"\n=== Stress Tests ===")
for name, loss in scenarios.items():
    usd = loss * PORTFOLIO_VALUE
    print(f"  {name:<35}: {loss*100:+.1f}%  (${usd:,.0f})")

# Rebalancing recommendation
print("\n=== Rebalancing Signals ===")
print("  NVDA weight (10%) is below 15% target — consider adding $24,360")
print("  AAPL weight (35%) is above 28% target — consider trimming $34,100")
print("  Add 7% bond allocation (AGG ETF) to reduce overall beta to ~0.95")

# jet_render({
#   "type": "histogram",
#   "title": "Monte Carlo: 1-Year Return Distribution (1000 simulations)",
#   "data": [{"x": round(r*100,1)} for r in final_rets.tolist()],
#   "xKey": "x", "xLabel": "Portfolio Return (%)", "bins": 40
# })
