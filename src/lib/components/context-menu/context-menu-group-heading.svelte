<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	export type GroupHeadingProps = ContextMenuPrimitive.GroupHeadingProps & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { menuHeading } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, ...restProps }: GroupHeadingProps = $props();
</script>

<ContextMenuPrimitive.GroupHeading
	bind:ref
	data-slot="context-menu-group-heading"
	data-inset={inset || undefined}
	class={cn(menuHeading, className)}
	{...restProps}
/>
