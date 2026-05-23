import { Router, Request, Response } from 'express'
import 'dotenv/config'

// yahoo-finance2 v2 ESM fix — use dynamic import to get default export correctly
let yf: any = null
async function getYF() {
  if (!yf) {
    const mod = await import('yahoo-finance2')
    yf = mod.default ?? mod
  }
  return yf
}

const router = Router()

const cache: Record<string, { data: any; ts: number }> = {}
const TTL = 60_000

async function cached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const hit = cache[key]
  if (hit && Date.now() - hit.ts < TTL) return hit.data as T
  const data = await fetcher()
  cache[key] = { data, ts: Date.now() }
  return data
}

const WATCH_SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'NVDA', 'META', 'TSLA']
const INDEX_SYMBOLS = ['^GSPC', '^IXIC', '^DJI']

const FALLBACK_STOCKS = [
  { symbol: 'AAPL', price: 234.56, change: 2.34, volume: 48234923, marketCap: '3.2T', name: 'Apple Inc.' },
  { symbol: 'GOOGL', price: 198.45, change: -1.23, volume: 22342384, marketCap: '2.1T', name: 'Alphabet Inc.' },
  { symbol: 'MSFT', price: 356.89, change: 0.89, volume: 18234923, marketCap: '3.1T', name: 'Microsoft Corp.' },
  { symbol: 'AMZN', price: 193.14, change: 1.45, volume: 34234923, marketCap: '2.0T', name: 'Amazon.com Inc.' },
  { symbol: 'NVDA', price: 1094.32, change: 3.21, volume: 28234923, marketCap: '2.7T', name: 'NVIDIA Corp.' },
  { symbol: 'META', price: 510.27, change: -0.34, volume: 14234923, marketCap: '1.3T', name: 'Meta Platforms' },
  { symbol: 'TSLA', price: 176.89, change: -1.87, volume: 55234923, marketCap: '0.6T', name: 'Tesla Inc.' },
]

const FALLBACK_INDICES = [
  { name: 'S&P 500', value: 5234.18, change: 0.67 },
  { name: 'NASDAQ', value: 16342.56, change: 1.12 },
  { name: 'DOW', value: 39421.33, change: 0.23 },
]

// GET /api/market/data
router.get('/data', async (_req: Request, res: Response) => {
  try {
    const yahooFinance = await getYF()
    const data = await cached('market-data', async () => {
      const [stockResults, indexResults] = await Promise.all([
        Promise.all(
          WATCH_SYMBOLS.map((sym) =>
            yahooFinance.quote(sym).then((q: any) => ({
              symbol: q.symbol,
              price: Number((q.regularMarketPrice ?? 0).toFixed(2)),
              change: Number((q.regularMarketChangePercent ?? 0).toFixed(2)),
              volume: q.regularMarketVolume ?? 0,
              marketCap: q.marketCap ? `${(q.marketCap / 1e12).toFixed(1)}T` : 'N/A',
              name: q.shortName ?? q.symbol,
            }))
          )
        ),
        Promise.all(
          INDEX_SYMBOLS.map((sym) =>
            yahooFinance.quote(sym).then((q: any) => ({
              name: sym === '^GSPC' ? 'S&P 500' : sym === '^IXIC' ? 'NASDAQ' : 'DOW',
              value: Number((q.regularMarketPrice ?? 0).toFixed(2)),
              change: Number((q.regularMarketChangePercent ?? 0).toFixed(2)),
            }))
          )
        ),
      ])
      return { stocks: stockResults, indices: indexResults, updatedAt: new Date().toISOString() }
    })
    res.json(data)
  } catch (err: any) {
    console.error('Market data error:', err?.message ?? err)
    res.json({
      stocks: FALLBACK_STOCKS,
      indices: FALLBACK_INDICES,
      updatedAt: new Date().toISOString(),
      source: 'fallback',
    })
  }
})

// GET /api/market/historical/:symbol
router.get('/historical/:symbol', async (req: Request, res: Response) => {
  const sym = (req.params.symbol ?? 'AAPL').toUpperCase()
  try {
    const yahooFinance = await getYF()
    const data = await cached(`historical-${sym}`, async () => {
      const end = new Date()
      const start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000)
      const result = await yahooFinance.chart(sym, { period1: start, period2: end, interval: '1d' })
      const rows = (result.quotes ?? []).map((q: any) => ({
        date: q.date instanceof Date ? q.date.toISOString().split('T')[0] : String(q.date),
        price: Number((q.close ?? 0).toFixed(2)),
        open: Number((q.open ?? 0).toFixed(2)),
        high: Number((q.high ?? 0).toFixed(2)),
        low: Number((q.low ?? 0).toFixed(2)),
        volume: q.volume ?? 0,
      }))
      return { symbol: sym, data: rows, updatedAt: new Date().toISOString() }
    })
    res.json(data)
  } catch (err: any) {
    console.error(`Historical data error for ${sym}:`, err?.message ?? err)
    const fallback = Array.from({ length: 30 }, (_, i) => {
      const date = new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000)
      const price = Number((200 + Math.sin(i / 3) * 15 + i * 0.8).toFixed(2))
      return { date: date.toISOString().split('T')[0], price, volume: Math.floor(20e6 + Math.random() * 30e6) }
    })
    res.json({ symbol: sym, data: fallback, updatedAt: new Date().toISOString(), source: 'fallback' })
  }
})

// GET /api/market/sectors
router.get('/sectors', async (_req: Request, res: Response) => {
  const sectorETFs: Record<string, string> = {
    Technology: 'XLK', Healthcare: 'XLV', Finance: 'XLF', Energy: 'XLE',
    Utilities: 'XLU', Consumer: 'XLY', Industrials: 'XLI', Materials: 'XLB',
  }
  try {
    const yahooFinance = await getYF()
    const data = await cached('sectors', async () => {
      const results = await Promise.all(
        Object.entries(sectorETFs).map(([name, etfSym]) =>
          yahooFinance.quote(etfSym).then((q: any) => ({
            name, etf: etfSym,
            change: Number((q.regularMarketChangePercent ?? 0).toFixed(2)),
            price: Number((q.regularMarketPrice ?? 0).toFixed(2)),
          }))
        )
      )
      return { sectors: results, updatedAt: new Date().toISOString() }
    })
    res.json(data)
  } catch (err: any) {
    console.error('Sector data error:', err?.message ?? err)
    res.json({
      sectors: [
        { name: 'Technology', change: 2.8, etf: 'XLK' },
        { name: 'Healthcare', change: 1.2, etf: 'XLV' },
        { name: 'Finance', change: 0.9, etf: 'XLF' },
        { name: 'Energy', change: -0.7, etf: 'XLE' },
        { name: 'Utilities', change: 0.4, etf: 'XLU' },
        { name: 'Consumer', change: 1.7, etf: 'XLY' },
        { name: 'Industrials', change: 1.1, etf: 'XLI' },
        { name: 'Materials', change: -0.3, etf: 'XLB' },
      ],
      updatedAt: new Date().toISOString(),
      source: 'fallback',
    })
  }
})

export default router
