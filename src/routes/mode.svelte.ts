export type Mode = 'NORMAL' | 'INSERT' | 'VISUAL';
export type ActiveModal = 'keybinds' | 'qr' | null;

const MODE_COLORS: Record<Mode, string> = {
	NORMAL: '#5a7df4', // Spider-Man blue
	INSERT: '#ff4d4d', // Spider-Man red
	VISUAL: '#9d8cff' // Spider-Man magenta
};

let mode = $state<Mode>('NORMAL');
let currentSequence = $state<string>('');
let focusedIndex = $state<number | undefined>(undefined);
let activeModal = $state<ActiveModal>(null);
let onCloseHandler: (() => void) | undefined;

export function getMode(): Mode {
	return mode;
}

export function setMode(newMode: Mode): void {
	mode = newMode;
	if (mode !== 'INSERT') {
		currentSequence = '';
	}

	if (typeof document !== 'undefined') {
		document.documentElement.style.setProperty(
			'--mode-color',
			MODE_COLORS[newMode]
		);
	}
}

export function getCurrentShortcutSequence(): string {
	return currentSequence;
}

export function updateShortcutSequence(key: string): void {
	currentSequence += key;
}

export function resetShortcutSequence(): void {
	currentSequence = '';
}

export function removeLastShortcutChar(): void {
	currentSequence = currentSequence.slice(0, -1);
}

export function getFocusedIndex(): number | undefined {
	return focusedIndex;
}

export function setFocusedIndex(index: number | undefined): void {
	focusedIndex = index;
}

export function getActiveModal(): ActiveModal {
	return activeModal;
}

export function openModal(modal: Exclude<ActiveModal, null>): void {
	activeModal = modal;
}

export function closeModal(): void {
	onCloseHandler?.();
	activeModal = null;
}

export function setCloseHandler(handler: () => void): void {
	onCloseHandler = handler;
}

export function toggleModal(modal: Exclude<ActiveModal, null>): void {
	activeModal = activeModal === modal ? null : modal;
}
