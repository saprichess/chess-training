import axios from 'axios'

const API_BASE_URL = '/api'

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

export const chessApi = {
  getGames: (username: string) =>
    client.get(`/games/${username}`),

  analyzeMove: (fen: string, move: string) =>
    client.post('/analyze', { fen, move }),

  explainMove: (move: string, context: string, fen: string, moveNumber: number) =>
    client.post('/explain-move', { move, context, fen, moveNumber }),

  getPuzzles: (difficulty?: string) =>
    client.get('/puzzles', { params: { difficulty } }),

  generateTrainingGame: (difficulty: string) =>
    client.post('/training/game', { difficulty })
}

export default client
