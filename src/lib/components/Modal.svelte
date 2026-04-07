<script lang="ts">
    import { createEventDispatcher } from 'svelte';

    export let title: string = '';
    export let open: boolean = false;

    const dispatch = createEventDispatcher();

    function handleClickOutside() {
        dispatch('close');
    }
</script>

{#if open}
    <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        on:click={handleClickOutside}
        role="dialog"
        aria-modal="true"
    >
        <div
            class="bg-zinc-800 text-white rounded-lg shadow-xl p-6 max-w-sm w-full mx-4 relative"
            on:click|stopPropagation
        >
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold">{title}</h2>
                <button on:click={() => dispatch('close')} class="text-zinc-400 hover:text-white text-2xl leading-none">&times;</button>
            </div>
            <slot />
        </div>
    </div>
{/if}
