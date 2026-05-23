import { useMemo } from 'react'
import { Menu, Bell, Search, Settings, X, ArrowRight } from 'lucide-react'

interface SearchItem {
  id: string
  label: string
  detail: string
  tab: string
}

interface HeaderProps {
  onMenuClick: () => void
  notifications: number
  searchQuery: string
  onSearchChange: (value: string) => void
  onSearchSubmit: (query: string) => void
  searchResults: SearchItem[]
  onResultClick: (item: SearchItem) => void
}

export default function Header({
  onMenuClick,
  notifications,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  searchResults,
  onResultClick,
}: HeaderProps) {
  const hintText = useMemo(() => {
    if (searchResults.length === 0 && searchQuery.trim()) {
      return 'No matches found. Try stock symbol, API, or workflow.'
    }
    return 'Search markets, portfolios, API metrics, or AI workflow...'
  }, [searchQuery, searchResults.length])

  return (
    <header className="border-b border-dark-700 bg-dark-900/90 backdrop-blur-xl sticky top-0 z-20">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between h-auto lg:h-16 px-4 sm:px-6 py-4 lg:py-0">
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-dark-800 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          <div className="relative flex-1 min-w-0">
            <div className="flex items-center gap-3 bg-dark-900/80 border border-dark-700 rounded-2xl p-2 shadow-inner">
              <Search size={20} className="text-dark-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onSearchSubmit(searchQuery)
                  }
                }}
                placeholder={hintText}
                className="bg-transparent border-0 outline-none text-sm w-full placeholder-dark-400 text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="text-dark-400 hover:text-white p-1 rounded-full transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 mt-2 bg-dark-900/95 border border-dark-700 rounded-2xl shadow-xl max-h-72 overflow-y-auto z-30">
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onResultClick(item)}
                      className="w-full text-left px-4 py-3 hover:bg-dark-800 transition-colors flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-white truncate">{item.label}</p>
                        <p className="text-xs text-dark-400 truncate">{item.detail}</p>
                      </div>
                      <ArrowRight size={18} className="text-dark-400" />
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-dark-400">No results match your search.</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end text-xs">
            <div className="text-brand-400 font-mono">Market Open</div>
            <div className="text-dark-400">9:30 AM - 4:00 PM EST</div>
          </div>

          <button className="relative p-2 hover:bg-dark-800 rounded-lg transition-colors">
            <Bell size={20} />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full pulse-glow" />
            )}
          </button>

          <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors">
            <Settings size={20} />
          </button>

          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800 transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-brand-400 to-brand-600 flex items-center justify-center text-sm font-bold">
              CG
            </div>
            <span className="text-sm font-medium hidden sm:inline">Chirag</span>
          </button>
        </div>
      </div>
    </header>
  )
}
