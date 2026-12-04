import { useState, useEffect } from 'react'
import { Chess } from 'chess.js'
import ChessBoard from '../components/ChessBoard'
import MoveAnalysis from '../components/MoveAnalysis'
import MoveRating from '../components/MoveRating'
import { sounds } from '../utils/sounds'
import './GameReview.css'

interface GameReviewProps {
  username: string | null
}

interface Game {
  url: string
  pgn: string
  time_control: string
  end_time: number
  rated: boolean
  white: { username: string; rating: number }
  black: { username: string; rating: number }
  result: string
}

export default function GameReview({ username }: GameReviewProps) {
  const [games, setGames] = useState<Game[]>([])
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [chess] = useState(() => new Chess())
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [enableRatings, setEnableRatings] = useState(false)

  useEffect(() => {
    if (username) {
      fetchGames()
    }
  }, [username])

  const fetchGames = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/games/${username}`)
      if (!response.ok) throw new Error('Failed to fetch games')
      const data = await response.json()
      setGames(data)
      if (data.length > 0) setSelectedGame(data[0])
    } catch (err) {
      setError('Failed to load games from Chess.com')
    } finally {
      setLoading(false)
    }
  }

  const getMoves = () => {
    if (!selectedGame) return []
    const tempChess = new Chess()
    const pgnMoves = selectedGame.pgn.split(' ').filter(m => !m.includes('.') && m && !['1-0', '0-1', '1/2-1/2'].includes(m))
    return pgnMoves
  }

  const moves = getMoves()
  const currentMove = moves[currentMoveIndex]

  const handlePreviousMove = () => {
    if (currentMoveIndex > 0) setCurrentMoveIndex(currentMoveIndex - 1)
  }

  const handleNextMove = () => {
    if (currentMoveIndex < moves.length - 1) setCurrentMoveIndex(currentMoveIndex + 1)
  }

  return (
    <div className="game-review">
      <h1>Game Review</h1>

      <div className="review-container">
        <div className="games-list">
          <h2>Your Games</h2>
          {loading ? (
            <p>Loading games...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <div className="games">
              {games.map((game, index) => (
                <div
                  key={index}
                  className={`game-item ${selectedGame === game ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedGame(game)
                    setCurrentMoveIndex(0)
                  }}
                >
                  <div className="game-header">
                    <span className="result">{game.result}</span>
                    <span className="time">{game.time_control}</span>
                  </div>
                  <div className="players">
                    <span className="white">{game.white.username} ({game.white.rating})</span>
                    <span>vs</span>
                    <span className="black">{game.black.username} ({game.black.rating})</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedGame && (
          <div className="review-board">
            <ChessBoard pgn={selectedGame.pgn} moveIndex={currentMoveIndex} />

            <div className="controls">
              <button onClick={handlePreviousMove} disabled={currentMoveIndex === 0}>
                ← Previous
              </button>
              <span className="move-counter">Move {currentMoveIndex + 1} of {moves.length}</span>
              <button onClick={handleNextMove} disabled={currentMoveIndex === moves.length - 1}>
                Next →
              </button>
            </div>

            <div className="rating-toggle">
              <label>
                <input
                  type="checkbox"
                  checked={enableRatings}
                  onChange={(e) => {
                    sounds.playClick()
                    setEnableRatings(e.target.checked)
                  }}
                />
                ⭐ Évaluer les coups
              </label>
            </div>

            {currentMove && enableRatings && <MoveRating moveNumber={currentMoveIndex + 1} move={currentMove} />}
            {currentMove && !enableRatings && <MoveAnalysis move={currentMove} fen={chess.fen()} />}
          </div>
        )}
      </div>
    </div>
  )
}
