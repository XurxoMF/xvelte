<script lang="ts">
	import * as StarRating from "$xvelte/components/star-rating/index.js";

	let rating = $state(2.5);
</script>

<StarRating.Root bind:value={rating} allowHalf aria-label="Product rating">
	{#snippet children({ items })}
		{#each items as { index, state } (index)}
			<StarRating.Star {index} {state} />
		{/each}
	{/snippet}
</StarRating.Root>

<p>{rating.toFixed(1)} out of 5</p>
