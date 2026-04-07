<script lang="ts">
    import { onMount } from 'svelte';
    import { APP_NAME } from '$lib/config';
    import Board from '$lib/components/Board.svelte';
    import Keyboard from '$lib/components/Keyboard.svelte';
    import EndGameWindow from '$lib/components/EndGameWindow.svelte';
    import Header from '$lib/components/Header.svelte';
    import { gameStore } from '$lib/stores/gameStore';

    let shake = false;
    let mounted = false;

    $: tileWidth = Math.min(62, 500 / ($gameStore.wordLength || 5));
    $: boardWidth = ($gameStore.wordLength || 5) * (tileWidth + 4);
    $: fontSize = tileWidth * 0.55;

    onMount(() => {
        mounted = true;
        // Only init if no game is in progress
        if (!$gameStore.gameId || $gameStore.gameStatus === 'idle') {
            gameStore.initGame($gameStore.lang);
        }
    });

    async function handleKeydown(event: KeyboardEvent) {
        if ($gameStore.gameStatus === 'won' || $gameStore.gameStatus === 'lost') {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                gameStore.initGame($gameStore.lang);
                return;
            }
            return;
        }

        if (event.key === 'Enter') {
            event.preventDefault();
            const result = await gameStore.submitGuess();
            if (result?.error) {
                shake = true;
                setTimeout(() => { shake = false; }, 500);
            }
        } else if (event.key === 'Backspace') {
            event.preventDefault();
            gameStore.removeLetter();
        } else if (/^[a-zA-Z]$/.test(event.key) || /^[а-яёА-ЯЁ]$/.test(event.key)) {
            gameStore.addLetter(event.key.toUpperCase());
        }
    }

    async function handleInvalidWord() {
        shake = true;
        setTimeout(() => { shake = false; }, 500);
    }
</script>

<svelte:head>
    <title>{APP_NAME}</title>
</svelte:head>

<svelte:window on:keydown={handleKeydown} />

<div class="flex flex-col items-center justify-between h-screen py-4">
    <Header />
    {#if $gameStore.gameStatus === 'won' || $gameStore.gameStatus === 'lost'}
        <EndGameWindow gameStatus={$gameStore.gameStatus} solution={$gameStore.solution} />
    {/if}
    {#if mounted}
        <div class="w-full mx-auto" style="max-width: {boardWidth}px;"><Board {shake} {fontSize} {tileWidth} /></div>
    {:else}
        <div class="w-full mx-auto" style="max-width: 320px; min-height: 300px;"></div>
    {/if}
    <div class="w-full max-w-xl mx-auto"><Keyboard on:invalidword={handleInvalidWord} /></div>
</div>
