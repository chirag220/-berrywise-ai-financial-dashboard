import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface RealTimeChartProps {
  data: any
}

export default function RealTimeChart({ data: _data }: RealTimeChartProps) {
  const chartData = [
    { time: '9:30', AAPL: 234, GOOGL: 198, MSFT: 356 },
    { time: '10:00', AAPL: 236, GOOGL: 195, MSFT: 358 },
    { time: '10:30', AAPL: 238, GOOGL: 197, MSFT: 362 },
    { time: '11:00', AAPL: 235, GOOGL: 199, MSFT: 360 },
    { time: '11:30', AAPL: 240, GOOGL: 198, MSFT: 365 },
    { time: '12:00', AAPL: 242, GOOGL: 200, MSFT: 368 },
    { time: '12:30', AAPL: 239, GOOGL: 202, MSFT: 366 },
    { time: '1:00', AAPL: 245, GOOGL: 201, MSFT: 370 },
  ]

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Price Performance</h3>
          <p className="text-sm text-dark-400 mt-1">Today's Market Activity</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-xs bg-brand-600/20 text-brand-400 rounded">1D</button>
          <button className="px-3 py-1 text-xs hover:bg-dark-800 rounded">1W</button>
          <button className="px-3 py-1 text-xs hover:bg-dark-800 rounded">1M</button>
          <button className="px-3 py-1 text-xs hover:bg-dark-800 rounded">1Y</button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorAAPL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorGOOGL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis dataKey="time" stroke="#6b7280" />
          <YAxis stroke="#6b7280" width={50} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
            cursor={{ strokeDasharray: '3 3' }}
          />
          <Area
            type="monotone"
            dataKey="AAPL"
            stroke="#0ea5e9"
            fillOpacity={1}
            fill="url(#colorAAPL)"
            name="AAPL"
          />
          <Area
            type="monotone"
            dataKey="GOOGL"
            stroke="#06b6d4"
            fillOpacity={1}
            fill="url(#colorGOOGL)"
            name="GOOGL"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-brand-400"></div>
          <div>
            <p className="text-xs text-dark-400">AAPL</p>
            <p className="font-semibold">+2.34%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
          <div>
            <p className="text-xs text-dark-400">GOOGL</p>
            <p className="font-semibold">+1.23%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <div>
            <p className="text-xs text-dark-400">MSFT</p>
            <p className="font-semibold">+3.45%</p>
          </div>
        </div>
      </div>
    </div>
  )
}
