<script lang="ts">
	import { ExternalLinkIcon } from 'lucide-svelte';
	import { onDestroy, onMount } from 'svelte';
	import { createVimSectionNav } from '$lib/vim-nav.svelte';
	import { goto } from '$app/navigation';
	import { setFocusedIndex } from '../mode.svelte';

	const resume = {
		title: 'Nathanael M. Dorsey',
		subtitle: 'Software Engineer (Java) / Security Engineer',
		event:
			'New York, NY · nathanaeldorsey@gmail.com · linkedin.com/in/nathanael-d · github.com/NathanaelDorsey',
		date: 'St. John’s University, ABET/NSA Accredited · May 2026 · MS Cyber & Information Security',
		location: '',
		role: 'BS Computer Science, Cyber Security Systems · May 2024',
		description:
			'Software engineer focused on the intersection of software engineering and security — building production-grade systems in Java while specializing in AI security, web application security, and cloud security.',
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
				content: `St. John’s University (ABET/NSA Accredited)
• MS Cyber & Information Security — May 2026 | GPA: 3.54
• BS Computer Science, Cyber Security Systems — May 2024

Coursework:
• Cybersecurity: Digital Forensics, Network Security, Cryptography, Cyber Threat Detection, Secure Software Development
• Computer Science: Programming Fundamentals (Java), Data Structures, Software Engineering, Software Design Methods
• Networking & Systems: Computer Networks, Database Management, Web Application Development

Digital Forensics
• Conducted hands-on forensic and malware analysis using tools like Autopsy, Volatility, Nmap, Wireshark, and VirusTotal
• Investigated system memory, network activity, and malicious software to identify potential security threats
• Used virtual machines to analyze malware samples in a controlled environment

Penetration Testing & Ethical Hacking
• Worked in a team conducting a penetration test and assessing vulnerabilities
• Focused on reconnaissance using Recon-ng to gather and analyze target information
• Applied security testing techniques to identify potential risks
• Developed reports detailing findings and suggested improvements`
			},
			{
				id: 'skills',
				title: 'Skills',
				content: `General Skills:
GitHub, Linux, MS Office, OWASP Top 10, Risk Assessment, Software/Hardware Computer Installation, Troubleshooting & Repair, Vulnerability Management, Windows

Technical Skills:
Burp Suite, HTML, Java, JavaScript, Metasploit, Nmap, OpenVAS, Python, SQL, Wireshark`
			},
			{
				id: 'experience',
				title: 'Experience',
				content: `St. John's University — Facilities Student Worker — May 2026
• Triaged 300–500 WebTMA tickets by urgency, location, request type, and technician availability
• Responded to 500+ calls while documenting issues, updates, and resolutions in the ticketing system
• Routed and escalated work orders to appropriate technicians to support timely issue resolution
• Processed storeroom and purchase orders in WebTMA while maintaining accurate operational records

St. John's University — Men's Basketball Team Manager — March 2024
• Coordinated daily team operations, including practice setup, equipment readiness, and staff support under the Leadership of Naismith Memorial Hall of Fame Coach Rick Pitino
• Supported coaches and players during drills, workouts, and team activities
• Managed inventory of equipment and supplies, optimizing utilization for practices and games
• Executed setup, breakdown, and procedural tasks to ensure smooth practice and game operations

References provided upon request`
			},
			{
				id: 'projects',
				title: 'Projects',
				content: `St. John's E-Commerce App
Technical Skills: Javafx front-end, Java back-end, MYSQL Database

Secure Banking Application
Technical Skills: Java, object-oriented programming (OOP), custom exception handling, testing, and secure data handling

Single Page Quiz Application
Technical Skills: HTML, CSS for styling, JavaScript for interactivity, Handlebars for dynamic content rendering`
			},
			{
				id: 'focus',
				title: 'Focus Areas',
				content: `AI Security — LLM threat modeling (prompt injection, data poisoning, agent sandboxing), RAG security, guardrails (NeMo, LLM Guard), red teaming (Garak, PromptFoo), AI supply chain (pickle, HF Hub), building LLM/RAG from scratch.

Web Application Security — OWASP Top 10 / MASVS, secure coding (Spring Security, JWT, input validation), Burp Suite/PortSwigger, SQLi/XSS/CSRF/SSRF, secure SDLC, CI/CD security gates (SAST/DAST/SCA).

Cloud Security — AWS Security Specialty track, CKS, IaC security (Terraform, Checkov, tfsec, OPA), container/K8s security (Falco, Kyverno, Trivy), CSPM (Prowler, ScoutSuite), AWSGoat/cloudgoat labs.`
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
				onkeydown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						nav.select(i);
					}
				}}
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
