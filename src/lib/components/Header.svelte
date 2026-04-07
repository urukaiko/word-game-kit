<script lang="ts">
    import { gameStore } from '$lib/stores/gameStore';
    import { APP_NAME } from '$lib/config';
    import type { Language } from '$lib/core/types';
    import HowToPlay from './HowToPlay.svelte';

    const langLabels: Record<Language, string> = {
        en: 'EN',
        ru: 'RU'
    };

    let showHelp = false;

    function toggleLanguage() {
        const next: Language = $gameStore.lang === 'en' ? 'ru' : 'en';
        document.cookie = `lang=${next};path=/;max-age=31536000`;
        gameStore.setLanguage(next);
    }
</script>

<HowToPlay bind:open={showHelp} />

<div class="flex items-center justify-between w-full max-w-md px-4">
    <h1 class="text-center font-bold text-3xl">{APP_NAME}</h1>
    <div class="flex items-center gap-2">
        <button
            on:click={() => showHelp = true}
            class="w-8 h-8 flex items-center justify-center rounded-md border-2 border-zinc-500 text-zinc-300 hover:bg-zinc-700 transition-colors"
            aria-label="How to play"
        >
            <span class="text-xl font-bold leading-none select-none">?</span>
        </button>
        <button
            on:click={() => gameStore.initGame($gameStore.lang)}
            class="w-8 h-8 flex items-center justify-center rounded-md border-2 border-zinc-500 text-zinc-300 hover:bg-zinc-700 transition-colors"
            aria-label="Restart"
        >
            <div class="i-carbon-restart w-5 h-5"></div>
        </button>
        <button
            on:click={toggleLanguage}
            class="px-3 py-1 text-sm font-bold rounded-md border-2 border-zinc-500 text-zinc-300 hover:bg-zinc-700 transition-colors"
        >
            {langLabels[$gameStore.lang]}
        </button>
    </div>
</div>
