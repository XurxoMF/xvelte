<script lang="ts">
	import type { Point } from "$xvelte/components/point-picker/index.js";

	import * as PointPicker from "$xvelte/components/point-picker/index.js";

	let coordinates = $state<Point>({ x: -8.54, y: 42.88 });
	let savedCoordinates = $state<Point | null>(null);
</script>

<PointPicker.Root
	bind:value={coordinates}
	minX={-180}
	maxX={180}
	minY={-90}
	maxY={90}
	stepX={0.01}
	stepY={0.01}
	origin="bottom-left"
	label="Map coordinates"
	class="max-w-72 rounded-lg border bg-background"
	showCrosshair
	showValue
	formatValue={(point) => `${point.y.toFixed(2)}°, ${point.x.toFixed(2)}°`}
	onValueCommit={(point) => (savedCoordinates = point)}
>
	<div class="grid size-full place-items-center text-sm text-muted-foreground">Map rendering</div>
</PointPicker.Root>
