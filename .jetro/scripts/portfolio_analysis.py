# Jetro Script — Portfolio Risk & Return Analysis
# Run via: jet_exec in Jetro canvas
# Purpose: Compute Sharpe ratio, max drawdown, rolling volatility for portfolio holdings
# Output: KPI cards + chart rendered to Jetro canvas

from jet.market import download
import pandas as pd
import numpy as np

# ── 1. Fetch 1-year OHLCV for all holdings ────────────────────────────────────
TICKERS  = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA']
WEIGHTS  = [0.35,   0.22,   0.18,   0.15,   0.10]   # portfolio weights
RISK_FREE = 0.052  # current US 10-yr yield approximation

raw = download(TICKERS, period='1y', auto_adjust=True)['Close']
returns = raw.pct_change().dropna()

# ── 2. Portfolio metrics ───────────────────────────────────────────────────────
w = np.array(WEIGHTS)
port_ret = returns.dot(w)                          # daily portfolio return

ann_return  = port_ret.mean() * 252
ann_vol     = port_ret.std()  * np.sqrt(252)
sharpe      = (ann_return - RISK_FREE) / ann_vol

# Max drawdown
cum = (1 + port_ret).cumprod()
roll_max = cum.cummax()
drawdown  = (cum - roll_max) / roll_max
max_dd    = drawdown.min()

# Rolling 30-day vol
roll_vol = port_ret.rolling(30).std() * np.sqrt(252)

# Correlation matrix
corr = returns.corr()

# ── 3. Results summary ────────────────────────────────────────────────────────
results = {
    "Annualised Return (%)": round(ann_return * 100, 2),
    "Annualised Volatility (%)": round(ann_vol * 100, 2),
    "Sharpe Ratio": round(sharpe, 3),
    "Max Drawdown (%)": round(max_dd * 100, 2),
    "Current 30-day Vol (%)": round(roll_vol.iloc[-1] * 100, 2),
}

print("=== Portfolio Analytics ===")
for k, v in results.items():
    print(f"  {k}: {v}")

print("\n=== Correlation Matrix ===")
print(corr.round(2).to_string())

# jet_render — KPI cards to canvas
# jet_render({
#   "type": "kpi_grid",
#   "items": [
#     {"label": "Annualised Return", "value": f"{results['Annualised Return (%)']:.1f}%", "delta": "+2.3pp vs benchmark"},
#     {"label": "Sharpe Ratio",      "value": str(results["Sharpe Ratio"]),              "delta": "good (>1.0)"},
#     {"label": "Max Drawdown",      "value": f"{results['Max Drawdown (%)']:.1f}%",     "delta": "within tolerance"},
#     {"label": "Current Vol",       "value": f"{results['Current 30-day Vol (%)']:.1f}%","delta": "elevated"},
#   ]
# })

# jet_render — rolling volatility chart
# jet_render({
#   "type": "line_chart",
#   "title": "Rolling 30-Day Portfolio Volatility (annualised)",
#   "data": roll_vol.dropna().reset_index().rename(columns={"Date":"x", 0:"y"}).to_dict("records"),
#   "xKey": "x", "yKey": "y", "yFormat": "percent"
# })
