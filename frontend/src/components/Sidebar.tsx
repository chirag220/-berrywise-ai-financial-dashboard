import { Home, TrendingUp, BarChart3, Zap, Rocket, Brain, Settings, HelpCircle, LogOut, X } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Sidebar({ isOpen, onClose, activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: Home },
    { id: 'stocks', label: 'Stock Market', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'api', label: 'API Monitor', icon: Zap },
    { id: 'deployment', label: 'Deployment', icon: Rocket },
    { id: 'workflow', label: 'AI Workflow', icon: Brain },
  ]

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:sticky top-0 w-full max-w-xs lg:w-72 md:w-64 h-screen bg-dark-900 border-r border-dark-700 z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="p-6 border-b border-dark-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-brand-400 to-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                <span className="font-bold text-white text-base">B</span>
              </div>
              <div>
                <div className="text-lg font-bold glow-text">Berrywise</div>
                <div className="text-xs text-dark-400">AI Financial Suite</div>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-2 rounded-lg hover:bg-dark-800 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    onClose()
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-brand-600/90 text-white shadow-[0_0_20px_rgba(34,197,94,0.18)]'
                      : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium text-sm text-left truncate">{item.label}</span>
                </button>
              )
            })}
          </div>

          <div className="px-4 pb-4">
            <div className="border-t border-dark-700 pt-4 space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-dark-300 hover:bg-dark-800 hover:text-white transition-all duration-200">
                <Settings size={20} />
                <span className="font-medium">Settings</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-dark-300 hover:bg-dark-800 hover:text-white transition-all duration-200">
                <HelpCircle size={20} />
                <span className="font-medium">Support</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-600/10 transition-all duration-200">
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
            </div>

            <div className="mt-4 rounded-3xl border border-dark-700 bg-dark-800/80 p-4 text-sm text-dark-300">
              <div className="font-semibold text-white">Pro Plan</div>
              <div className="mt-1">Upgrade available for advanced AI insights.</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
