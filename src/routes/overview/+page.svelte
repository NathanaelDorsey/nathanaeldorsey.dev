<script lang="ts">
	import { onDestroy } from 'svelte';
	import { createVimSectionNav } from '$lib/vim-nav.svelte';
	import { goto } from '$app/navigation';

	const nav = createVimSectionNav({
		getCount: () => 5,
		scrollIntoView: true,
		onOpen: () => {
			// 'b' goes back to the main menu
			goto('/');
		}
	});

	onDestroy(() => {
		nav.destroy();
	});
</script>

<svelte:window onkeydown={nav.handleKeydown} />

<main class="overview-container">
	<div
		class="block w-fit mx-auto text-center text-white text-sm px-4 py-2 mb-2 bg-spider-blue rounded"
	>
		overview.md
	</div>
	<div class="flex flex-col gap-6">
		<div
			role="button"
			data-vim-section={0}
			tabindex={nav.selectedIndex === 0 ? 0 : -1}
			class="vim-section group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {nav.selectedIndex ===
			0
				? 'bg-spider-gray-dk border-mode-color'
				: ''}"
			onclick={() => nav.select(0)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					nav.select(0);
				}
			}}
		>
			<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
				<span class="text-spider-gray shrink-0 select-none">1.</span>
				<h2 id="about-heading" class="section-heading">About</h2>
			</div>
			<p
				style="max-width: 65ch; margin: 0 auto; line-height: 1.7; text-align: center;"
			>
				Master of Science in Cyber & Information Security & Bachelor of Science
				in Computer Science, graduate of St. John's University (ABET/NSA
				accredited). Focused on the intersection of software engineering and
				security — building production-grade systems in Java/Spring Boot while
				specializing in AI security, web application security, and cloud
				security.
			</p>
		</div>

		<div
			role="button"
			data-vim-section={1}
			tabindex={nav.selectedIndex === 1 ? 0 : -1}
			class="vim-section group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {nav.selectedIndex ===
			1
				? 'bg-spider-gray-dk border-mode-color'
				: ''}"
			onclick={() => nav.select(1)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					nav.select(1);
				}
			}}
		>
			<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
				<span class="text-spider-gray shrink-0 select-none">2.</span>
				<h2 id="projects-heading" class="section-heading">Projects</h2>
			</div>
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
						TypeScript frontend. JWT access + httpOnly refresh tokens,
						environment profiles (local/demo/prod), 188 tests (Testcontainers,
						jqwik), JaCoCo 56%/40%/58%, SpotBugs/FindSecBugs clean, CI/CD with
						GitHub Actions.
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
						(35%), 126 M9 storage issues. 34-page IEEE paper, 40 refs. OWASP
						MASVS M4/M5/M6/M8/M9/M10.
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
		</div>

		<div
			role="button"
			data-vim-section={2}
			tabindex={nav.selectedIndex === 2 ? 0 : -1}
			class="vim-section group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {nav.selectedIndex ===
			2
				? 'bg-spider-gray-dk border-mode-color'
				: ''}"
			onclick={() => nav.select(2)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					nav.select(2);
				}
			}}
		>
			<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
				<span class="text-spider-gray shrink-0 select-none">3.</span>
				<h2 id="skills-heading" class="section-heading">Skills</h2>
			</div>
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
		</div>

		<div
			role="button"
			data-vim-section={3}
			tabindex={nav.selectedIndex === 3 ? 0 : -1}
			class="vim-section group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {nav.selectedIndex ===
			3
				? 'bg-spider-gray-dk border-mode-color'
				: ''}"
			onclick={() => nav.select(3)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					nav.select(3);
				}
			}}
		>
			<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
				<span class="text-spider-gray shrink-0 select-none">4.</span>
				<h2 id="education-heading" class="section-heading">Education</h2>
			</div>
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
		</div>

		<div
			role="button"
			data-vim-section={4}
			tabindex={nav.selectedIndex === 4 ? 0 : -1}
			class="vim-section group hover:bg-spider-gray-dk transition-colors px-4 py-4 cursor-pointer border border-spider-gray-ln text-left w-full {nav.selectedIndex ===
			4
				? 'bg-spider-gray-dk border-mode-color'
				: ''}"
			onclick={() => nav.select(4)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					nav.select(4);
				}
			}}
		>
			<div class="flex flex-row items-baseline gap-2 flex-wrap mb-2">
				<span class="text-spider-gray shrink-0 select-none">5.</span>
				<h2 id="focus-heading" class="section-heading">Focus Areas</h2>
			</div>
			<div class="card-grid">
				<article class="card">
					<h3>AI Security</h3>
					<p>
						LLM threat modeling (prompt injection, data poisoning, agent
						sandboxing), RAG security, guardrails (NeMo, LLM Guard), red teaming
						(Garak, PromptFoo), AI supply chain (pickle, HF Hub), building
						LLM/RAG from scratch.
					</p>
				</article>
				<article class="card">
					<h3>Web Application Security</h3>
					<p>
						OWASP Top 10 / MASVS, secure coding (Spring Security, JWT, input
						validation), Burp Suite/PortSwigger, SQLi/XSS/CSRF/SSRF, secure
						SDLC, CI/CD security gates (SAST/DAST/SCA).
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
		</div>
	</div>

	<a
		href="/"
		data-sveltekit-reload
		class="text-spider-blue hover:text-mode-color hover:bg-spider-gray-dk px-2 py-0.5 transition-colors"
	>
		← :bprev
	</a>

	<div class="text-spider-gray text-xs mt-12 mb-4">
		Navigation: j/k (down/up), gg (top), G (bottom), gb (go back)
	</div>
</main>

<style>
	.overview-container {
		max-width: 720px;
		margin: 0 auto;
		padding: 3rem 1rem 4rem;
		font-family: var(--font-mono);
		color: var(--fg);
	}

	.vim-section {
		margin-top: 2.5rem;
	}

	.section-heading {
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--muted);
		margin-bottom: 1.5rem;
		border-bottom: 1px solid var(--border);
		padding-bottom: 0.5rem;
		font-size: 1rem;
		font-weight: 700;
	}

	.card-grid {
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		display: grid;
	}

	.card {
		background: var(--card);
		border: 1px solid var(--border);
		padding: 1.5rem;
		border-radius: 6px;
		transition:
			border-color 0.15s,
			transform 0.15s;
	}

	.card:hover {
		border-color: var(--accent);
		transform: translateY(-2px);
	}

	.card h3 {
		margin-bottom: 0.5rem;
		font-size: 1.1rem;
		font-weight: 600;
	}

	.card p {
		color: var(--muted);
		margin-bottom: 1.5rem;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.card .tags {
		flex-wrap: wrap;
		gap: 0.375rem;
		display: flex;
	}

	.tag {
		background: var(--border);
		color: var(--muted);
		border-radius: 3px;
		padding: 0.125rem 0.5rem;
		font-size: 0.7rem;
		font-weight: 500;
	}

	.skills-grid {
		flex-wrap: wrap;
		gap: 0.5rem;
		display: flex;
	}

	.skill {
		background: var(--card);
		border: 1px solid var(--border);
		color: var(--fg);
		border-radius: 9999px;
		padding: 0.25rem 0.75rem;
		font-size: 0.8rem;
		transition: border-color 0.15s;
	}

	.skill:hover {
		border-color: var(--accent);
	}

	@media (width <= 640px) {
		.overview-container {
			padding: 2rem 1rem 3rem;
		}
		:root {
			--spacing: 1.25rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		* {
			transition: none !important;
			animation: none !important;
		}
	}
</style>
