<script lang="ts">
	import { ExternalLinkIcon } from 'lucide-svelte';
	import { onDestroy, onMount } from 'svelte';
	import { createVimSectionNav } from '$lib/vim-nav.svelte';
	import { goto } from '$app/navigation';
	import { setFocusedIndex } from '../mode.svelte';

	const resume = {
		title: 'Nathanael Dorsey',
		subtitle: 'Software Engineer (Java) / Security Engineer',
		event:
			"Software Engineer · MS Cyber & Information Security · St. John's University, 2026",
		date: 'New York, NY',
		location: '',
		role: 'AI Security · Web Application Security · Cloud Security',
		description:
			"Software engineer with a focus on the intersection of software engineering and security — building production-grade systems in Java/Spring Boot while specializing in AI security, web application security, and cloud security. Graduate of St. John's University (ABET/NSA accredited).",
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/NathanaelDorsey'
			},
			{
				label: 'Download Resume (PDF)',
				url: 'https://github.com/NathanaelDorsey/nathanaeldorsey.dev/releases/download/v1.0.0/Nathanael_Dorsey_Resume.pdf'
			}
		],
		sections: [
			{
				id: 'education',
				title: 'Education',
				content:
					"St. John's University (ABET/NSA Accredited)\n• MS Cyber & Information Security — May 2026 | GPA: 3.54\n• BS Computer Science, Cyber Security Systems — May 2024 | GPA: 2.97"
			},
			{
				id: 'skills',
				title: 'Skills',
				content:
					'Languages: Java 25/21, TypeScript, Python, Lua, SQL\nJava: Spring Boot 4/3, Spring Security, Spring Data JPA, Flyway, Testcontainers, JUnit 5, jqwik, Lombok, Maven\nFrontend: React 18, Vite, TypeScript, TanStack Query, React Router v6, openapi-fetch, CSS Variables\nSecurity: Burp Suite, MobSF, JADX-GUI, Metasploit, Nmap, OpenVAS, Wireshark, OWASP MASVS/Top 10, CWE mapping, PRISMA\nDevOps/Cloud: Docker, Podman, GitHub Actions, Nginx, MySQL, H2, Flyway, Micrometer/Prometheus/Grafana, Cloudflare Workers\nAI/ML: llama.cpp, local LLM inference, model switching, vision (LLaVA), blink.cmp integration'
			},
			{
				id: 'experience',
				title: 'Experience',
				content:
					"Team Captain (Methodology ×4 weeks) + M8 Security Misconfigurations Lead — Mobile Browser Security Capstone (CYB 790)\nAnalyzed 19/20 browsers affected (95%); Janus vuln (35%); 126 M9 storage issues; 34-page IEEE paper, 40 refs.\n\nFront-End Lead — St. John's E-Commerce App\nFull-stack JavaFX/Java/MySQL e-commerce platform. Product listings, cart, transactions. 3-person team."
			},
			{
				id: 'projects',
				title: 'Projects',
				content:
					"StormMarket — Production-grade Spring Boot 4.1 e-commerce platform with React 18 + TypeScript frontend. JWT + httpOnly refresh tokens, 188 tests, CI/CD with GitHub Actions.\ncustom_ai.nvim — Local LLM integration for Neovim via llama.cpp. Auto-detects running model, vision support (LLaVA), inline AI completion via blink.cmp.\nMobile Browser Security Capstone — PRISMA systematic review of 20 Android browsers via MobSF/JADX-GUI/Burp Suite.\nSt. John's E-Commerce App — Full-stack JavaFX/Java/MySQL e-commerce platform.\nBankingApplication — Java banking system with checking/savings accounts, SecureAccountManager.\nDSA Bootcamp Java — Active progress through 200+ LeetCode problems."
			},
			{
				id: 'focus',
				title: 'Focus Areas',
				content:
					'AI Security — LLM threat modeling (prompt injection, data poisoning, agent sandboxing), RAG security, guardrails (NeMo, LLM Guard), red teaming (Garak, PromptFoo), AI supply chain (pickle, HF Hub), building LLM/RAG from scratch.\nWeb Application Security — OWASP Top 10 / MASVS, secure coding (Spring Security, JWT, input validation), Burp Suite/PortSwigger, SQLi/XSS/CSRF/SSRF, secure SDLC, CI/CD security gates (SAST/DAST/SCA).\nCloud Security — AWS Security Specialty track, CKS, IaC security (Terraform, Checkov, tfsec, OPA), container/K8s security (Falco, Kyverno, Trivy), CSPM (Prowler, ScoutSuite), AWSGoat/cloudgoat labs.'
			}
		]
	};

	const nav = createVimSectionNav({
		getCount: () => resume.sections.length,
		onOpen: () => {
			goto('/');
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
			resume.md
		</div>
		<h1 class="text-center lg:text-3xl text-xl text-spider-fg font-bold">
			{resume.title}
		</h1>
		<p class="text-center text-spider-gray text-lg">{resume.subtitle}</p>
		<div
			class="flex flex-wrap justify-center gap-4 text-center text-sm text-spider-gray"
		>
			<span>{resume.event}</span>
			<span class="text-spider-gray">·</span>
			<span>{resume.date}</span>
		</div>
		<div class="text-center text-spider-gray text-sm px-4">{resume.role}</div>
	</div>

	<!-- Description and Links -->
	<div class="flex flex-col gap-4 mb-8 text-sm text-spider-gray">
		<p>{resume.description}</p>
		<div class="flex flex-wrap justify-center gap-4">
			{#each resume.links as link}
				<a
					href={link.url}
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
		{#each resume.sections as section, i}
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
					<span class="text-spider-fg font-semibold text-lg">
						{section.title}
					</span>
				</div>
				<div class="text-spider-gray whitespace-pre-wrap leading-relaxed">
					{section.content}
				</div>
			</button>
		{/each}
	</div>

	<a
		href="/"
		data-sveltekit-reload
		class="text-spider-blue hover:text-mode-color hover:bg-spider-gray-dk px-2 py-0.5 transition-colors"
	>
		← :bprev
	</a>

	<!-- Help text -->
	<div class="text-spider-gray text-xs mt-12 mb-4">
		Navigation: j/k (down/up), gg (top), G (bottom), gb (go back)
	</div>
</main>
