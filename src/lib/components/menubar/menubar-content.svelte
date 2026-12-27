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
		...restProps
	}: ContentProps = $props();
</script>

<Menubar.Portal {...portalProps}>
	<MenubarPrimitive.Content
		bind:ref
		data-slot="menubar-content"
		{align}
		{alignOffset}
		{side}
		{sideOffset}
		class={cn(menuPanel, className)}
		{...restProps}
	/>
</Menubar.Portal>
