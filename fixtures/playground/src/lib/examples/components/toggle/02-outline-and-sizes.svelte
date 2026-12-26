<script lang="ts">
	import * as Toggle from "$xvelte/components/toggle/index.js";
</script>

<div class="flex items-center gap-2">
	<Toggle.Root variant="outline" size="sm">Small</Toggle.Root>
	<Toggle.Root variant="outline">Default</Toggle.Root>
	<Toggle.Root variant="outline" size="lg">Large</Toggle.Root>
</div>
