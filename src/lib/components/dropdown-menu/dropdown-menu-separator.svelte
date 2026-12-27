<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	export type SeparatorProps = DropdownMenuPrimitive.SeparatorProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { menuSeparator } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: SeparatorProps = $props();
</script>

<DropdownMenuPrimitive.Separator bind:ref data-slot="dropdown-menu-separator" class={cn(menuSeparator, className)} {...restProps} />
