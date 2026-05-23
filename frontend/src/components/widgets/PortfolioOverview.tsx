import { DollarSign } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts'

interface PortfolioOverviewProps {
  data: any
}

export default function PortfolioOverview({ data: _data }: PortfolioOverviewProps) {
  const COLORS = ['#0ea5e9', '#06b6d4', '#14b8a6', '#10b981', '#6366f1']

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <DollarSign size={24} className="text-brand-400" />
          Portfolio Overview
        </h3>
        <span className="text-xs px-3 py-1 bg-green-500/20 text-green-400 rounded-full">
          +12.4% YTD
        </span>
      </div>

      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-dark-800/50 rounded-lg p-4">
            <p className="text-dark-400 text-sm mb-1">Total Value</p>
            <p className="text-2xl font-bold">$487,234</p>
          </div>
          <div className="bg-dark-800/50 rounded-lg p-4">
            <p className="text-dark-400 text-sm mb-1">Gain/Loss</p>
            <p className="text-2xl font-bold text-green-400">+$52,890</p>
          </div>
        </div>

        {/* Pie Chart */}
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={[
                { name: 'Tech Stocks', value: 35 },
                { name: 'ETFs', value: 28 },
                { name: 'Bonds', value: 20 },
                { name: 'Crypto', value: 12 },
                { name: 'Cash', value: 5 },
              ]}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {COLORS.map((color) => (
                <Cell key={color} fill={color} />
              ))}
            </Pie>
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
          </PieChart>
        </ResponsiveContainer>

        {/* Holdings List */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-dark-300">AAPL</span>
            <span className="font-medium">$124.50</span>
            <span className="text-green-400">+2.3%</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-dark-300">GOOGL</span>
            <span className="font-medium">$98.20</span>
            <span className="text-green-400">+1.8%</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-dark-300">MSFT</span>
            <span className="font-medium">$156.75</span>
            <span className="text-red-400">-0.5%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
