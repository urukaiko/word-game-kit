import { writable } from 'svelte/store';
import { APP_NAME } from '$lib/config';
import type { ICell, IGameState, GameStatus, LetterStatus, Language } from '$lib/core/types';
import { saveState } from '$lib/adapters/storage';

const STORAGE_KEY = 'wordle_game_state';

function createEmptyBoard(rows: number, cols: number): ICell[][] {
    return Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({ letter: '', status: 'empty' as const }))
    );
}

function loadSavedState(): Partial<IGameState> | null {
    try {
        if (typeof window === 'undefined') return null;
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        // Only restore if game is still in progress and has a gameId
        if (!parsed.gameId || parsed.gameStatus === 'won' || parsed.gameStatus === 'lost') return null;
        return parsed;
    } catch {
        return null;
    }
}

function resolveLanguage(saved: Partial<IGameState> | null): Language {
    try {
        if (saved?.lang) return saved.lang;
        const m = document.cookie.match(/lang=(en|ru)/);
        if (m) return m[1];
    } catch { /* ignore */ }
    return 'ru';
}

function createDefaultState(lang: Language): IGameState {
    return {
        solution: '',
        board: createEmptyBoard(6, 5),
        currentRow: 0,
        currentCol: 0,
        gameStatus: 'idle' as GameStatus,
        maxAttempts: 6,
        wordLength: 5,
        lang,
        gameId: ''
    };
}

function createGameStore() {
    const saved = loadSavedState();
    const lang = resolveLanguage(saved);
    const { subscribe, set, update } = writable<IGameState>(
        (saved as IGameState) || createDefaultState(lang)
    );

    let state = (saved as IGameState) || createDefaultState(lang);
    subscribe((v) => {
        state = v;
        if (v.gameStatus !== 'idle' && v.gameId) {
            saveState(STORAGE_KEY, v);
        }
        if (typeof window !== 'undefined') {
            const secure = typeof location !== 'undefined' && location.protocol === 'https:';
            document.cookie = `lang=${v.lang};path=/;max-age=31536000;SameSite=Lax${secure ? ';Secure' : ''}`;
        }
    });

    const initGame = async (lang?: Language) => {
        const currentLang = lang ?? state.lang;
        try {
            const res = await fetch(`/api/game/new?lang=${currentLang}`);
            if (!res.ok) return;
            const data = await res.json();
            const wordLength = data.wordLength as number;
            const board = createEmptyBoard(6, wordLength);
            set({
                solution: '',
                board,
                currentRow: 0,
                currentCol: 0,
                gameStatus: 'playing',
                maxAttempts: 6,
                wordLength,
                lang: currentLang,
                gameId: data.gameId as string
            });
        } catch {
            // Fallback: idle state
            set(createDefaultState(currentLang));
        }
    };

    const setLanguage = (lang: Language) => {
        update((st) => ({ ...st, lang }));
        initGame(lang);
    };

    const addLetter = (letter: string) => {
        update((st) => {
            if (st.currentCol >= st.wordLength || st.gameStatus !== 'playing') {
                return st;
            }

            const board = st.board.map((row, rIdx) =>
                rIdx === st.currentRow
                    ? row.map((cell, cIdx) =>
                          cIdx === st.currentCol
                              ? { letter: letter.toUpperCase(), status: 'tbd' as const }
                              : cell
                      )
                    : row
            );

            return { ...st, board, currentCol: st.currentCol + 1 };
        });
    };

    const removeLetter = () => {
        update((st) => {
            if (st.currentCol <= 0) {
                return st;
            }

            const newCol = st.currentCol - 1;
            const board = st.board.map((row, rIdx) =>
                rIdx === st.currentRow
                    ? row.map((cell, cIdx) =>
                          cIdx === newCol
                              ? { letter: '', status: 'empty' as const }
                              : cell
                      )
                    : row
            );

            return { ...st, board, currentCol: newCol };
        });
    };

    const submitGuess = async (): Promise<{ error: string | null }> => {
        if (state.currentCol !== state.wordLength || !state.gameId) {
            return { error: null };
        }

        const guess = state.board[state.currentRow]
            .map((cell) => cell.letter)
            .join('');

        try {
            const res = await fetch('/api/game/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ gameId: state.gameId, word: guess })
            });

            if (!res.ok) {
                return { error: 'Server error' };
            }

            const data = await res.json();

            if (data.error) {
                return { error: data.error };
            }

            if (!data.result) {
                return { error: null };
            }

            update((st) => {
                const board = st.board.map((row, rIdx) =>
                    rIdx === st.currentRow
                        ? row.map((cell, cIdx) => ({
                              ...cell,
                              status: data.result[cIdx] as LetterStatus
                          }))
                        : row
                );

                const gameStatus = data.gameStatus as GameStatus;

                return {
                    ...st,
                    board,
                    currentRow: gameStatus === 'playing' ? st.currentRow + 1 : st.currentRow,
                    currentCol: 0,
                    gameStatus,
                    solution: data.solution || st.solution
                };
            });
        } catch {
            return { error: 'Network error' };
        }

        return { error: null };
    };

    const shareResults = (): boolean => {
        const emojiMap: Record<string, string> = {
            correct: '🟩',
            present: '🟨',
            absent: '⬛'
        };

        const attempts = state.gameStatus === 'won' ? state.currentRow + 1 : (state.gameStatus === 'lost' ? 'X' : state.currentRow);
        const header = `${APP_NAME} (${state.lang?.toUpperCase()}) ${attempts}/${state.maxAttempts}`;
        const rows = state.board
            .slice(0, state.gameStatus === 'lost' ? state.maxAttempts : state.currentRow)
            .map((row) => row.map((cell) => emojiMap[cell.status] ?? '⬛').join(''));

        const text = header + '\n' + rows.join('\n');

        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(() => {});
            return true;
        }
        return false;
    };

    return { subscribe, initGame, addLetter, removeLetter, submitGuess, setLanguage, set, update, shareResults };
}

export const gameStore = createGameStore();
