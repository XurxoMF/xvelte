<script lang="ts">
	import * as ScrollArea from "#lib/components/ui/scroll-area/index.ts";

	let cards = $state([1, 2, 3]);
	let next = 4;
</script>

<div class="mb-3 flex flex-wrap gap-2">
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => cards.unshift(next++)}>Insert card</button>
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => cards.shift()} disabled={!cards.length}>Remove card</button>
</div>

<ScrollArea.Root class="h-80 rounded-xl border bg-muted/20">
	<ScrollArea.Viewport>
		<div class="grid gap-4 px-6 py-72">
			{#each cards as card (card)}
				<article
					class="animate-scrub-in rounded-lg border bg-card p-5 text-card-foreground fade-in-30 scrub-from-top-80 scrub-to-top-50 zoom-in-80 slide-in-from-bottom-8"
				>
					<p class="font-medium">Project {card}</p>
					<p class="text-sm text-muted-foreground">Entrance from top 80% to top 50%</p>
				</article>
			{/each}

			<article
				class="animate-scrub-out rounded-lg border bg-card p-5 text-card-foreground fade-out-20 scrub-from-bottom-40 scrub-to-bottom-10 zoom-out-90"
			>
				<p class="font-medium">Exit only</p>
				<p class="text-sm text-muted-foreground">Bottom 40% to bottom 10%</p>
			</article>

			<article
				class="animate-scrub rounded-lg border bg-card p-5 text-card-foreground fade-in-30 fade-out-20 scrub-from-top-90 scrub-middle-top-50 scrub-to-bottom-10 slide-in-from-left-8 slide-out-to-right-8"
			>
				<p class="font-medium">Entrance and exit</p>
				<p class="text-sm text-muted-foreground">Top 90%, top 50%, bottom 10%</p>
			</article>

			<article
				class="animate-scrub-in rounded-lg border bg-card p-5 text-card-foreground fade-in-0 scrub-from-top-90 scrub-to-bottom-10 scrub-range-[20%_80%] slide-in-from-bottom-8"
			>
				<p class="font-medium">Custom range</p>
				<p class="text-sm text-muted-foreground">20% to 80% of the element's view timeline</p>
			</article>
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
</ScrollArea.Root>
