import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sounds } from '../utils/sounds'
import './Home.css'

interface HomeProps {
  username: string | null
  onUsernameSet: (username: string) => void
}

export default function Home({ username, onUsernameSet }: HomeProps) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setLoading(true)
    setError('')
    sounds.playClick()

    try {
      // Verify username exists on Chess.com
      const response = await fetch(`/api/games/${input.trim()}`)
      if (!response.ok) throw new Error('Username not found on Chess.com')

      sounds.playSuccess()
      localStorage.setItem('chessUsername', input.trim())
      onUsernameSet(input.trim())
      setTimeout(() => navigate('/review'), 300)
    } catch (err) {
      sounds.playError()
      setError('Could not find user on Chess.com. Please check the username.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home">
      <div className="home-container">
        <div className="hero">
          <h1>♞ Chess Trainer</h1>
          <p>Improve your chess with AI-powered analysis and training</p>
        </div>

        {!username ? (
          <div className="login-section">
            <div className="card">
              <h2>Connect Your Chess.com Account</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Enter your Chess.com username"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  className="input"
                />
                <button type="submit" disabled={loading} className="btn btn-primary">
                  {loading ? 'Connecting...' : 'Connect'}
                </button>
              </form>
              {error && <p className="error">{error}</p>}
            </div>
          </div>
        ) : (
          <div className="features">
            <h2>Welcome back, {username}!</h2>
            <div className="feature-grid">
              <div className="feature-card">
                <h3>📊 Review Games</h3>
                <p>Analyze your past games with AI commentary on every move</p>
              </div>
              <div className="feature-card">
                <h3>⚔️ Training</h3>
                <p>Train against bots of varying difficulty levels</p>
              </div>
              <div className="feature-card">
                <h3>🧩 Puzzles</h3>
                <p>Solve tactical puzzles to improve your tactical vision</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
