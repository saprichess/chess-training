import { Request, Response } from 'express';
import { Chess } from 'chess.js';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function analyzeMove(req: Request, res: Response) {
  try {
    const { fen, move } = req.body;

    const chess = new Chess(fen);
    const legalMoves = chess.moves({ verbose: true });

    // Find if the move is legal
    const moveObj = legalMoves.find(m =>
      m.san === move || `${m.from}${m.to}` === move.toLowerCase()
    );

    if (!moveObj) {
      return res.status(400).json({ error: 'Illegal move' });
    }

    // Simple evaluation: check if move leads to better position
    const originalEval = evaluatePosition(chess);
    chess.move(moveObj);
    const afterEval = evaluatePosition(chess);

    const evaluation = afterEval - originalEval;
    const moveQuality = getMovQuality(evaluation);

    res.json({
      move: moveObj.san,
      legal: true,
      evaluation,
      quality: moveQuality,
      fen: chess.fen()
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze move' });
  }
}

export async function getMoveExplanation(req: Request, res: Response) {
  try {
    const { move, context, fen, moveNumber } = req.body;

    const prompt = `You are a chess coach analyzing a move in a chess game.

Move played: ${move}
Position (FEN): ${fen}
Context: ${context}
Move number: ${moveNumber}

Provide a clear, concise explanation (2-3 sentences) of:
1. Why this move was played
2. What the player achieved with it
3. If it was a good move and why/why not

Keep it educational but encouraging.`;

    const message = await client.messages.create({
      model: 'claude-opus-4-1-20250805',
      max_tokens: 300,
      messages: [{ role: 'user', content: prompt }]
    });

    const explanation = message.content[0].type === 'text' ? message.content[0].text : '';

    res.json({
      move,
      explanation,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Explanation error:', error);
    res.status(500).json({ error: 'Failed to get explanation' });
  }
}

function evaluatePosition(chess: Chess): number {
  // Simple material count evaluation
  const board = chess.board();
  const values: { [key: string]: number } = {
    p: 1, n: 3, b: 3, r: 5, q: 9, k: 0
  };

  let evaluation = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const piece = board[i][j];
      if (piece) {
        const value = values[piece.type] || 0;
        evaluation += piece.color === 'w' ? value : -value;
      }
    }
  }
  return evaluation;
}

function getMovQuality(evaluation: number): string {
  if (evaluation > 2) return 'excellent';
  if (evaluation > 0.5) return 'good';
  if (evaluation > -0.5) return 'neutral';
  if (evaluation > -2) return 'mistake';
  return 'blunder';
}
