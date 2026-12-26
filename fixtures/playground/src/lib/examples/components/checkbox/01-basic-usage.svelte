<script lang="ts">
	import * as Checkbox from "$xvelte/components/checkbox/index.js";

	let accepted = $state(false);
</script>

<div class="flex items-center gap-2">
	<Checkbox.Root id="terms" name="terms" required bind:checked={accepted} />
	<label for="terms" class="text-sm font-medium">Accept the terms and conditions</label>
</div>

<p class="mt-2 text-sm text-muted-foreground">
	{accepted ? "Terms accepted" : "Terms not accepted"}
</p>
