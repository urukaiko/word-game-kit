export type LetterStatus = 'correct' | 'present' | 'absent' | 'empty' | 'tbd';

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export type Language = 'en' | 'ru';

export interface ICell {
    letter: string;
    status: LetterStatus;
}

export interface IGameState {
    solution: string;
    gameId: string;
    board: ICell[][];
    currentRow: number;
    currentCol: number;
    gameStatus: GameStatus;
    maxAttempts: number;
    wordLength: number;
    lang: Language;
}

export interface IWordProvider {
    isValidWord(word: string, lang: Language): Promise<boolean>;
    getDailyWord(lang: Language): Promise<string>;
    getRandomWord(lang: Language): Promise<string>;
}
