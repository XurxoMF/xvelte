<script lang="ts">
	import * as Badge from "$xvelte/components/badge/index.js";
</script>

<div class="flex flex-wrap gap-2">
	<Badge.Root variant="default">Default</Badge.Root>
	<Badge.Root variant="secondary">Secondary</Badge.Root>
	<Badge.Root variant="danger">Failed</Badge.Root>
	<Badge.Root variant="warning">At risk</Badge.Root>
	<Badge.Root variant="success">Passed</Badge.Root>
	<Badge.Root variant="info">In progress</Badge.Root>
	<Badge.Root variant="important">Priority</Badge.Root>
	<Badge.Root variant="outline">Outline</Badge.Root>
	<Badge.Root variant="ghost">Ghost</Badge.Root>
	<Badge.Root variant="link">Link style</Badge.Root>
</div>
