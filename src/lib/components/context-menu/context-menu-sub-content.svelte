<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type SubContentProps = ContextMenuPrimitive.SubContentProps;
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: SubContentProps = $props();
</script>

<ContextMenuPrimitive.SubContent bind:ref data-slot="context-menu-sub-content" class={cn(menuPanel, "min-w-32", className)} {...restProps} />
