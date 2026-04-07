<script lang="ts">
    import Modal from './Modal.svelte';
    import { gameStore } from '$lib/stores/gameStore';

    export let open: boolean = false;

    function handleClose() {
        open = false;
    }

    const t = {
        en: {
            title: 'How To Play',
            main: 'Guess the <strong>word</strong> in 6 tries.',
            rules: [
                'Each guess must be a valid word.',
                'The color of the tiles will change to show how close your guess was to the word.'
            ],
            correctLetter: 'W',
            correct: '<strong>W</strong> is in the word and in the correct spot.',
            presentLetter: 'I',
            present: '<strong>I</strong> is in the word but in the wrong spot.',
            absentLetter: 'U',
            absent: '<strong>U</strong> is not in the word in any spot.'
        },
        ru: {
            title: 'Как играть',
            main: 'Угадайте <strong>слово</strong> за 6 попыток.',
            rules: [
                'Каждая попытка должна быть словом.',
                'Цвет плиток покажет, насколько вы близки.'
            ],
            correctLetter: 'М',
            correct: '<strong>М</strong> находится на правильном месте.',
            presentLetter: 'Г',
            present: '<strong>Г</strong> есть в слове, но не на своём месте.',
            absentLetter: 'Н',
            absent: '<strong>Н</strong> нет в слове.'
        }
    };

    $: current = $gameStore.lang === 'ru' ? t.ru : t.en;
</script>

<Modal title={current.title} {open} on:close={handleClose}>
    <div class="space-y-4 text-sm">
        <p>{@html current.main}</p>
        <ul class="list-disc pl-5 space-y-1">
            {#each current.rules as rule}
                <li>{rule}</li>
            {/each}
        </ul>

        <div class="space-y-3">
            <div>
                <div class="flex gap-1 mb-1">
                    {#if $gameStore.lang === 'ru'}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-green-500">М</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">У</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">З</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Е</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Й</div>
                    {:else}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-green-500">W</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">O</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">R</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">D</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Y</div>
                    {/if}
                </div>
                <p>{@html current.correct}</p>
            </div>

            <div>
                <div class="flex gap-1 mb-1">
                    {#if $gameStore.lang === 'ru'}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Я</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-yellow-500">Г</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">О</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Д</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">А</div>
                    {:else}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">L</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-yellow-500">I</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">G</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">H</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">T</div>
                    {/if}
                </div>
                <p>{@html current.present}</p>
            </div>

            <div>
                <div class="flex gap-1 mb-1">
                    {#if $gameStore.lang === 'ru'}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Г</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">Л</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">И</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-gray-600">Н</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">А</div>
                    {:else}
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">R</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">O</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">G</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded bg-gray-600">U</div>
                        <div class="w-10 h-10 flex items-center justify-center text-lg font-bold text-white rounded border-2 border-gray-600">E</div>
                    {/if}
                </div>
                <p>{@html current.absent}</p>
            </div>
        </div>
    </div>
</Modal>
