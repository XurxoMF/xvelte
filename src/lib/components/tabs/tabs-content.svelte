<script lang="ts" module>
	import { Tabs as TabsPrimitive } from "bits-ui";

	export type ContentProps = TabsPrimitive.ContentProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: ContentProps = $props();
</script>

<TabsPrimitive.Content bind:ref data-slot="tabs-content" class={cn("flex-1 rounded-lg text-sm", className)} {...restProps} />
