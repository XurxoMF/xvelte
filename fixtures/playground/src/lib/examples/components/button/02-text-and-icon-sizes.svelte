<script lang="ts">
	import * as Button from "$xvelte/components/button/index.js";
	import { IconPlus as PlusIcon } from "@tabler/icons-svelte";
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button.Root size="xs">Extra small</Button.Root>
	<Button.Root size="sm">Small</Button.Root>
	<Button.Root size="default">Default</Button.Root>
	<Button.Root size="lg">Large</Button.Root>

	<Button.Root size="icon-xs" aria-label="Add item">
		<PlusIcon />
	</Button.Root>
	<Button.Root size="icon-sm" aria-label="Add item">
		<PlusIcon />
	</Button.Root>
	<Button.Root size="icon" aria-label="Add item">
		<PlusIcon />
	</Button.Root>
	<Button.Root size="icon-lg" aria-label="Add item">
		<PlusIcon />
	</Button.Root>
</div>
