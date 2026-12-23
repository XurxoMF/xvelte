<script lang="ts" module>
	import * as Separator from "../separator/index.js";

	export type SeparatorProps = Separator.RootProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: SeparatorProps = $props();
</script>

<Separator.Root
	bind:ref
	data-slot="sidebar-separator"
	data-sidebar="separator"
	class={cn("mx-2 w-auto bg-sidebar-border", className)}
	{...restProps}
/>
