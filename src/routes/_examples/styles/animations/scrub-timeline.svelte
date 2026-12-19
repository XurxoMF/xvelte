<script lang="ts">
	import * as ScrollArea from "#lib/components/ui/scroll-area/index.ts";
</script>

<ScrollArea.Root class="h-96 rounded-xl border bg-muted/20">
	<ScrollArea.Viewport>
		<div class="px-5 py-100">
			<article class="mx-auto max-w-xl scrub-from-top-85 scrub-to-bottom-60 scrub-timeline-[--release]">
				<div
					class="animate-scrub-in overflow-hidden rounded-xl border bg-card shadow-sm scrub-on-[--release] fade-in-0 scrub-range-[0%_35%] slide-in-from-right-[48px] spin-in-2"
				>
					<div class="h-1 animate-scrub-in bg-primary scrub-on-[--release] scrub-range-[35%_100%] slide-in-from-left"></div>
					<div class="p-5">
						<div class="flex items-start justify-between gap-4">
							<div>
								<p class="text-xs font-medium tracking-wider text-muted-foreground uppercase">Release 2.1</p>
								<h4 class="mt-1 font-medium text-card-foreground">Animation system ready</h4>
							</div>
							<span
								class="animate-scrub-in rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary scrub-on-[--release] fade-in-0 scrub-range-[80%_100%] slide-in-from-bottom-2"
							>
								Complete
							</span>
						</div>
						<p class="mt-3 text-sm text-muted-foreground">Scroll back and forth to follow the coordinated CSS timeline.</p>
					</div>
				</div>
			</article>
		</div>
	</ScrollArea.Viewport>
	<ScrollArea.ScrollbarVertical />
</ScrollArea.Root>
