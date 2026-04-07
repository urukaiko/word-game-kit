import { randomUUID } from 'node:crypto';
import { getRandomWord, isValidWord } from './dictionaryService';
import { evaluateGuess } from '$lib/core/engine';
import type { LetterStatus } from '$lib/core/types';

interface GameSession {
  gameId: string;
  solution: string;
  lang: 'en' | 'ru';
  attempts: number;
  createdAt: number;
}

const sessions = new Map<string, GameSession>();

/**
 * Sessions expire after 24 hours to prevent memory leaks.
 */
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function cleanupExpiredSessions(): void {
  const now = Date.now();
  for (const [gameId, session] of sessions.entries()) {
    if (now - session.createdAt > SESSION_TTL_MS) {
      sessions.delete(gameId);
    }
  }
}

export async function createGameSession(lang: 'en' | 'ru'): Promise<{ gameId: string; wordLength: number }> {
  cleanupExpiredSessions();
  const gameId = randomUUID();
  const solution = await getRandomWord(lang);
  const session: GameSession = {
    gameId,
    solution,
    lang,
    attempts: 0,
    createdAt: Date.now()
  };
  sessions.set(gameId, session);
  return { gameId, wordLength: solution.length };
}

export async function submitGuess(
  gameId: string,
  word: string
): Promise<{ result: LetterStatus[] | null; gameStatus: 'playing' | 'won' | 'lost'; solution?: string; error?: string }> {
  const session = sessions.get(gameId);
  if (!session) {
    return { result: null, gameStatus: 'lost', error: 'Session expired or invalid' };
  }

  const normalizedWord = word.toUpperCase();
  const valid = await isValidWord(normalizedWord, session.lang);
  if (!valid) {
    return { result: null, gameStatus: 'playing', error: 'Not in word list' };
  }

  const result = evaluateGuess(normalizedWord, session.solution);
  session.attempts++;

  const allCorrect = result.every((r) => r === 'correct');
  const isLastAttempt = session.attempts >= 6;
  const gameStatus = allCorrect ? 'won' : isLastAttempt ? 'lost' : 'playing';

  if (gameStatus !== 'playing') {
    sessions.delete(gameId);
  }

  return { result, gameStatus, solution: gameStatus !== 'playing' ? session.solution : undefined };
}

export function getSessionGameStatus(gameId: string): 'playing' | 'won' | 'lost' | 'unknown' {
  const session = sessions.get(gameId);
  if (!session) return 'unknown';
  return 'playing';
}
