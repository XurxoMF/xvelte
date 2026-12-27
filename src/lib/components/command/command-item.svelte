<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";

	export type ItemProps = CommandPrimitive.ItemProps;
</script>

<script lang="ts">
	import { commandRow, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: ItemProps = $props();
</script>

<CommandPrimitive.Item bind:ref data-slot="command-item" class={cn(menuRow, commandRow, className)} {...restProps} />
