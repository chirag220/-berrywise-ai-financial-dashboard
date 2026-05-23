# API Documentation

## Base URL
- Development: `http://localhost:3001/api`
- Production: `https://api.berrywise.com/api`

## Authentication
Currently using mock authentication. In production, implement JWT tokens.

## Response Format

All endpoints return JSON with consistent structure:

```json
{
  "data": {},
  "status": "success",
  "timestamp": "2024-05-19T10:30:00Z"
}
```

## Market Data API

### Get Current Market Data
```
GET /market/data
```

**Response:**
```json
{
  "stocks": [
    {
      "symbol": "AAPL",
      "price": 234.56,
      "change": 2.34,
      "volume": 48234923,
      "marketCap": "2.9T"
    }
  ],
  "indices": [
    {
      "name": "S&P 500",
      "value": 4789.23,
      "change": 1.23
    }
  ]
}
```

### Get Historical Data
```
GET /market/historical/:symbol
```

**Parameters:**
- `:symbol` - Stock symbol (e.g., AAPL, GOOGL)

**Response:**
```json
{
  "symbol": "AAPL",
  "data": [
    {
      "date": "2024-05-15",
      "price": 234.50,
      "volume": 45000000
    }
  ]
}
```

### Get Sector Performance
```
GET /market/sectors
```

**Response:**
```json
{
  "sectors": [
    {
      "name": "Technology",
      "change": 4.2,
      "companies": 12
    }
  ]
}
```

## Portfolio API

### Get Portfolio Overview
```
GET /portfolio/overview
```

**Response:**
```json
{
  "totalValue": 487234,
  "gainLoss": 52890,
  "percentChange": 12.4,
  "dayChange": 2456,
  "holdings": [
    {
      "symbol": "AAPL",
      "shares": 50,
      "purchasePrice": 180,
      "currentPrice": 234.56,
      "gain": 2728
    }
  ]
}
```

### Get Asset Allocation
```
GET /portfolio/allocation
```

**Response:**
```json
{
  "allocation": [
    {
      "name": "Tech Stocks",
      "value": 170000,
      "percentage": 35
    }
  ]
}
```

### Get Performance Metrics
```
GET /portfolio/performance
```

**Response:**
```json
{
  "performance": [
    {
      "period": "1M",
      "return": 3.2
    }
  ]
}
```

## Analytics API

### Get Risk Summary
```
GET /analytics/summary
```

**Response:**
```json
{
  "sharpeRatio": 1.85,
  "maxDrawdown": -8.3,
  "volatility": 12.4,
  "sortino": 2.34,
  "betaVsMarket": 1.12,
  "rsquared": 0.87
}
```

### Get Monthly Returns
```
GET /analytics/returns
```

**Response:**
```json
{
  "monthlyReturns": [
    {
      "month": "Jan",
      "returns": 4.2,
      "benchmark": 3.8,
      "inflation": 2.1
    }
  ]
}
```

### Get Risk Analysis
```
GET /analytics/risk
```

**Response:**
```json
{
  "risk": {
    "overall": 4.2,
    "marketRisk": 5.1,
    "concentrationRisk": 3.2,
    "correlationRisk": 2.8
  },
  "recommendations": [
    "Reduce tech stock concentration"
  ]
}
```

## API Monitor Routes

### Get Endpoints Status
```
GET /monitor/endpoints
```

**Response:**
```json
{
  "endpoints": [
    {
      "name": "Market Data API",
      "status": "healthy",
      "uptime": 99.98,
      "latency": 45,
      "lastCheck": "2024-05-19T10:30:00Z"
    }
  ]
}
```

### Get Response Codes
```
GET /monitor/responses
```

**Response:**
```json
{
  "responses": [
    {
      "time": "1:00",
      "2xx": 1200,
      "4xx": 45,
      "5xx": 12
    }
  ]
}
```

### Get Metrics
```
GET /monitor/metrics
```

**Response:**
```json
{
  "successRate": 99.91,
  "avgResponse": 53,
  "totalRequests": 54800,
  "uptime": 99.97
}
```

## Deployment Routes

### Get Deployment History
```
GET /deployment/history
```

**Response:**
```json
{
  "deployments": [
    {
      "id": "uuid",
      "name": "Production v2.4.1",
      "status": "deployed",
      "version": "2.4.1",
      "timestamp": "2024-05-19T08:30:00Z",
      "changes": 28,
      "health": 99.8
    }
  ]
}
```

### Get Deployment Stats
```
GET /deployment/stats
```

**Response:**
```json
{
  "last24h": {
    "deployments": 3,
    "failed": 0
  },
  "thisWeek": {
    "deployments": 12,
    "failed": 1
  },
  "avgDuration": "7m 45s",
  "successRate": 98.5
}
```

### Trigger New Deployment
```
POST /deployment/trigger
```

**Request:**
```json
{
  "version": "2.5.0",
  "environment": "staging"
}
```

**Response:**
```json
{
  "id": "uuid",
  "status": "initiated",
  "message": "Deployment process started"
}
```

## AI Routes

### Get AI Workflows
```
GET /ai/workflows
```

**Response:**
```json
{
  "workflows": [
    {
      "id": 1,
      "title": "Portfolio Rebalancing",
      "status": "completed",
      "progress": 100,
      "tasks": 5,
      "completedTasks": 5,
      "recommendations": []
    }
  ]
}
```

### Get AI Insights
```
GET /ai/insights
```

**Response:**
```json
{
  "insights": [
    {
      "type": "recommendation",
      "title": "Portfolio Optimization",
      "description": "...",
      "confidence": 0.89
    }
  ]
}
```

### Chat with AI
```
POST /ai/chat
```

**Request:**
```json
{
  "message": "Should I sell my Apple stock?"
}
```

**Response:**
```json
{
  "message": "Based on your portfolio...",
  "timestamp": "2024-05-19T10:30:00Z"
}
```

## Error Handling

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {}
  },
  "status": "error",
  "timestamp": "2024-05-19T10:30:00Z"
}
```

### Common Error Codes
- `INVALID_REQUEST` - Invalid request parameters
- `NOT_FOUND` - Resource not found
- `UNAUTHORIZED` - Authentication required
- `RATE_LIMIT` - Too many requests
- `SERVER_ERROR` - Internal server error

## Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**:
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Unix timestamp

## WebSocket Events

### Subscribe to Market Updates
```javascript
socket.emit('subscribe-market', ['AAPL', 'GOOGL', 'MSFT']);
```

### Receive Price Updates
```javascript
socket.on('price-update', (data) => {
  console.log(data.stocks); // Updated prices
});
```

---

**API Documentation**
Last updated: May 2026
Version: 1.0.0
