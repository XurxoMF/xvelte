<script lang="ts">
	import { tick } from "svelte";
	import { ScrollTrigger } from "gsap/ScrollTrigger";

	import type { RevealOptions } from "#lib/attachments/reveal.ts";

	import { reveal } from "#lib/attachments/reveal.ts";

	let page = $state(0);
	let columns = $state(true);
	let staggerExit = $state<NonNullable<RevealOptions["staggerExit"]>>("reverse");

	/** Refreshes measured positions after changing the preview grid without a window resize. */
	async function toggleColumns() {
		columns = !columns;
		await tick();
		ScrollTrigger.refresh();
	}
</script>

<div class="mb-3 flex flex-wrap gap-2">
	<button class="rounded-md border px-3 py-1 text-sm" onclick={() => (page += 1)}>Replace cards</button>
	<button class="rounded-md border px-3 py-1 text-sm" onclick={toggleColumns}>Toggle columns</button>
	<label class="flex items-center gap-2 text-sm">
		Exit order
		<select class="rounded-md border bg-background px-2 py-1" bind:value={staggerExit}>
			<option value="simultaneous">Simultaneous</option>
			<option value="forward">Forward</option>
			<option value="reverse">Reverse</option>
		</select>
	</label>
</div>
<div class="h-80 overflow-x-clip overflow-y-auto rounded-xl border bg-muted/20">
	<div class="px-6 py-72">
		<div class="grid gap-3" class:sm:grid-cols-3={columns}>
			{#each Array.from({ length: 6 }, (_, index) => page * 6 + index) as card (card)}
				<article
					class="relative rounded-lg border bg-card p-5 text-card-foreground"
					{@attach reveal({ from: { y: 48, scale: 0.8, opacity: 0 }, stagger: 0.08, staggerExit })}
				>
					<h3 class="font-medium">Project {card + 1}</h3>
					<p class="text-sm text-muted-foreground">Scroll to reveal</p>
				</article>
			{/each}
		</div>
	</div>
</div>
