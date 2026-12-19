<script lang="ts">
	import { IsXs, IsSm, IsMd, IsLg, IsXl, Is2xl, IsSmaller, IsGreater } from "#lib/hooks/is-size.svelte.ts";

	const sizes = [
		{ name: "xs", range: "Below sm", query: new IsXs() },
		{ name: "sm", range: "sm–md", query: new IsSm() },
		{ name: "md", range: "md–lg", query: new IsMd() },
		{ name: "lg", range: "lg–xl", query: new IsLg() },
		{ name: "xl", range: "xl–2xl", query: new IsXl() },
		{ name: "2xl", range: "2xl and above", query: new Is2xl() },
		{ name: "sm or smaller", range: "Below md", query: new IsSmaller(IsSm) },
		{ name: "md or greater", range: "md and above", query: new IsGreater(IsMd) }
	];
</script>

<div class="w-full max-w-sm space-y-2">
	{#each sizes as size (size.name)}
		<div class="flex items-center justify-between gap-4 rounded-md border p-3" class:bg-muted={size.query.current}>
			<div>
				<p class="font-medium">{size.name}</p>
				<p class="text-sm text-muted-foreground">{size.range}</p>
			</div>
			<span class="text-sm text-muted-foreground">{size.query.current ? "Active" : "Inactive"}</span>
		</div>
	{/each}
</div>
