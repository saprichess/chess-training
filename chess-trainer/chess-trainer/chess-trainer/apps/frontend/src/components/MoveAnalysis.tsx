import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { sounds } from '../utils/sounds'
import './MoveAnalysis.css'

interface MoveAnalysisProps {
  move: string
  fen: string
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function MoveAnalysis({ move, fen }: MoveAnalysisProps) {
  const [analysis, setAnalysis] = useState<any>(null)
  const [chat, setChat] = useState<Message[]>([])
  const [userInput, setUserInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatLoading, setChatLoading] = useState(false)

  const analyzeCurrentMove = async () => {
    if (!move || loading) return

    try {
      setLoading(true)
      sounds.playClick()
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fen, move })
      })
      const data = await response.json()
      setAnalysis(data)
      sounds.playSuccess()
    } catch (error) {
      console.error('Analysis error:', error)
      sounds.playError()
    } finally {
      setLoading(false)
    }
  }

  const askAboutMove = async () => {
    if (!userInput.trim()) return

    sounds.playClick()
    const newMessage = { role: 'user' as const, content: userInput }
    setChat(prev => [...prev, newMessage])
    setUserInput('')
    setChatLoading(true)

    try {
      const response = await fetch('/api/explain-move', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          move,
          context: userInput,
          fen,
          moveNumber: chat.length / 2
        })
      })
      const data = await response.json()
      setChat(prev => [...prev, { role: 'assistant', content: data.explanation }])
      sounds.playDing()
    } catch (error) {
      console.error('Chat error:', error)
      setChat(prev => [...prev, { role: 'assistant', content: 'Failed to get response. Please try again.' }])
      sounds.playError()
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <div className="move-analysis">
      <div className="analysis-header">
        <h3>Move Analysis: {move}</h3>
        <button onClick={analyzeCurrentMove} disabled={loading} className="btn-analyze">
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {analysis && (
        <div className="analysis-result">
          <div className={`quality ${analysis.quality}`}>
            {analysis.quality.toUpperCase()}
          </div>
          <p>Evaluation: <strong>{analysis.evaluation > 0 ? '+' : ''}{analysis.evaluation.toFixed(2)}</strong></p>
        </div>
      )}

      <div className="ai-chat">
        <div className="chat-header">
          <MessageCircle size={20} />
          <h4>Ask Coach AI</h4>
        </div>

        <div className="messages">
          {chat.length === 0 ? (
            <p className="empty-chat">Ask me anything about this move...</p>
          ) : (
            chat.map((msg, i) => (
              <div key={i} className={`message ${msg.role}`}>
                <div className="message-content">{msg.content}</div>
              </div>
            ))
          )}
          {chatLoading && <div className="message assistant loading">Thinking...</div>}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Why did I play this move? Is it good?"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !chatLoading && askAboutMove()}
            disabled={chatLoading}
          />
          <button
            onClick={askAboutMove}
            disabled={chatLoading || !userInput.trim()}
            className="btn-send"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
