export type PageKey = 'home' | 'capstone' | 'overview' | 'resume';

export type ShortcutAction =
	| { type: 'route'; path: string }
	| { type: 'external'; url: string }
	| { type: 'modal'; modal: 'qr' | 'keybinds' };

export interface ShortcutDefinition {
	keys: string;
	description: string;
	action: ShortcutAction;
}

export interface KeybindDisplay {
	keys: string;
	description: string;
}

export const SHORTCUTS: ShortcutDefinition[] = [
	{
		keys: 'go',
		description: 'open Overview',
		action: { type: 'route', path: '/overview' }
	},
	{
		keys: 'gc',
		description: 'open Capstone',
		action: { type: 'route', path: '/capstone' }
	},
	{
		keys: 'gr',
		description: 'open Resume',
		action: { type: 'route', path: '/resume' }
	},
	{
		keys: 'ggh',
		description: 'open GitHub',
		action: { type: 'external', url: 'https://github.com/NathanaelDorsey' }
	},
	{
		keys: 'gli',
		description: 'open LinkedIn',
		action: {
			type: 'external',
			url: 'https://www.linkedin.com/in/nathanael-d-379779212/'
		}
	},
	{
		keys: 'gcm',
		description: 'compose email',
		action: { type: 'external', url: 'mailto:nathanaeldorsey@gmail.com' }
	},
	{
		keys: 'gqr',
		description: 'show QR code',
		action: { type: 'modal', modal: 'qr' }
	},
	{
		keys: '?',
		description: 'show keybinds',
		action: { type: 'modal', modal: 'keybinds' }
	}
];

export const PAGE_KEYBINDS: Record<'general' | PageKey, KeybindDisplay[]> = {
	general: [
		{ keys: '?', description: 'show keybinds' },
		{ keys: '<C-o>', description: 'jump back' },
		{ keys: 'q / <Esc>', description: 'close modal' },
		{ keys: 'i', description: 'enter insert mode' },
		{ keys: 'v', description: 'enter visual mode' },
		{ keys: 'n / <Esc>', description: 'return to normal mode' },
		{ keys: 'jj', description: 'return to normal mode' }
	],
	home: [
		{ keys: 'j', description: 'next link' },
		{ keys: 'k', description: 'previous link' },
		...SHORTCUTS.filter((s) => s.keys !== '?').map(({ keys, description }) => ({
			keys,
			description
		}))
	],
	capstone: [
		{ keys: 'j / \u2193', description: 'next section' },
		{ keys: 'k / \u2191', description: 'previous section' },
		{ keys: 'gg', description: 'jump to top' },
		{ keys: 'G', description: 'jump to bottom' },
		{ keys: 'Enter / o', description: 'open first link' }
	],
	overview: [
		{ keys: 'j / \u2193', description: 'next section' },
		{ keys: 'k / \u2191', description: 'previous section' },
		{ keys: 'gg', description: 'jump to top' },
		{ keys: 'G', description: 'jump to bottom' },
		{ keys: 'Enter / o', description: 'open first link' }
	],
	resume: [
		{ keys: 'j / \u2193', description: 'next section' },
		{ keys: 'k / \u2191', description: 'previous section' },
		{ keys: 'gg', description: 'jump to top' },
		{ keys: 'G', description: 'jump to bottom' },
		{ keys: 'Enter / o', description: 'open first link' }
	]
};

export function getKeybindsForPage(page: PageKey) {
	return {
		general: PAGE_KEYBINDS.general,
		contextual: PAGE_KEYBINDS[page]
	};
}
