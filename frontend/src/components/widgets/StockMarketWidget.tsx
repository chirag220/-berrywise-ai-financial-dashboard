import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface StockMarketWidgetProps {
  data: any
}

export default function StockMarketWidget({ data: _data }: StockMarketWidgetProps) {
  const stocks = [
    { symbol: 'AAPL', price: 234.56, change: 2.34, high: 240.00, low: 228.45 },
    { symbol: 'GOOGL', price: 198.45, change: -1.23, high: 205.30, low: 195.20 },
    { symbol: 'MSFT', price: 356.89, change: 3.45, high: 365.00, low: 350.00 },
    { symbol: 'AMZN', price: 145.23, change: 1.89, high: 150.00, low: 142.30 },
    { symbol: 'NVDA', price: 623.45, change: 5.67, high: 635.00, low: 610.00 },
  ]

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <TrendingUp size={24} className="text-brand-400" />
          Market Leaders
        </h3>
        <span className="text-xs text-dark-400">Live Data</span>
      </div>

      <div className="space-y-3">
        {stocks.map((stock) => (
          <div key={stock.symbol} className="flex items-center justify-between p-3 bg-dark-800/50 rounded-lg hover:bg-dark-800 transition-colors">
            <div className="flex-1">
              <p className="font-semibold">{stock.symbol}</p>
              <p className="text-xs text-dark-400">${stock.low.toFixed(2)} - ${stock.high.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="font-bold">${stock.price.toFixed(2)}</p>
              <p className={`text-sm font-semibold flex items-center gap-1 justify-end ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stock.change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {Math.abs(stock.change).toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 px-4 py-2 border border-brand-600 hover:bg-brand-600/10 rounded-lg transition-colors font-medium">
        View All Markets
      </button>
    </div>
  )
}
