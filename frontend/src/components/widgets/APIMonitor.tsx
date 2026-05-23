import { Zap, CheckCircle, AlertCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface APIMonitorProps {
  data: any
}

export default function APIMonitor({ data: _data }: APIMonitorProps) {
  const endpoints = [
    { name: 'Market Data API', status: 'healthy', uptime: 99.98, latency: 45 },
    { name: 'Portfolio API', status: 'healthy', uptime: 99.95, latency: 38 },
    { name: 'Analytics API', status: 'healthy', uptime: 99.92, latency: 52 },
    { name: 'Auth Service', status: 'degraded', uptime: 99.87, latency: 78 },
  ]

  const responseData = [
    { time: '1:00', '2xx': 1200, '4xx': 45, '5xx': 12 },
    { time: '1:15', '2xx': 1400, '4xx': 52, '5xx': 8 },
    { time: '1:30', '2xx': 1350, '4xx': 48, '5xx': 15 },
    { time: '1:45', '2xx': 1500, '4xx': 63, '5xx': 10 },
    { time: '2:00', '2xx': 1480, '4xx': 58, '5xx': 14 },
  ]

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Zap size={24} className="text-brand-400" />
          API Monitor
        </h3>
        <span className="text-xs px-3 py-1 bg-green-500/20 text-green-400 rounded-full">
          All Systems Operational
        </span>
      </div>

      {/* Endpoints Status */}
      <div className="space-y-3 mb-6">
        {endpoints.map((endpoint) => (
          <div key={endpoint.name} className="flex items-center justify-between p-3 bg-dark-800/50 rounded-lg">
            <div className="flex items-center gap-3">
              {endpoint.status === 'healthy' ? (
                <CheckCircle size={20} className="text-green-400" />
              ) : (
                <AlertCircle size={20} className="text-yellow-400" />
              )}
              <div>
                <p className="font-medium text-sm">{endpoint.name}</p>
                <p className="text-xs text-dark-400">{endpoint.latency}ms latency</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-sm">{endpoint.uptime}%</p>
              <p className="text-xs text-dark-400">Uptime</p>
            </div>
          </div>
        ))}
      </div>

      {/* Response Chart */}
      <div className="mb-4">
        <p className="text-sm font-medium mb-3">Response Codes (Last Hour)</p>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={responseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            <Bar dataKey="2xx" stackId="a" fill="#10b981" />
            <Bar dataKey="4xx" stackId="a" fill="#f59e0b" />
            <Bar dataKey="5xx" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs">
        <div>
          <p className="text-dark-400 mb-1">Success Rate</p>
          <p className="text-lg font-bold text-green-400">99.91%</p>
        </div>
        <div>
          <p className="text-dark-400 mb-1">Avg Response</p>
          <p className="text-lg font-bold">53ms</p>
        </div>
        <div>
          <p className="text-dark-400 mb-1">Total Requests</p>
          <p className="text-lg font-bold">54.8K</p>
        </div>
      </div>
    </div>
  )
}
