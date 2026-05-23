import { Brain, CheckCircle, Clock, Zap } from 'lucide-react'

interface AIWorkflowProps {
  data: any
}

export default function AIWorkflow({ data: _data }: AIWorkflowProps) {
  const workflows = [
    {
      id: 1,
      title: 'Portfolio Rebalancing',
      description: 'AI analysis suggests rebalancing tech allocation',
      status: 'completed',
      progress: 100,
      tasks: 5,
      completedTasks: 5,
    },
    {
      id: 2,
      title: 'Risk Assessment',
      description: 'Analyzing market volatility impact on portfolio',
      status: 'in-progress',
      progress: 67,
      tasks: 9,
      completedTasks: 6,
    },
    {
      id: 3,
      title: 'Opportunity Detection',
      description: 'Identifying undervalued tech stocks',
      status: 'queued',
      progress: 0,
      tasks: 12,
      completedTasks: 0,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'in-progress':
        return 'bg-brand-500/20 text-brand-400 border-brand-500/30'
      case 'queued':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      default:
        return 'bg-dark-800 text-dark-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={18} />
      case 'in-progress':
        return <Zap size={18} className="animate-pulse" />
      case 'queued':
        return <Clock size={18} />
      default:
        return null
    }
  }

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Brain size={24} className="text-brand-400" />
          AI-First Workflow
        </h3>
        <span className="text-xs px-3 py-1 bg-brand-600/20 text-brand-400 rounded-full">
          Powered by Berrywise AI
        </span>
      </div>

      <div className="space-y-4">
        {workflows.map((workflow) => (
          <div
            key={workflow.id}
            className={`p-4 rounded-lg border transition-all ${getStatusColor(workflow.status)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="mt-1">{getStatusIcon(workflow.status)}</div>
                <div className="flex-1">
                  <h4 className="font-semibold">{workflow.title}</h4>
                  <p className="text-xs opacity-80 mt-1">{workflow.description}</p>
                </div>
              </div>
              <span className="text-xs font-mono">
                {workflow.completedTasks}/{workflow.tasks}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-dark-900/50 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  workflow.status === 'completed'
                    ? 'bg-green-400'
                    : workflow.status === 'in-progress'
                    ? 'bg-gradient-to-r from-brand-400 to-brand-600'
                    : 'bg-dark-600'
                }`}
                style={{ width: `${workflow.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <div className="mt-6 p-4 border border-brand-600/30 bg-brand-600/10 rounded-lg">
        <div className="flex items-start gap-3">
          <Brain size={20} className="text-brand-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm text-brand-300">AI Recommendation</p>
            <p className="text-xs text-dark-200 mt-2">
              Based on current market conditions and your risk profile, the AI recommends reducing exposure to volatile tech stocks and increasing allocation to dividend-yielding ETFs for better risk-adjusted returns.
            </p>
            <div className="flex gap-2 mt-3">
              <button className="text-xs px-3 py-1 bg-brand-600 hover:bg-brand-700 rounded transition-colors">
                Apply
              </button>
              <button className="text-xs px-3 py-1 border border-brand-600 hover:bg-brand-600/10 rounded transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
