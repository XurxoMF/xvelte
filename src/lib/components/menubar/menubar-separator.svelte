<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	export type SeparatorProps = MenubarPrimitive.SeparatorProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { menuSeparator } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: SeparatorProps = $props();
</script>

<MenubarPrimitive.Separator bind:ref data-slot="menubar-separator" class={cn(menuSeparator, className)} {...restProps} />
