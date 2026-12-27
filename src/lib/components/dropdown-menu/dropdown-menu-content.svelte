<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as Dropdown from "./index.js";

	export type ContentProps = DropdownMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<Dropdown.PortalProps> | undefined;
	};
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), sideOffset = 4, align = "start", portalProps, class: className, ...restProps }: ContentProps = $props();
</script>

<Dropdown.Portal {...portalProps}>
	<DropdownMenuPrimitive.Content bind:ref data-slot="dropdown-menu-content" {sideOffset} {align} class={cn(menuPanel, className)} {...restProps} />
</Dropdown.Portal>
