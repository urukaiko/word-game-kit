import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { submitGuess } from '$lib/server/gameSession';

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.gameId !== 'string' || typeof body.word !== 'string') {
    return json({ error: 'Missing gameId or word' }, { status: 400 });
  }

  const result = await submitGuess(body.gameId, body.word);
  return json(result);
};
