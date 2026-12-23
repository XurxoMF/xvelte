<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";

	import type { WithElementRef } from "../../utils.js";

	/** Props accepted by supporting text inside a Questionnaire choice. */
	export type ChoiceDescriptionProps = WithElementRef<HTMLAttributes<HTMLSpanElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: ChoiceDescriptionProps = $props();
</script>

<span bind:this={ref} data-slot="questionnaire-choice-description" class={cn("text-muted-foreground", className)} {...restProps}>
	{@render children?.()}
</span>
