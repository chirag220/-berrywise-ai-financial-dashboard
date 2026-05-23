import { Code, GitBranch, CheckCircle, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface DeveloperMetricsProps {
  data: any
}

export default function DeveloperMetrics({ data: _data }: DeveloperMetricsProps) {
  const performanceData = [
    { hour: '00:00', buildsPerHour: 8, failureRate: 2 },
    { hour: '06:00', buildsPerHour: 12, failureRate: 1 },
    { hour: '12:00', buildsPerHour: 24, failureRate: 3 },
    { hour: '18:00', buildsPerHour: 18, failureRate: 2 },
    { hour: '23:00', buildsPerHour: 6, failureRate: 1 },
  ]

  const metrics = [
    { label: 'Build Success Rate', value: '97.3%', trend: '+2.1%', positive: true },
    { label: 'Avg Build Time', value: '3m 24s', trend: '-12s', positive: true },
    { label: 'Test Coverage', value: '84.2%', trend: '+3.5%', positive: true },
    { label: 'Active PRs', value: '12', trend: '+3', positive: false },
  ]

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Code size={24} className="text-brand-400" />
          Developer Productivity
        </h3>
        <span className="text-xs px-3 py-1 bg-dark-800 rounded">Last 24h</span>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="p-3 bg-dark-800/50 rounded-lg">
            <p className="text-xs text-dark-400 mb-2">{metric.label}</p>
            <p className="text-lg font-bold">{metric.value}</p>
            <p className={`text-xs mt-1 ${metric.positive ? 'text-green-400' : 'text-dark-400'}`}>
              {metric.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Build Performance Chart */}
      <div className="mb-6">
        <p className="text-sm font-medium mb-3">Build Performance</p>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="hour" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            <Line
              type="monotone"
              dataKey="buildsPerHour"
              stroke="#0ea5e9"
              dot={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div>
        <p className="text-sm font-medium mb-3">Recent Commits</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-dark-800/50 rounded text-xs">
            <div className="flex items-center gap-2">
              <GitBranch size={14} className="text-brand-400" />
              <span>feat: Add real-time portfolio updates</span>
            </div>
            <span className="text-dark-400">2h ago</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-dark-800/50 rounded text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-400" />
              <span>fix: Resolve API timeout issues</span>
            </div>
            <span className="text-dark-400">4h ago</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-dark-800/50 rounded text-xs">
            <div className="flex items-center gap-2">
              <AlertCircle size={14} className="text-yellow-400" />
              <span>test: Add integration tests</span>
            </div>
            <span className="text-dark-400">6h ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}
