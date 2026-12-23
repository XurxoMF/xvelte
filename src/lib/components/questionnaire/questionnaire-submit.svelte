<script lang="ts" module>
	import { Questionnaire as QuestionnairePrimitive } from "@shadcn-svelte/primitives/questionnaire";

	import * as Button from "../button/index.js";

	/** Props accepted by the Questionnaire submit button. */
	export type SubmitProps = QuestionnairePrimitive.SubmitProps & {
		size?: Button.RootSizes | undefined;
		variant?: Button.RootVariants | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, size = "default", variant = "default", children, ...restProps }: SubmitProps = $props();
</script>

<QuestionnairePrimitive.Submit
	bind:ref
	data-slot="questionnaire-submit"
	data-size={size}
	data-variant={variant}
	class={cn(Button.rootVariants({ size, variant }), "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0", className)}
	{...restProps}
>
	{#if children}{@render children()}{:else}{m.xvelte_bold_otter_submit()}{/if}
</QuestionnairePrimitive.Submit>
