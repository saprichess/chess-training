import { useState, useEffect } from 'react'
import ChessBoard from '../components/ChessBoard'
import { sounds } from '../utils/sounds'
import './Puzzles.css'

interface Puzzle {
  id: number
  fen: string
  solution: string
  difficulty: string
  theme: string
  description: string
}

export default function Puzzles() {
  const [puzzles, setPuzzles] = useState<Puzzle[]>([])
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null)
  const [solved, setSolved] = useState(false)
  const [userSolution, setUserSolution] = useState('')
  const [loading, setLoading] = useState(false)
  const [difficulty, setDifficulty] = useState('')

  useEffect(() => {
    fetchPuzzles()
  }, [difficulty])

  const fetchPuzzles = async () => {
    try {
      setLoading(true)
      const url = `/api/puzzles${difficulty ? `?difficulty=${difficulty}` : ''}`
      const response = await fetch(url)
      const data = await response.json()
      setPuzzles(data)
      if (data.length > 0) {
        setCurrentPuzzle(data[0])
        setSolved(false)
        setUserSolution('')
      }
    } catch (error) {
      console.error('Failed to fetch puzzles:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitSolution = () => {
    if (currentPuzzle && userSolution.trim().toUpperCase() === currentPuzzle.solution.toUpperCase()) {
      sounds.playSuccess()
      sounds.playDing()
      setSolved(true)
    } else {
      sounds.playError()
      setUserSolution('')
    }
  }

  const handleNextPuzzle = () => {
    sounds.playNavigate()
    const nextIndex = puzzles.indexOf(currentPuzzle!) + 1
    if (nextIndex < puzzles.length) {
      setCurrentPuzzle(puzzles[nextIndex])
      setSolved(false)
      setUserSolution('')
    }
  }

  const handleDifficultyFilter = (level: string) => {
    sounds.playClick()
    setDifficulty(level)
  }

  return (
    <div className="puzzles">
      <h1>🧩 Chess Puzzles</h1>

      <div className="puzzles-container">
        <div className="puzzle-controls">
          <h2>Filter by Difficulty</h2>
          <div className="difficulty-filter">
            {['', 'beginner', 'intermediate', 'advanced'].map(level => (
              <button
                key={level}
                className={`filter-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => handleDifficultyFilter(level)}
              >
                {level || 'All'}
              </button>
            ))}
          </div>
        </div>

        {currentPuzzle && (
          <div className="puzzle-view">
            <div className="puzzle-info">
              <h2>{currentPuzzle.description}</h2>
              <div className="puzzle-meta">
                <span className="difficulty">{currentPuzzle.difficulty}</span>
                <span className="theme">{currentPuzzle.theme}</span>
              </div>
            </div>

            <ChessBoard pgn={currentPuzzle.fen} moveIndex={0} />

            <div className="puzzle-solution">
              <h3>Find the best move:</h3>
              <div className="solution-input">
                <input
                  type="text"
                  placeholder="e.g., Nxe5 or Qh5+"
                  value={userSolution}
                  onChange={(e) => setUserSolution(e.target.value)}
                  disabled={solved}
                  onKeyPress={(e) => e.key === 'Enter' && !solved && handleSubmitSolution()}
                />
                {!solved && (
                  <button onClick={handleSubmitSolution} className="btn btn-primary">
                    Submit
                  </button>
                )}
              </div>

              {solved && (
                <div className="solution-correct">
                  <p>✓ Correct! The best move is <strong>{currentPuzzle.solution}</strong></p>
                  <button onClick={handleNextPuzzle} className="btn btn-primary">
                    Next Puzzle →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
