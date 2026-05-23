import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { Server } from 'socket.io'
import http from 'http'
import rateLimit from 'express-rate-limit'
import marketRoutes from './routes/market.js'
import portfolioRoutes from './routes/portfolio.js'
import analyticsRoutes from './routes/analytics.js'
import apiMonitorRoutes from './routes/apiMonitor.js'
import deploymentRoutes from './routes/deployment.js'
import aiRoutes from './routes/ai.js'

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
})

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use('/api/', limiter)

// Routes
app.use('/api/market', marketRoutes)
app.use('/api/portfolio', portfolioRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/monitor', apiMonitorRoutes)
app.use('/api/deployment', deploymentRoutes)
app.use('/api/ai', aiRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Real-time Socket.IO connections
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`)

  // Market data updates
  socket.on('subscribe-market', (symbols: string[]) => {
    socket.join('market')
    console.log(`User subscribed to market updates: ${symbols.join(', ')}`)
  })

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`)
  })
})

// Real-time market data simulation
setInterval(() => {
  io.to('market').emit('price-update', {
    timestamp: new Date().toISOString(),
    stocks: [
      { symbol: 'AAPL', price: 234 + Math.random() * 10, change: 2.34 + Math.random() },
      { symbol: 'GOOGL', price: 198 + Math.random() * 10, change: -1.23 + Math.random() },
      { symbol: 'MSFT', price: 356 + Math.random() * 10, change: 3.45 + Math.random() },
    ],
  })
}, 2000)

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
  console.log(`✨ Berrywise API Server running on port ${PORT}`)
  console.log(`📊 Market data streaming enabled`)
  console.log(`🤖 AI Assistant ready`)
})
