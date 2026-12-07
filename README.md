# nathanaeldorsey.dev

Personal portfolio website with a Neovim-inspired modal UI. Built with **SvelteKit 2**, **Svelte 5 (runes)**, **TypeScript**, and **TailwindCSS**, prerendered via `@sveltejs/adapter-static` for Cloudflare Pages.

## Features

- **Vim-style modal navigation** — `j`/`k` to move between sections, `gg` to top, `G` to bottom, `gb` to go back
- **Modal keybind system** — NORMAL / INSERT / VISUAL modes with dynamic `--mode-color` (Spider-Man themed)
- **Sign column** — Responsive tilde (`~`) gutter via `ResizeObserver`
- **Status line** — Neovim-style bottom bar showing mode, active buffer, and row:col
- **Native `<dialog>` modals** — Keybinds and QR code modals controlled by Svelte 5 `$state`
- **Spider-Man dark theme** — CSS custom properties (`--bg`, `--fg`, `--mode-color`, etc.)
- **Prerendered static build** — `/`, `/capstone`, `/overview` via `@sveltejs/adapter-static`

## Tech Stack

- **Framework:** SvelteKit 2
- **UI:** Svelte 5 (runes: `$state`, `$derived`, `$effect`)
- **Language:** TypeScript
- **Styling:** TailwindCSS + PostCSS + Autoprefixer
- **Icons:** lucide-svelte
- **QR codes:** qrcode
- **Adapter:** `@sveltejs/adapter-static` (Cloudflare Pages)
- **Linting/Format:** Prettier, svelte-check, TypeScript

## Project Structure

```
src/
├── app.css                        # Spider-Man theme CSS custom properties
├── lib/
│   ├── components/ui/
│   │   ├── KeybindsModal.svelte   # Native <dialog> modal reading profile config
│   │   └── QrModal.svelte         # Native <dialog> modal generating QR SVG via qrcode
│   ├── config/
│   │   └── profile.ts             # Single source of truth: SHORTCUTS + PAGE_KEYBINDS
│   └── vim-nav.svelte.ts          # Reusable Vim section navigation (j/k/gg/G/Enter)
├── routes/
│   ├── +layout.svelte             # Root layout: global keydown handler, SignColumn, StatusLine, modals
│   ├── +layout.ts                 # export const prerender = true
│   ├── +page.svelte               # Home route (renders MainMenu)
│   ├── mode.svelte.ts             # Svelte 5 rune state: mode, currentSequence, focusedIndex, activeModal
│   ├── main-menu.svelte           # Home menu list + shortcut sequence highlighting
│   ├── sign-column.svelte         # Responsive tilde (~) gutter via ResizeObserver
│   ├── status-line.svelte         # Neovim-style bottom status bar (mode, active buffer, row:col)
│   ├── ascii.svelte               # Figlet banner
│   ├── html5-logo.svelte          # SVG icon
│   ├── capstone/+page.svelte      # Capstone project breakdown (using createVimSectionNav)
│   └── overview/+page.svelte      # Resume & portfolio overview (using createVimSectionNav)
```

## Conventions

- **Tabs** (not spaces)
- **Single quotes**
- **No trailing commas**
- Print width: 100

## Commands

```bash
# Start dev server
bun run dev

# Build static site to build/
bun run build

# Type check + svelte-check
bun run check

# Prettier check
bun run lint

# Prettier write
bun run format
```

## Vim Mode & Keybinds

All global UI state lives in `src/routes/mode.svelte.ts` using Svelte 5 runes.

| Key       | Action (NORMAL mode)  |
| --------- | --------------------- |
| `j` / `↓` | Next section          |
| `k` / `↑` | Previous section      |
| `gg`      | Jump to top           |
| `G`       | Jump to bottom        |
| `gb`      | Go back to main menu  |
| `?`       | Toggle keybinds modal |

Mode colors:

- **NORMAL:** Spider-Man blue (`#5a7df4`)
- **INSERT:** Spider-Man red (`#ff4d4d`)
- **VISUAL:** Spider-Man magenta (`#9d8cff`)

## Deployment

Static prerendered build (`build/`) via `@sveltejs/adapter-static`, deployed to Cloudflare Pages with `prerender.entries: ['/', '/capstone', '/overview']` in `svelte.config.js`.

## License

MIT
