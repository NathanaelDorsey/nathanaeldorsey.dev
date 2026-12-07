# PROJECT KNOWLEDGE BASE

**VCS:** jj (Jujutsu) with git colocated

## OVERVIEW

Personal website with Neovim-inspired modal UI. SvelteKit 2 + Svelte 5 (runes) + TypeScript + TailwindCSS, prerendered via `@sveltejs/adapter-static` for Cloudflare Pages.

## STRUCTURE

```
src/
├── app.css                        # Spider-Man theme CSS custom properties (--bg, --fg, --mode-color, etc.)
├── lib/
│   ├── components/ui/
│   │   ├── KeybindsModal.svelte   # Native <dialog> modal reading $lib/config/profile.ts
│   │   └── QrModal.svelte         # Native <dialog> modal generating QR SVG via qrcode
│   ├── config/
│   │   └── profile.ts             # Single source of truth: SHORTCUTS + PAGE_KEYBINDS
│   └── vim-nav.svelte.ts          # Reusable Vim section navigation (j/k/gg/G/Enter)
└── routes/
    ├── +layout.svelte             # Root layout: global keydown handler, SignColumn, StatusLine, modals
    ├── +layout.ts                 # export const prerender = true
    ├── +page.svelte               # Home route (renders MainMenu)
    ├── mode.svelte.ts             # Svelte 5 rune state: mode, currentSequence, focusedIndex, activeModal
    ├── main-menu.svelte           # Home menu list + shortcut sequence highlighting
    ├── sign-column.svelte         # Responsive tilde (~) gutter via ResizeObserver
    ├── status-line.svelte         # Neovim-style bottom status bar (mode, active buffer, row:col)
    ├── ascii.svelte               # Figlet banner
    ├── html5-logo.svelte          # SVG icon
    ├── capstone/+page.svelte      # Capstone project breakdown (using createVimSectionNav)
    └── overview/+page.svelte      # Resume & portfolio overview (using createVimSectionNav)
```

## CONVENTIONS

### Code Style

- **Tabs** (not spaces)
- **Single quotes**
- **No trailing commas**
- Print width: 100

### Vim Mode & Modal System

- All global UI state lives in `src/routes/mode.svelte.ts` using Svelte 5 runes (`$state`).
- `--mode-color` on `:root` updates dynamically on mode transitions:
  - `NORMAL`: `#5a7df4` (`--mode-normal` / `spider-blue`)
  - `INSERT`: `#ff4d4d` (`--mode-insert` / `spider-red`)
  - `VISUAL`: `#9d8cff` (`--mode-visual` / `spider-magenta`)
- Shortcuts and modal keybind tables are defined once in `src/lib/config/profile.ts`.
- Both modals (`KeybindsModal`, `QrModal`) use native `<dialog>` elements controlled via `activeModal` state; background navigation is suspended while `getActiveModal() !== null`.

### Theme

Spider-Man dark palette (`spider.*` in `tailwind.config.cjs` and CSS variables in `src/app.css`). Do not introduce `ctp-*` classes.

### Deployment

Static prerendered build (`build/`) via `@sveltejs/adapter-static` deployed to Cloudflare Pages (`prerender.entries: ['/', '/capstone', '/overview']` in `svelte.config.js`).

## VCS

Uses **jj (Jujutsu)**, NOT git directly. Git colocated as backend.

```bash
jj status          # not git status
jj log             # not git log
jj new             # create new change
jj describe        # set commit message
jj bookmark set    # like git branch
```

## COMMANDS

```bash
bun run dev        # Start dev server
bun run build      # Build static site to build/
bun run check      # Type check + svelte-check
bun run lint       # Prettier check
bun run format     # Prettier write
```
