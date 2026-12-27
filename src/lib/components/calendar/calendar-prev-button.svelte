<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	import * as Button from "../button/index.js";

	export type PrevButtonProps = CalendarPrimitive.PrevButtonProps & {
		variant?: Button.RootVariants | undefined;
	};
</script>

<script lang="ts">
	import { CalendarPreviousIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, variant = "ghost", ...restProps }: PrevButtonProps = $props();
</script>

{#snippet Fallback()}
	<CalendarPreviousIcon class="size-4" />
{/snippet}

<CalendarPrimitive.PrevButton
	bind:ref
	data-slot="calendar-prev-button"
	class={cn(Button.rootVariants({ variant }), calendarStyles.navButton, className)}
	{...restProps}
>
	{#if children}
		{@render children?.()}
	{:else}
		{@render Fallback()}
	{/if}
</CalendarPrimitive.PrevButton>
