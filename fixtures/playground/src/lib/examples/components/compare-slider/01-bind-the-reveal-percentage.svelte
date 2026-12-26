<script lang="ts">
	import * as CompareSlider from "$xvelte/components/compare-slider/index.js";

	let reveal = $state(35);
</script>

<CompareSlider.Root bind:value={reveal} class="aspect-video w-full max-w-2xl">
	<CompareSlider.Item target="first">
		<img src="/samples/pattern.webp" alt="Original test pattern" class="h-full w-full object-cover" draggable={false} />
	</CompareSlider.Item>

	<CompareSlider.Item target="second">
		<img src="/samples/pattern.webp" alt="Grayscale test pattern" class="h-full w-full object-cover grayscale contrast-125" draggable={false} />
	</CompareSlider.Item>

	<CompareSlider.Handle />
</CompareSlider.Root>

<p>{Math.round(reveal)}% of the edited photograph revealed</p>
