-- Jetro DuckDB Queries — Market & Portfolio Analysis
-- Run via: jet_query in Jetro canvas
-- Cache: stored in .jetro/cache.duckdb

-- ── 1. Top movers today (from cached live data) ───────────────────────────────
SELECT
    symbol,
    price,
    change_pct AS "Change %",
    volume,
    market_cap,
    CASE
        WHEN change_pct >  3 THEN '🚀 Strong Buy'
        WHEN change_pct >  1 THEN '📈 Bullish'
        WHEN change_pct > -1 THEN '⟷ Neutral'
        WHEN change_pct > -3 THEN '📉 Bearish'
        ELSE '🔻 Strong Sell'
    END AS signal
FROM market_quotes
ORDER BY ABS(change_pct) DESC
LIMIT 10;

-- ── 2. Sector performance heatmap data ───────────────────────────────────────
SELECT
    sector_name,
    etf_symbol,
    change_pct,
    NTILE(5) OVER (ORDER BY change_pct) AS performance_quintile
FROM sector_performance
ORDER BY change_pct DESC;

-- ── 3. Portfolio holdings P&L summary ────────────────────────────────────────
SELECT
    symbol,
    weight_pct,
    avg_cost,
    current_price,
    ROUND((current_price - avg_cost) / avg_cost * 100, 2) AS unrealised_gain_pct,
    ROUND((current_price - avg_cost) * shares, 2) AS unrealised_gain_usd,
    ROUND(weight_pct / 100 * 487234, 2) AS position_value_usd
FROM portfolio_holdings
ORDER BY unrealised_gain_pct DESC;

-- ── 4. Daily return distribution — last 90 days ──────────────────────────────
SELECT
    date,
    portfolio_return,
    ROUND(AVG(portfolio_return) OVER (ORDER BY date ROWS BETWEEN 9 PRECEDING AND CURRENT ROW), 5) AS ma10_return,
    ROUND(STDDEV(portfolio_return) OVER (ORDER BY date ROWS BETWEEN 29 PRECEDING AND CURRENT ROW) * SQRT(252) * 100, 2) AS rolling_vol_30d
FROM daily_portfolio_returns
WHERE date >= CURRENT_DATE - INTERVAL '90 days'
ORDER BY date DESC;

-- ── 5. Correlation matrix — top 5 holdings ───────────────────────────────────
WITH returns AS (
    SELECT date, symbol, daily_return
    FROM stock_returns
    WHERE symbol IN ('AAPL','MSFT','GOOGL','AMZN','NVDA')
      AND date >= CURRENT_DATE - INTERVAL '252 days'
),
pivoted AS (
    PIVOT returns ON symbol USING FIRST(daily_return) GROUP BY date
)
SELECT
    CORR("AAPL", "MSFT")  AS aapl_msft,
    CORR("AAPL", "GOOGL") AS aapl_googl,
    CORR("AAPL", "NVDA")  AS aapl_nvda,
    CORR("MSFT", "NVDA")  AS msft_nvda,
    CORR("GOOGL", "AMZN") AS googl_amzn
FROM pivoted;
