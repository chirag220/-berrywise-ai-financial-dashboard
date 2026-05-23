import { Rocket, CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface DeploymentTrackerProps {
  data: any
}

export default function DeploymentTracker({ data: _data }: DeploymentTrackerProps) {
  const deployments = [
    {
      id: 1,
      name: 'Production v2.4.1',
      status: 'deployed',
      time: '2 hours ago',
      version: '2.4.1',
      changes: 28,
      health: 99.8,
    },
    {
      id: 2,
      name: 'Staging v2.5.0-beta',
      status: 'in-progress',
      time: 'Running...',
      version: '2.5.0-beta',
      changes: 45,
      health: 98.5,
    },
    {
      id: 3,
      name: 'Rollback v2.3.8',
      status: 'failed',
      time: '1 day ago',
      version: '2.3.8',
      changes: 12,
      health: 85.2,
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'deployed':
        return <CheckCircle className="text-green-400" size={20} />
      case 'in-progress':
        return <Clock className="text-brand-400 animate-spin" size={20} />
      case 'failed':
        return <AlertCircle className="text-red-400" size={20} />
      default:
        return null
    }
  }

  return (
    <div className="card-gradient rounded-2xl p-6 border border-dark-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Rocket size={24} className="text-brand-400" />
          Deployment Tracking
        </h3>
        <button className="text-xs px-3 py-1 bg-brand-600 hover:bg-brand-700 rounded transition-colors">
          New Deploy
        </button>
      </div>

      <div className="space-y-4">
        {deployments.map((deployment, _idx) => (
          <div
            key={deployment.id}
            className={`p-4 rounded-lg border ${
              deployment.status === 'failed'
                ? 'bg-red-500/10 border-red-500/20'
                : deployment.status === 'in-progress'
                ? 'bg-brand-500/10 border-brand-500/20'
                : 'bg-dark-800/50 border-dark-700'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                {getStatusIcon(deployment.status)}
                <div>
                  <p className="font-semibold">{deployment.name}</p>
                  <p className="text-xs text-dark-400">{deployment.time}</p>
                </div>
              </div>
              <span className="text-xs px-2 py-1 bg-dark-800 rounded font-mono">
                v{deployment.version}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <p className="text-dark-400 mb-1">Changes</p>
                <p className="font-semibold">{deployment.changes}</p>
              </div>
              <div>
                <p className="text-dark-400 mb-1">Health</p>
                <p className={`font-semibold ${deployment.health >= 99 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {deployment.health}%
                </p>
              </div>
              <div>
                <p className="text-dark-400 mb-1">Status</p>
                <p className="font-semibold capitalize">{deployment.status}</p>
              </div>
            </div>

            {/* Progress bar for in-progress */}
            {deployment.status === 'in-progress' && (
              <div className="mt-3 w-full bg-dark-700 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-brand-400 to-brand-600 h-full w-3/4 animate-pulse"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-dark-800/50 rounded-lg">
        <p className="text-sm font-medium mb-2">Deployment Timeline</p>
        <div className="space-y-2">
          <div className="flex text-xs">
            <span className="text-dark-400 w-20">Last 24h:</span>
            <span>3 deployments • 0 failed</span>
          </div>
          <div className="flex text-xs">
            <span className="text-dark-400 w-20">This week:</span>
            <span>12 deployments • 1 failed</span>
          </div>
        </div>
      </div>
    </div>
  )
}
