import { useState, useEffect } from 'react'
import ChessBoard from '../components/ChessBoard'
import { sounds } from '../utils/sounds'
import './Training.css'

interface Game {
  gameId: string
  fen: string
  difficulty: string
  variant: string
  moves: string[]
  status: string
}

export default function Training() {
  const [game, setGame] = useState<Game | null>(null)
  const [difficulty, setDifficulty] = useState('beginner')
  const [loading, setLoading] = useState(false)

  const handleDifficultyChange = (level: string) => {
    sounds.playClick()
    setDifficulty(level)
  }

  const startGame = async () => {
    try {
      setLoading(true)
      sounds.playNavigate()
      const response = await fetch('/api/training/game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty, variant: 'standard' })
      })
      const data = await response.json()
      setGame(data)
      sounds.playSuccess()
    } catch (error) {
      console.error('Failed to start game:', error)
      sounds.playError()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="training">
      <h1>⚔️ Training</h1>

      <div className="training-container">
        <div className="difficulty-selector">
          <h2>Select Difficulty</h2>
          <div className="difficulty-options">
            {['beginner', 'intermediate', 'advanced'].map(level => (
              <button
                key={level}
                className={`difficulty-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => handleDifficultyChange(level)}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
          <button
            className="btn btn-primary start-btn"
            onClick={startGame}
            disabled={loading}
          >
            {loading ? 'Starting...' : 'Start Training Game'}
          </button>
        </div>

        {game && (
          <div className="game-board-container">
            <ChessBoard pgn={''} moveIndex={0} />
            <div className="game-info">
              <h3>Difficulty: {game.difficulty}</h3>
              <p>Play against the bot and learn from its feedback!</p>
              <div className="moves-made">
                <p>Moves: {game.moves.length}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
