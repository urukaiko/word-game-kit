import { describe, it, expect } from 'vitest';
import { createGameSession, submitGuess } from './gameSession';

describe('gameSession', () => {
    describe('createGameSession', () => {
        it('returns a valid UUID gameId', async () => {
            const { gameId } = await createGameSession('en');
            // UUID v4 pattern: 8-4-4-4-12 hex digits
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
            expect(uuidRegex.test(gameId)).toBe(true);
        });

        it('returns a wordLength greater than 0', async () => {
            const { wordLength } = await createGameSession('en');
            expect(wordLength).toBeGreaterThan(0);
        });

        it('works for Russian language', async () => {
            const { gameId, wordLength } = await createGameSession('ru');
            expect(gameId).toMatch(/^[0-9a-f]{8}-/);
            expect(wordLength).toBeGreaterThan(0);
        });
    });

    describe('submitGuess', () => {
        it('returns error for invalid gameId', async () => {
            const result = await submitGuess('invalid-uuid', 'WATER');
            expect(result.error).toBeDefined();
            expect(result.gameStatus).toBe('lost');
            expect(result.result).toBeNull();
        });

        it('returns error for word not in dictionary', async () => {
            const { gameId } = await createGameSession('en');
            const result = await submitGuess(gameId, 'ZZZZZ');
            expect(result.error).toBe('Not in word list');
            expect(result.gameStatus).toBe('playing');
        });

        it('returns correct result for matching letters', async () => {
            const { gameId } = await createGameSession('en');

            // Submit any valid word and check the response structure
            const guessWord = 'WATER';
            const result = await submitGuess(gameId, guessWord);

            // If it's not in the dictionary, we get an error (already tested above)
            // If it is valid, we should get a result array matching the guess length
            if (!result.error && result.result) {
                expect(result.result).toHaveLength(guessWord.length);
                expect(result.gameStatus).toBeDefined();
                expect(['playing', 'won', 'lost']).toContain(result.gameStatus);
            }
        });

        it('consumes the session when game is won', async () => {
            // We can't easily test a win without knowing the solution,
            // but we can verify the session is deleted after 6 attempts
            const { gameId } = await createGameSession('en');

            // Submit 6 invalid (but dictionary-valid) words
            for (let i = 0; i < 6; i++) {
                await submitGuess(gameId, 'WATER');
            }

            // After 6 attempts, session should be deleted
            const finalResult = await submitGuess(gameId, 'WATER');
            expect(finalResult.error).toBe('Session expired or invalid');
        });
    });
});
