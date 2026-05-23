import { TrendingUp, TrendingDown, DollarSign, Zap, Target } from 'lucide-react'

interface FinancialMetricsProps {
  data: any
}

export default function FinancialMetrics({ data: _data }: FinancialMetricsProps) {
  const metrics = [
    {
      icon: DollarSign,
      label: 'Total Portfolio',
      value: '$487,234',
      change: '+$28,945',
      changePercent: 6.3,
      positive: true,
      color: 'from-brand-600 to-brand-500',
    },
    {
      icon: TrendingUp,
      label: 'Daily Gain',
      value: '+$2,456',
      change: '+1.2% today',
      changePercent: 1.2,
      positive: true,
      color: 'from-green-600 to-green-500',
    },
    {
      icon: Target,
      label: 'YTD Return',
      value: '+12.4%',
      change: 'vs 10.2% benchmark',
      changePercent: 2.2,
      positive: true,
      color: 'from-cyan-600 to-cyan-500',
    },
    {
      icon: Zap,
      label: 'Risk Score',
      value: '4.2/10',
      change: 'Moderate risk',
      changePercent: -0.3,
      positive: false,
      color: 'from-yellow-600 to-yellow-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <div
            key={metric.label}
            className="relative overflow-hidden card-gradient rounded-xl p-5 border border-dark-700 group hover:border-dark-600 transition-all"
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-10 group-hover:opacity-15 transition-all`} />

            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                  <Icon size={20} className="text-white" />
                </div>
                {metric.positive ? (
                  <TrendingUp size={18} className="text-green-400" />
                ) : (
                  <TrendingDown size={18} className="text-yellow-400" />
                )}
              </div>

              <p className="text-dark-300 text-sm mb-1">{metric.label}</p>
              <p className="text-2xl font-bold mb-2">{metric.value}</p>

              <div className="flex items-center justify-between">
                <p className="text-xs text-dark-400">{metric.change}</p>
                <span
                  className={`text-xs font-semibold ${
                    metric.positive ? 'text-green-400' : 'text-yellow-400'
                  }`}
                >
                  {metric.positive ? '+' : ''}{metric.changePercent.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
