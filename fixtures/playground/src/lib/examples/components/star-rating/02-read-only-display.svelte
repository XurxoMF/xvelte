<script lang="ts">
	import * as StarRating from "$xvelte/components/star-rating/index.js";
</script>

<div class="flex items-center gap-2">
	<StarRating.Root value={4.5} allowHalf readonly aria-label="Average rating: 4.5 out of 5">
		{#snippet children({ items })}
			{#each items as { index, state } (index)}
				<StarRating.Star {index} {state} />
			{/each}
		{/snippet}
	</StarRating.Root>

	<span>4.5 from 128 reviews</span>
</div>
