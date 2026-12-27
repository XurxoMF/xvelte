<script lang="ts" module>
	import { Drawer as DrawerPrimitive } from "vaul-svelte";

	export type OverlayProps = Omit<DrawerPrimitive.OverlayProps, "el"> & { ref?: HTMLDivElement | undefined };
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { overlayBackdrop, overlayFade } from "../../internal/overlay-styles.js";

	let { ref = $bindable(undefined), class: className, ...restProps }: OverlayProps = $props();
</script>

<DrawerPrimitive.Overlay bind:el={ref} data-slot="drawer-overlay" class={cn(overlayBackdrop, overlayFade, className)} {...restProps} />
