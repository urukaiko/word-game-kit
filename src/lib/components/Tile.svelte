<script lang="ts">
    import type { LetterStatus } from '$lib/core/types';

    export let letter: string = '';
    export let status: LetterStatus = 'empty';
    export let fontSize: number = 24;
    export let tileWidth: number = 62;
</script>

<div
    class="
        aspect-square w-full flex items-center justify-center font-bold uppercase
        text-white transition-colors duration-300
        {status === 'empty' ? 'border-2 border-gray-600 bg-transparent' : ''}
        {status === 'tbd' ? 'border-2 border-gray-400 bg-transparent' : ''}
        {status === 'correct' ? 'bg-green-500 border-2 border-green-500' : ''}
        {status === 'present' ? 'bg-yellow-500 border-2 border-yellow-500' : ''}
        {status === 'absent' ? 'bg-gray-600 border-2 border-gray-600' : ''}
    "
    style="font-size: {fontSize}px; max-width: {tileWidth}px; margin: 0 auto;"
>
    {letter}
</div>
