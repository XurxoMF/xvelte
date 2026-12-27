<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	export type ItemProps = MenubarPrimitive.ItemProps & {
		inset?: boolean | undefined;
		variant?: "default" | "danger" | undefined;
	};
</script>

<script lang="ts">
	import { menuDanger, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, variant = "default", ...restProps }: ItemProps = $props();
</script>

<MenubarPrimitive.Item
	bind:ref
	data-slot="menubar-item"
	data-inset={inset || undefined}
	data-variant={variant}
	class={cn("group/menubar-item", menuRow, menuDanger, className)}
	{...restProps}
/>
