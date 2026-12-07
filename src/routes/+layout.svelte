<script lang="ts">
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
	import { type Snippet } from 'svelte';
	import { browser } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import '../app.css';
	import {
		getMode,
		setMode,
		setFocusedIndex,
		getCurrentShortcutSequence,
		updateShortcutSequence,
		resetShortcutSequence,
		removeLastShortcutChar
	} from './mode.svelte';
	import { keybindsStore } from '$lib/stores/keybinds';
	import { qrStore } from '$lib/stores/qr';
	import StatusLine from './status-line.svelte';
	import SignColumn from './sign-column.svelte';
	import KeybindsModal from '$lib/components/ui/KeybindsModal.svelte';
	import QrModal from '$lib/components/ui/QrModal.svelte';
	let { children }: { children: Snippet } = $props();

	if (browser) {
		let focusedItemIdx = $state<number>();
		setFocusedIndex(undefined); // Initialize focused index state
		let lastKeyPressTime = $state<number>(0); // Track last key press time

		// Helper function to get menu items
		function getMenuItems(): HTMLElement[] {
			// Query all menu item links and buttons within the list
			return Array.from(document.querySelectorAll('#main ul > li > a, #main ul > li > button'));
		}

		window.addEventListener('keydown', (event) => {
			const root = document.querySelector(':root');

			// Check for rapid "jj" key presses
			if (event.key === 'j' && getMode() !== 'NORMAL') {
				const currentTime = Date.now();
				if (currentTime - lastKeyPressTime < 200) {
					// Rapid "jj" detected, exit insert mode
					resetShortcutSequence();
					setMode('NORMAL');
					event.preventDefault();
					return;
				}
				lastKeyPressTime = currentTime; // Update last key press time
			}

			const menuItems = getMenuItems();

			if (!root || menuItems.length === 0) {
				return;
			}

			// Let open modals handle Escape / q cleanly before menu navigation
			if ($qrStore && (event.key === 'Escape' || event.key === 'q')) {
				event.preventDefault();
				qrStore.close();
				return;
			}

			if (event.key === 'j' || event.key === 'k') {
				if (getMode() === 'NORMAL') {
					if (focusedItemIdx === undefined) {
						menuItems[0]?.focus();
						focusedItemIdx = 0;
						setFocusedIndex(0);
						return;
					}

					if (event.key === 'j') {
						if (focusedItemIdx === menuItems.length - 1) {
							return;
						}

						focusedItemIdx++;
						setFocusedIndex(focusedItemIdx);
						menuItems[focusedItemIdx]?.focus();
						return;
					}

					if (focusedItemIdx === 0) {
						return;
					}
					focusedItemIdx--;
					setFocusedIndex(focusedItemIdx);
					menuItems[focusedItemIdx]?.focus();
					return;
				}
			}

			const shortcuts: Record<string, string> = {
				go: 'https://overview.nathanaeldorsey.pages.dev/',
				ggh: 'https://github.com/NathanaelDorsey',
				gli: 'https://www.linkedin.com/in/nathanael-d-379779212/',
				gc: 'https://github.com/NathanaelDorsey/NathanaelDorsey/releases/download/capstone-v1.0/capstone.pdf',
				gcm: 'mailto:nathanaeldorsey@gmail.com',
				gqr: 'qr',
				'?': 'keybinds' // Special handler
			};
			const shortcutKeys = Object.keys(shortcuts);

			const mode = getMode(); // Get current mode

			// Always handle Escape/n in INSERT mode to exit
			if (mode === 'INSERT' && (event.key === 'Escape' || event.key.toLowerCase() === 'n')) {
				event.preventDefault();
				resetShortcutSequence();
				// Re-focus previously focused item if applicable and update index state
				if (focusedItemIdx !== undefined) {
					menuItems[focusedItemIdx]?.focus();
					setFocusedIndex(focusedItemIdx);
				} else {
					setFocusedIndex(undefined);
				}
				setMode('NORMAL');
				return;
			}

			// Ignore modifier keys to prevent unintended behavior
			if (event.metaKey || event.ctrlKey || event.altKey) {
				return;
			}

			// Ensure root element exists for mode color changes
			if (!root) {
				return;
			}

			if (event.key === 'j' || event.key === 'k') {
				if (getMode() === 'NORMAL') {
					if (focusedItemIdx === undefined) {
						menuItems[0]?.focus();
						focusedItemIdx = 0;
						setFocusedIndex(0);
						return;
					}

					if (event.key === 'j') {
						if (focusedItemIdx === menuItems.length - 1) {
							return;
						}

						focusedItemIdx++;
						setFocusedIndex(focusedItemIdx);
						menuItems[focusedItemIdx]?.focus();
						return;
					}

					if (focusedItemIdx === 0) {
						return;
					}
					focusedItemIdx--;
					setFocusedIndex(focusedItemIdx);
					menuItems[focusedItemIdx]?.focus();
					return;
				}
			}

			// Handle 'i' to enter INSERT mode (only when NORMAL)
			if (event.key === 'i') {
				if (mode === 'NORMAL') {
					if (focusedItemIdx !== undefined) {
						menuItems[focusedItemIdx]?.blur();
						// Optional: focusedItemIdx = undefined; // Keep index for potential re-focus
					}
					setMode('INSERT');
					setFocusedIndex(undefined); // Clear focused index when entering insert mode
					resetShortcutSequence(); // Ensure sequence is reset
					event.preventDefault();
					return;
				}
			}

			// Handle 'v' to enter VISUAL mode (only when NORMAL)
			if (event.key.toLowerCase() === 'v') {
				if (mode === 'NORMAL') {
					if (focusedItemIdx !== undefined) {
						menuItems[focusedItemIdx]?.blur();
						// focusedItemIdx remains for potential re-focus on exit
					}
					setMode('VISUAL');
					setFocusedIndex(undefined); // Clear focused index when entering visual mode
					event.preventDefault();
					return;
				}
			}

			// Handle Backspace in INSERT mode
			if (mode === 'INSERT' && event.key === 'Backspace') {
				removeLastShortcutChar();
				event.preventDefault();
				return;
			}

			// Handle starting a shortcut sequence in NORMAL mode
			if (mode === 'NORMAL' && /^[a-z]$/i.test(event.key)) {
				const potentialStarters = shortcutKeys.filter((s) => s.startsWith(event.key.toLowerCase()));
				if (potentialStarters.length > 0) {
					if (focusedItemIdx !== undefined) {
						menuItems[focusedItemIdx]?.blur();
						// focusedItemIdx remains for potential re-focus on exit
					}
					setFocusedIndex(undefined); // Clear focused index when starting shortcut
					setMode('INSERT');
					updateShortcutSequence(event.key.toLowerCase());
					event.preventDefault();
					// Check if the single key is already a full shortcut using the getter
					const fullMatchUrl = shortcuts[getCurrentShortcutSequence()];
					if (fullMatchUrl) {
						if (fullMatchUrl === 'keybinds') {
							// Special handler for keybinds
						keybindsStore.toggle();
						} else if (fullMatchUrl === 'qr') {
							qrStore.toggle();
						} else if (fullMatchUrl.startsWith('/')) {
							window.location.href = fullMatchUrl;
						} else {
							window.open(fullMatchUrl, '_blank');
						}
						resetShortcutSequence();
						setMode('NORMAL');
					}
					return;
				}
			}

			// Handle shortcut sequence typing in INSERT mode
			if (mode === 'INSERT' && /^[a-z]$/i.test(event.key)) {
				const pressedKey = event.key.toLowerCase();
				const nextSequence = getCurrentShortcutSequence() + pressedKey;
				const potentialMatches = shortcutKeys.filter((s) => s.startsWith(nextSequence));

				if (potentialMatches.length > 0) {
					updateShortcutSequence(pressedKey);
					event.preventDefault();

					const fullMatchUrl = shortcuts[getCurrentShortcutSequence()];
					if (fullMatchUrl) {
						if (fullMatchUrl === 'keybinds') {
						keybindsStore.toggle();
						} else if (fullMatchUrl === 'qr') {
							qrStore.toggle();
						} else if (fullMatchUrl.startsWith('/')) {
							window.location.href = fullMatchUrl;
						} else {
							window.open(fullMatchUrl, '_blank');
						}
						resetShortcutSequence();
						setMode('NORMAL');
					}
				} else {
					// Key does not extend any potential shortcut, ignore it
					event.preventDefault();
				}
				return; // Handled shortcut key
			}

			// Handle '?' for keybinds (in NORMAL mode) - toggle
			if (mode === 'NORMAL' && event.key === '?') {
				event.preventDefault();
						keybindsStore.toggle();
				return;
			}

			// Prevent default for unhandled keys in INSERT mode (except Esc/n handled above)
			if (mode === 'INSERT') {
				event.preventDefault();
			}
		});
	}

	injectAnalytics();
	injectSpeedInsights();
</script>

<div
	class="w-screen h-screen bg-ctp-base flex flex-col text-ctp-subtext0 justify-between overflow-auto"
>
	<div class="flex flex-row sm:gap-4 grow">
		<SignColumn />
		{@render children()}
	</div>
	<StatusLine />
	<KeybindsModal />
	<QrModal />
</div>