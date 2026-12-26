<script lang="ts">
	import * as Popover from "$xvelte/components/popover/index.js";

	let anchor = $state<HTMLElement | null>(null);
</script>

<div bind:this={anchor} class="h-2 w-24 bg-muted-foreground"></div>

<Popover.Root>
	<Popover.Trigger>Explain marker</Popover.Trigger>
	<Popover.Content customAnchor={anchor}>
		<p>The panel is positioned relative to the separate marker.</p>
	</Popover.Content>
</Popover.Root>
