<script lang="ts">
	import * as AspectRatio from "$xvelte/components/aspect-ratio/index.js";
</script>

<div class="w-full max-w-xl">
	<AspectRatio.Root ratio={16 / 9} class="overflow-hidden rounded-lg">
		<img src="/samples/pattern.webp" alt="Color test pattern" class="size-full object-cover" />
	</AspectRatio.Root>
</div>
