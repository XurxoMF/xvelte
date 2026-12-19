<script lang="ts">
	import { pin } from "#lib/attachments/pin.ts";

	let mounted = $state(true);
</script>

<button class="mb-3 rounded-md border px-3 py-1 text-sm" onclick={() => (mounted = !mounted)}>{mounted ? "Remove card" : "Show card"}</button>

<div class="h-80 overflow-y-auto rounded-xl border bg-muted/20">
	<div class="px-6 pt-72 pb-32">
		{#if mounted}
			<div class="rounded-lg border bg-card p-5 text-card-foreground" {@attach pin({ start: "top 20%", end: "+=240" })}>
				This card stays fixed for 240 pixels of scrolling.
			</div>
		{/if}
		<p class="mt-4 text-sm text-muted-foreground">Continue scrolling to release it.</p>
	</div>
</div>
