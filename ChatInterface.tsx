'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Send, Mic, MicOff, RotateCcw } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const QUICK_PROMPTS = [
  { emoji: '🍛', text: 'Cheapest food near me now' },
  { emoji: '🚌', text: 'Free transport on campus' },
  { emoji: '📚', text: 'Get free textbooks online' },
  { emoji: '💰', text: 'Best student side hustles' },
  { emoji: '🏠', text: 'Affordable housing near UNILAG' },
  { emoji: '🎓', text: 'How to improve my CGPA' },
  { emoji: '💳', text: 'Free banking for students' },
  { emoji: '🎯', text: 'Apply for scholarship in Nigeria' },
]

function formatMessage(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/#{3}\s(.+)/g, '<h3>$1</h3>')
    .replace(/#{2}\s(.+)/g, '<h2>$1</h2>')
    .replace(/#{1}\s(.+)/g, '<h1>$1</h1>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    .replace(/<p><\/p>/g, '')
    .replace(/•\s(.+?)(<br\/>|<\/p>|$)/g, '<li>$1</li>')
    .replace(/(<li>[^]*?<\/li>)/g, '<ul>$1</ul>')
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Omo! 👋 Welcome to **UniAgent** — your personal AI hustler for UNILAG life!\n\nI fit help you with:\n• 🍽️ **Cheap food** spots on and around campus\n• 🚌 **Free & affordable transport** options\n• 📚 **Free academic resources** for sharp result\n• 💼 **Side hustle ideas** to make extra cash\n• 🏠 **Housing tips** and campus survival\n\nAsk me anything — I'm sharp like that! 💪🇳🇬`,
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    const assistantId = (Date.now() + 1).toString()
    setMessages(prev => [...prev, {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    }])

    try {
      const apiMessages = [...messages, userMessage]
        .filter(m => m.id !== '0')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))

      // Include welcome message context
      if (apiMessages.length === 1) {
        apiMessages.unshift({ role: 'assistant', content: 'How can I help you today as a UNILAG student?' })
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Network error')
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response stream')

      const decoder = new TextDecoder()
      let fullContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        fullContent += chunk

        setMessages(prev => prev.map(m =>
          m.id === assistantId ? { ...m, content: fullContent } : m
        ))
      }

    } catch (error: any) {
      setMessages(prev => prev.map(m =>
        m.id === assistantId
          ? { ...m, content: `Sorry, something went wrong: ${error.message}\n\nMake sure GROQ_API_KEY is set in your environment variables.` }
          : m
      ))
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const toggleVoice = () => {
    if (typeof window === 'undefined') return

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Voice input not supported in this browser. Try Chrome!')
      return
    }

    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = 'en-NG'

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('')
        setInput(transcript)
      }

      recognition.onend = () => setIsListening(false)
      recognition.onerror = () => setIsListening(false)

      recognition.start()
      recognitionRef.current = recognition
      setIsListening(true)
    }
  }

  const resetChat = () => {
    setMessages([{
      id: '0',
      role: 'assistant',
      content: `Omo! 👋 Welcome back to **UniAgent**!\n\nI'm ready to help you navigate UNILAG life. What do you need today?`,
      timestamp: new Date(),
    }])
  }

  return (
    <div className="flex flex-col h-full" style={{ minHeight: 0 }}>
      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto messages-container p-4 space-y-4"
        style={{ minHeight: 0 }}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-slide flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-1"
                style={{ background: 'rgba(0,166,81,0.2)', border: '1px solid rgba(0,166,81,0.4)' }}
              >
                🤖
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'rounded-tr-sm'
                  : 'rounded-tl-sm'
              }`}
              style={message.role === 'user' ? {
                background: 'linear-gradient(135deg, #00A651, #007A3D)',
                color: '#fff',
                boxShadow: '0 4px 15px rgba(0,166,81,0.3)',
              } : {
                background: 'rgba(15,31,21,0.9)',
                border: '1px solid rgba(0,166,81,0.2)',
                color: '#E8F5EE',
              }}
            >
              {message.content ? (
                <div
                  className="chat-markdown text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                />
              ) : (
                <div className="flex items-center gap-1 py-1">
                  <div className="w-2 h-2 rounded-full typing-dot" style={{ background: '#00A651' }} />
                  <div className="w-2 h-2 rounded-full typing-dot" style={{ background: '#00A651' }} />
                  <div className="w-2 h-2 rounded-full typing-dot" style={{ background: '#00A651' }} />
                </div>
              )}
              <div className="text-xs mt-1 opacity-50">
                {message.timestamp.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs mb-2" style={{ color: '#6B8F7A' }}>Quick questions:</p>
          <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => sendMessage(prompt.text)}
                className="quick-chip flex-shrink-0 text-xs px-3 py-2 rounded-full flex items-center gap-1"
                style={{
                  background: 'rgba(0,166,81,0.1)',
                  border: '1px solid rgba(0,166,81,0.25)',
                  color: '#E8F5EE',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{prompt.emoji}</span>
                <span>{prompt.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="p-4 pt-2" style={{ borderTop: '1px solid rgba(0,166,81,0.15)' }}>
        <div
          className="flex items-end gap-2 rounded-2xl p-2"
          style={{
            background: 'rgba(15,31,21,0.8)',
            border: '1px solid rgba(0,166,81,0.25)',
          }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about food, transport, studies, hustle..."
            rows={1}
            className="flex-1 bg-transparent text-sm resize-none chat-input px-2 py-1"
            style={{
              color: '#E8F5EE',
              maxHeight: '120px',
              minHeight: '36px',
              outline: 'none',
              border: 'none',
              fontFamily: 'var(--font-body)',
            }}
            onInput={e => {
              const target = e.target as HTMLTextAreaElement
              target.style.height = 'auto'
              target.style.height = Math.min(target.scrollHeight, 120) + 'px'
            }}
          />
          <div className="flex gap-1 flex-shrink-0">
            <button
              onClick={toggleVoice}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: isListening ? 'rgba(255,80,80,0.2)' : 'rgba(0,166,81,0.1)',
                border: `1px solid ${isListening ? 'rgba(255,80,80,0.4)' : 'rgba(0,166,81,0.3)'}`,
                color: isListening ? '#FF6B6B' : '#00A651',
              }}
              title="Voice input"
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: input.trim() && !isLoading
                  ? 'linear-gradient(135deg, #00A651, #007A3D)'
                  : 'rgba(0,166,81,0.1)',
                border: '1px solid rgba(0,166,81,0.3)',
                color: input.trim() && !isLoading ? '#fff' : '#6B8F7A',
                boxShadow: input.trim() && !isLoading ? '0 4px 15px rgba(0,166,81,0.3)' : 'none',
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2 px-1">
          <p className="text-xs" style={{ color: '#6B8F7A' }}>
            Powered by Groq LLaMA 3.3 · Built for UNILAG 🇳🇬
          </p>
          <button
            onClick={resetChat}
            className="text-xs flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: '#6B8F7A' }}
          >
            <RotateCcw size={10} />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
