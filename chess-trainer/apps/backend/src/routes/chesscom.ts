import axios from 'axios';
import { Request, Response } from 'express';

const CHESS_COM_API = 'https://api.chess.com/pub';
const http = axios.create({ headers: { 'User-Agent': 'ChessTrainer/1.0 (https://railway.com)' }, timeout: 10000 });

export async function getChessComGames(req: Request, res: Response) {
  try {
    const { username } = req.params;
    const { month } = req.query;

    const archives = await http.get(`${CHESS_COM_API}/player/${username}/games/archives`);
    const list: string[] = archives.data.archives || [];
    if (list.length === 0) return res.json([]);

    // month=YYYY/MM picks a month, otherwise the most recent one
    const archiveUrl = (typeof month === 'string' && list.find((u) => u.endsWith(month))) || list[list.length - 1];
    const gamesResponse = await http.get(archiveUrl);
    return res.json(gamesResponse.data.games);
  } catch (error) {
    console.error('Chess.com API error:', error);
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return res.status(404).json({ error: 'User not found on Chess.com' });
    }
    res.status(500).json({ error: 'Failed to fetch games from Chess.com' });
  }
}

export async function getPlayerStats(username: string) {
  try {
    const response = await http.get(`${CHESS_COM_API}/player/${username}`);
    return response.data;
  } catch (error) {
    console.error('Failed to get player stats:', error);
    return null;
  }
}
