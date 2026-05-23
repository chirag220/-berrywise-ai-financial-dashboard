import { useState } from 'react'
import StockMarketWidget from './widgets/StockMarketWidget'
import PortfolioOverview from './widgets/PortfolioOverview'
import RealTimeChart from './widgets/RealTimeChart'
import APIMonitor from './widgets/APIMonitor'
import DeploymentTracker from './widgets/DeploymentTracker'
import InvestmentAnalytics from './widgets/InvestmentAnalytics'
import AIWorkflow from './widgets/AIWorkflow'
import DeveloperMetrics from './widgets/DeveloperMetrics'
import MarketHeatmap from './widgets/MarketHeatmap'
import FinancialMetrics from './widgets/FinancialMetrics'
import ExportModal from './ExportModal'

interface DashboardGridProps {
  data: any
  activeTab: string
}

export default function DashboardGrid({ data, activeTab }: DashboardGridProps) {
  const [showExport, setShowExport] = useState(false)

  return (
    <div className="space-y-6">
      <ExportModal isOpen={showExport} onClose={() => setShowExport(false)} data={data} />

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="relative lg:col-span-3 card-gradient rounded-2xl p-8 border border-dark-700 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600/10 via-transparent to-transparent" />
          <div className="relative z-10">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              Welcome back, <span className="glow-text">Chirag</span>
            </h1>
            <p className="text-dark-300 mb-6">
              Your portfolio is up <span className="text-green-400 font-semibold">12.4%</span> this month.
              Make smarter decisions with AI-powered insights.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-brand-600 hover:bg-brand-700 rounded-lg font-medium transition-colors">
                View Analytics
              </button>
              <button
                onClick={() => setShowExport(true)}
                className="px-6 py-2 border border-brand-600 hover:bg-brand-600/10 rounded-lg font-medium transition-colors"
              >
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <FinancialMetrics data={data} />

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PortfolioOverview data={data} />
            <StockMarketWidget data={data} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RealTimeChart data={data} />
            </div>
            <MarketHeatmap data={data} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InvestmentAnalytics data={data} />
            <APIMonitor data={data} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DeploymentTracker data={data} />
            <DeveloperMetrics data={data} />
          </div>
          <AIWorkflow data={data} />
        </>
      )}

      {activeTab === 'stocks' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StockMarketWidget data={data} />
          <RealTimeChart data={data} />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 gap-6">
          <InvestmentAnalytics data={data} />
          <MarketHeatmap data={data} />
        </div>
      )}

      {activeTab === 'api' && <APIMonitor data={data} />}
      {activeTab === 'deployment' && <DeploymentTracker data={data} />}
      {activeTab === 'workflow' && <AIWorkflow data={data} />}
    </div>
  )
}
