import { useEffect, useMemo, useState } from 'react'
import { Chess, type Square } from 'chess.js'

const PIECES: Record<string, string> = {
  wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙',
  bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟\uFE0E'
}
import { usePreferences, PIECE_MODELS } from '../context/PreferencesContext'
import './ChessBoard.css'

interface ChessBoardProps {
  pgn: string
  moveIndex: number
}

const ORDER = ['k', 'q', 'r', 'b', 'n', 'p']

// Glyphes du style choisi dans Settings (ordre roi, dame, tour, fou, cavalier, pion)
function glyphFor(model: string, color: string, type: string) {
  const set = Array.from((PIECE_MODELS[model as keyof typeof PIECE_MODELS] || '').replace(/\s/g, ''))
  if (set.length === 6) return set[ORDER.indexOf(type)]
  return PIECES[color + type]
}

export default function ChessBoard({ pgn, moveIndex }: ChessBoardProps) {
  const { preferences } = usePreferences()
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null)
  const [legalMoves, setLegalMoves] = useState<string[]>([])

  // Position affichée : après le coup `moveIndex` (PGN) ou FEN directe (puzzles)
  const fen = useMemo(() => {
    const chess = new Chess()
    try {
      if (pgn && pgn.includes('/') && !pgn.includes('[')) {
        chess.load(pgn)
      } else if (pgn) {
        const full = new Chess()
        full.loadPgn(pgn)
        const history = full.history()
        for (const san of history.slice(0, moveIndex + 1)) chess.move(san)
      }
    } catch {
      /* position invalide : on garde ce qui est chargé */
    }
    return chess.fen()
  }, [pgn, moveIndex])

  useEffect(() => {
    setSelectedSquare(null)
    setLegalMoves([])
  }, [fen])

  const handleSquareClick = (square: string) => {
    const chess = new Chess(fen)
    const moves = chess.moves({ square: square as Square, verbose: true })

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
    const piece = new Chess(fen).get(square as Square)

    return (
      <div
        key={square}
        className={`square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${
          isLegalMove ? 'legal-move' : ''
        }`}
        onClick={() => handleSquareClick(square)}
      >
        {piece && (
          <span className={`piece ${piece.color === 'w' ? 'white-piece' : 'black-piece'}`}>
            {glyphFor(preferences.pieceModel, piece.color, piece.type)}
          </span>
        )}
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
