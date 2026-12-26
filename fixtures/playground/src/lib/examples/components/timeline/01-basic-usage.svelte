<script lang="ts">
	import * as Timeline from "$xvelte/components/timeline/index.js";

	const events = [
		{ date: "12 August 2026", title: "Order placed", description: "We received your order." },
		{ date: "13 August 2026", title: "Order shipped", description: "The parcel left the warehouse." }
	];
</script>

<Timeline.Root role="list" aria-label="Order history">
	{#each events as event (event.title)}
		<Timeline.Item role="listitem">
			<Timeline.Separator aria-hidden="true">
				{#if event.title === "Order shipped"}<span class="text-primary">✓</span>{/if}
			</Timeline.Separator>
			<Timeline.Content>
				<Timeline.Date>{event.date}</Timeline.Date>
				<Timeline.Title>{event.title}</Timeline.Title>
				<Timeline.Description>{event.description}</Timeline.Description>
			</Timeline.Content>
		</Timeline.Item>
	{/each}
</Timeline.Root>
