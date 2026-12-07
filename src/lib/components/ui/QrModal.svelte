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
				dark: '#cdd6f4', // Catppuccin Mocha text
				light: '#1e1e2e' // Catppuccin Mocha base
			}
		});
	});

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && $qrStore) {
			e.stopPropagation();
			qrStore.close();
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
			class="w-full max-w-xs border border-ctp-surface1 bg-ctp-base p-5 text-ctp-text shadow-xl"
		>
			<div class="mb-4 flex items-center justify-between">
				<span id="qr-modal-title" class="text-sm font-semibold text-ctp-teal">
					:qr — share portfolio
				</span>
				<button
					type="button"
					class="p-1 text-ctp-subtext0 hover:bg-[#313346] hover:text-ctp-text focus:outline-none"
					aria-label="Close QR modal"
					onclick={() => qrStore.close()}
				>
					<X class="h-4 w-4" />
				</button>
			</div>

			<div class="mx-auto w-56 border border-ctp-surface0 p-2">
				{@html qrSvg}
			</div>

			<p class="mt-3 text-center text-xs text-ctp-subtext0 break-all">
				{SITE_URL}
			</p>
		</div>
	</div>
{/if}
