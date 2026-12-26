<script lang="ts">
	import * as Tooltip from "$xvelte/components/tooltip/index.js";
</script>

<Tooltip.Provider delayDuration={350}>
	<Tooltip.Root>
		<Tooltip.Trigger class="rounded-md border bg-muted px-3 py-2">Hover or focus</Tooltip.Trigger>
		<Tooltip.Content sideOffset={8} arrowClasses="size-3">Works with the mouse and keyboard</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
