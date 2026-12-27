<script lang="ts" module>
	import { Dialog as SheetPrimitive } from "bits-ui";

	export type OverlayProps = SheetPrimitive.OverlayProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { overlayBackdrop } from "../../internal/overlay-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: OverlayProps = $props();
</script>

<SheetPrimitive.Overlay bind:ref data-slot="sheet-overlay" class={cn(overlayBackdrop, className)} {...restProps} />
