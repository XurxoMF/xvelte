<p class="mb-3 text-sm text-muted-foreground">Scroll inside the panel to see the animations.</p>
<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling) -->
<div class="h-72 space-y-28 overflow-auto rounded-md border p-4 py-64" tabindex="0" role="region" aria-label="Scroll animation preview">
	<article class="grid h-32 place-items-center rounded-lg border bg-muted animate-scrub-in fade-in-0 scrub-from-top-80 scrub-to-top-50 zoom-in-80">
		Project summary
	</article>

	<article class="grid h-32 place-items-center rounded-lg border bg-muted animate-scrub-out fade-out-0 scrub-from-bottom-40 scrub-to-bottom-10">
		Project details
	</article>

	<article
		class="grid h-32 place-items-center rounded-lg border bg-muted animate-scrub fade-in-0 fade-out-0 scrub-from-top-90 scrub-middle-top-50 scrub-to-bottom-10 slide-in-from-left-8 slide-out-to-right-8"
	>
		Featured project
	</article>
</div>
