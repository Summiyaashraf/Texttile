'use client'
import { useState } from 'react'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{from:'user'|'bot', text:string}[]>([])

  function send(msg: string) {
    setMessages(prev => [...prev, {from:'user', text:msg}])
    // canned "AI" reply to impress the client for demo
    setTimeout(() => {
      setMessages(prev => [...prev, {from:'bot', text:'Thank you! We can supply this product in required quantities. Please share desired FOB/EXW port and quantity.'}])
    }, 700)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-6 bottom-6 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg z-50"
        aria-label="Chat"
      >
        Chat
      </button>

      {open && (
        <div className="fixed right-6 bottom-20 w-80 bg-white rounded-lg shadow-lg z-50 flex flex-col">
          <div className="p-3 border-b flex justify-between items-center">
            <div className="text-blue-800 font-semibold">Live Chat (Demo)</div>
            <button onClick={() => setOpen(false)} className="text-sm text-gray-500">Close</button>
          </div>

          <div className="p-3 flex-1 overflow-y-auto space-y-2" style={{minHeight:120, maxHeight:260}}>
            {messages.length === 0 && <div className="text-sm text-gray-500">Hi! Ask about product grades, quantities or shipment.</div>}
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'user' ? 'text-right' : ''}>
                <div className={`inline-block px-3 py-2 rounded ${m.from === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t">
            <ChatInput onSend={(t) => { if (t.trim()) send(t); }} />
          </div>
        </div>
      )}
    </>
  )
}

function ChatInput({ onSend }: { onSend: (t:string) => void }) {
  const [v, setV] = useState('')
  return (
    <div className="flex gap-2">
      <input value={v} onChange={(e)=>setV(e.target.value)} className="text-gray-600 flex-1 border rounded px-3 py-2" placeholder="Type your question..." />
      <button onClick={() => { onSend(v); setV('') }} className="px-3 py-2 bg-blue-600 text-white rounded">Send</button>
    </div>
  )
}
