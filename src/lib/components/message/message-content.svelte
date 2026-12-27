<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	/** Props for the Message body column. */
	export type ContentProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: ContentProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="message-content"
	class={cn("flex w-full min-w-0 flex-col gap-1 wrap-anywhere group-data-[align=end]/message:items-end", className)}
	{...restProps}
>
	{@render children?.()}
</div>
