<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type FooterProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		showCloseButton?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { Dialog as DialogPrimitive } from "bits-ui";

	import { cn } from "../../utils.js";

	import * as Button from "../button/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, children, showCloseButton = false, ...restProps }: FooterProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="dialog-footer"
	class={cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className)}
	{...restProps}
>
	{@render children?.()}
	{#if showCloseButton}
		<DialogPrimitive.Close>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>{m.xvelte_amber_fox_glide()}</Button.Root>
			{/snippet}
		</DialogPrimitive.Close>
	{/if}
</div>
