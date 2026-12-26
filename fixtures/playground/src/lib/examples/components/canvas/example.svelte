<script lang="ts">
	import * as Canvas from "$xvelte/components/canvas/index.js";

	let x = $state(96);
	let y = $state(72);
	let zoom = $state(1);
	let selected = $state(false);
</script>

<p class="mb-3 text-sm text-muted-foreground">Drag either node. Use the controls or hold Space and drag to explore the canvas.</p>
<div class="h-96 rounded-lg border">
	<Canvas.Root bind:zoom snap={16}>
		<Canvas.Edge fromNode="source" toNode="target" type="bezier" animated>
			{#snippet label()}Connected{/snippet}
		</Canvas.Edge>
		<Canvas.Node id="source" bind:x bind:y bind:selected class="w-32 rounded-lg border bg-popover p-3 shadow-sm">Source</Canvas.Node>
		<Canvas.Node id="target" x={280} y={176} class="w-32 rounded-lg border bg-popover p-3 shadow-sm">Target</Canvas.Node>
		<Canvas.Controls position="top-left" />
		<Canvas.Minimap position="bottom-right" width={120} height={95} />
	</Canvas.Root>
</div>
<p class="mt-3 text-sm tabular-nums">Source ({x}, {y}) · Zoom {Math.round(zoom * 100)}%{selected ? " · Source selected" : ""}</p>
