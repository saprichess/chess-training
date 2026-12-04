import express from 'express';
import cors from 'cors';
import { getChessComGames } from './routes/chesscom.js';
import { analyzeMove, getMoveExplanation } from './routes/analysis.js';
import { getPuzzles, generateTrainingGame } from './routes/training.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Chess.com endpoints
app.get('/api/games/:username', getChessComGames);

// Analysis endpoints
app.post('/api/analyze', analyzeMove);
app.post('/api/explain-move', getMoveExplanation);

// Training endpoints
app.get('/api/puzzles', getPuzzles);
app.post('/api/training/game', generateTrainingGame);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
