import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createGameSession } from '$lib/server/gameSession';

export const POST: RequestHandler = async ({ url }) => {
  const lang = url.searchParams.get('lang') || 'ru';
  const normalizedLang = (lang === 'en' ? 'en' : 'ru') as const;

  const { gameId, wordLength } = await createGameSession(normalizedLang);

  return json({ gameId, wordLength });
};

export const GET: RequestHandler = POST;
