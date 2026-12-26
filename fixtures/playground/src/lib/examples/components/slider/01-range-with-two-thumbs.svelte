<script lang="ts">
	import * as Slider from "$xvelte/components/slider/index.js";

	let priceRange = $state([20, 80]);
</script>

<p id="price-range-label">Price range: €{priceRange[0]} to €{priceRange[1]}</p>
<Slider.Root
	type="multiple"
	bind:value={priceRange}
	min={0}
	max={100}
	step={5}
	thumbLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
/>
