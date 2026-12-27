<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";

	export type LinkItemProps = CommandPrimitive.LinkItemProps;
</script>

<script lang="ts">
	import { commandRow, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: LinkItemProps = $props();
</script>

<CommandPrimitive.LinkItem bind:ref data-slot="command-item" class={cn(menuRow, commandRow, className)} {...restProps} />
