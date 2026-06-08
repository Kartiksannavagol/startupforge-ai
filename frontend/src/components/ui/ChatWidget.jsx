import { useState } from 'react'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')

  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: '👋 Hi! I’m your AI Co-Founder.',
    },
  ])

  function sendMessage() {
    if (!input.trim()) return

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: input },
      {
        role: 'ai',
        text:
          'AI responses can be connected later using OpenAI API.',
      },
    ])

    setInput('')
  }

  return (
    <>
      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: 92,
            right: 24,
            width: 320,
            maxWidth: 'calc(100vw - 30px)',
            borderRadius: 20,
            background: '#0E1117',
            border: '1px solid rgba(255,255,255,.11)',
            zIndex: 200,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: 16,
              maxHeight: 320,
              overflowY: 'auto',
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  background:
                    msg.role === 'user'
                      ? 'rgba(124,111,255,.18)'
                      : 'rgba(255,255,255,.05)',
                  borderRadius: 12,
                  padding: '13px 15px',
                  fontSize: 13.5,
                  color: '#fff',
                  marginBottom: 12,
                }}
              >
                {msg.text}
              </div>
            ))}

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendMessage()
              }}
              placeholder="Ask me anything..."
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: 11,
                background: 'rgba(255,255,255,.05)',
                border:
                  '1px solid rgba(255,255,255,.1)',
                fontSize: 13.5,
                color: '#fff',
                outline: 'none',
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                marginTop: 12,
                width: '100%',
                padding: '12px',
                borderRadius: 11,
                background:
                  'linear-gradient(135deg,#7C6FFF,#9b5cf6)',
                color: '#fff',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Send Message
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 16,
          background:
            'linear-gradient(135deg,#7C6FFF,#a78bfa)',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
          zIndex: 200,
        }}
      >
        💬
      </button>
    </>
  )
}