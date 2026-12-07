<script lang="ts">
	import { browser } from '$app/environment';
	import Ascii from './ascii.svelte';
	import {
		Github,
		Linkedin,
		FileText,
		Mail,
		Keyboard,
		Globe,
		QrCode
	} from 'lucide-svelte';
	import { getCurrentShortcutSequence } from './mode.svelte.ts';
	import { qrStore } from '$lib/stores/qr';

	// Define shortcuts locally for rendering the text easily
	const shortcuts = {
		overview: 'go',
		github: 'ggh',
		linkedin: 'gli',
		capstone: 'gc',
		email: 'gcm',
		qr: 'gqr',
		keybinds: '?'
	};
</script>

<main
	id="main"
	class="flex flex-col mx-auto mt-16 gap-5 items-center text-ctp-text"
>
	<Ascii />
	<p class="text-center lg:text-3xl text-xl text-ctp-crust bg-mode-color p-3">
		software engineer · ms cyber '26
	</p>
	<ul
		class="flex flex-col lg:w-1/2 w-3/4 gap-2 lg:mt-8 mt-2 mb-8 lg:text-[22px] text-base"
	>
		<li class="group cursor-none hover:cursor-pointer">
			<a
				id="overview"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				href="https://overview.nathanaeldorsey.pages.dev/"
				target="_blank"
			>
				<span class="flex flex-row gap-4 items-center"
					><Globe
						class="group-hover:text-ctp-blue group-focus/link:text-ctp-blue"
					/>Overview</span
				>
				<span>
					{#each shortcuts.overview.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</a>
		</li>
		<li class="group cursor-none hover:cursor-pointer">
			<a
				id="github"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				href="https://github.com/NathanaelDorsey"
				target="_blank"
			>
				<span class="flex flex-row gap-4 items-center"
					><Github
						class="group-hover:text-[#2dba4e] group-focus/link:text-[#2dba4e]"
					/>GitHub</span
				>
				<span>
					{#each shortcuts.github.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</a>
		</li>
		<li class="group cursor-none hover:cursor-pointer">
			<a
				id="linkedin"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				href="https://linkedin.com/in/nathanael-d-379779212/"
				target="_blank"
			>
				<span class="flex flex-row gap-4 items-center"
					><Linkedin
						class="group-hover:text-[#0a66c2] group-focus/link:text-[#0a66c2]"
					/>LinkedIn</span
				>
				<span>
					{#each shortcuts.linkedin.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</a>
		</li>
		<li class="group cursor-none hover:cursor-pointer">
			<a
				id="capstone"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				href="https://github.com/NathanaelDorsey/NathanaelDorsey/releases/download/capstone-v1.0/capstone.pdf"
				target="_blank"
			>
				<span class="flex flex-row gap-4 items-center"
					><FileText
						class="group-hover:text-ctp-peach group-focus/link:text-ctp-peach"
					/>Capstone</span
				>
				<span>
					{#each shortcuts.capstone.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</a>
		</li>
		<li class="group cursor-none hover:cursor-pointer">
			<a
				id="email"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				href="mailto:nathanaeldorsey@gmail.com"
				target="_blank"
			>
				<span class="flex flex-row gap-4 items-center"
					><Mail
						class="group-hover:text-ctp-mauve group-focus/link:text-ctp-mauve"
					/>Contact Me</span
				>
				<span>
					{#each shortcuts.email.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</a>
		</li>
		<li class="group hover:cursor-pointer">
			<button
				id="qr"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				on:click={() => {
					qrStore.toggle();
				}}
			>
				<span class="flex flex-row gap-4 items-center">
					<QrCode class="group-hover:text-ctp-teal group-focus/link:text-ctp-teal" />
					QR Code
				</span>
				<span>
					{#each shortcuts.qr.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</button>
		</li>
		<li class="group cursor-none hover:cursor-pointer">
			<button
				id="keybinds"
				class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-[#313346] gap-2 items-center justify-between hover:bg-[#313346]"
				on:click={() => {
					window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }));
				}}
			>
				<span class="flex flex-row gap-4 items-center"
					><Keyboard
						class="group-hover:text-ctp-mauve group-focus/link:text-ctp-mauve"
					/>Keybinds</span
				>
				<span>
					{#each shortcuts.keybinds.split('') as char, i}
						{@const currentShortcutSequence = getCurrentShortcutSequence()}
						<span
							class={i < currentShortcutSequence.length &&
							char === currentShortcutSequence[i]
								? 'bg-ctp-subtext0 text-ctp-base'
								: ''}>{char}</span
						>
					{/each}
				</span>
			</button>
		</li>
	</ul>
</main>

<style>
	@media (min-width: 1024px) {
		.link-list {
			font-size: 0.875rem;
		}
		.link {
			padding: 0.5rem 1rem;
		}
		.link-sequence {
			font-size: 0.875rem;
		}
	}

	a:focus, button:focus {
		outline: none;
	}

	.group-link {
		display: flex;
		align_items: center;
		justify-content: space-between;
	}

	.group:hover .group-link,
	.group:hover button {
		background-color: #313346;
	}

	.group-link:focus,
	button:focus {
		background-color: #313346;
	}

	.group-link:hover,
	button:hover {
		background_color: #313346;
	}
</style>