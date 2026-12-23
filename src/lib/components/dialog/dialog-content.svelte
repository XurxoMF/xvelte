<script lang="ts" module>
	import { Dialog as DialogPrimitive } from "bits-ui";

	import type { Snippet } from "svelte";
	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as Dialog from "./index.js";

	export type ContentProps = WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<Dialog.PortalProps> | undefined;
		children: Snippet;
		showOverlay?: boolean | undefined;
		showCloseButton?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { CloseIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	import * as Button from "../button/index.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let {
		ref = $bindable(null),
		class: className,
		portalProps,
		children,
		showOverlay = true,
		showCloseButton = true,
		...restProps
	}: ContentProps = $props();
</script>

<Dialog.Portal {...portalProps}>
	{#if showOverlay}
		<Dialog.Overlay />
	{/if}
	<DialogPrimitive.Content
		bind:ref
		data-slot="dialog-content"
		class={cn(
			"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 animation-duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
		{#if showCloseButton}
			<DialogPrimitive.Close data-slot="dialog-close">
				{#snippet child({ props })}
					<Button.Root variant="ghost" class="absolute top-2 right-2" size="icon-sm" {...props}>
						<CloseIcon />
						<span class="sr-only">{m.xvelte_amber_fox_glide()}</span>
					</Button.Root>
				{/snippet}
			</DialogPrimitive.Close>
		{/if}
	</DialogPrimitive.Content>
</Dialog.Portal>
