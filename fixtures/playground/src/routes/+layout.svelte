<script lang="ts">
	import "./layout.css";
	import { page } from "$app/state";
	import { ThemeWatcher } from "$xvelte/styles/theme/index.js";
	import { theme } from "../lib/theme.js";
	import { categories, pages } from "../lib/examples.js";

	let { children } = $props();
	let search = $state("");
	let menuOpen = $state(false);

	const results = $derived(pages.filter(({ slug }) => slug.includes(search.toLowerCase().trim().replace(/\s+/g, "-"))));
</script>

<ThemeWatcher manager={theme} />

<a href="#demo-content" class="sr-only focus:not-sr-only">Skip to examples</a>
<div class="mx-auto min-h-svh max-w-[96rem] lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
	<aside class="border-b bg-card lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:border-r lg:border-b-0">
		<div class="flex items-center justify-between gap-3 p-4 lg:p-5">
			<a href="/" class="font-semibold tracking-tight" onclick={() => (menuOpen = false)}>
				xvelte <span class="text-muted-foreground">Playground</span>
			</a>
			<button
				type="button"
				class="rounded-md border px-2.5 py-1 text-sm lg:hidden"
				aria-controls="examples-nav"
				aria-expanded={menuOpen}
				onclick={() => (menuOpen = !menuOpen)}
			>
				Catalog
			</button>
		</div>
		<nav
			id="examples-nav"
			aria-label="Example catalog"
			class={`min-h-0 overflow-y-auto px-4 pb-5 lg:block ${menuOpen ? "block max-h-[55svh]" : "hidden"} lg:max-h-none`}
		>
			<label class="block">
				<span class="sr-only">Search examples</span>
				<input type="search" bind:value={search} placeholder="Search examples…" class="w-full rounded-md border bg-background px-3 py-2 text-sm" />
			</label>
			{#each categories as category (category.id)}
				{const entries = $derived(results.filter((entry) => entry.category === category.id))}
				{#if entries.length}
					<h2 class="mt-5 mb-1 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{category.label}</h2>
					<ul>
						{#each entries as { slug } (slug)}
							{const href = $derived(`/${category.id}/${slug}`)}
							<li>
								<a
									{href}
									aria-current={page.url.pathname === href ? "page" : undefined}
									class="block rounded-md px-2 py-1.5 text-sm hover:bg-muted aria-[current=page]:bg-accent aria-[current=page]:font-medium"
									onclick={() => (menuOpen = false)}
								>
									{slug}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			{/each}
			{#if !results.length}<p class="mt-4 text-sm text-muted-foreground">No matching examples.</p>{/if}
		</nav>
	</aside>

	<main id="demo-content" class="min-w-0 px-4 pb-12 sm:px-8 lg:px-10">
		<div class="flex justify-end py-4">
			<button
				type="button"
				aria-pressed={theme.resolvedMode === "dark"}
				class="rounded-md border bg-card px-3 py-1.5 text-sm hover:bg-muted"
				onclick={() => theme.setMode(theme.resolvedMode === "dark" ? "light" : "dark")}
			>
				Dark mode
			</button>
		</div>
		{@render children()}
	</main>
</div>
