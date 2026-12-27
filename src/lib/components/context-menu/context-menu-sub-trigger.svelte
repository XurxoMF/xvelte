<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type SubTriggerProps = ContextMenuPrimitive.SubTriggerProps & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { SubmenuIndicatorIcon } from "xvelte:icons";

	import { menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, children, ...restProps }: SubTriggerProps = $props();
</script>

<ContextMenuPrimitive.SubTrigger
	bind:ref
	data-slot="context-menu-sub-trigger"
	data-inset={inset || undefined}
	class={cn(menuRow, "data-open:bg-accent data-open:text-accent-foreground", className)}
	{...restProps}
>
	{@render children?.()}
	<SubmenuIndicatorIcon class="ms-auto size-4 rtl:rotate-180" aria-hidden="true" />
</ContextMenuPrimitive.SubTrigger>
