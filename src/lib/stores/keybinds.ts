import { writable, derived } from 'svelte/store';

interface KeybindsState {
	isOpen: boolean;
}

function createKeybindsStore() {
	const { subscribe, set, update } = writable<KeybindsState>({
		isOpen: false,
	});

	const store = {
		subscribe,
		open: () => set({ isOpen: true }),
		close: () => set({ isOpen: false }),
		toggle: () => update(s => ({ isOpen: !s.isOpen })),
	};

	// Derived store for easy access to isOpen
	const isOpen = derived(store, $s => $s.isOpen);

	return {
		...store,
		isOpen,
	};
}

export const keybindsStore = createKeybindsStore();