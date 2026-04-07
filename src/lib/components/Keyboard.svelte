<script lang="ts">
    import { derived } from 'svelte/store';
    import { createEventDispatcher } from 'svelte';
    import type { LetterStatus } from '$lib/core/types';
    import { gameStore } from '$lib/stores/gameStore';

    const dispatch = createEventDispatcher();

    const layouts = {
        en: [
            ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
            ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
            ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BS_KEY']
        ],
        ru: [
            ['Й', 'Ц', 'У', 'К', 'Е', 'Н', 'Г', 'Ш', 'Щ', 'З', 'Х', 'Ъ'],
            ['Ф', 'Ы', 'В', 'А', 'П', 'Р', 'О', 'Л', 'Д', 'Ж', 'Э'],
            ['ENTER', 'Я', 'Ч', 'С', 'М', 'И', 'Т', 'Ь', 'Б', 'Ю', 'BS_KEY']
        ]
    };

    const letterStates = derived(gameStore, ($game) => {
        const states: Record<string, LetterStatus> = {};
        $game.board.forEach((row) => {
            row.forEach((cell) => {
                if (!cell.letter) return;
                const current = states[cell.letter];
                if (cell.status === 'correct') {
                    states[cell.letter] = 'correct';
                } else if (cell.status === 'present' && current !== 'correct') {
                    states[cell.letter] = 'present';
                } else if (cell.status === 'absent' && !current) {
                    states[cell.letter] = 'absent';
                }
            });
        });
        return states;
    });

    async function handleKey(key: string) {
        if (key === 'BS_KEY') {
            gameStore.removeLetter();
        } else if (key === 'ENTER') {
            const result = await gameStore.submitGuess();
            if (result?.error) {
                dispatch('invalidword');
            }
        } else {
            gameStore.addLetter(key);
        }
    }
</script>

<div class="flex flex-col items-center gap-1.5 w-full px-2 pb-2">
    {#each layouts[$gameStore.lang] as row}
        <div class="flex gap-1 w-full">
            {#each row as key}
                <button
                    on:click={() => handleKey(key)}
                    class="
                        rounded-md text-white font-bold select-none
                        transition-colors duration-300
                        h-14 min-w-0
                        {key === 'ENTER' || key === 'BS_KEY'
                            ? 'flex items-center justify-center flex-[1.5] bg-gray-600 text-sm'
                            : 'flex-1 text-lg sm:text-xl ' + (
                                $letterStates[key] === 'correct'
                                    ? 'bg-green-500'
                                    : $letterStates[key] === 'present'
                                      ? 'bg-yellow-500'
                                      : $letterStates[key] === 'absent'
                                        ? 'bg-gray-800'
                                        : 'bg-gray-500'
                            )}
                    "
                >
                    {#if key === 'BS_KEY'}
                        <div class="i-carbon-arrow-left w-6 h-6 mx-auto"></div>
                    {:else if key === 'ENTER'}
                        ENTER
                    {:else}
                        {key}
                    {/if}
                </button>
            {/each}
        </div>
    {/each}
</div>
