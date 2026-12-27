<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";

	export type GroupHeadingProps = CommandPrimitive.GroupHeadingProps & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { menuHeading } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, ...restProps }: GroupHeadingProps = $props();
</script>

<CommandPrimitive.GroupHeading
	bind:ref
	data-slot="command-group-heading"
	data-inset={inset || undefined}
	class={cn(menuHeading, className)}
	{...restProps}
/>
