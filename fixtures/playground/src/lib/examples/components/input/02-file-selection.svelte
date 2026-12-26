<script lang="ts">
	import * as Input from "$xvelte/components/input/index.js";

	let files = $state<FileList | undefined>();
</script>

<div class="grid max-w-sm gap-1.5">
	<label for="attachments" class="text-sm font-medium">Attachments</label>
	<Input.Root id="attachments" name="attachments" type="file" accept="image/png,image/jpeg" multiple bind:files />

	{#if files?.length}
		<p class="text-sm">{files.length} file{files.length === 1 ? "" : "s"} selected</p>
	{/if}
</div>
