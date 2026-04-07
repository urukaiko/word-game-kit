import type { LetterStatus } from './types';

export function evaluateGuess(guess: string, solution: string): LetterStatus[] {
    const result: LetterStatus[] = Array(guess.length).fill('absent');
    const solutionLetters: (string | null)[] = solution.split('');

    // Pass 1: Greens (correct position)
    for (let i = 0; i < guess.length; i++) {
        if (guess[i] === solution[i]) {
            result[i] = 'correct';
            solutionLetters[i] = null;
        }
    }

    // Pass 2: Yellows (wrong position but in solution)
    for (let i = 0; i < guess.length; i++) {
        if (result[i] === 'correct') continue;

        const idx = solutionLetters.indexOf(guess[i]);
        if (idx !== -1) {
            result[i] = 'present';
            solutionLetters[idx] = null;
        }
    }

    return result;
}
