import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isValidWord } from '$lib/server/dictionaryService';

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.word !== 'string') {
    return json({ error: 'Missing or invalid "word" field' }, { status: 400 });
  }

  const lang = body.lang === 'en' ? 'en' : 'ru';
  const valid = await isValidWord(body.word, lang);

  return json({ valid });
};
