import { TrendingUp } from 'lucide-react'

interface MarketHeatmapProps {
  data: any
}

export default function MarketHeatmap({ data: _data }: MarketHeatmapProps) {
  const sectors = [
    { name: 'Technology', change: 4.2, companies: 12 },
    { name: 'Healthcare', change: 2.8, companies: 8 },
    { name: 'Finance', change: 1.5, companies: 6 },
    { name: 'Energy', change: -1.2, companies: 5 },
    { name: 'Utilities', change: 0.8, companies: 4 },
    { name: 'Consumer', change: 3.1, companies: 9 },
    { name: 'Industrials', change: 2.3, companies: 7 },
    { name: 'Materials', change: -0.5, companies: 3 },
  ]

  const getHeatmapColor = (change: number) => {
    if (change > 3) return 'bg-green-900 text-green-100'
    if (change > 1) return 'bg-green-800 text-green-100'
    if (change > 0) return 'bg-green-700 text-green-100'
    if (change > -1) return 'bg-red-700 text-red-100'
    return 'bg-red-800 text-red-100'
  }

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <TrendingUp size={24} className="text-brand-400" />
          Sector Heatmap
        </h3>
        <span className="text-xs text-dark-400">Daily Change %</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {sectors.map((sector) => (
          <div
            key={sector.name}
            className={`p-3 rounded-lg transition-all cursor-pointer hover:scale-105 ${getHeatmapColor(
              sector.change
            )}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">{sector.name}</p>
                <p className="text-xs opacity-75">{sector.companies} stocks</p>
              </div>
              <p className="text-lg font-bold">{sector.change > 0 ? '+' : ''}{sector.change.toFixed(1)}%</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-dark-800/50 rounded-lg text-sm">
        <p className="font-medium mb-2">Top Performers</p>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span>1. NVDA</span>
            <span className="text-green-400">+8.3%</span>
          </div>
          <div className="flex justify-between">
            <span>2. TSLA</span>
            <span className="text-green-400">+6.1%</span>
          </div>
          <div className="flex justify-between">
            <span>3. AMD</span>
            <span className="text-green-400">+5.4%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
