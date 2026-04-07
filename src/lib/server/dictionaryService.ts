import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { DATA_DIR } from '$lib/config';

interface LoadedDictionaries {
  solutions: { en: string[]; ru: string[] };
  validWords: { en: Set<string>; ru: Set<string> };
}

async function loadDictionaries(): Promise<LoadedDictionaries> {
  const dataDir = resolve(DATA_DIR);
  const result: LoadedDictionaries = {
    solutions: { en: [], ru: [] },
    validWords: { en: new Set(), ru: new Set() }
  };

  for (const lang of ['en', 'ru'] as const) {
    const solutionsPath = resolve(dataDir, `solutions-${lang}.json`);
    const dictionaryPath = resolve(dataDir, `dictionary-${lang}.json`);

    const [solutionsRaw, dictionaryRaw] = await Promise.all([
      readFile(solutionsPath, 'utf-8'),
      readFile(dictionaryPath, 'utf-8')
    ]);

    const solutions = JSON.parse(solutionsRaw) as string[];
    const words = JSON.parse(dictionaryRaw) as string[];

    result.solutions[lang] = solutions;
    result.validWords[lang] = new Set(words.map((w) => w.toUpperCase()));
  }

  return result;
}

let dictionaries: LoadedDictionaries | null = null;

async function getDictionaries(): Promise<LoadedDictionaries> {
  if (!dictionaries) {
    dictionaries = await loadDictionaries();
  }
  return dictionaries;
}

export async function getRandomWord(lang: 'en' | 'ru'): Promise<string> {
  const dicts = await getDictionaries();
  const solutions = dicts.solutions[lang];
  const index = Math.floor(Math.random() * solutions.length);
  return solutions[index];
}

export async function isValidWord(word: string, lang: 'en' | 'ru'): Promise<boolean> {
  const dicts = await getDictionaries();
  return dicts.validWords[lang].has(word.toUpperCase());
}
