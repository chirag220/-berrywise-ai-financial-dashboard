import { Router, Request, Response } from 'express'

const router = Router()

// Get API endpoints status
router.get('/endpoints', (req: Request, res: Response) => {
  res.json({
    endpoints: [
      {
        name: 'Market Data API',
        status: 'healthy',
        uptime: 99.98,
        latency: 45,
        lastCheck: new Date().toISOString(),
      },
      {
        name: 'Portfolio API',
        status: 'healthy',
        uptime: 99.95,
        latency: 38,
        lastCheck: new Date().toISOString(),
      },
      {
        name: 'Analytics API',
        status: 'healthy',
        uptime: 99.92,
        latency: 52,
        lastCheck: new Date().toISOString(),
      },
      {
        name: 'Auth Service',
        status: 'degraded',
        uptime: 99.87,
        latency: 78,
        lastCheck: new Date().toISOString(),
      },
    ],
  })
})

// Get response codes
router.get('/responses', (req: Request, res: Response) => {
  res.json({
    responses: [
      { time: '1:00', '2xx': 1200, '4xx': 45, '5xx': 12 },
      { time: '1:15', '2xx': 1400, '4xx': 52, '5xx': 8 },
      { time: '1:30', '2xx': 1350, '4xx': 48, '5xx': 15 },
      { time: '1:45', '2xx': 1500, '4xx': 63, '5xx': 10 },
      { time: '2:00', '2xx': 1480, '4xx': 58, '5xx': 14 },
    ],
  })
})

// Get metrics
router.get('/metrics', (req: Request, res: Response) => {
  res.json({
    successRate: 99.91,
    avgResponse: 53,
    totalRequests: 54800,
    uptime: 99.97,
  })
})

export default router
