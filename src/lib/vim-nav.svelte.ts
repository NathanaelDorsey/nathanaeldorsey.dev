import {
	getActiveModal,
	getMode,
	setFocusedIndex
} from '../routes/mode.svelte';

export interface VimSectionNavOptions {
	getCount: () => number;
	onOpen?: (index: number) => void;
	scrollIntoView?: boolean;
}

export function createVimSectionNav(options: VimSectionNavOptions) {
	let selectedIndex = $state(-1);
	let pendingG = false;
	let gTimer: ReturnType<typeof setTimeout> | undefined;

	function select(index: number) {
		const max = options.getCount() - 1;
		if (max < 0) return;
		selectedIndex = Math.max(0, Math.min(index, max));
		setFocusedIndex(selectedIndex);

		if (options.scrollIntoView !== false && typeof document !== 'undefined') {
			document
				.querySelector(`[data-vim-section="${selectedIndex}"]`)
				?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}
	}

	function clearPendingG() {
		pendingG = false;
		if (gTimer) {
			clearTimeout(gTimer);
			gTimer = undefined;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		if (getActiveModal() !== null || getMode() !== 'NORMAL') return;

		// Handle 'g' chord: 'gg' → top, 'gb' → go back
		if (pendingG) {
			clearPendingG();
			if (event.key === 'g') {
				event.preventDefault();
				select(0);
				return;
			}
			if (event.key === 'b') {
				event.preventDefault();
				if (options.onOpen) {
					options.onOpen(selectedIndex);
				}
				return;
			}
			// 'g' followed by another key — fall through to handle that key normally
		}

		if (event.key === 'j' || event.key === 'ArrowDown') {
			event.preventDefault();
			clearPendingG();
			select(selectedIndex === -1 ? 0 : selectedIndex + 1);
		} else if (event.key === 'k' || event.key === 'ArrowUp') {
			event.preventDefault();
			clearPendingG();
			select(selectedIndex === -1 ? options.getCount() - 1 : selectedIndex - 1);
		} else if (event.key === 'G') {
			event.preventDefault();
			select(options.getCount() - 1);
		} else if (event.key === 'g') {
			event.preventDefault();
			pendingG = true;
			gTimer = setTimeout(clearPendingG, 500);
		} else if (event.key === 'Enter') {
			event.preventDefault();
			clearPendingG();
		} else {
			clearPendingG();
		}
	}

	return {
		get selectedIndex() {
			return selectedIndex;
		},
		select,
		handleKeydown,
		destroy: clearPendingG
	};
}
