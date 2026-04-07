<script lang="ts">
    import { gameStore } from '$lib/stores/gameStore';
    import Tile from './Tile.svelte';

    export let shake: boolean = false;
    export let fontSize: number = 24;
    export let tileWidth: number = 62;
</script>

<div class="grid gap-1 w-full">
    {#each $gameStore.board as row, rowIndex}
        <div
            class="grid gap-1"
            style="grid-template-columns: repeat({$gameStore.wordLength}, 1fr);"
            class:animate-shake={shake && rowIndex === $gameStore.currentRow}
        >
            {#each row as cell}
                <Tile letter={cell.letter} status={cell.status} {fontSize} {tileWidth} />
            {/each}
        </div>
    {/each}
</div>

<style>
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
    .animate-shake {
        animation: shake 100ms ease-in-out 3;
    }
</style>
