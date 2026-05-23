import { useState, useMemo, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import DashboardGrid from './components/DashboardGrid'
import AIAssistant from './components/AIAssistant'
import { generateMockData } from './utils/mockData'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [dashboardData, setDashboardData] = useState(generateMockData())
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [notifications, _setNotifications] = useState(3)
  const [marketData, setMarketData] = useState<any>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchMarketData = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/market/data`)
      if (!res.ok) return
      const data = await res.json()
      setMarketData(data)
      setLastUpdated(new Date())
      // Merge live market data into dashboard state
      setDashboardData((prev: any) => ({
        ...prev,
        stocks: data.stocks ?? prev.stocks,
        indices: data.indices ?? [],
        marketUpdatedAt: data.updatedAt,
        isLive: !data.source,
      }))
    } catch {
      // Backend not running — stay on mock data silently
    }
  }, [])

  useEffect(() => {
    fetchMarketData()
    const interval = setInterval(fetchMarketData, 60_000) // refresh every 60s (respect rate limits)
    return () => clearInterval(interval)
  }, [fetchMarketData])

  // Fallback mock refresh for non-market data (metrics that don't need live data)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!marketData) setDashboardData(generateMockData())
    }, 5000)
    return () => clearInterval(interval)
  }, [marketData])

  const searchItems = useMemo(() => {
    const stocks = dashboardData.stocks ?? []
    return [
      { id: 'overview', label: 'Dashboard Overview', detail: 'Summary of portfolio performance', tab: 'overview' },
      { id: 'stocks', label: 'Stock Market', detail: 'Live market prices and trends', tab: 'stocks' },
      { id: 'analytics', label: 'Analytics', detail: 'Investment analytics and comparisons', tab: 'analytics' },
      { id: 'api', label: 'API Monitor', detail: 'Live API health and latency metrics', tab: 'api' },
      { id: 'deployment', label: 'Deployment', detail: 'Deployment status and release history', tab: 'deployment' },
      { id: 'workflow', label: 'AI Workflow', detail: 'AI-backed investment workflow status', tab: 'workflow' },
      ...stocks.map((stock: any) => ({
        id: `stock-${stock.symbol}`,
        label: stock.symbol,
        detail: `$${stock.price?.toFixed(2)} (${stock.change >= 0 ? '+' : ''}${stock.change?.toFixed(2)}%)`,
        tab: 'stocks',
      })),
    ]
  }, [dashboardData])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return searchItems.filter(
      (item) => item.label.toLowerCase().includes(q) || item.detail.toLowerCase().includes(q)
    )
  }, [searchItems, searchQuery])

  const handleSearchSubmit = (query: string) => {
    if (!query.trim()) return
    const result =
      searchItems.find((i) => i.label.toLowerCase() === query.trim().toLowerCase()) ?? searchResults[0]
    if (result) setActiveTab(result.tab)
    else setActiveTab('overview')
  }

  return (
    <div className="flex min-h-screen bg-dark-950 text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col min-h-0">
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          notifications={notifications}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          searchResults={searchResults}
          onResultClick={(item: any) => { setActiveTab(item.tab); setSearchQuery(item.label) }}
        />

        <main className="flex-1 min-h-0 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 pb-24">
            {lastUpdated && (
              <div className="mb-4 flex items-center gap-2 text-xs text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
                Live market data · last updated {lastUpdated.toLocaleTimeString()}
              </div>
            )}
            <DashboardGrid data={dashboardData} activeTab={activeTab} />
          </div>
        </main>
      </div>

      <AIAssistant />
    </div>
  )
}
