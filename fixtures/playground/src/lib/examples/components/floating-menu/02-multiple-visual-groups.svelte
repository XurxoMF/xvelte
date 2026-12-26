<script lang="ts">
	import * as FloatingMenu from "$xvelte/components/floating-menu/index.js";
</script>

<div class="relative min-h-64">
	<FloatingMenu.Root position="top" orientation="horizontal">
		<FloatingMenu.Group role="group" aria-label="History">
			<button type="button">Undo</button>
			<button type="button">Redo</button>
		</FloatingMenu.Group>

		<FloatingMenu.Group role="group" aria-label="View">
			<button type="button">Fit</button>
			<button type="button">Fullscreen</button>
		</FloatingMenu.Group>
	</FloatingMenu.Root>
</div>
