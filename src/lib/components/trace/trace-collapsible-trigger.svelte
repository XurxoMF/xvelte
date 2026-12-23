<script lang="ts" module>
	import type { WithoutChild } from "../../utils.js";

	import * as Collapsible from "../collapsible/index.js";

	/** Props accepted by an expandable Trace row trigger. */
	export type CollapsibleTriggerProps = WithoutChild<Collapsible.TriggerProps>;
</script>

<script lang="ts">
	import * as Trace from "./index.js";

	import { CollapsibleIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: CollapsibleTriggerProps = $props();
</script>

<Collapsible.Trigger
	bind:ref
	data-slot="trace-collapsible-trigger"
	class={cn(
		"group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-left text-muted-foreground transition-colors hover:text-foreground has-[[data-status=error]]:text-danger",
		className
	)}
	{...restProps}
>
	{@render children?.()}

	<Trace.Icon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
		<CollapsibleIndicatorIcon />
	</Trace.Icon>
</Collapsible.Trigger>
