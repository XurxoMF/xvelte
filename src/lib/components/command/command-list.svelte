<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";

	export type ListProps = CommandPrimitive.ListProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: ListProps = $props();
</script>

<CommandPrimitive.List
	bind:ref
	data-slot="command-list"
	class={cn("no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto p-1 outline-none", className)}
	{...restProps}
/>
