<script lang="ts" module>
	import { Select as SelectPrimitive } from "bits-ui";

	import type { WithoutChild, WithoutChildrenOrChild } from "../../utils.js";

	import * as Select from "./index.js";

	export type ContentProps = WithoutChild<SelectPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<Select.PortalProps> | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { selectPanel } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), class: className, sideOffset = 4, portalProps, children, preventScroll = true, ...restProps }: ContentProps = $props();
</script>

<Select.Portal {...portalProps}>
	<SelectPrimitive.Content bind:ref {sideOffset} {preventScroll} data-slot="select-content" class={cn(selectPanel, className)} {...restProps}>
		<Select.ScrollUpButton />

		<SelectPrimitive.Viewport class="h-(--bits-select-anchor-height) w-full min-w-(--bits-select-anchor-width) scroll-my-1 p-1">
			{@render children?.()}
		</SelectPrimitive.Viewport>

		<Select.ScrollDownButton />
	</SelectPrimitive.Content>
</Select.Portal>
