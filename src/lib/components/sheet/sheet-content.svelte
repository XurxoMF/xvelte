<script lang="ts" module>
	import { Dialog as SheetPrimitive } from "bits-ui";

	import type { Snippet } from "svelte";
	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as Sheet from "./index.js";

	export type ContentSides = "top" | "right" | "bottom" | "left";

	export type ContentProps = WithoutChildrenOrChild<SheetPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<Sheet.PortalProps> | undefined;
		side?: ContentSides | undefined;
		showCloseButton?: boolean | undefined;
		children: Snippet;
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
		side = "right",
		showCloseButton = true,
		portalProps,
		children,
		...restProps
	}: ContentProps = $props();
</script>

<Sheet.Portal {...portalProps}>
	<Sheet.Overlay />

	<SheetPrimitive.Content
		bind:ref
		data-slot="sheet-content"
		data-side={side}
		class={cn(
			"fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out animation-duration-200 animation-ease-in-out data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-[side=bottom]:data-open:slide-in-from-bottom-10 data-[side=left]:data-open:slide-in-from-left-10 data-[side=right]:data-open:slide-in-from-right-10 data-[side=top]:data-open:slide-in-from-top-10 data-closed:animate-out data-closed:fade-out-0 data-[side=bottom]:data-closed:slide-out-to-bottom-10 data-[side=left]:data-closed:slide-out-to-left-10 data-[side=right]:data-closed:slide-out-to-right-10 data-[side=top]:data-closed:slide-out-to-top-10",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
		{#if showCloseButton}
			<SheetPrimitive.Close data-slot="sheet-close">
				{#snippet child({ props })}
					<Button.Root variant="ghost" class="absolute top-3 right-3" size="icon-sm" {...props}>
						<CloseIcon />
						<span class="sr-only">{m.xvelte_amber_fox_glide()}</span>
					</Button.Root>
				{/snippet}
			</SheetPrimitive.Close>
		{/if}
	</SheetPrimitive.Content>
</Sheet.Portal>
