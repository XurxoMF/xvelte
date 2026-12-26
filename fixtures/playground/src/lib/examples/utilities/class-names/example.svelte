<script lang="ts">
	import { cn } from "$xvelte/utils.js";

	let highlighted = $state(false);
	const classes = $derived(cn("rounded-md bg-muted p-3 text-sm", highlighted && "bg-primary text-primary-foreground", ["font-medium", "text-base"]));
</script>

<label class="mb-3 flex items-center gap-2"><input type="checkbox" bind:checked={highlighted} /> Highlight preview</label>
<p class={classes}>Preview</p>
<pre class="mt-3 overflow-auto text-sm">{classes}</pre>
