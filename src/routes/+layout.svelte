<script lang="ts">
	import { type Snippet } from 'svelte';
	import { page } from '$app/state';
	import { goto, afterNavigate } from '$app/navigation';
	import '../app.css';
	import { SHORTCUTS, type ShortcutAction } from '$lib/config/profile';
	import {
		getMode,
		setMode,
		getFocusedIndex,
		setFocusedIndex,
		getCurrentShortcutSequence,
		updateShortcutSequence,
		resetShortcutSequence,
		removeLastShortcutChar,
		getActiveModal,
		closeModal,
		toggleModal,
		setCloseHandler
	} from './mode.svelte';
	import StatusLine from './status-line.svelte';
	import SignColumn from './sign-column.svelte';
	import KeybindsModal from '$lib/components/ui/KeybindsModal.svelte';
	import QrModal from '$lib/components/ui/QrModal.svelte';

	let { children }: { children: Snippet } = $props();
	let lastKeyPressTime = 0;

	// Scroll to top on any client-side navigation so users land at the top
	// of the destination page (e.g. :bprev back to the main menu).
	afterNavigate(() => {
		window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
		document
			.getElementById('buffer-scroll')
			?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
	});

	setCloseHandler(() => {
		const idx = getFocusedIndex();
		if (idx !== undefined) {
			getMenuItems()[idx]?.focus();
		}
	});

	function getMenuItems(): HTMLElement[] {
		return Array.from(
			document.querySelectorAll('#main ul > li > a, #main ul > li > button')
		);
	}

	function executeShortcut(action: ShortcutAction) {
		switch (action.type) {
			case 'modal':
				toggleModal(action.modal);
				break;
			case 'route':
				goto(action.path);
				break;
			case 'external':
				window.open(action.url, '_blank', 'noopener,noreferrer');
				break;
		}
	}

	function moveMenuFocus(delta: 1 | -1, menuItems: HTMLElement[]) {
		const current = getFocusedIndex();
		if (current === undefined) {
			setFocusedIndex(0);
			menuItems[0]?.focus();
			return;
		}

		const next = current + delta;
		if (next < 0 || next >= menuItems.length) return;

		setFocusedIndex(next);
		menuItems[next]?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		// Jump back with Ctrl+O (<C-o>)
		if (
			event.ctrlKey &&
			!event.metaKey &&
			!event.altKey &&
			event.key.toLowerCase() === 'o'
		) {
			event.preventDefault();
			if (window.history.length <= 1 && page.url.pathname !== '/') {
				goto('/');
			} else {
				history.back();
			}
			return;
		}

		if (event.metaKey || event.ctrlKey || event.altKey) return;

		// Block global navigation while any modal is open
		if (getActiveModal() !== null) {
			if (event.key === 'Escape' || event.key === 'q') {
				event.preventDefault();
				closeModal();
			}
			return;
		}

		const mode = getMode();

		// Rapid "jj" exits non-NORMAL modes
		if (event.key === 'j' && mode !== 'NORMAL') {
			const now = Date.now();
			if (now - lastKeyPressTime < 200) {
				resetShortcutSequence();
				setMode('NORMAL');
				event.preventDefault();
				return;
			}
			lastKeyPressTime = now;
		}

		// Exit INSERT / VISUAL mode
		if (
			mode !== 'NORMAL' &&
			(event.key === 'Escape' || event.key.toLowerCase() === 'n')
		) {
			event.preventDefault();
			resetShortcutSequence();
			const idx = getFocusedIndex();
			if (idx !== undefined) {
				getMenuItems()[idx]?.focus();
			}
			setMode('NORMAL');
			return;
		}

		const menuItems = getMenuItems();

		// NORMAL mode navigation & mode switching
		if (mode === 'NORMAL') {
			if ((event.key === 'j' || event.key === 'k') && menuItems.length > 0) {
				event.preventDefault();
				moveMenuFocus(event.key === 'j' ? 1 : -1, menuItems);
				return;
			}

			if (event.key === 'i') {
				event.preventDefault();
				const idx = getFocusedIndex();
				if (idx !== undefined) menuItems[idx]?.blur();
				setMode('INSERT');
				resetShortcutSequence();
				return;
			}

			if (event.key.toLowerCase() === 'v') {
				event.preventDefault();
				const idx = getFocusedIndex();
				if (idx !== undefined) menuItems[idx]?.blur();
				setMode('VISUAL');
				return;
			}

			if (event.key === '?') {
				event.preventDefault();
				toggleModal('keybinds');
				return;
			}

			// Start multi-key shortcut sequence
			if (/^[a-z]$/i.test(event.key)) {
				const char = event.key.toLowerCase();

				// On capstone/overview/resume pages, 'g' is reserved for vim 'gg' chord (jump to top)
				if (
					char === 'g' &&
					(page.url.pathname.startsWith('/capstone') ||
						page.url.pathname.startsWith('/overview') ||
						page.url.pathname.startsWith('/resume'))
				) {
					return;
				}

				const candidates = SHORTCUTS.filter((s) => s.keys.startsWith(char));
				if (candidates.length > 0) {
					event.preventDefault();
					const idx = getFocusedIndex();
					if (idx !== undefined) menuItems[idx]?.blur();
					setMode('INSERT');
					updateShortcutSequence(char);

					const exact = candidates.find((s) => s.keys === char);
					if (exact) {
						executeShortcut(exact.action);
						resetShortcutSequence();
						setMode('NORMAL');
					}
				}
			}
			return;
		}

		// INSERT mode sequence handling
		if (mode === 'INSERT') {
			if (event.key === 'Backspace') {
				event.preventDefault();
				removeLastShortcutChar();
				return;
			}

			if (/^[a-z]$/i.test(event.key)) {
				event.preventDefault();
				const char = event.key.toLowerCase();
				const nextSeq = getCurrentShortcutSequence() + char;
				const candidates = SHORTCUTS.filter((s) => s.keys.startsWith(nextSeq));

				if (candidates.length > 0) {
					updateShortcutSequence(char);
					const exact = candidates.find((s) => s.keys === nextSeq);
					if (exact) {
						executeShortcut(exact.action);
						resetShortcutSequence();
						setMode('NORMAL');
					}
				}
				return;
			}

			event.preventDefault();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class="flex flex-col h-screen overflow-hidden bg-spider-base text-spider-fg"
>
	<div class="flex flex-row flex-1 sm:gap-4 min-h-0">
		<SignColumn />
		<div id="buffer-scroll" class="flex-1 overflow-y-auto">
			{@render children()}
		</div>
	</div>
	<StatusLine />
	<KeybindsModal />
	<QrModal />
</div>
