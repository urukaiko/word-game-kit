import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getRandomWord } from '$lib/server/dictionaryService';

export const GET: RequestHandler = async ({ url }) => {
  const lang = url.searchParams.get('lang') || 'ru';
  const word = await getRandomWord(lang as 'en' | 'ru');
  return json({ word });
};
