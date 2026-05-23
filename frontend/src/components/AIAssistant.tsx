import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  loading?: boolean
}

interface HistoryItem {
  role: 'user' | 'assistant'
  content: string
}

const QUICK_REPLIES = [
  'Portfolio advice',
  'Check API health',
  'Rebalancing suggestion',
  'Market outlook',
  'Risk analysis',
]

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hello! I'm Berrywise AI, powered by Llama 3.3 70B (Free). Ask me anything about your portfolio, market trends, or risk analysis.", sender: 'ai' },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMsg: Message = { id: Date.now().toString(), text: trimmed, sender: 'user' }
    const loadingMsg: Message = { id: 'loading', text: '', sender: 'ai', loading: true }

    setMessages((prev) => [...prev, userMsg, loadingMsg])
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history }),
      })

      const data = await res.json()
      const aiText = data.message || 'Sorry, I could not process that.'

      setHistory((prev) => [
        ...prev,
        { role: 'user', content: trimmed },
        { role: 'assistant', content: aiText },
      ])

      setMessages((prev) =>
        prev
          .filter((m) => m.id !== 'loading')
          .concat({ id: (Date.now() + 1).toString(), text: aiText, sender: 'ai' })
      )
    } catch {
      setMessages((prev) =>
        prev
          .filter((m) => m.id !== 'loading')
          .concat({
            id: (Date.now() + 1).toString(),
            text: 'Unable to reach the AI service. Make sure the backend is running on port 3001.',
            sender: 'ai',
          })
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-full max-w-[420px] card-gradient rounded-3xl border border-dark-700 shadow-2xl z-50 flex flex-col h-[620px] animate-in slide-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-dark-700">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <div className="text-xs uppercase text-dark-400 tracking-[0.2em]">Llama 3.3 powered (Free)</div>
                <div className="text-lg font-semibold">Berrywise AI</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl hover:bg-dark-800 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {/* Quick replies */}
            <div className="grid grid-cols-2 gap-2">
              {QUICK_REPLIES.map((r) => (
                <button
                  key={r}
                  onClick={() => sendMessage(r)}
                  disabled={isLoading}
                  className="rounded-2xl border border-dark-700 bg-dark-800/90 px-3 py-2 text-xs text-white hover:border-brand-500 hover:bg-dark-700 transition-colors disabled:opacity-50"
                >
                  {r}
                </button>
              ))}
            </div>

            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.loading ? (
                  <div className="bg-dark-900 border border-dark-700 rounded-3xl px-4 py-3 flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin text-brand-400" />
                    <span className="text-sm text-dark-400">Thinking…</span>
                  </div>
                ) : (
                  <div
                    className={`max-w-[84%] rounded-3xl px-4 py-3 text-sm shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-brand-600 text-white'
                        : 'bg-dark-900 border border-dark-700 text-dark-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-dark-700">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask about your portfolio…"
                disabled={isLoading}
                className="flex-1 rounded-2xl border border-dark-700 bg-dark-900/90 px-4 py-3 text-sm text-white outline-none focus:border-brand-500 transition-colors disabled:opacity-50"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={isLoading || !input.trim()}
                className="rounded-2xl bg-brand-600 px-4 py-3 text-white hover:bg-brand-500 transition-colors disabled:opacity-50"
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 shadow-xl shadow-brand-500/30 flex items-center justify-center z-40 hover:scale-[1.02] transition-transform"
      >
        <MessageCircle size={26} className="text-white" />
      </button>
    </>
  )
}
