import { Request, Response } from 'express';
import { Chess } from 'chess.js';

// Sample chess puzzles database
const PUZZLES = [
  {
    id: 1,
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    solution: 'Nxe5',
    difficulty: 'beginner',
    theme: 'pin',
    description: 'Find the winning move: the knight is pinned but can still move!'
  },
  {
    id: 2,
    fen: 'r1bqkb1r/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4',
    solution: 'Bxc6',
    difficulty: 'beginner',
    theme: 'capture',
    description: 'Simple tactic: capture the undefended piece'
  },
  {
    id: 3,
    fen: '6k1/5pp1/p1p5/3p1P2/2pP1K2/1pP3PP/1P6/8 b - - 0 1',
    solution: 'd4',
    difficulty: 'intermediate',
    theme: 'pawn_break',
    description: 'Find the pawn break that opens up the position'
  },
  {
    id: 4,
    fen: 'r1bqkb1r/pp1p1ppp/2n1pn2/3P4/2BPP3/2N5/PPP2PPP/R1BQK1NR w KQkq - 1 7',
    solution: 'dxe6',
    difficulty: 'intermediate',
    theme: 'capture',
    description: 'Calculate the consequences of capturing on e6'
  }
];

export async function getPuzzles(req: Request, res: Response) {
  try {
    const { difficulty, theme, limit = 5 } = req.query;

    let filtered = PUZZLES;
    if (difficulty) {
      filtered = filtered.filter(p => p.difficulty === difficulty);
    }
    if (theme) {
      filtered = filtered.filter(p => p.theme === theme);
    }

    const selected = filtered.slice(0, Number(limit));
    res.json(selected);
  } catch (error) {
    console.error('Puzzle error:', error);
    res.status(500).json({ error: 'Failed to get puzzles' });
  }
}

export async function generateTrainingGame(req: Request, res: Response) {
  try {
    const { difficulty = 'beginner', variant = 'standard' } = req.body;

    // Start a new game
    const chess = new Chess();

    res.json({
      gameId: generateGameId(),
      fen: chess.fen(),
      difficulty,
      variant,
      moves: [],
      status: 'active'
    });
  } catch (error) {
    console.error('Training game error:', error);
    res.status(500).json({ error: 'Failed to generate training game' });
  }
}

function generateGameId(): string {
  return `game_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getSuggestedMoves(fen: string, difficulty: string): string[] {
  const chess = new Chess(fen);
  const allMoves = chess.moves({ verbose: true });

  // For beginners, suggest more obvious/better moves
  // For advanced, include tricky moves
  if (difficulty === 'beginner') {
    return allMoves.slice(0, 3).map(m => m.san);
  } else if (difficulty === 'intermediate') {
    return allMoves.slice(0, 5).map(m => m.san);
  }

  return allMoves.map(m => m.san);
}
