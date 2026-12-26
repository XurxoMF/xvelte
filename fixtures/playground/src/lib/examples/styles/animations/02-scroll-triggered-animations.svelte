<p class="mb-3 text-sm text-muted-foreground">Scroll inside the panel to see the animations.</p>
<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling) -->
<div class="h-72 space-y-28 overflow-auto rounded-md border p-4 py-64" tabindex="0" role="region" aria-label="Scroll animation preview">
	<article
		class="grid h-32 place-items-center rounded-lg border bg-muted animate-reveal-in animation-duration-400 fade-in-0 reveal-from-top-85 zoom-in-80 slide-in-from-bottom-12"
	>
		Project summary
	</article>

	<article
		class="grid h-32 place-items-center rounded-lg border bg-muted animate-reveal-out animation-duration-400 fade-out-0 reveal-to-bottom-25 slide-out-to-top-8"
	>
		Project details
	</article>

	<article
		class="grid h-32 place-items-center rounded-lg border bg-muted animate-reveal animation-duration-400 fade-in-0 fade-out-0 reveal-from-top-85 reveal-to-bottom-25 slide-in-from-left-8 slide-out-to-right-8"
	>
		Featured project
	</article>
</div>
