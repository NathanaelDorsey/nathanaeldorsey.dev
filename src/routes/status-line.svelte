<script lang="ts">
	import { page } from '$app/state';
	import Html5Logo from './html5-logo.svelte';
	import { getMode, getFocusedIndex } from './mode.svelte';

	let index = $derived(getFocusedIndex());
	let displayRow = $derived(index === undefined ? 1 : index + 1);

	let bufferInfo = $derived.by(() => {
		const path = page.url.pathname;
		if (path.startsWith('/capstone'))
			return { file: '~/capstone.md', ft: 'markdown' };
		if (path.startsWith('/overview'))
			return { file: '~/overview.md', ft: 'markdown' };
		return { file: '~/index.html', ft: 'html' };
	});
</script>

<div
	id="status-line"
	class="bg-spider-black w-full flex flex-row lg:text-[22px] text-base"
>
	<span class="h-full sm:px-2 px-0.5 font-bold bg-mode-color text-spider-base"
		>{getMode()}</span
	>
	<span class="pl-2 text-spider-fg">{bufferInfo.file}</span>
	<span class="grow"></span>
	<span class="flex flex-row justify-end sm:pr-4 px-1 gap-2 text-spider-fg">
		{#if bufferInfo.ft === 'html'}
			<Html5Logo size="22px" />
		{/if}
		{bufferInfo.ft}
	</span>
	<span class="sm:pl-7 px-1 sm:pr-3 bg-spider-gray-dk text-mode-color">Top</span
	>
	<span class="sm:pl-10 sm:pr-3 px-1 bg-mode-color text-spider-base"
		>{displayRow}:1</span
	>
</div>
