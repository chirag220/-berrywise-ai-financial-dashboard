# Jetro Script — Opportunity Scanner
# Run via: jet_exec in Jetro canvas
# Purpose: Scan S&P 100 stocks for momentum + RSI oversold signals
# Outputs a ranked table of buy/watch candidates to Jetro canvas

from jet.market import download, Tickers
import pandas as pd
import numpy as np

# ── Universe: top 20 liquid large-caps for demo ───────────────────────────────
UNIVERSE = ['AAPL','MSFT','GOOGL','AMZN','NVDA','META','TSLA',
            'BRK-B','JPM','JNJ','UNH','XOM','V','PG','MA',
            'HD','CVX','ABBV','MRK','LLY']

raw   = download(UNIVERSE, period='3mo', auto_adjust=True)['Close']
ret5  = raw.pct_change(5)   # 5-day momentum
ret21 = raw.pct_change(21)  # 1-month momentum

# ── RSI (14-day) ──────────────────────────────────────────────────────────────
def rsi(series: pd.Series, period: int = 14) -> float:
    delta = series.diff().dropna()
    gain  = delta.clip(lower=0).rolling(period).mean()
    loss  = (-delta.clip(upper=0)).rolling(period).mean()
    rs    = gain / loss.replace(0, np.nan)
    return float((100 - 100 / (1 + rs)).iloc[-1])

# ── Score each ticker ─────────────────────────────────────────────────────────
rows = []
for sym in UNIVERSE:
    if sym not in raw.columns:
        continue
    s = raw[sym].dropna()
    if len(s) < 30:
        continue
    r_rsi  = rsi(s)
    r5     = float(ret5[sym].iloc[-1])  * 100
    r21    = float(ret21[sym].iloc[-1]) * 100
    # Composite score: reward recent momentum, penalise overbought RSI
    score  = (r5 * 0.4) + (r21 * 0.3) + ((50 - abs(r_rsi - 50)) * 0.3)
    signal = 'BUY'    if r_rsi < 40 else \
             'WATCH'  if r_rsi < 55 else \
             'HOLD'   if r_rsi < 70 else 'OVERBOUGHT'
    rows.append({
        "Symbol": sym,
        "Price":  round(float(s.iloc[-1]), 2),
        "5D %":   round(r5,  2),
        "21D %":  round(r21, 2),
        "RSI":    round(r_rsi, 1),
        "Signal": signal,
        "Score":  round(score, 2),
    })

df = pd.DataFrame(rows).sort_values("Score", ascending=False)
print(df.to_string(index=False))

top3 = df[df["Signal"].isin(["BUY","WATCH"])].head(3)
print("\n=== Top Opportunities ===")
print(top3[["Symbol","Price","RSI","Signal"]].to_string(index=False))

# jet_render({
#   "type": "table",
#   "title": "Market Opportunity Scanner",
#   "data": df.to_dict("records"),
#   "highlight": {"column": "Signal", "values": {"BUY": "green", "OVERBOUGHT": "red"}}
# })
