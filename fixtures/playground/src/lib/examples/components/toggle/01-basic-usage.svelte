<script lang="ts">
	import * as Toggle from "$xvelte/components/toggle/index.js";

	let pinned = $state(false);
</script>

<Toggle.Root bind:pressed={pinned}>Pin conversation</Toggle.Root>
<p>{pinned ? "Conversation pinned" : "Conversation not pinned"}</p>
