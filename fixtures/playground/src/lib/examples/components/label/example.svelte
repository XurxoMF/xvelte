<script lang="ts">
	import * as Label from "$xvelte/components/label/index.js";
</script>

<div class="grid gap-2">
	<Label.Root for="display-name">Display name</Label.Root>
	<input id="display-name" name="displayName" autocomplete="name" />
</div>
