<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as Menubar from "./index.js";

	export type ContentProps = MenubarPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<Menubar.PortalProps> | undefined;
	};
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let {
		ref = $bindable(null),
		class: className,
		sideOffset = 4,
		alignOffset = 0,
		align = "start",
		side = "bottom",
		portalProps,
		onOpenAutoFocus,
		...restProps
	}: ContentProps = $props();

	let latestOpenEvent: Event | undefined;

	function handleOpenAutoFocus(event: Event) {
		latestOpenEvent = event;
		onOpenAutoFocus?.(event);
		if (event.defaultPrevented) return;

		// Bits UI focuses the panel before positioning, which can scroll the page.
		event.preventDefault();
		const content = ref;
		content?.ownerDocument.defaultView?.requestAnimationFrame(() => {
			if (latestOpenEvent !== event || ref !== content || !content.isConnected || content.dataset.state !== "open") return;
			if (!content.contains(content.ownerDocument.activeElement)) content.focus({ preventScroll: true });
		});
	}
</script>

<Menubar.Portal {...portalProps}>
	<MenubarPrimitive.Content
		bind:ref
		data-slot="menubar-content"
		{align}
		{alignOffset}
		{side}
		{sideOffset}
		onOpenAutoFocus={handleOpenAutoFocus}
		class={cn(menuPanel, className)}
		{...restProps}
	/>
</Menubar.Portal>
