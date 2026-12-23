<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type TitleProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: TitleProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="field-label"
	class={cn("flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-disabled/field:opacity-50", className)}
	{...restProps}
>
	{@render children?.()}
</div>
