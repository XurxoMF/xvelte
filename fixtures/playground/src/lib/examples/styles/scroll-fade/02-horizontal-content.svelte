<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling) -->
<div class="scroll-fade-x overflow-x-auto rounded-lg border" tabindex="0" role="region" aria-label="Horizontal fade">
	<ul class="flex w-max gap-3 p-4">
		{#each Array.from({ length: 12 }, (_, index) => index + 1) as index (index)}
			<li class="w-36 rounded-md bg-muted p-5">Card {index}</li>
		{/each}
	</ul>
</div>
