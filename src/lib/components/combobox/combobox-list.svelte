<script lang="ts" module>
	import type { WithoutChild } from "../../utils.js";

	import * as Command from "../command/index.js";

	/** Props for the Combobox result list. */
	export type ListProps = WithoutChild<Command.ListProps>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: ListProps = $props();
</script>

<Command.List bind:ref data-slot="combobox-list" class={cn("w-full scroll-my-1 p-1", className)} {...restProps}>
	{@render children?.()}
</Command.List>
