<script lang="ts">
    import { gameStore } from '$lib/stores/gameStore';

    export let gameStatus: string;
    export let solution: string;

    let copied = false;
    let copyTimeout: ReturnType<typeof setTimeout>;

    function handleShare() {
        const ok = gameStore.shareResults();
        if (ok) {
            copied = true;
            clearTimeout(copyTimeout);
            copyTimeout = setTimeout(() => { copied = false; }, 2000);
        }
    }

    const t = {
        en: {
            won: 'Congratulations!',
            lost: 'Game Over',
            wordWas: 'The word was:',
            button: 'Play Again',
            share: 'Share',
            copied: 'Copied!'
        },
        ru: {
            won: 'Поздравляем!',
            lost: 'Игра окончена',
            wordWas: 'Слово было:',
            button: 'Играть снова',
            share: 'Поделиться',
            copied: 'Скопировано!'
        }
    };

    $: current = $gameStore.lang === 'ru' ? t.ru : t.en;
    $: isWon = gameStatus === 'won';
</script>

<div class="fixed inset-0 bg-black/70 z-40 flex items-center justify-center">
    <div class="bg-zinc-800 text-white border border-zinc-700 rounded-xl shadow-2xl px-8 py-6 text-center max-w-sm w-full mx-4 z-50">
        <h2 class="text-2xl font-bold mb-4">
            {isWon ? current.won : current.lost}
        </h2>
        {#if !isWon}
            <p class="text-zinc-400 mb-1">{current.wordWas}</p>
            <p class="text-xl font-bold uppercase tracking-wider mb-4">{solution}</p>
        {:else}
            <p class="text-zinc-400 mb-4 uppercase tracking-wider font-bold text-lg">{solution}</p>
        {/if}
        <div class="flex gap-3 mt-4">
            <button
                on:click={handleShare}
                class="flex-1 px-6 py-3 font-bold rounded-lg border-2 border-zinc-500 text-zinc-300 hover:bg-zinc-700 transition-colors"
            >
                {copied ? current.copied : current.share}
            </button>
            <button
                on:click={() => gameStore.initGame($gameStore.lang)}
                class="flex-1 px-6 py-3 font-bold rounded-lg text-white transition-colors
                    {isWon ? 'bg-green-600 hover:bg-green-500' : 'bg-red-600 hover:bg-red-500'}"
            >
                {current.button}
            </button>
        </div>
    </div>
</div>
