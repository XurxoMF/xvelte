<script lang="ts">
	import * as Carousel from "$xvelte/components/carousel/index.js";

	const appointments = ["Kickoff", "Design review", "Release"].map((title, id) => ({ title, id, time: `${id + 9}:00` }));
</script>

<Carousel.Root orientation="vertical" opts={{ align: "start" }} aria-label="Upcoming appointments" class="mx-auto w-full max-w-sm">
	<Carousel.Content class="h-72">
		{#each appointments as appointment, index (appointment.id)}
			<Carousel.Item class="basis-1/2" aria-label={`${index + 1} of ${appointments.length}`}>
				<div class="h-full rounded-lg border border-border bg-background p-4">{appointment.title}</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>

	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
