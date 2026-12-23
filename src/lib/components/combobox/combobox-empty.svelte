<script lang="ts" module>
	import type { WithoutChild } from "../../utils.js";

	import * as Command from "../command/index.js";

	/** Props for the empty filtered-results state. */
	export type EmptyProps = WithoutChild<Command.EmptyProps>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: EmptyProps = $props();
</script>

<Command.Empty bind:ref data-slot="combobox-empty" class={cn(className)} {...restProps}>{@render children?.()}</Command.Empty>
