import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, Send } from 'lucide-react'
import { askAI, detectSpecialty, getReply, isEmergency, suggestions } from '../../lib/chatbot'

const greeting = {
  id: 0,
  from: 'bot',
  text: 'Hi! I am your virtual health assistant. Tell me how you are feeling and I will point you to the right doctor.',
}

export default function ChatBot({ bookPath = '/book', className = '' }) {
  const [messages, setMessages] = useState([greeting])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef(null)
  const nextId = useRef(1)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const send = async (raw) => {
    const text = raw.trim()
    if (!text || typing) return
    const userMsg = { id: nextId.current++, from: 'user', text }
    const history = [...messages.filter((m) => m.id !== greeting.id), userMsg]
      .slice(-10)
      .map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text }))

    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)

    let reply
    if (isEmergency(text)) {
      reply = getReply(text)
    } else {
      try {
        const data = await askAI(history)
        reply = { text: data.reply, specialty: detectSpecialty(text) }
      } catch {
        reply = getReply(text)
      }
    }
    setMessages((m) => [...m, { id: nextId.current++, from: 'bot', ...reply }])
    setTyping(false)
  }

  return (
    <div className={`flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 shadow-sm ${className}`}>
      <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-5 py-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-white">
          <Bot size={18} />
        </span>
        <div>
          <p className="text-sm font-semibold">Health Assistant</p>
          <p className="text-xs text-slate-500">General guidance only, not a diagnosis</p>
        </div>
      </div>

      <div ref={listRef} className="h-80 space-y-3 overflow-y-auto p-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                m.from === 'user' ? 'rounded-br-sm bg-blue-700 text-white' : 'rounded-bl-sm bg-blue-100 text-slate-800'
              }`}
            >
              <p>{m.text}</p>
              {m.specialty && (
                <Link to={bookPath} className="mt-2 inline-block rounded-lg bg-white px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50">
                  Book with a {m.specialty}
                </Link>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-blue-100 px-4 py-2.5 text-sm text-slate-500">Typing…</div>
          </div>
        )}
      </div>

      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {suggestions.map((s) => (
            <button key={s} onClick={() => send(s)} className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs text-blue-700 hover:bg-blue-50">
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="m-3 flex items-center gap-2 rounded-2xl bg-white p-2 pl-4 shadow-sm"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write your message"
          aria-label="Write your message"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <button aria-label="Send" disabled={!input.trim() || typing} className="grid h-9 w-9 place-items-center rounded-xl text-blue-600 hover:bg-blue-50 disabled:opacity-40">
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
