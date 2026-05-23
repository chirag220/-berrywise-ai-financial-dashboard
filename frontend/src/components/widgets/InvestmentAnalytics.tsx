import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface InvestmentAnalyticsProps {
  data: any
}

export default function InvestmentAnalytics({ data: _data }: InvestmentAnalyticsProps) {
  const analyticsData = [
    { month: 'Jan', returns: 4.2, benchmark: 3.8, inflation: 2.1 },
    { month: 'Feb', returns: 3.8, benchmark: 3.5, inflation: 2.3 },
    { month: 'Mar', returns: 5.6, benchmark: 4.2, inflation: 2.4 },
    { month: 'Apr', returns: 6.2, benchmark: 4.8, inflation: 2.5 },
    { month: 'May', returns: 7.1, benchmark: 5.3, inflation: 2.6 },
    { month: 'Jun', returns: 8.4, benchmark: 6.1, inflation: 2.7 },
  ]

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Investment Analytics</h3>
          <p className="text-sm text-dark-400 mt-1">Performance vs Benchmark</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-xs bg-brand-600/20 text-brand-400 rounded">6M</button>
          <button className="px-3 py-1 text-xs hover:bg-dark-800 rounded">1Y</button>
          <button className="px-3 py-1 text-xs hover:bg-dark-800 rounded">All</button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={analyticsData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Bar dataKey="returns" fill="#0ea5e9" name="Your Returns" radius={[8, 8, 0, 0]} />
          <Bar dataKey="benchmark" fill="#6366f1" name="Benchmark" radius={[8, 8, 0, 0]} />
          <Bar dataKey="inflation" fill="#8b5cf6" name="Inflation" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-dark-800/50 rounded-lg">
          <p className="text-dark-400 text-xs mb-2">Sharpe Ratio</p>
          <p className="text-2xl font-bold">1.85</p>
          <p className="text-xs text-green-400 mt-1">↑ 0.12</p>
        </div>
        <div className="p-4 bg-dark-800/50 rounded-lg">
          <p className="text-dark-400 text-xs mb-2">Max Drawdown</p>
          <p className="text-2xl font-bold">-8.3%</p>
          <p className="text-xs text-dark-400 mt-1">In Feb 2024</p>
        </div>
        <div className="p-4 bg-dark-800/50 rounded-lg">
          <p className="text-dark-400 text-xs mb-2">Volatility</p>
          <p className="text-2xl font-bold">12.4%</p>
          <p className="text-xs text-green-400 mt-1">↓ 1.2%</p>
        </div>
      </div>

      <div className="mt-6 p-4 border border-dark-700 rounded-lg bg-dark-800/30">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-400 mt-1.5"></div>
          <div>
            <p className="font-medium text-sm">Performance Insight</p>
            <p className="text-xs text-dark-300 mt-1">
              Your portfolio is outperforming the benchmark by 2.1% over the 6-month period. This is driven primarily by tech stock allocation.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
