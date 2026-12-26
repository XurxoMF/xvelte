<script lang="ts">
	import { onMount } from "svelte";

	import * as Progress from "$xvelte/components/progress/index.js";

	let value = $state(15);

	onMount(() => {
		const timer = setTimeout(() => (value = 70), 500);
		return () => clearTimeout(timer);
	});
</script>

<Progress.Root {value} aria-label="Preparing workspace" aria-valuetext={`${value}% complete`} />
