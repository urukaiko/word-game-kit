import type { IWordProvider, Language } from './types';

export class ApiWordProvider implements IWordProvider {
    async getRandomWord(lang: Language): Promise<string> {
        try {
            const res = await fetch(`/api/word?lang=${lang}`);
            if (!res.ok) return '';
            const data = await res.json();
            return data.word as string;
        } catch {
            return '';
        }
    }

    async getDailyWord(lang: Language): Promise<string> {
        return this.getRandomWord(lang);
    }

    async isValidWord(word: string, lang: Language): Promise<boolean> {
        try {
            const res = await fetch('/api/validate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ word, lang })
            });
            if (!res.ok) return false;
            const data = await res.json();
            return data.valid as boolean;
        } catch {
            return false;
        }
    }
}
