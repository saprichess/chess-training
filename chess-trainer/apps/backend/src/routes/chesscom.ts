import axios from 'axios';
import { Request, Response } from 'express';

const CHESS_COM_API = 'https://api.chess.com/pub';

export async function getChessComGames(req: Request, res: Response) {
  try {
    const { username } = req.params;
    const { month } = req.query;

    let url = `${CHESS_COM_API}/player/${username}/games`;
    if (month) {
      url += `/archives`;
    }

    const response = await axios.get(url);

    if (month) {
      // Get specific month
      const archiveUrl = response.data.archives[0];
      const gamesResponse = await axios.get(archiveUrl);
      return res.json(gamesResponse.data.games);
    }

    // Get current month games
    const gamesResponse = await axios.get(`${url}/current`);
    res.json(gamesResponse.data.games);
  } catch (error) {
    console.error('Chess.com API error:', error);
    res.status(500).json({ error: 'Failed to fetch games from Chess.com' });
  }
}

export async function getPlayerStats(username: string) {
  try {
    const response = await axios.get(`${CHESS_COM_API}/player/${username}`);
    return response.data;
  } catch (error) {
    console.error('Failed to get player stats:', error);
    return null;
  }
}
