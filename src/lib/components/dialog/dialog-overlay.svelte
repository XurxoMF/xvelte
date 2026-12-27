<script lang="ts" module>
	import { Dialog as DialogPrimitive } from "bits-ui";

	export type OverlayProps = DialogPrimitive.OverlayProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { overlayBackdrop, overlayFade } from "../../internal/overlay-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: OverlayProps = $props();
</script>

<DialogPrimitive.Overlay
	bind:ref
	data-slot="dialog-overlay"
	class={cn(overlayBackdrop, "isolate animation-duration-100", overlayFade, className)}
	{...restProps}
/>
