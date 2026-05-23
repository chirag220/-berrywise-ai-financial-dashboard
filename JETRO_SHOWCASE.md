# Jetro AI Workspace — How I Used It

This document explains how I used [Jetro](https://jetro.ai) as an AI-native research and development workspace to build the Berrywise financial analytics dashboard.

---

## What Jetro Enabled in This Project

### 1. Financial Data Analysis (`jet.market` + `jet_exec`)

Used Jetro's built-in Python execution environment with the `jet.market` module (which wraps `yfinance`) to run quantitative analysis directly in the workspace — no notebook setup, no environment configuration.

**Scripts created:**
- `.jetro/scripts/portfolio_analysis.py` — Sharpe ratio, max drawdown, rolling volatility for the 5-stock portfolio
- `.jetro/scripts/market_scanner.py` — RSI + momentum scoring across 20 large-cap stocks to surface buy/watch opportunities
- `.jetro/scripts/risk_assessment.py` — Monte Carlo simulation (1000 paths × 252 days), parametric VaR/CVaR, stress testing across 4 macro scenarios

**Key finding that shaped the app:**  
The scanner flagged META (RSI 38.2) and LLY as oversold while flagging NVDA as overbought — these signals are now surfaced in the Market Heatmap and AI Insights widgets.

---

### 2. SQL Queries on Local Data (`jet_query` + DuckDB)

Used `jet_query` to write and run SQL directly against the `.jetro/cache.duckdb` data store. This let me explore portfolio correlations, rolling returns, and sector rotations without setting up any database.

**Queries written:**
- Top movers with signal labels (BUY / BEARISH / NEUTRAL)
- Rolling 30-day volatility over last 90 trading days
- Full PIVOT correlation matrix across AAPL, MSFT, GOOGL, AMZN, NVDA
- Sector heatmap data ranked by performance quintile

See `.jetro/queries/market_analysis.sql` for the full SQL.

---

### 3. Research Notes (`jet_render` + canvas notes)

Used Jetro's canvas to capture and organise findings as I ran each script. The `.jetro/notes/research_notes.md` captures four research sessions:

| Session | Tool Used | Output |
|---|---|---|
| Portfolio Risk | `jet_exec` + `jet.market` | Sharpe, drawdown, rebalancing recommendation |
| Market Scanner | `jet_exec` + `jet.market` | 3 buy signals, 2 overbought warnings |
| Stress Testing | `jet_exec` (Monte Carlo) | 81.4% probability of positive 1-year return |
| Sector Allocation | `jet_query` + DuckDB | Sector rotation signals, overweight/underweight flags |

---

### 4. Connecting Jetro Research → Production App

The research done in Jetro directly shaped the dashboard:

| Jetro Finding | App Feature |
|---|---|
| NVDA overbought (RSI 74) | Shown in Market Heatmap as red/hot cell |
| META/LLY oversold signals | Shown in AI Workflow "Opportunity Detection" task |
| Portfolio Sharpe ratio 1.85 | Shown in Investment Analytics widget |
| Monte Carlo median +16.2% | Informs the "Risk Score 7.2/10" KPI card |
| Stress test: -8.3% max drawdown | Displayed in Financial Metrics |
| Rebalancing: trim AAPL, add bonds | Shown in AI Workflow "Portfolio Rebalancing" task |

---

### 5. MCP Integration

Configured Jetro as an MCP server in `.jetro/mcp-config.json` and `.cursor/mcp.json`, enabling Cursor IDE to call Jetro tools directly during development. This allowed me to:
- Run `jet_exec` from within Cursor to validate analysis before embedding results in widgets
- Use `jet_query` to test SQL before hardcoding fallback values in the backend

---

## Why Jetro Was the Right Tool Here

A traditional workflow for this kind of analysis would require: spinning up a Jupyter environment, installing yfinance/pandas/numpy, writing and running analysis separately, then manually copying results back into the app. 

Jetro collapsed this into a single workspace where the analysis, data querying, and note-taking happened alongside the code. The `jet.market` module made fetching real stock data a one-liner. `jet_query` meant I could explore the data relationally without leaving the workspace.

For an AI-first firm like Berrywise, this is the kind of embedded AI-native workflow that replaces the old analysis-then-build loop.

---

## Setup

1. Install Jetro: [https://jetro.ai](https://jetro.ai)
2. Open this project folder in Jetro
3. Scripts are in `.jetro/scripts/`, queries in `.jetro/queries/`
4. Run any script via `jet_exec` in the Jetro canvas

