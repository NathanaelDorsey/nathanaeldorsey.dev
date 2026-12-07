<script lang="ts">
	import { onMount } from 'svelte';
	import QRCode from 'qrcode';
	import { X } from 'lucide-svelte';
	import { getActiveModal, closeModal } from '../../../routes/mode.svelte';

	const SITE_URL = 'https://nathanaeldorsey.pages.dev/';
	let qrSvg = $state('');
	let modalRef = $state<HTMLDialogElement>();
	let isOpen = $derived(getActiveModal() === 'qr');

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

	$effect(() => {
		if (!modalRef) return;
		if (isOpen && !modalRef.open) {
			modalRef.showModal();
		} else if (!isOpen && modalRef.open) {
			modalRef.close();
		}
	});

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'q' || e.key === 'Escape') {
			e.preventDefault();
			closeModal();
		}
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === modalRef) {
			closeModal();
		}
	}
</script>

<dialog
	bind:this={modalRef}
	class="m-auto w-full max-w-xs rounded p-5 shadow-2xl backdrop:bg-black/70"
	style="background: var(--card); color: var(--fg); border: 1px solid var(--mode-color);"
	aria-labelledby="qr-modal-title"
	onclose={closeModal}
	onkeydown={handleKeydown}
	onclick={handleBackdropClick}
>
	<div class="mb-4 flex items-center justify-between">
		<span
			id="qr-modal-title"
			class="text-sm font-bold"
			style="color: var(--fg);"
		>
			QR Code
		</span>
		<button
			type="button"
			class="p-1 hover:opacity-80 focus:outline-none"
			style="color: var(--muted); border: 1px solid var(--border); background: var(--bg);"
			aria-label="Close QR modal"
			onclick={closeModal}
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
</dialog>
