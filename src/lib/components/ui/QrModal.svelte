<script lang="ts">
	import { onMount } from 'svelte';
	import QRCode from 'qrcode';
	import { X } from 'lucide-svelte';
	import { qrStore } from '$lib/stores/qr';

	const SITE_URL = 'https://nathanaeldorsey.pages.dev/';
	let qrSvg = $state('');

	onMount(async () => {
		qrSvg = await QRCode.toString(SITE_URL, {
			type: 'svg',
			margin: 2,
			color: {
				dark: '#cdd6f4',
				light: '#1e1e2e'
			}
		});
	});

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' || e.key === 'q') {
			if ($qrStore) {
				e.stopPropagation();
				qrStore.close();
			}
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if $qrStore}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
		role="dialog"
		aria-modal="true"
		aria-labelledby="qr-modal-title"
		onclick={(e) => {
			if (e.target === e.currentTarget) qrStore.close();
		}}
	>
		<div
			class="w-full max-w-xs rounded p-5 shadow-2xl"
			style="background: var(--card); color: var(--fg); border: 1px solid var(--mode-color);"
		>
			<div class="mb-4 flex items-center justify-between">
				<span id="qr-modal-title" class="text-sm font-bold" style="color: var(--fg);">
					QR Code
				</span>
				<button
					type="button"
					class="p-1 hover:opacity-80 focus:outline-none"
					style="color: var(--muted); border: 1px solid var(--border); background: var(--bg);"
					aria-label="Close QR modal"
					onclick={() => qrStore.close()}
				>
					<X class="h-4 w-4" style="color: var(--fg);" />
				</button>
			</div>

			<div
				class="mx-auto w-56 rounded p-2"
				style="background: #1e1e2e; border: 1px solid var(--border);"
			>
				{@html qrSvg}
			</div>

			<p class="mt-3 text-center text-xs break-all" style="color: var(--muted);">
				{SITE_URL}
			</p>
			<p class="mt-2 text-center text-[11px]" style="color: var(--muted);">
				<kbd>q</kbd> / <kbd>&lt;Esc&gt;</kbd> to close
			</p>
		</div>
	</div>
{/if}
