import { useEffect, useState } from 'react'
import { Chess } from 'chess.js'
import './ChessBoard.css'

interface ChessBoardProps {
  pgn: string
  moveIndex: number
}

export default function ChessBoard({ pgn, moveIndex }: ChessBoardProps) {
  const [fen, setFen] = useState('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null)
  const [legalMoves, setLegalMoves] = useState<string[]>([])

  useEffect(() => {
    const chess = new Chess()
    if (pgn) {
      chess.loadPgn(pgn)
    }
    setFen(chess.fen())
  }, [pgn, moveIndex])

  const handleSquareClick = (square: string) => {
    const chess = new Chess(fen)
    const moves = chess.moves({ square, verbose: true })

    if (moves.length > 0) {
      setSelectedSquare(square)
      setLegalMoves(moves.map(m => m.to))
    } else {
      setSelectedSquare(null)
      setLegalMoves([])
    }
  }

  const renderSquare = (file: number, rank: number) => {
    const square = String.fromCharCode(97 + file) + (8 - rank)
    const isLight = (file + rank) % 2 === 0
    const isSelected = selectedSquare === square
    const isLegalMove = legalMoves.includes(square)

    return (
      <div
        key={square}
        className={`square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${
          isLegalMove ? 'legal-move' : ''
        }`}
        onClick={() => handleSquareClick(square)}
      >
        {isLegalMove && <div className="legal-dot" />}
      </div>
    )
  }

  return (
    <div className="chessboard-container">
      <div className="chessboard">
        {Array.from({ length: 8 }).map((_, rank) =>
          Array.from({ length: 8 }).map((_, file) => renderSquare(file, rank))
        )}
      </div>
      <div className="board-labels">
        <div className="file-labels">
          {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(f => (
            <div key={f} className="label">{f}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
