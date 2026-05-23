import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

const router = Router()

// Get deployments
router.get('/history', (req: Request, res: Response) => {
  res.json({
    deployments: [
      {
        id: uuidv4(),
        name: 'Production v2.4.1',
        status: 'deployed',
        version: '2.4.1',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        changes: 28,
        health: 99.8,
        duration: '8m 34s',
      },
      {
        id: uuidv4(),
        name: 'Staging v2.5.0-beta',
        status: 'in-progress',
        version: '2.5.0-beta',
        timestamp: new Date().toISOString(),
        changes: 45,
        health: 98.5,
        progress: 67,
      },
      {
        id: uuidv4(),
        name: 'Rollback v2.3.8',
        status: 'failed',
        version: '2.3.8',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        changes: 12,
        health: 85.2,
        error: 'Database migration failed',
      },
    ],
  })
})

// Get deployment stats
router.get('/stats', (req: Request, res: Response) => {
  res.json({
    last24h: { deployments: 3, failed: 0 },
    thisWeek: { deployments: 12, failed: 1 },
    avgDuration: '7m 45s',
    successRate: 98.5,
  })
})

// Trigger new deployment
router.post('/trigger', (req: Request, res: Response) => {
  res.json({
    id: uuidv4(),
    status: 'initiated',
    message: 'Deployment process started',
  })
})

export default router
