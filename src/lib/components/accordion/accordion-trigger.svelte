<script lang="ts" module>
	import { Accordion as AccordionPrimitive } from "bits-ui";

	import type { WithoutChild } from "../../utils.js";

	export type TriggerProps = WithoutChild<AccordionPrimitive.TriggerProps> & {
		level?: AccordionPrimitive.HeaderProps["level"] | undefined;
	};
</script>

<script lang="ts">
	import { AccordionExpandIndicatorIcon, AccordionCollapseIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, level = 3, children, ...restProps }: TriggerProps = $props();
</script>

<AccordionPrimitive.Header {level} class="flex">
	<AccordionPrimitive.Trigger
		data-slot="accordion-trigger"
		bind:ref
		class={cn(
			"group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all hover:underline focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
			className
		)}
		{...restProps}
	>
		{@render children?.()}

		<AccordionExpandIndicatorIcon
			data-slot="accordion-trigger-icon"
			class="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
		/>

		<AccordionCollapseIndicatorIcon
			data-slot="accordion-trigger-icon"
			class="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
		/>
	</AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>
