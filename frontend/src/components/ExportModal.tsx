import { useState } from 'react'
import { X, Download, FileSpreadsheet, CheckCircle } from 'lucide-react'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  data: any
}

export default function ExportModal({ isOpen, onClose, data }: ExportModalProps) {
  const [name, setName] = useState('Chirag')
  const [exporting, setExporting] = useState(false)
  const [done, setDone] = useState(false)

  if (!isOpen) return null

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-IN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-')
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).replace(/:/g, '-')
  const filename = `${name.trim() || 'User'}_Berrywise_Report_${dateStr}_${timeStr}.csv`

  const handleExport = async () => {
    setExporting(true)

    // Build CSV content
    const rows: string[] = []
    rows.push(`Berrywise Financial Report`)
    rows.push(`Generated for: ${name.trim() || 'User'}`)
    rows.push(`Date: ${now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`)
    rows.push(`Time: ${now.toLocaleTimeString()}`)
    rows.push(``)
    rows.push(`--- PORTFOLIO SUMMARY ---`)
    rows.push(`Total Value,$${(data?.portfolio?.totalValue ?? 487234).toLocaleString()}`)
    rows.push(`Gain/Loss,$${(data?.portfolio?.gainLoss ?? 52890).toLocaleString()}`)
    rows.push(`YTD Return,${data?.portfolio?.percentChange ?? 12.4}%`)
    rows.push(`Daily Change,$${(data?.portfolio?.dayChange ?? 2456).toLocaleString()}`)
    rows.push(``)
    rows.push(`--- STOCK HOLDINGS ---`)
    rows.push(`Symbol,Price,Change %`)
    const stocks = data?.stocks ?? []
    for (const s of stocks) {
      rows.push(`${s.symbol},$${s.price?.toFixed(2) ?? 0},${s.change >= 0 ? '+' : ''}${s.change?.toFixed(2) ?? 0}%`)
    }
    rows.push(``)
    rows.push(`--- API METRICS ---`)
    rows.push(`Uptime,${data?.apiMetrics?.uptime ?? 99.98}%`)
    rows.push(`Latency,${data?.apiMetrics?.latency ?? 45}ms`)
    rows.push(`Success Rate,${data?.apiMetrics?.successRate ?? 99.91}%`)
    rows.push(`Total Requests,${(data?.apiMetrics?.totalRequests ?? 54800).toLocaleString()}`)

    const csv = rows.join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    setTimeout(() => {
      setExporting(false)
      setDone(true)
      setTimeout(() => {
        setDone(false)
        onClose()
      }, 1800)
    }, 800)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md mx-4 bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl p-6 animate-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center">
              <FileSpreadsheet size={20} className="text-brand-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Export Report</h2>
              <p className="text-xs text-dark-400">Download your portfolio as CSV</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-dark-800 rounded-lg transition-colors text-dark-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center gap-3 py-6">
            <CheckCircle size={48} className="text-green-400" />
            <p className="text-white font-semibold text-lg">Report Downloaded!</p>
            <p className="text-dark-400 text-sm text-center break-all">{filename}</p>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-dark-300 mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-dark-800 border border-dark-700 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-brand-500 transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div className="bg-dark-800/60 border border-dark-700 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between text-dark-400">
                  <span>Date</span>
                  <span className="text-white">{now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex justify-between text-dark-400">
                  <span>Time</span>
                  <span className="text-white">{now.toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between text-dark-400">
                  <span>Filename</span>
                  <span className="text-white text-xs text-right max-w-[60%] break-all">{filename}</span>
                </div>
              </div>

              <div className="bg-brand-600/10 border border-brand-600/30 rounded-xl p-3 text-xs text-brand-300">
                📊 Includes: Portfolio summary, stock holdings, and API metrics
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-dark-700 text-dark-300 hover:text-white hover:border-dark-600 rounded-xl text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                disabled={exporting}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-60 text-white rounded-xl text-sm font-medium transition-colors"
              >
                {exporting ? (
                  <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                ) : (
                  <Download size={16} />
                )}
                {exporting ? 'Exporting…' : 'Confirm & Download'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
