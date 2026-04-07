import { describe, it, expect } from 'vitest';
import { evaluateGuess } from './engine';

describe('evaluateGuess', () => {
    it('returns all correct for exact match', () => {
        const result = evaluateGuess('WATER', 'WATER');
        expect(result).toEqual(['correct', 'correct', 'correct', 'correct', 'correct']);
    });

    it('returns all absent for no matching letters', () => {
        const result = evaluateGuess('GHOUL', 'WATER');
        expect(result).toEqual(['absent', 'absent', 'absent', 'absent', 'absent']);
    });

    it('handles duplicate letters: EERIE vs LEVEL', () => {
        const result = evaluateGuess('EERIE', 'LEVEL');
        expect(result).toEqual(['present', 'correct', 'absent', 'absent', 'absent']);
    });

    it('handles SKIFF vs SHIFT', () => {
        const result = evaluateGuess('SKIFF', 'SHIFT');
        expect(result).toEqual(['correct', 'absent', 'correct', 'correct', 'absent']);
    });

    it('returns correct length for any input', () => {
        expect(evaluateGuess('AB', 'CD')).toHaveLength(2);
        expect(evaluateGuess('ABCDEF', 'GHIJKL')).toHaveLength(6);
    });

    it('handles single-letter words', () => {
        expect(evaluateGuess('A', 'A')).toEqual(['correct']);
        expect(evaluateGuess('A', 'B')).toEqual(['absent']);
    });

    it('handles partial matches: one green, one yellow', () => {
        // TRACE vs CRANE:
        // T at 0: not in CRANE -> absent
        // R at 1: in CRANE[0] -> present
        // A at 2: correct (CRANE[2]=A)
        // C at 3: in CRANE[0], but R already consumed that slot -> present? 
        //   Actually: CRANE has C at 0. R consumed index 0? No.
        //   Pass 1 (greens): A[2]=A -> correct, E[4]=E -> correct
        //   Remaining solution: C R _ N _
        //   Pass 2 (yellows): T not in CR_N -> absent
        //     R in solution[1] -> present, consume R
        //     C in solution[0] -> present, consume C
        // Result: absent, present, correct, present, correct
        // But the algorithm does pass 1 first, then pass 2 in order.
        // Let me trace: guess=TRACE, solution=CRANE
        // Pass 1: T!=C, R!=R? R==R! -> result[1]='correct', solutionLetters=['C',null,'A','N','E']
        //   A==A -> result[2]='correct', solutionLetters=['C',null,null,'N','E']
        //   C!=N, E==E -> result[4]='correct', solutionLetters=['C',null,null,'N',null]
        // Pass 2: T not in [C,null,null,N,null] -> absent
        //   result[1] is 'correct', skip
        //   result[2] is 'correct', skip
        //   C in solutionLetters at index 0 -> present, solutionLetters=[null,null,null,N,null]
        //   result[4] is 'correct', skip
        // Final: [absent, correct, correct, present, correct]
        const result = evaluateGuess('TRACE', 'CRANE');
        expect(result).toEqual(['absent', 'correct', 'correct', 'present', 'correct']);
    });

    it('handles all yellow (same letters, wrong positions)', () => {
        // STOP vs POST: S present, T present, O present, P present
        const result = evaluateGuess('STOP', 'POST');
        expect(result).toEqual(['present', 'present', 'present', 'present']);
    });

    it('does not over-count letters when guess has more than solution', () => {
        // BOOKS vs BOOTY: B correct, O correct, O correct, K absent, S absent
        // BOOTY has two O's, BOOKS has two O's -> both present/correct
        const result = evaluateGuess('BOOKS', 'BOOTY');
        expect(result).toEqual(['correct', 'correct', 'correct', 'absent', 'absent']);
    });

    it('handles case where solution has fewer of a letter than guess', () => {
        // ADDLE vs ADDRESS (5 letters): we use 5-letter solutions
        // TEST: AABBB vs AACCC -> A correct, A correct, B absent, B absent, B absent
        const result = evaluateGuess('AABBB', 'AACCC');
        expect(result).toEqual(['correct', 'correct', 'absent', 'absent', 'absent']);
    });

    it('returns absent for letters only in wrong positions when all instances consumed', () => {
        // MEETS vs SWEET:
        // Pass 1: M!=S, E!=W, E==E(correct), T!=E, S!=T
        //   solutionLetters after pass1: ['S','W','E',null,null] (E at 2 consumed, T at 3 not matched)
        //   Wait: MEETS[2]=E vs SWEET[2]=E -> correct. solutionLetters = ['S','W',null,'E','T']
        //   MEETS[3]=T vs SWEET[3]=E -> not equal
        //   MEETS[4]=S vs SWEET[4]=T -> not equal
        // Pass 2: M not in [S,W,null,E,T] -> absent
        //   E(1) in [S,W,null,E,T] at index 1 -> wait, W is at 1. E is at 3. -> present, solutionLetters=[S,W,null,null,T]
        //   result[2] is correct, skip
        //   T in [S,W,null,null,T] at 4 -> present, solutionLetters=[S,W,null,null,null]
        //   S in [S,W,null,null,null] at 0 -> present, solutionLetters=[null,W,null,null,null]
        // Final: [absent, present, correct, present, present]
        const result = evaluateGuess('MEETS', 'SWEET');
        expect(result).toEqual(['absent', 'present', 'correct', 'present', 'present']);
    });
});
