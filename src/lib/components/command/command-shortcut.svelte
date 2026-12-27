<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type ShortcutProps = WithElementRef<HTMLAttributes<HTMLSpanElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: ShortcutProps = $props();
</script>

<span
	bind:this={ref}
	data-slot="command-shortcut"
	class={cn("ms-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-accent-foreground", className)}
	{...restProps}
>
	{@render children?.()}
</span>
