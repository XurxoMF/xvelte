<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";
	import type { Snippet } from "svelte";

	export type GroupProps = CommandPrimitive.GroupProps & {
		/** Render a GroupHeading above the sortable items. */
		heading?: Snippet | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	const uid = $props.id();
	let { ref = $bindable(null), class: className, children, heading, value = `----${uid}`, ...restProps }: GroupProps = $props();
</script>

<CommandPrimitive.Group bind:ref data-slot="command-group" class={cn("text-foreground", className)} {value} {...restProps}>
	{@render heading?.()}
	<CommandPrimitive.GroupItems {children} />
</CommandPrimitive.Group>
