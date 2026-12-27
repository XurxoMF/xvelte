<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type RootProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: RootProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="input-group"
	role="group"
	class={cn(
		"group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none dark:bg-input/30",
		"has-disabled:bg-input/50 has-disabled:opacity-50 dark:has-disabled:bg-input/80",
		"has-[>:is(input,textarea):focus-visible:not([aria-invalid=true])]:border-ring has-[>:is(input,textarea):focus-visible:not([aria-invalid=true])]:ring-3 has-[>:is(input,textarea):focus-visible:not([aria-invalid=true])]:ring-ring/50",
		"has-[>:is(input,textarea)[aria-invalid=true]]:border-danger has-[>:is(input,textarea)[aria-invalid=true]]:ring-3 has-[>:is(input,textarea)[aria-invalid=true]]:ring-danger/20 dark:has-[>:is(input,textarea)[aria-invalid=true]]:ring-danger/40",
		"has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto",
		"has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>input]:ps-1.5",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>

<style>
	/* The native field can have its own slot, as in InputPhone and Command. */
	[data-slot="input-group"] > :global(:is(input:not([type="hidden"]), textarea)) {
		flex: 1;
		min-width: 0;
		border: 0;
		border-radius: 0;
		outline: none;
		background-color: transparent;
		box-shadow: none;
	}

	[data-slot="input-group"] > :global(textarea) {
		resize: none;
	}

	@media (forced-colors: active) {
		[data-slot="input-group"]:has(> :global(:is(input, textarea):focus-visible)) {
			outline: 2px solid Highlight;
			outline-offset: 2px;
		}
	}
</style>
