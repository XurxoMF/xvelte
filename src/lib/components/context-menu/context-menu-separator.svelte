<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type SeparatorProps = ContextMenuPrimitive.SeparatorProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { menuSeparator } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: SeparatorProps = $props();
</script>

<ContextMenuPrimitive.Separator bind:ref data-slot="context-menu-separator" class={cn(menuSeparator, className)} {...restProps} />
