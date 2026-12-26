<script lang="ts">
	import { Is2xl, IsGreater, IsLg, IsMd, IsSm, IsSmaller, IsXl, IsXs } from "$xvelte/hooks/is-size.svelte.js";

	const sizes = [
		["XS", new IsXs()],
		["SM", new IsSm()],
		["MD", new IsMd()],
		["LG", new IsLg()],
		["XL", new IsXl()],
		["2XL", new Is2xl()],
		["MD and smaller", new IsSmaller(IsMd)],
		["MD and greater", new IsGreater(IsMd)]
	] as const;
</script>

<p class="mb-3 text-sm text-muted-foreground">Resize the browser to see which queries match.</p>
<dl class="grid grid-cols-2 gap-2 sm:grid-cols-4">
	{#each sizes as [label, size] (label)}
		<div class={["rounded-md border p-3", size.current && "bg-accent text-accent-foreground"]}>
			<dt class="font-medium">{label}</dt>
			<dd class="text-sm">{size.current ? "Matches" : "No match"}</dd>
		</div>
	{/each}
</dl>
