<script lang="ts" module>
	import { Command as CommandPrimitive } from "bits-ui";
	import type { Snippet } from "svelte";
	import type { WithoutChild } from "../../utils.js";

	type ListChildProps = Parameters<NonNullable<CommandPrimitive.ListProps["child"]>>[0];

	export type ListProps = WithoutChild<CommandPrimitive.ListProps> & {
		/** Delegates the list element and provides the viewport for rendering its results. */
		child?: Snippet<[ListChildProps & { viewport: Snippet<[content?: Snippet]> }]> | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, child, ...restProps }: ListProps = $props();
</script>

{#snippet viewport(content: Snippet | undefined = children)}
	<CommandPrimitive.Viewport data-slot="command-viewport">
		{@render content?.()}
	</CommandPrimitive.Viewport>
{/snippet}

{#snippet delegatedList({ props }: ListChildProps)}
	{@render child?.({ props, viewport })}
{/snippet}

<CommandPrimitive.List
	bind:ref
	data-slot="command-list"
	class={cn("no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto p-1 outline-none", className)}
	child={child ? delegatedList : undefined}
	{...restProps}
>
	{@render viewport()}
</CommandPrimitive.List>
