<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling) -->
<div class="h-48 max-w-lg scroll-fade-y overflow-y-auto rounded-lg border" tabindex="0" role="region" aria-label="Vertical fade">
	<ul class="grid gap-2 p-4">
		{#each Array.from({ length: 15 }, (_, index) => index + 1) as index (index)}
			<li class="rounded-md bg-muted p-3">Row {index}</li>
		{/each}
	</ul>
</div>
