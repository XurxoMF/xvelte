<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	export type ItemProps = DropdownMenuPrimitive.ItemProps & {
		inset?: boolean | undefined;
		variant?: "default" | "danger" | undefined;
	};
</script>

<script lang="ts">
	import { menuDanger, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, variant = "default", ...restProps }: ItemProps = $props();
</script>

<DropdownMenuPrimitive.Item
	bind:ref
	data-slot="dropdown-menu-item"
	data-inset={inset || undefined}
	data-variant={variant}
	class={cn("group/dropdown-menu-item", menuRow, menuDanger, className)}
	{...restProps}
/>
