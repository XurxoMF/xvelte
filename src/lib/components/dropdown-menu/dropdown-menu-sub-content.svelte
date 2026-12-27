<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	export type SubContentProps = DropdownMenuPrimitive.SubContentProps;
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: SubContentProps = $props();
</script>

<DropdownMenuPrimitive.SubContent bind:ref data-slot="dropdown-menu-sub-content" class={cn(menuPanel, "min-w-32", className)} {...restProps} />
