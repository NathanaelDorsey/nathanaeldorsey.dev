<script lang="ts">
	import { ExternalLinkIcon } from 'lucide-svelte';
	import { onDestroy, onMount } from 'svelte';
	import { createVimSectionNav } from '$lib/vim-nav.svelte';
	import { setFocusedIndex } from '../mode.svelte';

	const capstone = {
		title: 'Evaluating Security & Privacy of Mobile Web Browsers',
		subtitle: 'PRISMA Systematic Review — 20 Android Browsers',
		event: "Capstone Project (CYB 790) — St. John's University",
		date: 'Fall 2025',
		location: 'Queens, NY',
		role: 'Team Captain — Methodology (Weeks 1, 5, 9, 13) + M8 Security Misconfigurations Lead',
		description:
			'PRISMA systematic review of 20 Android browsers via MobSF/JADX-GUI/Burp Suite. 95% browsers affected; Janus vuln (35%), 126 M9 storage issues. 34-page IEEE paper, 40 refs. OWASP MASVS M4/M5/M6/M8/M9/M10.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/NathanaelDorsey/Mobile-Browser-Security-Capstone'
			},
			{
				label: 'Paper (PDF)',
				url: 'https://github.com/NathanaelDorsey/NathanaelDorsey/releases/download/capstone-v1.0/capstone.pdf'
			}
		],
		sections: [
			{
				id: 'overview',
				title: 'Overview',
				content:
					'A 14-week, 6-person capstone project evaluating the security and privacy posture of 20 Android web browsers. Used PRISMA systematic review methodology (215 initial apps → 20 selected) combined with static/dynamic analysis pipeline via MobSF, JADX-GUI, and Burp Suite Proxy. Mapped findings to OWASP Mobile Top 10 (M4, M5, M6, M8, M9, M10) and MASVS controls with CWE mapping.'
			},
			{
				id: 'methodology',
				title: 'Methodology',
				content:
					'PRISMA 2020 systematic review framework. Search terms: "private browser", "chromium browser" on Google Play & APKPure. 215 initial records → 160 after deduplication → 50 screened → 20 final. Static analysis via MobSF on all 20 APKs. Dynamic analysis via Burp Suite traffic interception. Manual false-positive reduction via JADX-GUI source code validation.'
			},
			{
				id: 'my-contributions',
				title: 'My Contributions',
				content:
					'• Team Captain for Methodology (4 weeks across 14-week project: Weeks 1, 5, 9, 13)\n• M8 Security Misconfigurations Lead: Analyzed 19/20 browsers affected (95%); Chrome only clean; Yandex highest (72 findings); Janus vulnerability in 35%; debuggable builds, unsafe WebView settings, exported components without permission enforcement\n• MobSF Pipeline: Set up and ran static analysis on 20 APKs; generated reports; documented package name, version, ratings, MobSF score\n• False Positive Reduction: Manual JADX-GUI validation of MobSF findings; eliminated 22 spurious SQLi findings (execSQL/rawQuery with hardcoded/local variables)\n• PRISMA Search Design: Defined Google Play/APKPure search terms; 215 initial records → 160 after dedup → 50 screened → 20 final\n• LaTeX/Overleaf: Co-authored methodology, findings, and results sections; managed collaborative writing with role assignments\n• International Collaboration: Coordinated with virtual exchange partners (COIL/VE); cross-cultural research on South American cyber customs'
			},
			{
				id: 'key-findings',
				title: 'Key Findings',
				content:
					'M8 — Security Misconfigurations: 95% of browsers affected (19/20); exported activities/services/receivers; Janus vuln (35%); debuggable builds; unsafe WebView settings\nM9 — Insecure Storage: 126 findings across all 20 browsers; logs, external storage, hardcoded secrets, temp files, unencrypted SQLite\nM10 — Weak Cryptography: SHA-1/MD5 in Avast; CBC padding oracle risk in Opera; validated via Cipher.getInstance, MessageDigest, SecureRandom\nM6 — Excessive Permissions: Trackers, clipboard access, IP disclosure across all browsers including privacy-focused ones\nM5 — Network Security: Cleartext HTTP, cert validation gaps; validated via Burp Suite traffic interception\nM4 — Code Injection: SQLi via raw SQLite (Dolphin Browser); WebView addJavascriptInterface risks; 22 false positives eliminated'
			},
			{
				id: 'recommendations',
				title: 'Recommendations',
				content:
					'• Chrome & Firefox Focus as most secure browsers for Android\n• MASVS-STORAGE baseline in CI/CD pipelines\n• Parameterized queries for all database operations\n• Encrypted SQLite (SQLCipher) for sensitive data\n• Logging sanitization to prevent PII/secret leakage\n• Regular MobSF scanning in release pipeline'
			},
			{
				id: 'deliverables',
				title: 'Deliverables',
				content:
					'• 34-page IEEE-style research paper (40 references)\n• Raw data collection with charts (Drafts I-III → Final)\n• M8/M9/M10 results tables and visualizations\n• PRISMA flow diagram\n• Team presentation slides\n• GitHub repository with all artifacts'
			}
		]
	};

	const nav = createVimSectionNav({
		getCount: () => capstone.sections.length,
		onOpen: () => {
			const firstLink = capstone.links[0]?.url;
			if (firstLink) window.open(firstLink, '_blank', 'noopener,noreferrer');
		}
	});

	onMount(() => setFocusedIndex(0));
	onDestroy(() => {
		nav.destroy();
		setFocusedIndex(undefined);
	});
