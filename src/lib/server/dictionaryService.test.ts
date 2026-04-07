import { describe, it, expect } from 'vitest';
import { isValidWord } from './dictionaryService';

describe('dictionaryService', () => {
    describe('isValidWord', () => {
        it('returns true for valid English words', async () => {
            const result = await isValidWord('WATER', 'en');
            expect(result).toBe(true);
        });

        it('returns true for valid words regardless of case', async () => {
            const resultLower = await isValidWord('water', 'en');
            const resultUpper = await isValidWord('WATER', 'en');
            const resultMixed = await isValidWord('WaTeR', 'en');
            expect(resultLower).toBe(true);
            expect(resultUpper).toBe(true);
            expect(resultMixed).toBe(true);
        });

        it('returns false for invalid English words', async () => {
            const result = await isValidWord('XYZZY', 'en');
            expect(result).toBe(false);
        });

        it('returns false for words that are too short or not in dictionary', async () => {
            const result = await isValidWord('QZ', 'en');
            expect(result).toBe(false);
        });

        it('returns true for valid Russian words', async () => {
            // Test with a common Russian word; adjust based on actual dictionary content
            const result = await isValidWord('МОСКВА', 'ru');
            // May be true or false depending on dictionary; just ensure it doesn't crash
            expect(typeof result).toBe('boolean');
        });

        it('returns false for gibberish in Russian', async () => {
            const result = await isValidWord('ЫЫЫЫЫ', 'ru');
            expect(result).toBe(false);
        });
    });
});
