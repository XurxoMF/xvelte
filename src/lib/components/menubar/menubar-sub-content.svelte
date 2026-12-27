<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	export type SubContentProps = MenubarPrimitive.SubContentProps;
</script>

<script lang="ts">
	import { menuPanel } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: SubContentProps = $props();
</script>

<MenubarPrimitive.SubContent bind:ref data-slot="menubar-sub-content" class={cn(menuPanel, "min-w-32", className)} {...restProps} />
