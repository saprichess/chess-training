import { useState } from 'react'
import { sounds } from '../utils/sounds'
import './MoveRating.css'

interface MoveRatingProps {
  moveNumber: number
  move: string
}

export default function MoveRating({ moveNumber, move }: MoveRatingProps) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (rating === 0) return
    sounds.playSuccess()
    setSubmitted(true)
  }

  const labels = ['', '😱 Blunder', '😞 Mistake', '😕 Weak', '😐 OK', '🙂 Good', '😊 Great', '😄 Excellent', '🤩 Brilliant', '🔥 Fantastic', '👏 Perfect']

  return (
    <div className="move-rating">
      <h3>Coup #{moveNumber}: <span className="move-notation">{move}</span></h3>

      {!submitted ? (
        <>
          <div className="rating-section">
            <label>Comment évalues-tu ce coup ?</label>
            <div className="stars">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
                <button
                  key={star}
                  className={`star ${rating >= star ? 'active' : ''}`}
                  onClick={() => setRating(star)}
                >
                  ⭐
                </button>
              ))}
            </div>
            {rating > 0 && <p className="rating-label">{labels[rating]}</p>}
          </div>

          <div className="feedback-section">
            <label>Comment t'améliorer ?</label>
            <textarea
              placeholder="Ex: Aurait dû jouer Nxe5 pour attaquer le fou..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              maxLength={200}
            />
            <p className="char-count">{feedback.length}/200</p>
          </div>

          <button
            className="btn-save-rating"
            disabled={rating === 0}
            onClick={handleSubmit}
          >
            Enregistrer l'avis
          </button>
        </>
      ) : (
        <div className="rating-saved">
          <p>✅ Avis enregistré pour le coup {move}</p>
          <p className="saved-rating">Note: {rating}/10 - {labels[rating]}</p>
          {feedback && <p className="saved-feedback">Conseil: {feedback}</p>}
          <button className="btn-next" onClick={() => {
            sounds.playClick()
            setRating(0)
            setFeedback('')
            setSubmitted(false)
          }}>
            Coup suivant →
          </button>
        </div>
      )}
    </div>
  )
}
