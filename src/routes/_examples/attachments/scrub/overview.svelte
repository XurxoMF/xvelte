<script lang="ts">
	import { scrub } from "#lib/attachments/scrub.ts";
</script>

<div class="h-80 overflow-y-auto rounded-xl border bg-muted/20">
	<div class="px-6 py-72">
		<div
			class="rounded-lg border bg-card p-5 text-card-foreground"
			{@attach scrub({ from: { scale: 0.6, opacity: 0.4 }, to: { scale: 1, opacity: 1 }, smooth: 0.2 })}
		>
			Scroll to grow and fade in this card.
		</div>
	</div>
</div>
