// place files you want to import through the $lib alias in this folder.
export type {
	PageKey,
	ShortcutAction,
	ShortcutDefinition,
	KeybindDisplay
} from '$lib/config/profile';
export {
	SHORTCUTS,
	PAGE_KEYBINDS,
	getKeybindsForPage
} from '$lib/config/profile';
export type { VimSectionNavOptions } from '$lib/vim-nav.svelte';
export { createVimSectionNav } from '$lib/vim-nav.svelte';
