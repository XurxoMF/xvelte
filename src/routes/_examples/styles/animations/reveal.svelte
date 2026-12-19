<script lang="ts">
	import * as ScrollArea from "#lib/components/ui/scroll-area/index.ts";

	let cards = $state([1, 2, 3, 4, 5, 6]);
	let next = 7;
	let columns = $state(true);
</script>

<div class="mb-3 flex flex-wrap gap-2">
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => cards.unshift(next++)}>Insert card</button>
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => cards.shift()} disabled={!cards.length}>Remove card</button>
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => (columns = !columns)}>Toggle columns</button>
</div>

<ScrollArea.Root class="h-80 rounded-xl border bg-muted/20">
	<ScrollArea.Viewport>
		<div class="grid gap-4 px-6 py-72">
			<div class="grid gap-3" class:sm:grid-cols-3={columns}>
				{#each cards as card (card)}
					<article
						class={[
							"animate-reveal-in rounded-lg border bg-card p-5 text-card-foreground animation-duration-400 fade-in-0 reveal-from-top-85 zoom-in-80 slide-in-from-bottom-12",
							columns && "sm:nth-[3n+2]:animation-delay-75 sm:nth-[3n+3]:animation-delay-150"
						]}
					>
						<p class="font-medium">Project {card}</p>
						<p class="text-sm text-muted-foreground">Entrance at top 85%</p>
					</article>
				{/each}
			</div>

			<article
				class="animate-reveal-out rounded-lg border bg-card p-5 text-card-foreground animation-duration-400 fade-out-0 reveal-to-bottom-25 slide-out-to-top-8"
			>
				<p class="font-medium">Exit only</p>
				<p class="text-sm text-muted-foreground">Exit at bottom 25%</p>
			</article>

			<article
				class="animate-reveal rounded-lg border bg-card p-5 text-card-foreground animation-duration-400 fade-in-0 fade-out-0 reveal-from-top-85 reveal-to-bottom-25 slide-in-from-left-8 slide-out-to-right-8"
			>
				<p class="font-medium">Entrance and exit</p>
				<p class="text-sm text-muted-foreground">Top 85%, bottom 25%</p>
			</article>
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
</ScrollArea.Root>
