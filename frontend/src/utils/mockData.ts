export function generateMockData() {
  return {
    portfolio: {
      totalValue: 487234,
      gainLoss: 52890,
      percentChange: 12.4,
      dayChange: 2456,
    },
    stocks: [
      { symbol: 'AAPL', price: 234.56, change: 2.34 },
      { symbol: 'GOOGL', price: 198.45, change: -1.23 },
      { symbol: 'MSFT', price: 356.89, change: 3.45 },
      { symbol: 'AMZN', price: 145.23, change: 1.89 },
      { symbol: 'NVDA', price: 623.45, change: 5.67 },
    ],
    apiMetrics: {
      uptime: 99.98,
      latency: 45,
      successRate: 99.91,
      totalRequests: 54800,
    },
    deployments: [
      {
        id: 1,
        name: 'Production v2.4.1',
        status: 'deployed',
        version: '2.4.1',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
    ],
  }
}
