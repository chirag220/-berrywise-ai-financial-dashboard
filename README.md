# 🎯 Berrywise — AI Financial Analytics Dashboard

A premium financial analytics dashboard combining **real-time market data**, **Claude AI-powered chat**, and **Jetro AI workspace research** — built as part of the Berrywise Full Stack Developer hiring process (Round 2).

**Live demo:** https://chirag220-iu0be1kcm-chiragb0707-5543s-projects.vercel.app/

---

## ✨ What's Inside

### 📊 Dashboard Features
- **Live Market Data** — Real quotes via `yahoo-finance2` (AAPL, MSFT, GOOGL, AMZN, NVDA, META, TSLA + S&P 500 / NASDAQ / DOW)
- **Portfolio Overview** — Allocation pie chart, total value, gain/loss
- **Investment Analytics** — Sharpe ratio, max drawdown, returns vs benchmark (derived from Jetro research)
- **Market Heatmap** — Live sector ETF performance (XLK, XLV, XLF, XLE, XLU, XLY, XLI, XLB)
- **Real-time Chart** — 30-day historical price chart per symbol
- **AI Workflow** — Portfolio rebalancing, risk assessment, opportunity detection tasks

### 🤖 Real AI Chat (Claude-powered)
The floating chat widget connects to the backend which calls **Claude Sonnet** via the Anthropic API. It has full conversation history context, a financial assistant system prompt, and graceful offline fallback.

### 🔧 Developer / Ops Widgets
- **API Monitor** — Endpoint health, P95 latency, uptime, error rates
- **Deployment Tracker** — Release history with status
- **Developer Metrics** — Build performance, test coverage

### 🧪 Jetro AI Research Workspace
See **[JETRO_SHOWCASE.md](./JETRO_SHOWCASE.md)** for full details. The `.jetro/` folder contains:
- Python scripts for portfolio risk, market scanning, and Monte Carlo stress testing
- DuckDB SQL queries for correlation analysis and sector rotation
- Research notes capturing 4 analysis sessions that directly shaped the app

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm
- OpenAI API key (free tier works) → https://platform.openai.com/api-keys

### Install & run

```bash
# 1. Clone / unzip the project
cd berrywise-ai-project

# 2. Install all dependencies
npm install

# 3. Add your Anthropic key to the backend
echo "OPENAI_API_KEY=your_key_here" >> backend/.env

# 4. Start both frontend and backend
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:3001

### Production build

```bash
npm run build
npm run start
```

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Tailwind CSS, Recharts, Vite |
| Backend | Express.js, TypeScript, Socket.io, Helmet |
| AI | OpenAI GPT-4o-mini (`openai`) |
| Market Data | `yahoo-finance2` (real-time quotes + historical) |
| Research | Jetro AI workspace (`jet.market`, `jet_exec`, `jet_query`) |
| Deployment | Vercel (frontend), Node.js (backend) |

---

## 📡 API Endpoints

| Route | Description |
|---|---|
| `GET /api/market/data` | Live quotes for 7 stocks + 3 indices |
| `GET /api/market/historical/:symbol` | 30-day OHLCV |
| `GET /api/market/sectors` | 8 sector ETF prices |
| `GET /api/portfolio/overview` | Portfolio summary |
| `GET /api/analytics/summary` | Risk metrics |
| `POST /api/ai/chat` | Claude-powered AI chat (with history) |
| `GET /api/ai/insights` | AI-generated market insights |
| `GET /api/ai/workflows` | AI workflow statuses |

---

## 🧪 Jetro Research Workflow

```
jet_exec(portfolio_analysis.py)
  → Sharpe ratio, drawdown, rolling vol
  → Rebalancing recommendation

jet_exec(market_scanner.py)
  → RSI + momentum scoring for 20 stocks
  → Buy / watch / overbought signals

jet_exec(risk_assessment.py)
  → Monte Carlo (1000 paths × 252 days)
  → VaR, CVaR, 4 stress test scenarios

jet_query(market_analysis.sql)
  → Correlation matrix (PIVOT)
  → Sector rotation analysis
```

All findings are captured in `.jetro/notes/research_notes.md` and surface in the dashboard widgets.

---

## 📁 Project Structure

```
berrywise-ai-project/
├── frontend/src/
│   ├── components/widgets/     # 10 dashboard widgets
│   ├── components/AIAssistant.tsx  # Real Claude chat
│   ├── App.tsx                 # Live market data fetching
│   └── utils/mockData.ts       # Fallback data
├── backend/src/
│   ├── routes/ai.ts            # Anthropic Claude integration
│   ├── routes/market.ts        # yahoo-finance2 live data
│   └── server.ts               # Express + Socket.io
├── .jetro/
│   ├── scripts/                # Python analysis scripts
│   ├── queries/                # DuckDB SQL queries
│   └── notes/                  # Research session notes
├── JETRO_SHOWCASE.md           # Full Jetro usage writeup
└── ARCHITECTURE.md             # System architecture diagram
```
