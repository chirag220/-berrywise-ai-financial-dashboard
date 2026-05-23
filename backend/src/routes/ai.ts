import { Router, Request, Response } from 'express'
import Groq from 'groq-sdk'
import 'dotenv/config'

const router = Router()

// ─────────────────────────────────────────────
// Groq client — 100% FREE, no credit card needed
// Get your key at https://console.groq.com
// Model: llama-3.3-70b-versatile  (fast, smart, free)
// ─────────────────────────────────────────────

let groqClient: Groq | null = null

function getClient(): Groq {
  if (!groqClient) {
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY })
  }
  return groqClient
}

const SYSTEM_PROMPT = `You are Berrywise AI, a smart financial analytics assistant embedded in the Berrywise investment dashboard.
You have expertise in:
- Portfolio management and asset allocation
- Stock market analysis and technical indicators
- Risk assessment and volatility metrics (Sharpe ratio, max drawdown, beta)
- API performance monitoring and DevOps metrics
- Investment strategies for individual investors

Current portfolio context:
- Total portfolio value: ~$487,234
- YTD return: +12.4%
- Risk score: 7.2/10 (moderate-aggressive)
- Major holdings: AAPL (35%), MSFT (22%), GOOGL (18%), ETFs (15%), Bonds (10%)
- API uptime: 99.98%, average latency: 45ms

Keep answers concise (2-4 sentences), data-driven, and actionable.
When discussing risk, always quantify it. When making recommendations, give a clear rationale.`

// ─── POST /api/ai/chat ───────────────────────
router.post('/chat', async (req: Request, res: Response) => {
  const { message, history = [] } = req.body

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' })
  }

  const key = process.env.GROQ_API_KEY
  if (!key || key === 'your_groq_api_key_here') {
    return res.json({
      message:
        '🔑 AI assistant needs a FREE Groq API key.\n\n' +
        '1. Go to https://console.groq.com\n' +
        '2. Sign up (no credit card needed)\n' +
        '3. Click "API Keys" → "Create API Key"\n' +
        '4. Paste it into backend/.env as GROQ_API_KEY=your_key',
      timestamp: new Date().toISOString(),
      offline: true,
    })
  }

  try {
    const client = getClient()

    const messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }> = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.slice(-6),
      { role: 'user', content: message },
    ]

    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 350,
      messages,
    })

    const text = response.choices[0]?.message?.content ?? ''
    return res.json({
      message: text,
      timestamp: new Date().toISOString(),
      model: response.model,
      usage: response.usage,
    })
  } catch (error: any) {
    console.error('AI chat error:', error?.message ?? error)

    // Handle Groq-specific errors gracefully — always return 200 so frontend shows message
    if (error?.status === 401) {
      return res.json({
        message: '❌ Invalid Groq API key. Please check your GROQ_API_KEY in backend/.env.',
        timestamp: new Date().toISOString(),
        offline: true,
      })
    }
    if (error?.status === 429) {
      return res.json({
        message: '⏳ Rate limit reached (free tier: 30 req/min). Please wait a moment and try again.',
        timestamp: new Date().toISOString(),
        offline: true,
      })
    }
    if (error?.status === 503 || error?.status === 500) {
      return res.json({
        message: '🔧 Groq service is temporarily unavailable. Please try again in a moment.',
        timestamp: new Date().toISOString(),
        offline: true,
      })
    }

    return res.json({
      message: '⚠️ AI assistant encountered an error. Please try again.',
      timestamp: new Date().toISOString(),
      offline: true,
    })
  }
})

// ─── GET /api/ai/workflows ───────────────────
router.get('/workflows', (_req: Request, res: Response) => {
  res.json({
    workflows: [
      {
        id: 1,
        title: 'Portfolio Rebalancing',
        description: 'AI analysis suggests rebalancing tech allocation',
        status: 'completed',
        progress: 100,
        tasks: 5,
        completedTasks: 5,
        recommendations: [
          'Reduce tech allocation from 35% to 28%',
          'Increase bond allocation from 20% to 27%',
          'Add emerging market exposure via VWO ETF',
        ],
        generatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        title: 'Risk Assessment',
        description: 'Analyzing market volatility impact on portfolio',
        status: 'in-progress',
        progress: 67,
        tasks: 9,
        completedTasks: 6,
        insights: [
          'Current volatility: 12.4% (above 90-day avg of 10.1%)',
          'Max drawdown risk: 8.3% under bear scenario',
          'Sharpe ratio: 1.85 — strong risk-adjusted return',
          'Portfolio beta: 1.12 vs S&P 500',
        ],
        generatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      },
      {
        id: 3,
        title: 'Opportunity Detection',
        description: 'Scanning for undervalued tech and energy stocks',
        status: 'queued',
        progress: 0,
        tasks: 12,
        completedTasks: 0,
        generatedAt: new Date().toISOString(),
      },
    ],
  })
})

// ─── GET /api/ai/insights ────────────────────
router.get('/insights', (_req: Request, res: Response) => {
  res.json({
    insights: [
      {
        type: 'recommendation',
        title: 'Portfolio Optimization',
        description:
          'Based on current market conditions and your risk profile, reducing exposure to volatile tech stocks and increasing allocation to dividend-yielding ETFs is recommended.',
        confidence: 0.89,
        generatedAt: new Date().toISOString(),
      },
      {
        type: 'alert',
        title: 'Volatility Spike',
        description:
          'Current VIX at 18.4 — above 90-day average. Consider protective puts on concentrated positions.',
        severity: 'medium',
        generatedAt: new Date().toISOString(),
      },
      {
        type: 'opportunity',
        title: 'Energy Sector Dip',
        description:
          'Energy sector is trading 15% below 52-week average. XLE shows strong buy signal with 24% upside potential.',
        potential: '24%',
        generatedAt: new Date().toISOString(),
      },
    ],
  })
})

export default router
