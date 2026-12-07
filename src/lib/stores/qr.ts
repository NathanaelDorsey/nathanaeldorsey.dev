import { writable } from 'svelte/store';

function createQrStore() {
	const { subscribe, set, update } = writable(false);

	return {
		subscribe,
		open: () => set(true),
		close: () => set(false),
		toggle: () => update((v) => !v)
	};
}

export const qrStore = createQrStore();
