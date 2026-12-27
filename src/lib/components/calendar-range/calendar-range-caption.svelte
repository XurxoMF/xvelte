<script lang="ts" module>
	export type { CaptionProps } from "../../internal/calendar-caption-content.svelte";
</script>

<script lang="ts">
	import CaptionContent, { type CaptionProps } from "../../internal/calendar-caption-content.svelte";

	let { placeholder = $bindable(), ...props }: CaptionProps = $props();
</script>

<CaptionContent {...props} bind:placeholder slotPrefix="calendar-range" />
