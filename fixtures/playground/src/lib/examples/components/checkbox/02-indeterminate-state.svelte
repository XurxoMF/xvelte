<script lang="ts">
	import * as Checkbox from "$xvelte/components/checkbox/index.js";

	let checked = $state(false);
	let indeterminate = $state(true);
</script>

<label for="all-documents" class="flex items-center gap-2">
	<Checkbox.Root id="all-documents" bind:checked bind:indeterminate />
	<span class="text-sm font-medium">Select all documents</span>
</label>
