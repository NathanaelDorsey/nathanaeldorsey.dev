<script lang="ts">
	import type { ComponentType, Snippet } from 'svelte';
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
	import { getCurrentShortcutSequence, toggleModal } from './mode.svelte';

	type MenuItem =
		| {
				id: string;
				label: string;
				shortcut: string;
				icon: ComponentType;
				hoverClass: string;
				href: string;
				external?: boolean;
		  }
		| {
				id: string;
				label: string;
				shortcut: string;
				icon: ComponentType;
				hoverClass: string;
				onclick: () => void;
		  };

	const menuItems: MenuItem[] = [
		{
			id: 'overview',
			label: 'Overview',
			shortcut: 'go',
			icon: Globe,
			hoverClass:
				'group-hover:text-spider-blue group-focus/link:text-spider-blue',
			href: '/overview'
		},
		{
			id: 'github',
			label: 'GitHub',
			shortcut: 'ggh',
			icon: Github,
			hoverClass: 'group-hover:text-[#2dba4e] group-focus/link:text-[#2dba4e]',
			href: 'https://github.com/NathanaelDorsey',
			external: true
		},
		{
			id: 'linkedin',
			label: 'LinkedIn',
			shortcut: 'gli',
			icon: Linkedin,
			hoverClass: 'group-hover:text-[#0a66c2] group-focus/link:text-[#0a66c2]',
			href: 'https://linkedin.com/in/nathanael-d-379779212/',
			external: true
		},
		{
			id: 'capstone',
			label: 'Capstone',
			shortcut: 'gc',
			icon: FileText,
			hoverClass:
				'group-hover:text-spider-orange group-focus/link:text-spider-orange',
			href: '/capstone'
		},
		{
			id: 'resume',
			label: 'Resume',
			shortcut: 'gr',
			icon: FileText,
			hoverClass:
				'group-hover:text-spider-red group-focus/link:text-spider-red',
			href: 'https://github.com/NathanaelDorsey/nathanaeldorsey.dev/releases/download/v1.0.0/Nathanael_Dorsey_Resume.pdf',
			external: true
		},
		{
			id: 'email',
			label: 'Contact Me',
			shortcut: 'gcm',
			icon: Mail,
			hoverClass:
				'group-hover:text-spider-magenta group-focus/link:text-spider-magenta',
			href: 'mailto:nathanaeldorsey@gmail.com',
			external: true
		},
		{
			id: 'qr',
			label: 'QR Code',
			shortcut: 'gqr',
			icon: QrCode,
			hoverClass:
				'group-hover:text-spider-cyan group-focus/link:text-spider-cyan',
			onclick: () => toggleModal('qr')
		},
		{
			id: 'keybinds',
			label: 'Keybinds',
			shortcut: '?',
			icon: Keyboard,
			hoverClass:
				'group-hover:text-spider-magenta group-focus/link:text-spider-magenta',
			onclick: () => toggleModal('keybinds')
		}
	];

	let sequence = $derived(getCurrentShortcutSequence());
</script>

{#snippet shortcutBadge(shortcut: string)}
	<span>
		{#each shortcut.split('') as char, i}
			<span
				class={i < sequence.length && char === sequence[i]
					? 'bg-spider-fg text-spider-base'
					: ''}>{char}</span
			>
		{/each}
	</span>
{/snippet}

<main
	id="main"
	class="flex flex-col mx-auto mt-16 gap-5 items-center text-spider-fg"
>
	<Ascii />
	<p class="text-center lg:text-3xl text-xl text-spider-base bg-mode-color p-3">
		software engineer · ai & web app security
	</p>
	<ul
		class="flex flex-col w-11/12 max-w-lg gap-2 lg:mt-6 mt-2 mb-8 lg:text-[22px] text-base"
	>
		{#each menuItems as item}
			{@const Icon = item.icon}
			<li class="group hover:cursor-pointer">
				{#if 'href' in item}
					<a
						id={item.id}
						class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-spider-gray-dk gap-2 items-center justify-between hover:bg-spider-gray-dk"
						href={item.href}
						target={item.external ? '_blank' : undefined}
						rel={item.external ? 'noopener noreferrer' : undefined}
					>
						<span class="flex flex-row gap-4 items-center">
							<Icon class={item.hoverClass} />
							{item.label}
						</span>
						{@render shortcutBadge(item.shortcut)}
					</a>
				{:else}
					<button
						id={item.id}
						type="button"
						class="flex group/link flex-row h-full w-full p-2 focus:outline-none focus:bg-spider-gray-dk gap-2 items-center justify-between hover:bg-spider-gray-dk"
						onclick={item.onclick}
					>
						<span class="flex flex-row gap-4 items-center">
							<Icon class={item.hoverClass} />
							{item.label}
						</span>
						{@render shortcutBadge(item.shortcut)}
					</button>
				{/if}
			</li>
		{/each}
	</ul>
</main>
