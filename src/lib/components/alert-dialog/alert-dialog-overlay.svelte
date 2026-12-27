<script lang="ts" module>
	import { AlertDialog as AlertDialogPrimitive } from "bits-ui";

	export type OverlayProps = AlertDialogPrimitive.OverlayProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { overlayBackdrop, overlayFade } from "../../internal/overlay-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: OverlayProps = $props();
</script>

<AlertDialogPrimitive.Overlay
	bind:ref
	data-slot="alert-dialog-overlay"
	class={cn(overlayBackdrop, "animation-duration-100", overlayFade, className)}
	{...restProps}
/>
