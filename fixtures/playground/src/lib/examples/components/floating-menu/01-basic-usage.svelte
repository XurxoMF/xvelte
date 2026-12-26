<script lang="ts">
	import * as FloatingMenu from "$xvelte/components/floating-menu/index.js";

	let zoom = $state(100);
</script>

<div class="relative min-h-64 overflow-hidden rounded-lg border">
	<div class="grid min-h-64 place-items-center" aria-live="polite">
		Preview at {zoom}%
	</div>

	<FloatingMenu.Root position="bottom-right" orientation="horizontal">
		<FloatingMenu.Group role="group" aria-label="Preview zoom">
			<button type="button" aria-label="Zoom out" class="rounded-lg px-3 py-2 hover:bg-background" onclick={() => (zoom = Math.max(25, zoom - 25))}>
				−
			</button>
			<button type="button" class="rounded-lg px-3 py-2 hover:bg-background" onclick={() => (zoom = 100)}>
				{zoom}%
			</button>
			<button type="button" aria-label="Zoom in" class="rounded-lg px-3 py-2 hover:bg-background" onclick={() => (zoom = Math.min(200, zoom + 25))}>
				+
			</button>
		</FloatingMenu.Group>
	</FloatingMenu.Root>
</div>
