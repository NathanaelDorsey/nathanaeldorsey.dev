<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { createVimSectionNav } from '$lib/vim-nav.svelte';
	import { setFocusedIndex } from '../mode.svelte';

	const RESUME_URL =
		'https://github.com/NathanaelDorsey/NathanaelDorsey/releases/download/v1.0.0/Nathanael_Dorsey_Resume.pdf';

	const nav = createVimSectionNav({
		getCount: () => 5,
		onOpen: () => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')
	});

	onMount(() => setFocusedIndex(0));
	onDestroy(() => {
		nav.destroy();
		setFocusedIndex(undefined);
	});
</script>

<svelte:window onkeydown={nav.handleKeydown} />

<main class="overview-container">
	<header class="overview-header">
		<h1>Nathanael Dorsey</h1>
		<p class="overview-subtitle">Software Engineer · MS Cyber '26</p>
		<div class="overview-links">
			<a
				href="https://github.com/NathanaelDorsey"
				target="_blank"
				rel="noopener noreferrer"
				class="overview-link"
			>
				<svg
					class="icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path
						d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
					></path>
					<path d="M9 18c-4.51 2-5-2-7-2"></path>
				</svg>
				GitHub
			</a>
			<a
				href="https://linkedin.com/in/nathanael-d-379779212/"
				target="_blank"
				rel="noopener noreferrer"
				class="overview-link"
			>
				<svg
					class="icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path
						d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
					></path>
					<rect width="4" height="12" x="2" y="9"></rect>
					<circle cx="4" cy="4" r="2"></circle>
				</svg>
				LinkedIn
			</a>
			<a href="/capstone" class="overview-link">
				<svg
					class="icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
					></path>
					<path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
					<path d="M10 9H8"></path>
					<path d="M16 13H8"></path>
					<path d="M16 17H8"></path>
				</svg>
				Capstone
			</a>
			<a
				href={RESUME_URL}
				target="_blank"
				rel="noopener noreferrer"
				class="overview-link resume-link"
			>
				<svg
					class="icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
					></path>
					<path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
					<path d="M10 9H8"></path>
					<path d="M16 13H8"></path>
					<path d="M16 17H8"></path>
				</svg>
				Resume
			</a>
			<a href="mailto:nathanaeldorsey@gmail.com" class="overview-link">
				<svg
					class="icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<rect width="20" height="16" x="2" y="4" rx="2"></rect>
					<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
				</svg>
				Contact
			</a>
		</div>
		<div class="mt-4">
			<a
				href="/"
				class="text-spider-blue hover:text-mode-color hover:bg-spider-gray-dk px-2 py-0.5 text-sm transition-colors"
			>
				← :bprev
			</a>
		</div>
	</header>

	<section
		data-vim-section={0}
		class:vim-selected={nav.selectedIndex === 0}
		aria-labelledby="about-heading"
	>
		<h2 id="about-heading">About</h2>
		<p style="max-width: 65ch; line-height: 1.7;">
			Master of Science in Cyber & Information Security & Bachelor of Science in
			Computer Science, graduate of St. John's University (ABET/NSA accredited).
			Focused on the intersection of software engineering and security —
			building production-grade systems in Java/Spring Boot while specializing
			in AI security, web application security, and cloud security.
		</p>
	</section>

	<section
		data-vim-section={1}
		class:vim-selected={nav.selectedIndex === 1}
		aria-labelledby="projects-heading"
	>
		<h2 id="projects-heading">Projects</h2>
		<div class="card-grid">
			<article class="card">
				<h3>
					<a
						href="https://github.com/NathanaelDorsey/stormmarket"
						target="_blank"
						rel="noopener">StormMarket</a
					>
				</h3>
				<p>
					Production-grade Spring Boot 4.1 e-commerce platform with React 18 +
					TypeScript frontend. JWT access + httpOnly refresh tokens, environment
					profiles (local/demo/prod), 188 tests (Testcontainers, jqwik), JaCoCo
					56%/40%/58%, SpotBugs/FindSecBugs clean, CI/CD with GitHub Actions.
				</p>
				<div class="tags">
					<span class="tag">Java 25</span>
					<span class="tag">Spring Boot 4.1</span>
					<span class="tag">React 18</span>
					<span class="tag">TypeScript</span>
					<span class="tag">Testcontainers</span>
					<span class="tag">jqwik</span>
				</div>
			</article>

			<article class="card">
				<h3>Mobile Browser Security Capstone</h3>
				<p>
					PRISMA systematic review of 20 Android browsers via
					MobSF/JADX-GUI/Burp Suite. Team Captain (Methodology ×4 weeks) + M8
					Security Misconfigurations lead. 95% browsers affected; Janus vuln
					(35%), 126 M9 storage issues. 34-page IEEE paper, 40 refs. OWASP MASVS
					M4/M5/M6/M8/M9/M10.
				</p>
				<div class="tags">
					<span class="tag">MobSF</span>
					<span class="tag">JADX-GUI</span>
					<span class="tag">Burp Suite</span>
					<span class="tag">PRISMA</span>
					<span class="tag">OWASP MASVS</span>
				</div>
			</article>

			<article class="card">
				<h3>
					<a
						href="https://github.com/NathanaelDorsey/custom_ai.nvim"
						target="_blank"
						rel="noopener">custom_ai.nvim</a
					>
				</h3>
				<p>
					Local LLM integration for Neovim via llama.cpp. Auto-detects running
					model, model switching, vision support (LLaVA), message queue,
					file-aware chat, inline AI completion via blink.cmp with
					LSP+Treesitter context. Container-aware (podman/docker).
				</p>
				<div class="tags">
					<span class="tag">Lua</span>
					<span class="tag">llama.cpp</span>
					<span class="tag">Neovim</span>
					<span class="tag">blink.cmp</span>
					<span class="tag">Local AI</span>
				</div>
			</article>

			<article class="card">
				<h3>
					<a
						href="https://github.com/NathanaelDorsey/St.-Johns-E-Commerce-App"
						target="_blank"
						rel="noopener">St. John's E-Commerce App</a
					>
				</h3>
				<p>
					Full-stack JavaFX/Java/MySQL e-commerce platform. Product listings,
					cart, transactions. 3-person team (front-end lead).
				</p>
				<div class="tags">
					<span class="tag">JavaFX</span>
					<span class="tag">Java</span>
					<span class="tag">MySQL</span>
				</div>
			</article>

			<article class="card">
				<h3>
					<a
						href="https://github.com/NathanaelDorsey/BankingApplication"
						target="_blank"
						rel="noopener">BankingApplication</a
					>
				</h3>
				<p>
					Java banking system with checking/savings accounts, custom exception
					handling, SecureAccountManager for sensitive data.
				</p>
				<div class="tags">
					<span class="tag">Java</span>
					<span class="tag">Secure Coding</span>
				</div>
			</article>

			<article class="card">
				<h3>DSA Bootcamp Java</h3>
				<p>
					Active progress through 200+ LeetCode problems
					(kunal-kushwaha/DSA-Bootcamp-Java). Arrays, Strings, Two Pointers,
					Sliding Window, Recursion, Trees, Graphs, DP.
				</p>
				<div class="tags">
					<span class="tag">Java</span>
					<span class="tag">LeetCode</span>
					<span class="tag">DSA</span>
				</div>
			</article>
		</div>
	</section>

	<section
		data-vim-section={2}
		class:vim-selected={nav.selectedIndex === 2}
		aria-labelledby="skills-heading"
	>
		<h2 id="skills-heading">Skills</h2>
		<div class="skills-grid">
			<span class="skill">Java 25/21</span>
			<span class="skill">Spring Boot 4/3</span>
			<span class="skill">Spring Security</span>
			<span class="skill">Spring Data JPA</span>
			<span class="skill">Flyway</span>
			<span class="skill">Testcontainers</span>
			<span class="skill">JUnit 5</span>
			<span class="skill">jqwik</span>
			<span class="skill">TypeScript</span>
			<span class="skill">React 18</span>
			<span class="skill">Vite</span>
			<span class="skill">Python</span>
			<span class="skill">Lua</span>
			<span class="skill">SQL</span>
			<span class="skill">Docker</span>
			<span class="skill">Podman</span>
			<span class="skill">GitHub Actions</span>
			<span class="skill">Nginx</span>
			<span class="skill">MySQL</span>
			<span class="skill">H2</span>
			<span class="skill">llama.cpp</span>
			<span class="skill">MobSF</span>
			<span class="skill">JADX-GUI</span>
			<span class="skill">Burp Suite</span>
			<span class="skill">OWASP MASVS</span>
			<span class="skill">PRISMA</span>
			<span class="skill">Neovim</span>
		</div>
	</section>

	<section
		data-vim-section={3}
		class:vim-selected={nav.selectedIndex === 3}
		aria-labelledby="education-heading"
	>
		<h2 id="education-heading">Education</h2>
		<div class="card-grid">
			<article class="card">
				<h3>St. John's University</h3>
				<p><strong>MS Cyber & Information Security</strong> — May 2026</p>
				<p>ABET/NSA Accredited</p>
			</article>
			<article class="card">
				<h3>St. John's University</h3>
				<p>
					<strong>BS Computer Science, Cyber Security Systems</strong> — May 2024
				</p>
				<p>ABET/NSA Accredited</p>
			</article>
		</div>
	</section>

	<section
		data-vim-section={4}
		class:vim-selected={nav.selectedIndex === 4}
		aria-labelledby="focus-heading"
	>
		<h2 id="focus-heading">Focus Areas</h2>
		<div class="card-grid">
			<article class="card">
				<h3>AI Security</h3>
				<p>
					LLM threat modeling (prompt injection, data poisoning, agent
					sandboxing), RAG security, guardrails (NeMo, LLM Guard), red teaming
					(Garak, PromptFoo), AI supply chain (pickle, HF Hub), building LLM/RAG
					from scratch.
				</p>
			</article>
			<article class="card">
				<h3>Web Application Security</h3>
				<p>
					OWASP Top 10 / MASVS, secure coding (Spring Security, JWT, input
					validation), Burp Suite/PortSwigger, SQLi/XSS/CSRF/SSRF, secure SDLC,
					CI/CD security gates (SAST/DAST/SCA).
				</p>
			</article>
			<article class="card">
				<h3>Cloud Security</h3>
				<p>
					AWS Security Specialty track, CKS, IaC security (Terraform, Checkov,
					tfsec, OPA), container/K8s security (Falco, Kyverno, Trivy), CSPM
					(Prowler, ScoutSuite), AWSGoat/cloudgoat labs.
				</p>
			</article>
		</div>
	</section>
