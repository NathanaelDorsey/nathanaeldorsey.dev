<script lang="ts">
	import { getKeybindsForPage } from '$lib/config/profile';
	import { keybindsStore } from '$lib/stores/keybinds.ts';
	import { onMount } from 'svelte';

	let page = $state<'home' | 'capstone'>('home');
	let modalRef = $state<HTMLDialogElement>();

	// React to store changes to open/close dialog
	$effect.root(() => {
		if ($keybindsStore.isOpen) {
			modalRef?.showModal();
		} else {
			modalRef?.close();
		}
	});

	function handleKeydown(e: KeyboardEvent) {
		if (!$keybindsStore.isOpen) return;
		if (e.key === 'Escape' || e.key === 'q') {
			e.preventDefault();
			keybindsStore.close();
		}
	}

	function close() {
		keybindsStore.close();
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === modalRef) {
			close();
		}
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
		return () => window.removeEventListener('keydown', handleKeydown);
	});
</script>

<dialog
	class="modal"
	bind:this={modalRef}
	aria-modal="true"
	aria-labelledby="keybinds-title"
	onclick={handleBackdropClick}
	open={$keybindsStore.isOpen}
>
	<h2 id="keybinds-title" class="modal-title">Keybinds</h2>

	<div class="modal-content">
		{#each Object.entries(getKeybindsForPage(page)) as [groupName, group]}
			<div class="keybind-group">
				<div class="keybind-group-title">{groupName.charAt(0).toUpperCase() + groupName.slice(1)}</div>
				<div class="keybind-list">
					{#each group as item}
						<div class="keybind-row">
							<kbd class="keybind-keys">{item.keys}</kbd>
							<span class="separator">:</span>
							<span class="keybind-desc">{item.description}</span>
						</div>
					{/each}
				</div>
				{#if groupName !== Object.keys(getKeybindsForPage(page)).pop()}
					<hr class="group-divider" />
				{/if}
			</div>
		{/each}
	</div>

	<div class="modal-hint">
		<kbd>q</kbd> / <kbd>&lt;Esc&gt;</kbd> to close
	</div>
</dialog>

<style>
	.modal {
		border: 1px solid var(--mode-color);
		background: var(--card);
		color: var(--fg);
		border-radius: 6px;
		padding: 0;
		max-width: 700px;
		width: 90vw;
		max-height: 80vh;
		overflow: hidden;
		box-shadow: 0 20px 60px rgba(0,0,0,0.8);
		margin: auto;
	}

	.modal::backdrop {
		background: rgba(0,0,0,0.7);
	}

	.modal-title {
		position: absolute;
		top: -1.5rem;
		left: 2rem;
		background: var(--card);
		padding: 0 1rem;
		font-size: 1rem;
		font-weight: 700;
		color: var(--fg);
		text-transform: none;
		letter-spacing: normal;
	}

	.modal-content {
		display: flex;
		flex-direction: column;
		gap: 0;
		padding: 1rem 1.5rem;
		max-height: 60vh;
		overflow-y: auto;
	}

	.keybind-group-title {
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--muted);
		margin-bottom: 0.5rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.keybind-list {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.keybind-row {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding: 0.25rem 0;
	}

	.keybind-keys {
		display: inline-flex;
		align-items: center;
		min-width: 7ch;
		padding: 0.0625rem 0.375rem;
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--fg);
		white-space: nowrap;
		text-align: center;
	}

	.separator {
		color: var(--muted);
		font-size: 0.85rem;
	}

	.keybind-desc {
		font-size: 0.85rem;
		color: var(--fg);
		flex: 1;
	}

	.group-divider {
		border: none;
		border-top: 1px solid var(--border);
		margin: 0.75rem 0;
	}

	.modal-hint {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem 1.5rem;
		border-top: 1px solid var(--border);
		color: var(--muted);
		font-size: 0.75rem;
	}

	.modal-hint kbd {
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.125rem 0.375rem;
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--fg);
	}

	@media (max-width: 640px) {
		.modal {
			margin: 1rem;
			max-width: calc(100vw - 2rem);
		}
		.modal-title {
			left: 1rem;
			font-size: 1rem;
		}
		.modal-content {
			padding: 1rem 1rem 0.5rem;
		}
	}
</style>