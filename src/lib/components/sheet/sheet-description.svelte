<script lang="ts" module>
	import { Dialog as SheetPrimitive } from "bits-ui";

	export type DescriptionProps = SheetPrimitive.DescriptionProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: DescriptionProps = $props();
</script>

<SheetPrimitive.Description bind:ref data-slot="sheet-description" class={cn("text-sm text-muted-foreground", className)} {...restProps} />
