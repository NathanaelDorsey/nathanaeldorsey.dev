<script lang="ts">
	import { page } from '$app/state';
	import { getKeybindsForPage, type PageKey } from '$lib/config/profile';
	import { getActiveModal, closeModal } from '../../../routes/mode.svelte';

	let modalRef = $state<HTMLDialogElement>();
	let isOpen = $derived(getActiveModal() === 'keybinds');

	let currentPage = $derived.by<PageKey>(() => {
		if (page.url.pathname.startsWith('/capstone')) return 'capstone';
		if (page.url.pathname.startsWith('/overview')) return 'overview';
		return 'home';
	});

	let keybindGroups = $derived(Object.entries(getKeybindsForPage(currentPage)));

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
	class="modal"
	bind:this={modalRef}
	aria-labelledby="keybinds-title"
	onclose={closeModal}
	onkeydown={handleKeydown}
	onclick={handleBackdropClick}
>
	<h2 id="keybinds-title" class="modal-title">Keybinds</h2>

	<div class="modal-content">
		{#each keybindGroups as [groupName, group], idx}
			<div class="keybind-group">
				<div class="keybind-group-title">
					{groupName.charAt(0).toUpperCase() + groupName.slice(1)}
				</div>
				<div class="keybind-list">
					{#each group as item}
						<div class="keybind-row">
							<kbd class="keybind-keys">{item.keys}</kbd>
							<span class="separator">:</span>
							<span class="keybind-desc">{item.description}</span>
						</div>
					{/each}
				</div>
				{#if idx < keybindGroups.length - 1}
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
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
		margin: auto;
	}

	.modal::backdrop {
		background: rgba(0, 0, 0, 0.7);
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