</main>

<style>
	.overview-container {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem 1rem;
		font-family: 'JetBrains Mono', monospace;
		color: var(--fg);
	}

	.overview-header {
		text-align: center;
		margin-bottom: 3rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--border);
	}

	.overview-header h1 {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
		background: linear-gradient(90deg, #ff4d4d, #5a7df4);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.overview-subtitle {
		font-size: 1.25rem;
		color: var(--muted);
		margin-bottom: 1.5rem;
	}

	.overview-links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
	}

	.overview-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 6px;
		color: var(--fg);
		text-decoration: none;
		font-size: 0.875rem;
		transition: all 0.2s ease;
	}

	.overview-link:hover {
		border-color: var(--mode-color);
		background: var(--bg);
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
	}

	.overview-link.resume-link {
		border-color: #ff4d4d;
		background: linear-gradient(
			90deg,
			rgba(255, 77, 77, 0.1),
			rgba(255, 77, 77, 0.05)
		);
	}

	.overview-link.resume-link:hover {
		border-color: #ff4d4d;
		box-shadow: 0 4px 12px rgba(255, 77, 77, 0.3);
	}

	.overview-link .icon {
		width: 18px;
		height: 18px;
	}

	section {
		margin-bottom: 3rem;
		padding: 1rem;
		border: 1px solid transparent;
		border-radius: 6px;
		transition:
			border-color 0.2s,
			background-color 0.2s;
	}

	section.vim-selected {
		border-color: var(--mode-color);
		background: rgba(49, 51, 70, 0.25);
	}

	h2 {
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--mode-color);
		margin-bottom: 1.5rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--border);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	p {
		line-height: 1.7;
		color: var(--fg);
		margin: 0.75rem 0;
	}

	.card-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1.5rem;
	}

	.card {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 1.5rem;
		transition:
			border-color 0.2s,
			transform 0.2s;
	}

	.card:hover {
		border-color: var(--mode-color);
		transform: translateY(-2px);
	}

	.card h3 {
		font-size: 1.125rem;
		font-weight: 600;
		color: var(--fg);
		margin: 0 0 0.75rem;
	}

	.card h3 a {
		color: var(--fg);
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition: border-color 0.2s;
	}

	.card h3 a:hover {
		border-color: #5a7df4;
		color: #5a7df4;
	}

	.card p {
		color: var(--fg);
		font-size: 0.875rem;
		line-height: 1.6;
		margin: 0.75rem 0;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}

	.tag {
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.25rem 0.625rem;
		border-radius: 4px;
		font-size: 0.75rem;
		color: var(--fg);
	}

	.skills-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.skill {
		background: var(--card);
		border: 1px solid var(--border);
		padding: 0.375rem 0.75rem;
		border-radius: 4px;
		font-size: 0.875rem;
		color: var(--fg);
	}

	@media (max-width: 640px) {
		.overview-header h1 {
			font-size: 1.75rem;
		}
		.overview-links {
			flex-direction: column;
			align-items: center;
		}
		.overview-link {
			width: 100%;
			justify-content: center;
		}
		.card-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
