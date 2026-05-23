import { Router, Request, Response } from 'express'

const router = Router()

// Get analytics data
router.get('/summary', (req: Request, res: Response) => {
  res.json({
    sharpeRatio: 1.85,
    maxDrawdown: -8.3,
    volatility: 12.4,
    sortino: 2.34,
    betaVsMarket: 1.12,
    rsquared: 0.87,
  })
})

// Get monthly returns
router.get('/returns', (req: Request, res: Response) => {
  res.json({
    monthlyReturns: [
      { month: 'Jan', returns: 4.2, benchmark: 3.8, inflation: 2.1 },
      { month: 'Feb', returns: 3.8, benchmark: 3.5, inflation: 2.3 },
      { month: 'Mar', returns: 5.6, benchmark: 4.2, inflation: 2.4 },
      { month: 'Apr', returns: 6.2, benchmark: 4.8, inflation: 2.5 },
      { month: 'May', returns: 7.1, benchmark: 5.3, inflation: 2.6 },
      { month: 'Jun', returns: 8.4, benchmark: 6.1, inflation: 2.7 },
    ],
  })
})

// Get risk analysis
router.get('/risk', (req: Request, res: Response) => {
  res.json({
    risk: {
      overall: 4.2,
      marketRisk: 5.1,
      concentrationRisk: 3.2,
      correlationRisk: 2.8,
    },
    recommendations: [
      'Reduce tech stock concentration',
      'Increase bond allocation',
      'Consider diversification into emerging markets',
    ],
  })
})

export default router
