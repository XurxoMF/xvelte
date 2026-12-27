<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type ItemProps = ContextMenuPrimitive.ItemProps & {
		inset?: boolean | undefined;
		variant?: "default" | "danger" | undefined;
	};
</script>

<script lang="ts">
	import { menuDanger, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, variant = "default", ...restProps }: ItemProps = $props();
</script>

<ContextMenuPrimitive.Item
	bind:ref
	data-slot="context-menu-item"
	data-inset={inset || undefined}
	data-variant={variant}
	class={cn("group/context-menu-item", menuRow, menuDanger, className)}
	{...restProps}
/>
