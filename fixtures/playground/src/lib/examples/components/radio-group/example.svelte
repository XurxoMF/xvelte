<script lang="ts">
	import * as RadioGroup from "$xvelte/components/radio-group/index.js";

	let density = $state("comfortable");
</script>

<div class="grid gap-2">
	<p id="density-label" class="text-sm font-medium">Interface density</p>

	<RadioGroup.Root bind:value={density} aria-labelledby="density-label">
		<div class="flex items-center gap-2">
			<RadioGroup.Item id="density-default" value="default" />
			<label for="density-default">Default</label>
		</div>

		<div class="flex items-center gap-2">
			<RadioGroup.Item id="density-comfortable" value="comfortable" />
			<label for="density-comfortable">Comfortable</label>
		</div>

		<div class="flex items-center gap-2">
			<RadioGroup.Item id="density-compact" value="compact" />
			<label for="density-compact">Compact</label>
		</div>
	</RadioGroup.Root>

	<p class="text-sm text-muted-foreground">Selected: {density}</p>
</div>
