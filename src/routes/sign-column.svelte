<script lang="ts">
	let signColumn = $state<HTMLDivElement>();
	let tildes = $state('');

	$effect(() => {
		if (!signColumn) return;

		const updateTildes = () => {
			if (!signColumn) return;
			const height = signColumn.clientHeight;
			const count = Math.max(1, Math.floor(height / 22));
			tildes = '~\n'.repeat(count);
		};

		updateTildes();
		const observer = new ResizeObserver(updateTildes);
		observer.observe(signColumn);

		return () => observer.disconnect();
	});
</script>

<div
	bind:this={signColumn}
	aria-hidden="true"
	class="max-w-[44px] h-full w-[22px] pl-1 text-right leading-[22px] text-spider-gray select-none whitespace-pre"
>
	{tildes}
</div>
