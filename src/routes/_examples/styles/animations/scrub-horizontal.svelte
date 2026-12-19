<script lang="ts">
	import * as ScrollArea from "#lib/components/ui/scroll-area/index.ts";
</script>

<ScrollArea.Root class="w-full rounded-xl border bg-muted/20">
	<ScrollArea.Viewport class="w-full">
		<div class="flex w-max gap-4 px-72 py-6">
			{#each Array.from({ length: 5 }, (_, index) => index + 1) as card (card)}
				<article
					class="w-44 shrink-0 animate-scrub rounded-lg border bg-card p-5 text-card-foreground fade-in-30 fade-out-30 scrub-from-left-90 scrub-middle-left-50 scrub-to-right-10 zoom-in-80 zoom-out-80 scrub-axis-x"
				>
					<p class="font-medium">Project {card}</p>
					<p class="text-sm text-muted-foreground">Scroll horizontally</p>
				</article>
			{/each}
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarHorizontal />
</ScrollArea.Root>
