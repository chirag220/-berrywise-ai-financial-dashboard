import { Router, Request, Response } from 'express'

const router = Router()

// Get portfolio overview
router.get('/overview', (req: Request, res: Response) => {
  res.json({
    totalValue: 487234,
    gainLoss: 52890,
    percentChange: 12.4,
    dayChange: 2456,
    dayChangePercent: 0.5,
    holdings: [
      { symbol: 'AAPL', shares: 50, purchasePrice: 180, currentPrice: 234.56, gain: 2728 },
      { symbol: 'GOOGL', shares: 30, purchasePrice: 200, currentPrice: 198.45, gain: -46.5 },
      { symbol: 'MSFT', shares: 20, purchasePrice: 300, currentPrice: 356.89, gain: 1137.8 },
      { symbol: 'AMZN', shares: 100, purchasePrice: 120, currentPrice: 145.23, gain: 2523 },
    ],
  })
})

// Get allocation
router.get('/allocation', (req: Request, res: Response) => {
  res.json({
    allocation: [
      { name: 'Tech Stocks', value: 170000, percentage: 35 },
      { name: 'ETFs', value: 136000, percentage: 28 },
      { name: 'Bonds', value: 97400, percentage: 20 },
      { name: 'Crypto', value: 58500, percentage: 12 },
      { name: 'Cash', value: 24334, percentage: 5 },
    ],
  })
})

// Get performance
router.get('/performance', (req: Request, res: Response) => {
  res.json({
    performance: [
      { period: '1M', return: 3.2 },
      { period: '3M', return: 6.8 },
      { period: '6M', return: 9.4 },
      { period: 'YTD', return: 12.4 },
      { period: '1Y', return: 15.7 },
    ],
  })
})

export default router
