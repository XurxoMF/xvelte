<script lang="ts">
	import * as HorizontalScroll from "$xvelte/components/horizontal-scroll/index.js";

	let viewport = $state<HTMLDivElement | null>(null);

	function move(direction: -1 | 1) {
		viewport?.scrollBy({ left: direction * viewport.clientWidth * 0.8, behavior: "smooth" });
	}

	const items = Array.from({ length: 10 }, (_, index) => ({ name: `Item ${index + 1}` }));
</script>

<div class="flex items-center justify-between gap-3">
	<button type="button" onclick={() => move(-1)} aria-label="Scroll items left">Previous</button>
	<button type="button" onclick={() => move(1)} aria-label="Scroll items right">Next</button>
</div>

<HorizontalScroll.Root bind:ref={viewport} class="gap-4" role="region" aria-label="Featured items">
	{#each items as item}
		<article class="w-52 shrink-0 rounded-md border bg-muted p-8">{item.name}</article>
	{/each}
</HorizontalScroll.Root>
