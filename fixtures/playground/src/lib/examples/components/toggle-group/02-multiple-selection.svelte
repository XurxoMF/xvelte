<script lang="ts">
	import * as ToggleGroup from "$xvelte/components/toggle-group/index.js";
	let formatting = $state<string[]>([]);
</script>

<ToggleGroup.Root type="multiple" bind:value={formatting} variant="outline" aria-label="Text formatting">
	<ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
	<ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
	<ToggleGroup.Item value="underline">Underline</ToggleGroup.Item>
</ToggleGroup.Root>
