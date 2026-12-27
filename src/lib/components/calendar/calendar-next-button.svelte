<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	import * as Button from "../button/index.js";

	export type NextButtonProps = CalendarPrimitive.NextButtonProps & {
		variant?: Button.RootVariants | undefined;
	};
</script>

<script lang="ts">
	import { CalendarNextIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, variant = "ghost", ...restProps }: NextButtonProps = $props();
</script>

{#snippet Fallback()}
	<CalendarNextIcon class="size-4" />
{/snippet}

<CalendarPrimitive.NextButton
	bind:ref
	data-slot="calendar-next-button"
	class={cn(Button.rootVariants({ variant }), calendarStyles.navButton, className)}
	{...restProps}
>
	{#if children}
		{@render children?.()}
	{:else}
		{@render Fallback()}
	{/if}
</CalendarPrimitive.NextButton>
