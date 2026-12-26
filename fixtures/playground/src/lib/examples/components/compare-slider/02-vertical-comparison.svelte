<script lang="ts">
	import * as CompareSlider from "$xvelte/components/compare-slider/index.js";
</script>

<CompareSlider.Root orientation="vertical" class="h-96 w-72 rounded-lg">
	<CompareSlider.Item target="first">
		<img src="/samples/pattern.webp" alt="Color test pattern" class="h-full w-full object-cover" draggable={false} />
	</CompareSlider.Item>

	<CompareSlider.Item target="second">
		<img src="/samples/pattern.webp" alt="Grayscale test pattern" class="h-full w-full object-cover grayscale contrast-125" draggable={false} />
	</CompareSlider.Item>

	<CompareSlider.Handle />
</CompareSlider.Root>