</script>

<svelte:window onkeydown={nav.handleKeydown} />

<main
	class="flex flex-col mx-auto mt-12 text-spider-fg font-mono w-3/4 max-w-4xl"
>
	<!-- Header section -->
	<div class="flex flex-col gap-3 mb-8 items-center">
		<div class="text-spider-base bg-mode-color px-3 py-1 text-lg">
			capstone.md
		</div>
		<h1 class="text-center lg:text-3xl text-xl text-spider-fg font-bold">
			{capstone.title}
		</h1>
		<p class="text-center text-spider-gray text-lg">{capstone.subtitle}</p>
		<div
			class="flex flex-wrap justify-center gap-4 text-center text-sm text-spider-gray"
		>
			<span>{capstone.event}</span>
			<span class="text-spider-gray">·</span>
			<span>{capstone.date}</span>
			<span class="text-spider-gray">·</span>
			<span>{capstone.location}</span>
		</div>
		<div class="text-center text-spider-gray text-sm px-4">{capstone.role}</div>
		<a
			href="/"
			class="text-spider-blue hover:text-mode-color hover:bg-spider-gray-dk px-2 py-0.5 transition-colors"
		>
			← :bprev
		</a>
	</div>

	<!-- Description and Links -->
	<div class="flex flex-col gap-4 mb-8 text-sm text-spider-gray">
		<p>{capstone.description}</p>
		<div class="flex flex-wrap justify-center gap-4">
			{#each capstone.links as link}
				<a
					href={link.url}
					target="_blank"
					rel="noopener noreferrer"
					class="text-spider-blue hover:text-mode-color hover:underline flex items-center gap-1"
				>
					<ExternalLinkIcon size={12} />
					{link.label}
				</a>
			{/each}
		</div>
	</div>

	<!-- Sections -->
	<div class="flex flex-col gap-6">
		{#each capstone.sections as section, i}
			{@const isSelected = nav.selectedIndex === i}
			<button
				type="button"
				data-vim-section={i}
				tabindex={isSelected ? 0 : -1}
				class="group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {isSelected
					? 'bg-spider-gray-dk border-mode-color'
					: ''}"
				onclick={() => nav.select(i)}
			>
				<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
					<span class="text-spider-gray shrink-0 select-none">{i + 1}.</span>
					<span class="text-spider-fg font-semibold text-lg"
						>{section.title}</span
					>
				</div>
				<div class="text-spider-gray whitespace-pre-wrap leading-relaxed">
					{section.content}
				</div>
			</button>
		{/each}
	</div>

	<!-- Help text -->
	<div class="text-spider-gray text-xs mt-12 mb-4">
		" Navigation: j/k (down/up), gg (top), G (bottom), Enter/o (open first link)
	</div>
</main>
