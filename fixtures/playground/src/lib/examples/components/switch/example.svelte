<script lang="ts">
	import * as Switch from "$xvelte/components/switch/index.js";

	let compactMode = $state(true);
</script>

<div class="flex items-start justify-between gap-4">
	<div>
		<label for="compact-mode" class="font-medium">Compact mode</label>
		<p id="compact-mode-description" class="text-sm text-muted-foreground">Show more items in each list.</p>
	</div>

	<Switch.Root id="compact-mode" bind:checked={compactMode} aria-describedby="compact-mode-description" />
</div>
