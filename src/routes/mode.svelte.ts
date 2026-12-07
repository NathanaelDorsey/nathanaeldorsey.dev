import { writable } from 'svelte/store';

export type Mode = 'NORMAL' | 'INSERT' | 'VISUAL';

let mode = $state<Mode>('NORMAL');
let currentSequence = $state<string>('');
let focusedIndex = $state<number | undefined>(undefined);

export function getMode(): Mode {
	return mode;
}

export function setMode(newMode: Mode): void {
	mode = newMode;

	// Reset sequence if not in INSERT mode
	if (mode !== 'INSERT') {
		currentSequence = '';
	}

	const root = document.querySelector(':root');

	if (!root) {
		return;
	}
	switch (newMode) {
		case 'NORMAL': {
			root.style.setProperty('--mode-color', '#5a7df4'); // Spider-Man blue
			break;
		}
		case 'INSERT': {
			root.style.setProperty('--mode-color', '#ff4d4d'); // Spider-Man red
			break;
		}
		case 'VISUAL': {
			root.style.setProperty('--mode-color', '#9d8cff'); // Spider-Man magenta
			break;
		}
	}
}

// Export a getter function for the sequence state
export function getCurrentShortcutSequence(): string {
	return currentSequence;
}

// Functions to modify the sequence
export function updateShortcutSequence(key: string): void {
	currentSequence += key;
}

export function resetShortcutSequence(): void {
	currentSequence = '';
}

export function removeLastShortcutChar(): void {
	currentSequence = currentSequence.slice(0, -1);
}

// Export a getter function for the focused index state
export function getFocusedIndex(): number | undefined {
	return focusedIndex;
}

// Function to modify the focused index
export function setFocusedIndex(index: number | undefined): void {
	focusedIndex = index;
}