<script lang="ts" module>
	import { Menubar as MenubarPrimitive } from "bits-ui";

	export type RootProps = MenubarPrimitive.RootProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), value = $bindable(""), class: className, ...restProps }: RootProps = $props();
</script>

<MenubarPrimitive.Root
	bind:ref
	bind:value
	data-slot="menubar"
	class={cn("flex h-8 items-center gap-0.5 rounded-lg border p-0.75", className)}
	{...restProps}
/>
