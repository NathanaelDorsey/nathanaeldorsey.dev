// Keybind configuration

export const shortcuts = {
	github: 'ggh',
	linkedin: 'gli',
	capstone: 'gc',
	email: 'gcm',
	keybinds: '?'
};

export const keybinds = {
	general: [
		{ keys: '?', description: 'show keybinds' },
		{ keys: '<C-o>', description: 'jump back' },
		{ keys: 'q / <Esc>', description: 'close modal' },
		{ keys: 'i', description: 'enter insert mode' },
		{ keys: 'n / <Esc>', description: 'return to normal mode' },
		{ keys: 'jj', description: 'return to normal mode' },
	],
	home: [
		{ keys: 'j', description: 'next link' },
		{ keys: 'k', description: 'previous link' },
		{ keys: 'ggh', description: 'open GitHub' },
		{ keys: 'gli', description: 'open LinkedIn' },
		{ keys: 'gc', description: 'open Capstone' },
		{ keys: 'gcm', description: 'compose email' },
		{ keys: 'gqr', description: 'show QR code' },
		{ keys: 'go', description: 'open Overview' },
	],
	capstone: [
		{ keys: 'j / \u2193', description: 'next section' },
		{ keys: 'k / \u2191', description: 'previous section' },
		{ keys: 'gg', description: 'jump to top' },
		{ keys: 'G', description: 'jump to bottom' },
		{ keys: 'Enter / o', description: 'open first link' },
	],
};

export function getKeybindsForPage(page: 'home' | 'capstone') {
	return {
		general: keybinds.general,
		contextual: keybinds[page],
	};
}