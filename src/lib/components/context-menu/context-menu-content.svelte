<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as ContextMenu from "./index.js";

	export type ContentProps = ContextMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ContextMenu.PortalProps> | undefined;
	};
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), portalProps, class: className, ...restProps }: ContentProps = $props();
</script>

<ContextMenu.Portal {...portalProps}>
	<ContextMenuPrimitive.Content bind:ref data-slot="context-menu-content" class={cn(menuPanel, className)} {...restProps} />
</ContextMenu.Portal>
